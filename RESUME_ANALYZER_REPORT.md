# Hirevix / CareerIQ-v3 — Resume Analyzer Audit Report

**Audit Scope:** Read-only code audit of the existing resume upload, parsing, extraction, ATS scoring, AI recommendation, and UI reporting pipelines. No source files were modified.

---

## 1. Flow: Upload → Parsing → Extraction → Scoring → UI

### Primary Backend Pipeline (FastAPI)

1. **UI Upload & Trigger**
   - `frontend/app/(app)/resume/analyze/page.tsx`: Captures uploaded file + optional `jobDescription`, tracks 8 progress stages (`SCAN_STEPS`), and calls `uploadAndAnalyze()`.
   - `frontend/src/modules/resume-ai/api/resume-api.ts` (`uploadAndAnalyze`, lines 302–540):
     - Sends `FormData` to `POST /api/resume/jobs/start` (proxied to FastAPI `backend/app/routes/v1/resume.py` `@router.post("/jobs/start")`, line 944; synchronous alternative `@router.post("/upload-and-analyze")`, line 853).
     - Polls `GET /api/resume/jobs/{jobId}/status` every `650ms` up to `120000ms` (`120s`) and supports cancellation via `POST /api/resume/jobs/{jobId}/cancel`.
2. **Backend Orchestration**
   - `backend/app/services/orchestrator.py` (`MultiStageOrchestrator.full_analysis`, line 142):
     - **Parsing (`triple_parser.parse_with_confidence`)**:
       - `backend/app/services/parser/triple_parser.py` (`TripleParser.parse_with_confidence`, line 82):
         - Validates file via `document_intake.validate_and_prepare()` (`backend/app/services/parser/document_intake.py`).
         - Runs `docling_resume_parser.parse()` (`backend/app/services/parser/docling_parser.py`, line 372).
         - Cross-checks with `document_extractor.extract_document()` (`backend/app/services/parser/document_extractor.py`, line 69) and `resume_parser.parse()` (`backend/app/services/parser/resume_parser.py`, line 94).
     - **Structured Section & Field Extraction**:
       - `get_structured_sections()` (`backend/app/services/analyzer/structured_section_parser.py`) extracts structured entries for experience, projects, education, certifications, achievements, publications, volunteer, training, references, and custom sections.
       - `extraction_agent.extract()` (`backend/app/services/parser/extraction_agent.py`, line 51) calibrates per-field confidence and line spans.
       - `double_validate_field()` (`backend/app/services/orchestrator.py`, line 74) verifies extracted values against the raw text stream (`>= 0.7` token match = `VALID`, `0.4–0.7` = `PARTIAL`, `< 0.4` = `INVALID / Rejected`).
     - **Deterministic Scoring**:
       - `ats_engine.analyze(parsed, job_description)` (`backend/app/services/analyzer/ats_engine.py`, line 104) runs 10-category + 28-point deterministic checks (`evaluate_28_checks`, line 698).
       - `compute_all_scores(...)` (`backend/app/services/analyzer/evidence_scorer.py`, line 857) computes weighted section scores, grade (`A`–`F`), and fresher-adaptive overall score.
       - Supporting deterministic engines called in `orchestrator.py`: `skills_engine.analyze()`, `degree_classifier.classify()`, `career_signals_engine.analyze()`, `transferable_skills_engine.analyze()`, `grammar_engine.analyze()`, `formatting_result = formatting_engine.analyze()`, `job_match_engine.analyze()`, `career_engine.analyze()`.
     - **AI Recommendations & Grounding**:
       - `gemini_client.generate_parallel()` (`orchestrator.py`, lines 529–532) runs 3 prompts in parallel (`strengths_weaknesses`, `bullet_rewrites`, `career_narrative`).
       - `gemini_resume_intelligence.analyze_document()` (`backend/app/services/ai/gemini_resume_intelligence.py`, line 58) runs multimodal PDF/image or text extraction + `_ground_and_verify()`.
       - `interpretation_agent.interpret()` + `evidence_validator.validate()` (`orchestrator.py`, lines 302–319).
       - `ai_gateway.optimize_bullets()` fallback (`orchestrator.py`, lines 569–578) if Gemini bullet rewrites are empty.
       - `verify_strengths()` / `verify_weaknesses()` (`orchestrator.py`, lines 591–594) cross-check AI claims against `text`.
     - **Persistence**:
       - `persist_resume_analysis()` (`backend/app/routes/v1/resume.py`, line 117) saves `Resume`, `ResumeVersion`, and `ResumeAnalysis` to SQLAlchemy/PostgreSQL.
