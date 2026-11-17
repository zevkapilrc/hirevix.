# HIREVIX — COMPLETE PRODUCT-WIDE UI/UX IMPLEMENTATION ROADMAP
## Master Architectural & Phased Execution Plan Across All 190 Discovered Routes

> **Platform**: HIREVIX — AI Career Operating System (`CareerIQ-v3`)  
> **Architecture**: Next.js 14.1 App Router, React 18.2, TypeScript 5.3, Tailwind CSS 3.4, FastAPI Backend  
> **Design Philosophy**: Stripe Structural Density + Linear Typographic Precision + Enhancv Document Polish + Hirevix Royal Purple (`#6941F5`), Deep Canvas (`#120D2B`), Soft Lavender (`#FAF8FF`), and 1px Hairlines (`#E7E3F5`)  
> **Scope**: 100% of all 190 Next.js App Router routes across 13 Sequential Execution Phases

---

## 1. EXECUTIVE SUMMARY & ARCHITECTURAL FOUNDATION

Hirevix connects the candidate lifecycle into a unified career operating system:
1. **Understand Position**: 28-point deterministic ATS diagnostic analysis (`/resume/analyzer`, `/resume/report/[id]`).
2. **Build Proof**: Live A4 resume studio with calibrated margins, section budgeting, and instant vector export (`/resume/builder`).
3. **Target Opportunities**: Job-specific tailoring diff highlighting matched and missing role competencies (`/resume/tailor`, `/job-tailoring`).
4. **Model Trajectory**: Career Explorer, sequential milestone roadmap, Career Twin simulation, and Proof of Skill Passport (`/career/*`).
5. **Practice Hiring Loops**: Searchable 150+ question bank and timed audio/speech mock studio (`/interview/*`).
6. **Manage Pipeline**: Real-time job opportunity search and interactive 6-stage drag-and-drop Kanban tracker (`/jobs/*`).
7. **Acquire Capabilities**: Curated courses, structured career tracks, and verified skill badges (`/learning/*`).
8. **Manage Account**: User profile, settings, notification center, and transparent ₹99 Starter / ₹199 Pro UPI billing (`/profile`, `/billing`).
9. **Govern & Scale**: Administrator control plane and enterprise/university placement suites (`/admin/*`, `/enterprise/*`).

---

## 2. THE 13 MASTER IMPLEMENTATION PHASES

```
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 1: Design Tokens, Primitives & Typography Foundation             │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 2: Global Application Shell, Navigation & Contextual Menus       │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 3: Public Marketing Pages, Landing & Editorial Features (21)     │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 4: Authentication, Security & Candidate Onboarding (8)           │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 5: Core Resume & Document Studio Ecosystem (16)                  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 6: Career Intelligence, Twin, Roadmap & Skill Passport (18)      │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 7: Interview Arena, Question Bank & Mock Studio (21)             │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 8: Jobs Discovery, Saved Opportunities & Kanban Pipeline (11)    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 9: Learning Hub, Curated Tracks & Coursework Catalog (7)         │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 10: Professional Career Tools, Utilities & Templates (21)        │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 11: Candidate Dashboard, Profile, Notifications & Billing (10)   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 12: Admin Control Plane, Enterprise Portal & System Routes (57)  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ PHASE 13: Product-Wide QA, Zero-Overflow Verification & Production Gate │
└────────────────────────────────────────────────────────────────────────┘
```

---

### PHASE 1 — DESIGN FOUNDATION & SHARED PRIMITIVES
- **Scope**: Canonical design tokens in `frontend/src/styles/tokens.css` and `tailwind.config.ts`.
- **Tokens**:
  - Primary Violet: `#6941F5`, `#5A32E8` (Hover), `#5427D9` (Deep Accent)
  - Dark Canvas / Headings: `#120D2B` (Canvas), `#17143F` (Headings), `#171827` (Body Text)
  - Secondary & Muted: `#51607A`, `#696B7A`
  - Lavender Surfaces: `#FAF8FF` (Base Canvas), `#F0ECFF` (Badges/Tints), `#E9E2FF` / `#E7E3F5` (1px Hairlines)
  - Status Semantics: `#10B981` (Success), `#F59E0B` (Warning/Missing), `#DC2626` (Critical), `#3B82F6` (Info)
