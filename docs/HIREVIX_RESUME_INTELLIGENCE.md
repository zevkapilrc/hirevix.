# HIREVIX — Resume Intelligence & Deterministic ATS Architecture (`HIREVIX_RESUME_INTELLIGENCE.md`)

## 1. Complete Document Extraction Pipeline

- **Full-Document Multi-Page Preservation:** `resume_parser.py` and `triple_parser.py` parse PDF, DOCX, image/scanned OCR, and plain text without hardcoded `bullet_count` or `page_count` zeros, preserving Education, Certifications, Projects, Experience, Achievements, and Skills across multi-page documents.
- **Zero Silent Truncation in AI Reasoning:** `MultiStageOrchestrator.full_analysis` (`backend/app/services/orchestrator.py`) passes full text up to 14,000 characters and preserves structured section summaries (`[SUMMARY]`, `[EXPERIENCE]`, `[PROJECTS]`, `[SKILLS]`, `[EDUCATION]`, `[CERTIFICATIONS]`) rather than truncating multi-page resumes at 8,000 characters.

## 2. Deterministic 28-Check / 5-Pillar ATS Rubric (`ats_engine.py`)

| Pillar | Max Points | Deterministic Scope |
|---|---:|---|
| Parsability & Contact | 22.0 | Name, email, phone, location, links, fonts, headers, bullets, clean glyphs |
| Keywords & Taxonomy | 27.0 | Verified concrete skills (filtering buzzword fluff), industry taxonomy, skills-in-context proof, JD alignment |
| Structure & Completeness | 18.0 | Experience, Education, Projects, Certifications, Page balance, Chronology |
| Quantification & Impact | 18.0 | `%`, `$`, `x`, and verified operational scale counts |
| Readability & Action Verbs | 15.0 | Summary, power verbs, active voice, bullet length, buzzword elimination, third-person tone, word density |

- **Cross-Tool Benchmark Alignment:** Continuously verified against the 18-resume competitor benchmark (`Enhancv`, `Jobscan`, `ResumeWorded`) in `cross_tool_calibration.py` (`regressions_count == 0`, average delta ~5.4 pts).

## 3. Requirement-by-Requirement Job Description Audit (`job_match_engine.evaluate_jd_requirements`)

Every JD vs Resume comparison separates:
- **`matched_requirements`:** Mandatory (`2x` weight) and Preferred (`1x` weight) requirements backed by explicit textual proof in work history/projects.
- **`partial_requirements`:** Terms listed in the Skills block without demonstrated project/work usage.
- **`missing_requirements`:** Requirements omitted from the resume (never silently inferred).
- **`score_limitations`:** Transparent notice clarifying that deterministic rubric matching does not emulate proprietary employer ATS ranking engines.