3. **Fallback Pipeline (Next.js Serverless, when FastAPI is unreachable)**
   - `frontend/src/modules/resume-ai/api/resume-api.ts` (lines 585–660):
     - Calls `POST /api/resume/parse` (`frontend/app/api/resume/parse/route.ts` `POST`, line 91) to extract raw text.
     - Calls `POST /api/analyze-resume` (`frontend/app/api/analyze-resume/route.ts` `POST`, line 29) -> `analyzeUniversalResume()` (`frontend/src/modules/resume-ai/services/multiParserEngine.ts`) -> `evaluateUniversalAts()` (`frontend/src/modules/resume-ai/services/universalAtsEngine.ts`).
4. **UI Rendering**
   - `frontend/app/(app)/resume/analyze/result/[id]/page.tsx` (`ResumeAnalyzeResultPage`) renders `<ResumeAnalysisWorkspace analysisId={id} />` (`frontend/src/components/resume/workspace/ResumeAnalysisWorkspace.tsx`).

---

## 2. Libraries, AI Models, and APIs Used

### Backend Libraries (`backend/requirements.txt` & lazy imports)

| Component      | Library / Service                                                 | Notes                                                                                      |
| -------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| API Framework  | `fastapi==0.115.0`, `uvicorn==0.30.6`, `pydantic>=2.10.0`         | Deployed on Vercel Python Functions (`requirements.txt`)                                   |
| PDF Parsing    | `PyMuPDF>=1.24.0,<1.26` (`fitz`), `pdfplumber>=0.11.0`            | Layout blocks + table extraction                                                           |
| DOCX Parsing   | `python-docx>=1.1.0`                                              | Plus lazy-imported `docling` (`MsWordDocumentBackend`, `DocumentConverter`) when installed |
| OCR            | Lazy-imported `paddleocr` -> `rapidocr` (ONNX) + `Pillow>=10.0.0` | Omitted from slim `backend/requirements.txt` due to Vercel 500 MB bundle limit             |
| NLP / Matching | `rapidfuzz>=3.9.0`, `dateparser>=1.2.0`, `python-dateutil>=2.8.2` | Lazy-imported `spacy` (`en_core_web_sm`) omitted from slim `requirements.txt`              |
| HTTP / DB      | `httpx>=0.27.2`, `sqlalchemy==2.0.36`, `psycopg2-binary>=2.9.9`   | Neon PostgreSQL                                                                            |

### Frontend Libraries (`frontend/package.json`)

- PDF/DOCX/DOC parsing (fallback route `frontend/app/api/resume/parse/route.ts`): `pdf-parse@^2.4.5`, `mammoth@^1.12.0`, `word-extractor@^1.0.4`.
- Scanned PDF / Image OCR fallback (`extractTextWithGeminiVision`): `callBackendAICoreOCR` -> FastAPI `/api/v1/ai/ocr`.

### AI Models & APIs (`backend/app/services/ai_core/providers.py` & `quota_manager.py`)

- **Google Gemini REST API** (`https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`):
  - Configured live models: `gemini-2.5-flash` (default), `gemini-2.5-flash-lite`, `gemini-2.5-pro`, `gemini-flash-latest`, `gemini-pro-latest`, `gemini-3-flash-preview`.
  - Deprecated models blocked/normalized: `gemini-1.5-flash`, `gemini-1.5-pro`, `gemini-2.0-flash`, `gemini-3.6-flash`, `gemini-pro`.
- **Groq API** (`https://api.groq.com/openai/v1/chat/completions`):
  - Configured live models: `openai/gpt-oss-120b` (default), `openai/gpt-oss-20b`, `qwen/qwen3.8-27b`.
  - Deprecated models blocked/normalized: `llama-3.3-70b-versatile`, `llama-3.1-8b-instant`, `llama3-70b-8192`, `meta-llama/llama-4-scout-17b-16e-instruct`.