- **Shared Primitives**:
  - Buttons (`btn-sheen`, primary, secondary, ghost, icon-only)
  - Inputs & Textareas (focus ring, label, error state, helper text)
  - Cards & Surfaces (`Surface`, `Card`, `SpotlightCard`)
  - Badges, Tags & Chips (`Tag`, `Badge`, `ScoreRing`, `ReadinessRing`)
  - Modals & Drawers (accessible ESC/backdrop, focus trap, smooth entrance)
  - Data Tables (row hover, column alignment, sticky headers, responsive horizontal scroll)
  - Loaders (`LatticeLoader`, skeleton pulses)

### PHASE 2 — GLOBAL APPLICATION SHELL & NAVIGATION
- **Scope**:
  - `frontend/src/navigation/components/MarketingNavbar.tsx`: Master 8-pillar navbar (Home, Resume, Templates, Career, Interview, Jobs, Learning, Tools) with rich mega-menu preview panels and Command Palette (`⌘K`).
  - `frontend/src/navigation/components/MobileAccordion.tsx`: Touch-friendly accordion drawer with $\ge$44px touch targets.
  - `frontend/src/components/layout/HirevixAppShell.tsx`: Authenticated top-bar shell, profile avatar dropdown, real-time notification indicator, persistent Next Best Action bar, and 5-item mobile bottom navigation.
  - `frontend/src/components/layout/HirevixFooter.tsx`: Universal 5-column master footer with deep `#120D2B` ink canvas, noise grain overlay, real newsletter form, and candidate privacy commitments.

### PHASE 3 — PUBLIC MARKETING & EDITORIAL PAGES (21 ROUTES)
- `/`: Editorial split landing page, Cormorant Garamond serif italic typography, dual CTAs, live ATS violet scan demo, Career Twin node graph, transparent pricing, noise grain.
- `/about`: Company engineering principles, zero-data-brokerage pledge, founding mission statement.
- `/pricing`: Transparent candidate pricing: Free ($0) vs Starter ($99) vs Pro ($199) with annual/monthly toggle, UPI QR modal, and zero fake discounts.
- `/resources`: Guides, ATS format manuals, interview preparation frameworks.
- `/features`: Interactive 8-pillar feature matrix.
- `/features/resume-intelligence`, `/features/career-roadmap`, `/features/interview-arena`, `/features/job-center`, `/features/learning-path`, `/features/career-analytics`, `/features/reports`, `/features/skill-dna`, `/features/skill-gap`, `/features/[slug]`: In-depth interactive feature landing pages.
- `/organizations`, `/organizations/enterprises`, `/organizations/universities`: Institutional partner overview.
- `/global-jobs`: Global candidate opportunities directory.
- `/passport/[slug]`: Public verifiable candidate skill passport.
- `/contact`: Dedicated support and inquiry channel.

### PHASE 4 — AUTHENTICATION & CANDIDATE ONBOARDING (8 ROUTES)
- `/login`: Clean split-screen authentication with email/password and Google OAuth.
- `/signup`: Transparent registration with password strength meter and terms agreement.
- `/forgot-password`: Self-service password recovery with email dispatch and cooldown timer.
- `/reset-password`: OOB verification code and password confirmation matching.
- `/onboarding`: 4-step progressive onboarding (Career Goal $\rightarrow$ Target Role $\rightarrow$ Core Skills $\rightarrow$ Resume Upload).
- `/career-onboarding`: Specialized career goal onboarding wizard.
- `/verify`: Email verification confirmation status.
- `/user/login`: Canonical user login alias wrapper.

