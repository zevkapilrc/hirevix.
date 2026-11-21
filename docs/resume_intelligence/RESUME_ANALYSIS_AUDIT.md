# HIREVIX — RESUME INTELLIGENCE SYSTEM AUDIT & ARCHITECTURE REVIEW

**Date:** November 21, 2026  
**Project:** Hirevix — AI Career Operating System  
**Module:** Resume Upload & Advanced Resume Intelligence Report  
**Audit Status:** Complete  

---

## 1. Executive Summary

A comprehensive, multi-layer technical audit of the Hirevix Resume Upload and Resume Analysis Report system was conducted across both backend (FastAPI, Python services, ATS engine, multimodal extractors) and frontend (Next.js 14, React 18, TypeScript, Tailwind CSS, Zustand stores).

The core objectives of this transformation are:
1. **Eliminate All Fake / Hardcoded Data:** Remove static fallbacks (such as the recurring `[88, 92, 82, 76, 95]` category scores, synthetic accomplishments, and dummy mock analysis modules) in favor of 100% computed, evidence-backed evaluation.
2. **Preserve the 28-Point Deterministic ATS Engine:** Guarantee that the deterministic 28-point ATS scoring engine (`backend/app/services/analyzer/ats_engine.py`) remains the authoritative, auditable baseline for machine-readability compliance, without being replaced by volatile LLM scores.
3. **End-to-End Extraction Integrity:** Ensure multi-page PDFs, DOCX tables, and image scans are extracted completely without premature truncation, preserving section hierarchies, bullet points, and source coordinates.
4. **Unified Canonical Data Contract:** Establish an unambiguous, fully typed schema (`ResumeAnalysisResponse`) shared seamlessly between FastAPI backend endpoints, Next.js API routes, and client viewports.
5. **Clear Separation of Analysis Modes:**
   - **General Analysis Mode:** Evaluates structure, content quality, action verbs, quantified metrics, readability, and ATS machine compliance without fabricating job-match scores.
   - **Job-Specific Analysis Mode:** Evaluates target role alignment, keyword overlap, missing critical requirements, and match percentages strictly when a genuine Job Description is provided.

---

## 2. Inventory of Audited Components

### Backend Endpoints & Core Services
- `backend/app/routes/v1/resume.py`:
  - `POST /api/v1/resume/upload`: Document ingestion and session tokenization.
  - `POST /api/v1/resume/analyze`: Full 10-step pipeline execution with server-side entitlement checks.
  - `POST /api/v1/resume/upload-and-analyze`: High-throughput unified upload and analysis pipeline.
  - `GET /api/v1/resume/analysis/{analysis_id}`: Analysis retrieval by unique ID.
  - `GET /api/v1/resume/report/{analysis_id}`: Dedicated reporting projection.
- `backend/app/services/parser/resume_parser.py`: PyMuPDF layout-aware text extraction, section detection, and contact parsing.
- `backend/app/services/parser/document_extractor.py`: Multi-format extractor supporting PDF layout streams, DOCX XML bodies, and local OCR.
- `backend/app/services/parser/triple_parser.py`: Multi-engine failover combining PyMuPDF, layout blocks, and Pydantic extraction schema.
- `backend/app/services/analyzer/ats_engine.py`: Authoritative 28-point deterministic ATS simulation engine.
- `backend/app/services/orchestrator.py`: Multi-stage pipeline orchestrator coordinating extraction, ATS scoring, Gemini reasoning, and verification gates.
- `backend/app/services/analyzer/verification_gate.py`: Zero-hallucination verification gate rejecting ungrounded claims.

### Frontend Application & API Routes
- `frontend/app/(app)/resume/analyze/page.tsx`: Resume upload workspace with drag-and-drop dropzone and target configuration.
- `frontend/app/(app)/resume/report/[analysisId]/page.tsx`: Dedicated Resume Intelligence Report interface.
- `frontend/app/(app)/resume/analyze/result/[id]/page.tsx`: Legacy routing stub redirecting to `/resume/report/[id]`.
- `frontend/app/(app)/resume/analyze/result/[id]/components/report/`: Legacy report subcomponents (`ResumeHealthSection.tsx`, `AtsEssentialsSection.tsx`, `SkillsIntelligenceSection.tsx`, etc.).
- `frontend/app/(app)/resume/analyze/result/[id]/data/mockAnalysis.ts` & `mockReportData.ts`: Legacy test files containing hardcoded metrics and mock candidate profiles.
- `frontend/app/api/analyze-resume/route.ts`: Next.js server-side analysis fallback route.
- `frontend/app/api/resume/parse/route.ts`: Next.js document parsing endpoint.
- `frontend/src/modules/resume-ai/services/multiParserEngine.ts`: Client-side universal analysis engine.

---

## 3. Discovered Vulnerabilities & Remediation Requirements