- **Configured Free-Tier / Quota Ceilings** (`backend/app/services/ai_core/quota_manager.py`, lines 36–43):
  - `gemini`: `1,500` requests/day, `2,000,000` tokens/day.
  - `groq`: `1,500` requests/day, `1,500,000` tokens/day.
  - Per-user daily cap: `250` requests/day (`default_user_daily_request_cap`).
  - Rate-limit cooldown on 429: `5s–120s` (`mark_rate_limited`, default `20.0s`).

---

## 3. Extracted Fields and Extraction Methods

| Field                                                                                                                                                                                                     | Extraction Method                                                                                                                                                                                              | Primary File(s)                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `name`, `email`, `phone`, `location`                                                                                                                                                                      | Regex + layout header hints + double-validation token check (`double_validate_field`)                                                                                                                          | `triple_parser.py` (`_extract_contact_links_clean`), `resume_parser.py` (`_extract_contact`), `extraction_agent.py` (`_extract_contact`) |
| `linkedin`, `github`, `portfolio`, `leetcode`, `kaggle`, `medium`, `hackerrank`                                                                                                                           | Regex URL patterns + PDF hyperlink extraction (`PyMuPDF`)                                                                                                                                                      | `triple_parser.py`, `document_extractor.py`, `resume_parser.py`                                                                          |
| Section Boundaries (`summary`, `experience`, `education`, `skills`, `projects`, `certifications`, `achievements`, `publications`, `languages`, `volunteer`, `internships`, `training`, `custom_sections`) | Deterministic heading alias dictionary (`SECTION_HEADERS` / `SECTION_ALIAS_PATTERNS`) + line/colon pattern matching                                                                                            | `docling_parser.py` (`detect_resume_sections`), `resume_parser.py` (`_detect_sections`)                                                  |
| `experience` entries (`company`, `title`, `location`, `start_date`, `end_date`, `is_current`, `bullets`, `responsibilities`, `achievements`)                                                              | Regex date parsing (`dateparser` / `extract_date_range`) + title/company keyword heuristics (`TITLE_INDICATORS`, `COMPANY_INDICATORS`) + optional LLM multimodal enrichment (`GeminiResumeIntelligenceEngine`) | `structured_section_parser.py`, `extraction_agent.py`, `experience_calculator.py`, `gemini_resume_intelligence.py`                       |
| `education` entries (`degree`, `field_of_study`, `institution`, `graduation_year`, `gpa_or_grade`)                                                                                                        | Deterministic section/line regex + degree classifier + optional LLM enrichment                                                                                                                                 | `structured_section_parser.py`, `degree_classifier.py`, `gemini_resume_intelligence.py`                                                  |
| `projects`, `certifications`, `achievements`, `publications`, `volunteer`, `custom_sections`                                                                                                              | Deterministic section/entry parser + optional LLM enrichment                                                                                                                                                   | `structured_section_parser.py`, `project_analyzer.py`, `gemini_resume_intelligence.py`                                                   |
| `skills` (14 categories)                                                                                                                                                                                  | Deterministic taxonomy dictionary (`SKILLS_TAXONOMY`) + `rapidfuzz` fuzzy matching + optional `spacy` (`en_core_web_sm`) contextual disambiguation                                                             | `nlp_service.py` (`ResumeNLPService`), `skills_engine.py`                                                                                |

---

## 4. Full LLM Prompts and Output Schemas

### A. System Prompt (`backend/app/services/ai/prompts.py`, lines 8–19)