### PHASE 5 — CORE RESUME & DOCUMENT STUDIO (16 ROUTES)
- `/resume`: Master resume studio hub with direct jump to builder, analyzer, or tailoring.
- `/resume/builder`: Live A4 document editor with 15 verified ATS templates, drag-reorder sections, live undo/redo history (`Ctrl+Z`, `Ctrl+Shift+Z`), autosave indicator with pulse dot, and mobile editor/preview tab toggle.
- `/resume/analyzer`, `/resume/analyze`, `/free-ats-checker`: PDF/DOCX file dropzone with 28-point checklist guidance and live parsing telemetry.
- `/resume/report/[analysisId]`: Full 28-point diagnostic report with circular score ring, recruiter verdict, line-by-line review cards, and STAR bullet quantification.
- `/resume/my-resumes`: Candidate document management library with duplicate, rename, PDF download, and delete confirmation.
- `/resume/tailoring`, `/resume/tailor`: Job-specific tailoring workspace with matched vs missing keyword diffs.
- `/resume/templates`: Template discovery catalog with real A4 layout previews.
- `/resume/create`, `/resume/customize`: Custom resume generation and style configuration.
- `/ats-lab`: Advanced heuristic ATS diagnostic sandbox.
- `/resume-ai`, `/resume-intelligence`: Canonical redirects and backward-compatible wrappers.

### PHASE 6 — CAREER INTELLIGENCE, TWIN & ROADMAP (18 ROUTES)
- `/career`: Master career workspace hub.
- `/career/explorer`: 16+ verified industry role catalog with realistic CTC salaries, required competencies, and role inspection modal.
- `/career/roadmap`: Sequential career progression milestones with learning links, capstone project deliverables, and interactive checkboxes.
- `/career/twin`: Career simulation modeling verified skills against recruiter qualification bars with weighted readiness rings.
- `/career/skill-passport`: Digital credential portfolio distinguishing verified proofs from declared skills.
- `/career/missions`, `/career-intelligence/missions`: Adaptive career sprints designed to remediate identified skill gaps.
- `/career/growth-path`, `/career/radar`, `/career/skill-gap`: Specialized sub-views into career growth.
- `/career-dna`, `/career-insights`, `/career-radar`, `/career-path`, `/career-intelligence/*`: Canonical intelligence routing and deep-links.

### PHASE 7 — INTERVIEW ARENA, QUESTION BANK & MOCK STUDIO (21 ROUTES)
- `/interview`: Central interview preparation dashboard with weak-area diagnostics and recent mock performance history.
- `/interview/questions`: Searchable library of 150+ behavioral, technical, and situational interview questions with STAR answer guidelines.
- `/interview/mock`: Immersive mock interview studio with audio recording, timer controls, question progression, and senior rubric evaluation.
- `/interview/behavioral`, `/interview/technical`, `/interview/coding`, `/interview/system-design`, `/interview/hr`: Specialized track simulations.
- `/interview/prep`, `/interview-prep`: Contextual interview preparation workspace.
- `/interview/live`: Real-time mock session runner.
- `/interview/report`, `/interview/report/[sessionId]`: Question-by-question candidate performance assessment.
- `/interview/analytics`, `/interview/history`, `/interview/coach`: Longitudinal performance tracking and history.
- `/interview/quiz`, `/interview/job`, `/interview/job/[jobId]`, `/interview/resume`: Contextual mock rounds.

### PHASE 8 — JOBS, OPPORTUNITY SEARCH & KANBAN TRACKER (11 ROUTES)
- `/jobs`: Real-time job opportunity discovery with natural language location and role filtering.
- `/jobs/tracker`, `/application-tracker`: 6-stage drag-and-drop Kanban tracking board with touch-friendly stage dropdowns on mobile.
- `/jobs/saved`, `/saved-jobs`: Candidate bookmarked jobs with application deadline chips.
- `/jobs/applications`: Tabular application history with resume used and status badges.
- `/jobs/[jobId]`: Individual job opportunity detail view with candidate match percentage.
- `/job-center`, `/job-match`, `/job-matches`, `/job-tailoring`: Job matching and tailoring wrappers.

### PHASE 9 — CURATED LEARNING ECOSYSTEM (7 ROUTES)
- `/learning`: Master learning directory routing between courses, tracks, and candidate progress.
- `/learning/courses`: Curated catalog of verified external courses (MIT, Stanford, DeepLearning.AI, Coursera) with free/paid indicators.
- `/learning/paths`: Structured learning curriculums mapped to specific career targets.
- `/learning/categories`: Domain taxonomies (AI, Full-Stack, Cloud, DevOps, System Design).
- `/learning/my-learning`: Enrolled tracks, completed modules, and saved learning resources.
- `/learning-hub`, `/learning-roadmap`: Learning hub aliases.

