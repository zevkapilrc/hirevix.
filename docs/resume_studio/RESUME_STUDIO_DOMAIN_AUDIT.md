# HIREVIX RESUME STUDIO — COMPREHENSIVE DOMAIN & ARCHITECTURE AUDIT
## Technical Inspection, Gap Analysis & Production Upgrade Plan

**Project:** Hirevix AI Career Operating System  
**Module:** Resume Studio (Builder, Editor, Templates, Quality, AI, Preview & Export)  
**Audit Date:** November 2026  
**Auditor:** Antigravity Agent Mode  

---

## 1. Executive Audit Summary

The existing Hirevix platform possesses robust foundational codebases for resume parsing, 28-point ATS analysis, and template rendering. However, the current resume builder experience (`frontend/app/(app)/resume/builder/page.tsx` and `frontend/src/modules/builder/ResumeBuilderWorkspace.tsx`) operates largely as a localized three-column editor rather than a full-fledged, professional **Resume Studio**.

Key gaps identified include:
1. **Desktop Workspace Ergonomics**: The left panel currently mixes section listing and form fields in a single scrollable container, leaving the live preview somewhat compressed and lacking expandable/collapsible split views.
2. **14 Canonical Sections**: While personal info, summary, experience, education, skills, projects, and certifications exist, other essential sections (internships, achievements, publications, volunteering, languages, and custom sections) require structured schema representation, validation, and drag-and-drop / keyboard reordering.
3. **Template Switching Safety**: While templates can be selected, switching templates must strictly preserve all user content, map fields, maintain hidden sections, and validate unsupported properties without data loss.
4. **AI Resume Assistant & Factual Integrity**: AI writing assistance requires an explicit user review loop (Accept, Edit, Reject) and a zero-hallucination constraint that prevents fabricated metrics, fake companies, or invented credentials.
5. **Resume Quality Assistant**: Quality checks (spelling, repeated verbs, inconsistent date formats, broken URLs, empty sections) must be distinctly separated from the existing deterministic 28-point ATS scoring engine.
6. **Multiple Resume Versions**: Candidates need the ability to maintain independent resume versions (e.g. "Senior Full Stack", "AI Systems Engineer", "General Tech Lead") with separate local and cloud persistence.
7. **Mobile Ergonomics**: On viewports `< 768px`, the desktop three-column layout must transition cleanly into three dedicated mobile modes: **Edit**, **Preview**, and **Customize**, with an accessible bottom navigation bar and zero horizontal page overflow.

---

## 2. Inventory of Existing Code Assets

### 2.1 Frontend Builder Modules (`frontend/src/modules/builder/`)
- `ResumeBuilderWorkspace.tsx`: Top application bar, left editor panel, center live A4 canvas, and right AI copilot.
- `useAutosave.ts`: Debounced local storage autosave hook (`hirevix_resume_builder_data_v4`).
- `useResumeHistory.ts`: Stack-based undo/redo manager tracking `resumeData`, `templateId`, `themeId`, `font`, `spacing`, and `sectionOrder`.
- `atsEvaluation.ts`: Client-side ATS rubric breakdown evaluating contact, summary, experience, skills, and formatting.
- `components/sections/`: Individual editors for personal info, summary, experience, education, skills, projects, certifications, achievements, languages, volunteer, publications, and custom sections.
- `components/TopApplicationBar.tsx`: Document title editing, undo/redo buttons, export actions, and mobile mode toggle.
- `components/CenterCanvas.tsx`: Scaled A4 canvas with zoom controls (50% to 150%) and page break indicators.
- `components/RightAIPanel.tsx`: Action verb library, live ATS checklist, and job keyword matcher.

### 2.2 Template Engine (`frontend/src/modules/templates/`)
- `registry/template-registry.ts`: Registry containing 15 data-driven templates (e.g. `double-column`, `ivy-league`, `elegant`, `crest`, `classic-ats`, `modern-pro`).
- `types/template-types.ts`: Canonical `ResumeData` data model, `PersonalInfo`, `WorkExperience`, `Education`, `SkillCategoryMap`, `ProjectItem`, `CertificationItem`, `AchievementItem`, `TemplateFont`, `TemplateSpacing`, and `SectionId`.
- `store/useTemplateEngineStore.ts`: Zustand store managing active `resumeData`, `templateId`, `themeId`, `font`, `spacing`, and `sectionOrder`.
- `components/ResumeTemplateRenderer.tsx`: Core template renderer mapping `templateId` to React template implementations.

### 2.3 Backend API Routes (`backend/app/routes/v1/resume.py`)
- `POST /upload`: Uploads and parses resume files up to 15MB.
- `POST /analyze`: Executes deterministic 28-point ATS evaluation with scoring.
- `GET /my-resumes`: Lists authenticated user's uploaded and created resumes.
- `GET /analysis/{analysis_id}`: Retrieves complete ATS report, checks, and recommendations.
- `POST /rewrite`: AI STAR bullet rewrite endpoint using grounded context.
- `GET /{resume_id}/versions`: Version tree tracking for user resumes.
- `DELETE /{resume_id}`: Deletes resume record and associated versions.

---

## 3. Gap Analysis & Proposed Solutions

| Domain Area | Current State | Defect / Limitation | Proposed Resume Studio Solution |
| :--- | :--- | :--- | :--- |
| **Workspace Layout** | Single combined left editor panel + center canvas + right copilot. | Left editor gets overcrowded; hard to navigate between 14 sections quickly. | Dedicated Section Navigation rail on left, Active Section Editor in center-left, Live Document Preview on right (with collapse/expand). |
| **Section Reordering** | Basic move up/down buttons in settings. | No drag-and-drop reordering; hidden sections could get lost. | Full drag-and-drop reordering on desktop with keyboard-accessible move controls; hidden sections preserved in data model. |
| **Mobile UX** | Mobile tabs exist but editor feels like a desktop form. | Difficult thumb navigation; canvas requires cumbersome pinching. | Distinct Mobile Edit, Preview, and Customize modes with sticky bottom action bar and responsive touch targets (>= 44px). |
| **AI Writing Workflow** | Direct rewrite modal replaces text immediately. | Risk of accidental overwrites; no side-by-side alternative comparison. | Context-aware AI Assistant with **Accept**, **Edit**, and **Reject** review workflow; strict anti-hallucination constraints. |
| **Quality Assistant** | Mixed with ATS scoring rubric. | Confuses candidate between syntax/grammar quality and 28-point ATS scanner rules. | Separate **Resume Quality Assistant** auditing missing contact details, inconsistent dates, repeated words, and broken links. |
| **Multiple Versions** | Backend supports versions, but frontend builder lacks a version switcher. | Candidates cannot easily fork a resume into "Senior AI Engineer" vs "Staff Engineer". | Comprehensive Version Manager: Duplicate, rename, edit independently, track modification dates, and switch active version. |
| **PDF Export Fidelity** | Uses `window.print()` with `@page { size: A4 }`. | Letter format not explicitly toggleable; potential margin clipping on some browser print drivers. | Dual-format export engine supporting both **A4** (210×297mm) and **US Letter** (8.5×11in) with exact pixel-matching preview. |

---

## 4. Preservation Architecture

To ensure strict stability and zero regression:
1. **ATS Integrity**: The existing 28-point ATS scoring engine (`backend/app/services/` and `frontend/src/modules/resume-ai/`) will remain completely untouched.
2. **Data Model Compatibility**: The canonical `ResumeData` interface in `template-types.ts` is preserved and extended without breaking existing templates.
3. **Authentication & User Isolation**: All persistence operations will enforce `userId` checks against Firebase Auth / backend session tokens.