```text
You are Hirevix Universal Resume & Career Intelligence Engine V12.0 powered by Google Gemini 2.5 Pro.
You act as a Senior ATS Auditor, Talent Acquisition Partner, Executive Resume Strategist, and Career Intelligence Advisor across ALL disciplines.

UNIVERSAL CAREER & DEGREE-AGNOSTIC DIRECTIVES:
1. DEGREE ≠ CAREER: The candidate may be from ANY educational background — Engineering, Technology, Commerce, Business, Management, Arts, Humanities, Social Sciences, Law, Design, Architecture, Pharmacy, Healthcare, Education, Media, Communication, Hospitality, Vocational, or Non-traditional career switchers.
2. DO NOT assume the candidate is an engineer. DO NOT assume the candidate wants a technical career unless their resume explicitly indicates it.
3. ZERO HALLUCINATION & ZERO SAMPLE DATA: Every strength, skill, metric, or rewrite MUST be supported by evidence extracted ONLY from the uploaded resume text.
4. EVIDENCE ENGINE: Every metric, score, recommendation, strength, and weakness MUST include explicit evidence quotes from the resume.
5. DOUBLE VALIDATION: Cross-check every extracted field against the raw text. If evidence is unavailable, mark "Not Found".
6. STRICT JSON OUTPUT: Return ONLY valid, un-truncated JSON matching the exact schema.
```

### B. Parallel Analysis Prompts (`backend/app/services/ai/prompts.py`)

1. **`STRENGTHS_AND_WEAKNESSES_PROMPT`** (lines 24–62):
   - Inputs: `{resume_text}`, `{detected_skills}`, `{target_role}`
   - Output JSON schema:
     - `strengths[]`: `{ title, detail, evidence, confidence, impact ("high | medium") }`
     - `weaknesses[]`: `{ title, detail, evidence, fix, confidence, priority ("critical | high | medium | low") }`
     - `recruiter_first_impression`: string
     - `top_differentiators`: `string[]`
2. **`BULLET_REWRITE_PROMPT`** (lines 67–97):
   - Inputs: `{bullets_text}`, `{target_role}`
   - Output JSON schema:
     - `rewrites[]`: `{ original, suggested, reason, power_verb_used, star_components: { action, result }, confidence }`
3. **`CAREER_NARRATIVE_PROMPT`** (lines 102–140):
   - Inputs: `{candidate_name}`, `{target_role}`, `{experience_level}`, `{detected_skills}`, `{work_summary}`, `{projects_summary}`
   - Output JSON schema:
     - `executive_summary`: string
     - `ideal_job_titles`: `string[]`
     - `skill_gap_analysis`: `{ core_strengths[], critical_missing_skills[], adjacent_skills_to_learn[] }`
     - `personalized_learning_roadmap`: `{ immediate_30_days[], short_term_90_days[], medium_term_6_months[] }` (`{ task, reason, priority }`)
     - `interview_focal_points`: `string[]`

### C. Multimodal Extraction Prompt (`backend/app/services/ai/gemini_resume_intelligence.py`)

- System prompt (`GEMINI_MULTIMODAL_SYSTEM_PROMPT`, lines 43–53): Enforces verbatim extraction, `end_date: null` + `is_current: true` for current roles, separation of `responsibilities` vs `achievements`, and preservation of `custom_sections`.
- Prompt (`_build_multimodal_prompt`, lines 129–256): Passes `{filename}`, `{target_role}`, optional `{job_description[:4000]}`, and `{raw_text[:12000]}`.
- Output JSON schema:
  - `candidate`: `{ name, email, phone, location, title, linkedin, github, portfolio, additional_links[] }`
  - `summary`: `string | null`
  - `document_structure`: `{ page_count, is_multi_column, section_hierarchy[], heading_consistency, font_hierarchy_detected, tables_detected, bullet_consistency, readability_score, potential_ats_risks[] }`
  - `experience[]`: `{ company, title, location, start_date, end_date, is_current, duration, responsibilities[], achievements[], bullets[], technologies_used[], metrics_found[], evidence_quote, page_number }`
  - `education[]`: `{ degree, field_of_study, institution, location, graduation_year, gpa_or_grade, relevant_coursework[], page_number }`
  - `projects[]`: `{ name, description, role, tech_stack[], bullets[], metrics_found[], url, page_number }`
  - `skills_by_category`: 17 buckets (`Programming`, `Frontend`, `Backend`, `Mobile`, `AI_ML`, `Data_Science`, `Cloud`, `DevOps`, `Databases`, `Security`, `Testing`, `Tools`, `Design`, `Business`, `Domain_Specific`, `Soft_Skills`, `Other`)
  - `certifications[]`: `{ name, issuer, issue_date, expiration_date, credential_id }`
  - `custom_sections[]`