### PHASE 10 — TOOLS, UTILITIES & TEMPLATES (21 ROUTES)
- `/tools`: Central catalog of 6 categorized tool suites with input $\rightarrow$ output metadata.
- `/tools/resume`, `/tools/writing`, `/tools/career`, `/tools/career-path`, `/tools/interview`, `/tools/job`, `/tools/jobs`, `/tools/job-search`, `/tools/jd-analyzer`, `/tools/learning`, `/tools/linkedin-summary`, `/tools/skill-gap`: Specialized micro-tools.
- `/templates`: Editorial templates discovery hub.
- `/templates/resume`: A4 resume template showcase.
- `/templates/cover-letter`: Aligned cover letter templates.
- `/templates/job-description`: Recruiter-tested job description models.
- `/templates/job-applications`, `/templates/professional-branding`, `/templates/professional-summary`, `/templates/[templateId]`: Specialized document templates.
- `/document-studio`, `/portfolio`, `/professional-branding`, `/salary`, `/salary-predictor`, `/skill-dna`: Additional document and career utilities.

### PHASE 11 — DASHBOARD, PROFILE, SETTINGS & BILLING (10 ROUTES)
- `/dashboard`: Unified mission control with real candidate progress, Next Best Action recommendation, and recent activity.
- `/profile`: Comprehensive candidate profile with education, experience, verified skills, and target goals.
- `/settings`: Account settings, authentication provider security, and privacy data export.
- `/notifications`: Real-time notification center with unread count and category filters.
- `/subscription`, `/billing`, `/dashboard/payments`: Transparent server-side billing with canonical ₹99 Starter / ₹199 Pro plans, UPI QR modal, and UTR validation.
- `/preferences`: Candidate workspace preferences and email notifications.
- `/usage`: Telemetry on monthly scans, builder exports, and mock interview sessions.
- `/home`: Authenticated home alias.

### PHASE 12 — ADMIN CONTROL PLANE, ENTERPRISE & SYSTEM (57 ROUTES)
- `/admin`: Master administrator control plane with KPI telemetry and audit logs.
- `/admin/payments`, `/admin/upi-verification`: UPI transaction review and activation console.
- `/admin/users`, `/admin/resumes`, `/admin/careers`, `/admin/jobs`, `/admin/ai`, `/admin/analytics`, `/admin/notifications`, `/admin/organizations`, `/admin/security`, `/admin/settings`, `/admin/subscriptions`, `/admin/support`, `/admin/system-health`, `/admin/login`: Complete admin sub-modules.
- `/enterprise`: University and enterprise campus recruitment dashboard.
- `/enterprise/careers`, `/enterprise/talent`, `/enterprise/opportunities`, `/enterprise/people`, `/enterprise/teams`, `/enterprise/reports`, `/enterprise/billing`, `/enterprise/integrations`, `/enterprise/settings`, `/enterprise/login`: Enterprise sub-modules.
- `/privacy`, `/terms`, `/refund`: Verified legal documents with candidate-isolated data policies.
- `/maintenance`: Scheduled maintenance notice.
- `/not-found`: Custom 404 error page.
- `/offline`: PWA offline connectivity fallback.
- Technical specimens: `/design-system`, `/typography-specimen`, `/design/signals`, `/render-template`, `/supabase-test`, `/cts-landing`, `/test-navigation-1`.

### PHASE 13 — PRODUCT-WIDE QA, ZERO-OVERFLOW VERIFICATION & ACCEPTANCE
- 100% automated test pass rate across all 37 test suites (`npm test`).
- 0px horizontal overflow across all tested routes at 360px and 390px mobile viewports.
- Clean Next.js production build (`npm run build`) with zero compile errors across all 196 static and dynamic endpoints.
- Visual inspection passing all Linear/Stripe/Enhancv design criteria.