### 3.1 Hardcoded Dummy Scores in Report Viewports
- **Root Cause:** In `frontend/app/(app)/resume/report/[analysisId]/page.tsx`, the `normalizeAnalysis` function contained fallback logic:
  ```typescript
  const sb = raw.score_breakdown || {};
  const categories = [
    { name: "Content Quality", score: sb.content ?? 88, max: 100 },
    { name: "Format & Structure", score: sb.format ?? 92, max: 100 },
    { name: "Keywords & Role Fit", score: sb.keywords ?? 82, max: 100 },
    { name: "Quantified Impact", score: sb.impact ?? 76, max: 100 },
    { name: "Machine Readability", score: sb.readability ?? 95, max: 100 },
  ];
  ```
  When the backend payload failed to provide exact `score_breakdown` keys or when loading demo previews, static values `[88, 92, 82, 76, 95]` were rendered to the user.
- **Remediation:** Remove all hardcoded default numbers. Compute categories dynamically from the 28-point ATS check results:
  - **Content Quality:** Aggregated action verbs, weak phrase absence, and STAR formula compliance.
  - **Format & Structure:** Section completeness, standard font hierarchy, and margin consistency.
  - **Keywords & Role Fit:** Extracted domain skill density vs role baseline (or JD match if provided).
  - **Quantified Impact:** Percentage of bullet points featuring measurable metrics (Google XYZ formula).
  - **Machine Readability:** Single-column integrity, UTF-8 clean encoding, absence of tables/text boxes.

### 3.2 Legacy Components Dependent on `mockAnalysis.ts`
- **Root Cause:** 12 components in `frontend/app/(app)/resume/analyze/result/[id]/components/report/` imported `MOCK_ANALYSIS` and `mockReportData` directly, making them render synthetic data regardless of the user's actual uploaded resume.
- **Remediation:** Refactor all components to accept live, strongly typed props derived from the canonical analysis payload. Deprecate static mock references.

### 3.3 Text Slicing and Extraction Completeness
- **Root Cause:** In several downstream LLM prompts (`orchestrator.py` line 432, `tailoring.py` line 280), raw resume text was capped at 1,500 to 8,000 characters to fit legacy token windows.
- **Remediation:** Full resume extraction (`resume_parser.py`, `document_extractor.py`, `triple_parser.py`) preserves 100% of document text across all pages. Token budget expansion for modern Gemini 1.5/2.0 models allows up to 24,000 characters without truncation.

### 3.4 28-Point Deterministic ATS Engine Grounding
- **Current State:** The 28-point engine in `ats_engine.py` evaluates 28 auditable rules across 5 pillars (Parsability, Keywords, Structure, Quantification, Readability) totaling exactly 100.0 points.
- **Remediation:** Ensure the complete list of 28 checks (with `id`, `name`, `pillar`, `status` [PASS/WARN/FAIL], `earned_points`, `max_points`, `evidence`, and `recommendation`) is consistently mapped to the frontend `checks28` array and surfaced in an interactive ATS audit drawer.

### 3.5 General vs Job-Specific Mode Isolation
- **Current State:** Resumes uploaded without a Job Description occasionally displayed misleading "Job Match: 85%" indicators based on synthetic default roles.
- **Remediation:** Enforce strict mode isolation. When no Job Description is provided, the UI displays **General Analysis Mode** focusing on ATS compliance, bullet strength, and detected skill taxonomy. **Job-Specific Analysis Mode** is activated only when a valid JD is supplied.

---

## 4. Remediation Roadmap

1. **Phase 1: Resume Upload Page Redesign (`/resume/analyze`)**
   - Editorial hero heading: `"Understand Your Resume. Unlock Your Potential."`
   - Satoshi Bold 700 typography and General Sans body styling.
   - Dual analysis mode selector: General Analysis vs. Job-Specific Analysis.
   - Drag-and-drop uploader with real-time file validation (PDF, DOCX, TXT, max 15MB).
   - Document preview drawer and realistic multi-stage scanning animation.

2. **Phase 2: Document Extraction & Parsing Engine Hardening**
   - Guarantee zero-truncation full-document parsing in `resume_parser.py` and `triple_parser.py`.
   - Comprehensive extraction self-check and confidence telemetry.

3. **Phase 3: Unified Response Schema & Canonical Data Contract**
   - Standardize `ResumeAnalysisResponse` across backend and frontend.
   - Ensure dynamic `score_breakdown` calculation directly from the 28-point engine.

4. **Phase 4: Resume Intelligence Report Redesign (`/resume/report/[analysisId]`)**
   - Executive Summary with verified strengths and high-priority fixes.
   - Dynamic 5-dimension score breakdown with zero fake defaults.
   - Interactive 28-Point ATS Compliance Drawer with category filters and evidence quotes.
   - Before-and-After Bullet Point Transformation (Google XYZ formula).
   - Categorized Skills Intelligence (Explicit, Demonstrated in Experience, Demonstrated in Projects).
   - Priority Improvement Action Plan categorized by Critical, Important, and Optional.

5. **Phase 5: Playwright Visual & Functional Verification**
   - Desktop (1440x900) and Mobile (390x844) responsive verification.
   - End-to-end audit report generation.