---

## 5. Exact Scoring Rules and Weights

### A. 28-Point Deterministic ATS Score (`backend/app/services/analyzer/ats_engine.py`, lines 134–148 & `evaluate_28_checks` at line 698)

Sums earned points across 28 checks grouped into **5 pillars totaling 100.0 points**:

- **Parsability & Contact:** `22.0%`
- **Keywords & Taxonomy:** `27.0%`
- **Structure & Completeness:** `18.0%`
- **Quantification & Impact:** `18.0%`
- **Readability & Action Verbs:** `15.0%`

### B. Evidence-Based Overall Score Weights (`backend/app/services/analyzer/evidence_scorer.py`, lines 824–848)

| Category              | `DEFAULT_WEIGHTS` (Experienced) |                                             `FRESHER_WEIGHTS` (Fresher/Student) |
| --------------------- | ------------------------------: | ------------------------------------------------------------------------------: |
| `atsCompatibility`    |                    `0.15` (15%) |                                                                    `0.15` (15%) |
| `contactInformation`  |                     `0.05` (5%) |                                                                     `0.05` (5%) |
| `professionalSummary` |                     `0.08` (8%) |                                                                     `0.08` (8%) |
| `education`           |                     `0.08` (8%) |                                                                    `0.12` (12%) |
| `experience`          |                    `0.15` (15%) | `0.05` (5% — **waived** if `no_formal_exp` and remaining weights re-normalized) |
| `projects`            |                    `0.14` (14%) |                                                                    `0.20` (20%) |
| `technicalSkills`     |                    `0.12` (12%) |                                                                    `0.15` (15%) |
| `certifications`      |                     `0.05` (5%) |                                                                     `0.07` (7%) |
| `keywordStrength`     |                     `0.08` (8%) |                                                                     `0.05` (5%) |
| `contentImpact`       |                     `0.05` (5%) |                                                                     `0.03` (3%) |
| `grammarClarity`      |                     `0.03` (3%) |                                                                     `0.03` (3%) |
| `formatting`          |                     `0.02` (2%) |                                                                     `0.02` (2%) |
| **Total**             |                 **1.00 (100%)** |                                                                 **1.00 (100%)** |

- **Grades** (`evidence_scorer.py`, lines 956–971): `>=85` → `A`, `>=75` → `B+`, `>=65` → `B`, `>=55` → `C+`, `>=45` → `C`, `>=35` → `D`, `<35` → `F`.
- **Contact Scoring** (`score_contact`, lines 39–43): `name(15) + email(20) + phone(15) + location(10) + linkedin(15) + github/portfolio(15) + secondary portfolio(10) = 100`.

---

## 6. Hardcoded, Mocked, or Random Elements

1. **Static Mock Datasets in Frontend**:
   - `frontend/app/(app)/resume/analyze/result/[id]/data/mockAnalysis.ts` (`MOCK_ANALYSIS`): Static sample report (`"Priya_Sharma_Resume.pdf"`, `overallScore: 64`, `categoryScores` with fixed scores).
   - Sibling mock files present in `frontend/app/(app)/resume/analyze/result/[id]/data/`: `mockReportData.ts`, `mockSplitViewData.ts`, `mockStudioData.ts`.
2. **Hardcoded Validation / Validation Telemetry Numbers in Fallback Route**:
   - `frontend/app/api/analyze-resume/route.ts` (lines 184–195):
     - `textCoveragePercentage: 95` (hardcoded)
     - `structuredFieldCoverage: Boolean(candidateEmail || candidatePhone) ? 90 : 70` (hardcoded two-value branch)
     - `sourceVerificationPercentage: 88` (hardcoded)
   - `frontend/app/api/analyze-resume/route.ts` (lines 95–96, 107–108): Fallback date defaults to `"2024"` for education and `"Present"` (`current: true`) for experience when duration is missing.
3. **Hardcoded Confidence & Formula Constants in Backend Orchestrator**:
   - `backend/app/services/orchestrator.py` (`double_validate_field`, lines 99–118): Assigns hardcoded confidence tiers (`100` for Header/Contact, `95` for other valid sections, `80` for partial, `40` for invalid) and `qualityScore: min(99, round(overall_confidence * 0.9 + 10, 1))` (line 266).
   - `backend/app/services/orchestrator.py` (line 604): Fallback verified strengths assign hardcoded `confidence: 95`.
4. **Random Usage**:
   - `Math.random().toString(36)` in `frontend/src/modules/resume-ai/api/resume-api.ts` (lines 317–323) and `multiParserEngine.ts` (lines 39–40) for temporary client IDs (`res_...`, `requestId`, `uploadSessionId`).
   - `random.uniform(0.05, 0.2)` in `backend/app/services/ai_core/providers.py` (line 258) for retry backoff jitter.
   - No `random` values are used in ATS scoring or extraction results.

---

## 7. Handling of Two-Column, Table, Scanned PDF, and DOCX Files

1. **Two-Column PDFs**:
   - `backend/app/services/parser/docling_parser.py` (`_order_pdf_page_blocks`, lines 127–194) and `document_extractor.py` (`_extract_page_text_layout_aware`, lines 107–159):
     - Separates full-width header/footer/spanning blocks (`width > pw * 0.62` or `0.65`) from narrow column blocks.
     - Scans vertical split percentages (`28%–62%` in `docling_parser.py`; `25%–65%` in `document_extractor.py`) to find `best_x` minimizing crossing blocks (`best_cross <= max(1, int(len(narrow) * 0.12))` and `best_bal >= 2`), then emits `headers + left_col + right_col + footers` in non-interleaved reading order.
2. **Tables**:
   - **PDF tables**: `docling_parser.py` (`_parse_pdf_hybrid`, lines 616–630) runs `pdfplumber.open(...).pages[i].extract_tables()` to capture structured rows into `tables_out`.
   - **DOCX tables**: `docling_parser.py` (`_parse_docx_with_docling`, lines 513–574) extracts `docling_doc.tables` (or `doc.tables` in `python-docx` fallback) and linearizes pipe-separated rows (`" | ".join(cells)`).
3. **Scanned PDFs & Images**:
   - **Backend**: `docling_parser.py` (lines 642–673) evaluates each PDF page (`_assess_text_quality`). OCR triggers only when `word_count < 25` (with images or `< 8` words), `cid_ratio > 0.25`, or `quality_score < 0.45`. Renders page at `200 DPI` via PyMuPDF `page.get_pixmap(dpi=200)` and runs `_run_ocr_on_image_bytes()` (`paddleocr` -> `rapidocr` ONNX fallback).
   - **Important Production Caveat**: `backend/requirements.txt` (used for Vercel deployment) intentionally omits `docling`, `onnxruntime`, `rapidocr`, and `paddleocr` to stay under Vercel's 500 MB Lambda limit. On Vercel, local `paddleocr`/`rapidocr` OCR is unavailable unless handled via Gemini multimodal (`gemini_resume_intelligence.py` or Next.js `/api/resume/parse` `extractTextWithGeminiVision` -> `/api/v1/ai/ocr`).
   - **Frontend Fallback (`frontend/app/api/resume/parse/route.ts`)**: If `pdf-parse` extracts `< 40` words, it calls `extractTextWithGeminiVision` -> `callBackendAICoreOCR`.
4. **DOCX & Legacy DOC**:
   - **Backend**: `docling_parser.py` tries `Docling` `MsWordDocumentBackend`, then falls back to `python-docx` (reading `section.header.paragraphs`, `doc.paragraphs`, and `doc.tables`).
   - **Frontend Fallback (`frontend/app/api/resume/parse/route.ts`)**: Uses `mammoth.extractRawText` for `.docx` and `word-extractor` for `.doc`.

---

## 8. Known Bugs and Error Cases (With Code Snippets)

1. **In-Memory Job Registry (`_ANALYSIS_JOBS`) Is Not Serverless-Safe (`backend/app/routes/v1/resume.py`, lines 92–93)**

   ```python
   _ANALYSIS_JOBS: Dict[str, Dict[str, Any]] = {}
   _ANALYSIS_JOB_TASKS: Dict[str, asyncio.Task] = {}
   ```

   On Vercel serverless Python functions, `/jobs/start` and `/jobs/{job_id}/status` may execute in different instances or terminate after the response, causing `404` polling failures and forcing clients into the Next.js fallback pipeline.

2. **PDF Stream Fallback Can Produce Noise if `pdf-parse` Fails (`frontend/app/api/resume/parse/route.ts`, lines 66–77)**

   ```ts
   if (extracted.trim().length < 30) {
     const clean = raw
       .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, " ")
       .replace(/\/[\w]+/g, " ")
       .replace(/<<[\s\S]*?>>/g, " ")
       .replace(/endobj|stream|endstream/g, " ")
   ```

   For compressed/FlateDecode PDFs where `pdf-parse` throws, `extractTextFromPdfBuffer` scans raw binary UTF-8 bytes and strips tokens, which can yield ≥ 40 garbage tokens and prevent the `< 40` words scanned-PDF Vision OCR trigger (line 125) from firing.

3. **Windows Application Control / WDAC Blocks Native `_mupdf` DLLs (`PyMuPDF`)**
   Observed when running `pytest` on this machine:

   ```text
   ..\..\..\..\AppData\Local\Python\pythoncore-3.14-64\Lib\site-packages\pymupdf\mupdf.py:10: in <module>
       from . import _mupdf
   E   ImportError: DLL load failed while importing _mupdf: An Application Control policy has blocked this file.
   ```

   On hosts with Windows Smart App Control / WDAC enabled, `import fitz` fails at import time, breaking `PyMuPDF` layout extraction and any test importing `fitz`.

4. **Silent `stage_callback` Exception Swallowing (`backend/app/services/orchestrator.py`, lines 161–166)**

   ```python
   def _notify_stage(stage_key: str, status_val: str, detail_msg: Optional[str] = None) -> None:
       if stage_callback:
           try:
               stage_callback(stage_key, status_val, detail_msg)
           except Exception:
               pass
   ```

   Stage update failures are silently ignored rather than logged.

5. **Slim Vercel Deployment Omits Local OCR & Docling (`backend/requirements.txt`, lines 1–5)**
   Because `docling`, `onnxruntime`, `rapidocr`, and `spacy` are omitted from `backend/requirements.txt`, `DoclingResumeParser` falls back to `python-docx` / `PyMuPDF` + `pdfplumber` and local `_get_ocr_engine()` returns `(None, None, notes)` in production unless Gemini Multimodal / `/api/v1/ai/ocr` handles the file.

---

## 9. Existing Tests and Measured Accuracy

### Executed Tests During This Audit

1. **Frontend (`frontend/`):**
   Command: `node --test tests/atsEngine.test.mjs tests/builderAtsAndPolish.test.mjs`
   - **Result:** **11 passed, 0 failed** (`497.78ms`).
   - Covers deterministic ATS weighted scoring formulas, grade tier thresholds, parseability bounds (`0–100`), 28-point checklist uniqueness, fresher rubric fairness, and AI polish diffing.
2. **Backend (`backend/`):**
   - `py -m pytest tests/test_extraction_agent.py tests/test_universal_extraction_engine.py -q`:
     - **Result:** **14 passed, 0 failed** (`1.94s`, 2 warnings).
     - Covers `ExtractionAgent` layout disambiguation, calibrated confidence, character spans, `DocumentIntakeService` magic-byte/MIME validation, TIFF/corrupted rejection, and `TripleParser` contract.
   - `py -m pytest tests/test_evaluation_dataset.py tests/test_resume_intelligence_production.py tests/test_free_resume_intelligence_engine.py -q`:
     - **Result:** **Collection ERROR (3 files)** due to host Windows Application Control blocking `_mupdf` DLL (`ImportError: DLL load failed while importing _mupdf`) when importing `fitz`.

### Measured Accuracy

- **not found** in executed test outputs for this environment (no benchmark CER/WER/precision/recall metrics were produced because `tests/test_evaluation_dataset.py` failed during pytest collection on `_mupdf` DLL load).
