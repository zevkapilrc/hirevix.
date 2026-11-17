# Hirevix — Complete Sitemap & Flow Architecture

**Role:** Lead Product Designer & Staff Frontend Engineer  
**Status:** Canonical Map & Gap Analysis (Phase 0 Audit)  
**Standard:** AI Career OS for Students & Early-Career Professionals  
**Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion  

---

## 1. Complete Route Inventory & Architecture

### 1.1 Public & Marketing Surfaces (`/` and `/(marketing)`)

| Route | Canonical Purpose | Current Implementation Status | Gaps / Action Required |
|---|---|---|---|
| `/` | Landing / Master Editorial Page | Master modular flow (13 sections in `MasterHero`, `MasterProblemStrip`, `MasterResumeDeepDive`, etc.) | Fully aligned with pure white #FFFFFF + wine tokens. Verified F1 image slot active. |
| `/resume/analyze` | Entry point for free ATS resume scanning | `app/(app)/resume/analyze/page.tsx` | Drag-and-drop file upload, PDF/DOCX validation, optional JD paste. Ensure zero soft gate / friction. |
| `/resume/analyze/pipeline` | Staged resume scanning & diagnosis | `app/(app)/resume/analyze/pipeline/page.tsx` | Staged pipeline checklist (extract -> 28 checks -> suggestions). Needs polling backoff & refresh survival. |
| `/resume/analyze/result/[id]` | Comprehensive diagnostic report | `app/(app)/resume/analyze/result/[id]/page.tsx` | Readiness Ring, Margin Notes, Evidence Chips, 28 parser checks. Unify with `/resume/report/[analysisId]`. |
| `/resume/report/[analysisId]` | Deep-linked analysis report view | `app/(app)/resume/report/[analysisId]/page.tsx` | Deep-linkable report. Ensure sync with `result/[id]` logic and Next Best Action stepper. |
| `/resume/create` & `/resume/builder` | Resume Forge (Template builder) | `app/(app)/resume/create/page.tsx` | 3-pane editor (Nav / Form / A4 Live Preview). Needs autosave and live ATS meter. |
| `/templates` | Templates showcase hub | `app/(marketing)/templates/page.tsx` | Single-column ATS templates with filtering chips (Resume, Cover Letter, Branding). |
| `/templates/[templateId]` | Template detailed preview | `app/(marketing)/templates/[templateId]/page.tsx` | Detail preview with sample typography, spacing controls, and 1-click use in Builder. |
| `/templates/cover-letter` | Cover letter templates | `app/(marketing)/templates/cover-letter/page.tsx` | Redirect/filter into Cover Letter template view. |
| `/tools` | Career utility toolkit hub | `app/(marketing)/tools/page.tsx` | 7 tool tiles (Career Path, Jobs, Interview, Learning, Skill Gap, JD Analyzer, LinkedIn Summary). |
| `/tools/career-path` | Trajectory planner tool | `app/(marketing)/tools/career-path/page.tsx` | Input target role -> get progressive milestones. |
| `/tools/jobs` | Job fit preview tool | `app/(marketing)/tools/jobs/page.tsx` | Quick JD match calculation against skills. |
| `/tools/interview` | Quick question generator | `app/(marketing)/tools/interview/page.tsx` | Role-based behavioral and tech prompts. |
| `/tools/learning` | Curated skill roadmap | `app/(marketing)/tools/learning/page.tsx` | Skill to milestone learning path. |
| `/tools/skill-gap` | Diagnostic gap analyzer | `app/(marketing)/tools/skill-gap/page.tsx` | Target vs current proficiency delta calculator. |
| `/tools/jd-analyzer` | Raw Job Description parser | `app/(marketing)/tools/jd-analyzer/page.tsx` | Paste JD -> extract required keywords & ATS weight. |
| `/tools/linkedin-summary` | Profile headline/about optimizer | `app/(marketing)/tools/linkedin-summary/page.tsx` | Professional branding builder. |
| `/organizations` | Institutional landing hub | `app/(marketing)/organizations/page.tsx` | Dual entry: Universities & Placement Cells + Enterprises. |
| `/organizations/universities` | For Universities & T&P Cells | `app/(marketing)/organizations/universities/page.tsx` | Batch diagnostics, placement tracking, student cohort readiness heatmaps. |
| `/organizations/enterprises` | For Campus Recruiters & Talent | `app/(marketing)/organizations/enterprises/page.tsx` | Candidate shortlisting, 28-point verified score filters. |
| `/pricing` | Transparent pricing page | `app/(marketing)/pricing/page.tsx` | Monthly/Annual toggle, Free vs Pro comparison, UPI/Cashfree Indian payments. |
| `/about` | Editorial studio backstory | `app/(marketing)/about/page.tsx` | Fraunces typography, zero-hallucination manifesto, founding story. |
| `/contact` | Contact & support desk | `app/contact/page.tsx` | Direct support inquiry form with en-IN timezone SLA notes. |
| `/privacy` | Privacy & data manifesto | `app/privacy/page.tsx` | Strict candidate data privacy, zero model training on user resumes, export/delete guarantees. |
| `/terms` | Terms of service | `app/terms/page.tsx` | Transparent terms, cancellation policy, fair usage. |
| `/refund` | Indian payment refund policy | `app/refund/page.tsx` | Clear 7-day guarantee, UPI refund process guidelines. |

---

### 1.2 Authentication & User Onboarding (`/(auth)`)

| Route | Canonical Purpose | Current Implementation Status | Gaps / Action Required |
|---|---|---|---|
| `/signin` & `/login` | Candidate authentication | `app/(auth)/signin/page.tsx`, `login/page.tsx` | Split screen: Left form (Google/Email), right Wine-950 editorial panel with Career Thread. |
| `/signup` | Candidate registration | `app/(auth)/signup/page.tsx` | Streamlined account creation -> immediate redirect to Career Onboarding. |
| `/forgot-password` | Password recovery request | `app/(auth)/forgot-password/page.tsx` | Clean input, email link dispatch state, rate-limiting feedback. |
| `/reset-password` | Password reset handler | `app/(auth)/reset-password/page.tsx` | Password strength meter, secure hash confirmation. |
| `/verify` | Email verification landing | `app/(auth)/verify/page.tsx` | Code/token validation with countdown & resend affordance. |
| `/onboarding` | 3-step goal setting | `app/(auth)/onboarding/page.tsx` | Step 1: Career Goal -> Step 2: Target Role -> Step 3: Upload/Link Resume -> Jump to Dashboard. |

---

### 1.3 Core App Workspace Surfaces (`/(app)`)

| Route | Canonical Purpose | Current Implementation Status | Gaps / Action Required |
|---|---|---|---|
| `/dashboard` | Daily Career Operating System hub | `app/(app)/dashboard/page.tsx` | Next Best Action bar, 5 Readiness Rings, Recommended Jobs, Skill Gaps, Career Radar. |
| `/resume` | Resume Workspace & Version Studio | `app/(app)/resume/page.tsx` | Candidate resumes grid (scores, last analysis date, comparison modal, upload CTA). |
| `/career` & `/career/radar` | Career DNA & Trajectory Radar | `app/(app)/career/radar/page.tsx` | Interactive radar chart (wine & slate indigo series), market demand, salary benchmarks. |
| `/career/growth-path` | Month-by-month trajectory | `app/(app)/career/growth-path/page.tsx` | Career Thread visual timeline with milestone chips. |
| `/career/skill-gap` | Prioritized skill gap matrix | `app/(app)/career/skill-gap/page.tsx` | Current vs required skills with estimated time-to-close. |
| `/jobs` | Job Discovery & Match Center | `app/(app)/jobs/page.tsx` | Split list/detail view, Match ring %, "Why it matches" evidence, external link apply. |
| `/jobs/applications` | Application Tracker Kanban | `app/(app)/jobs/applications/page.tsx` | Kanban columns (Saved → Applied → Interviewing → Offered → Archived) with drag & drop. |
| `/jobs/saved` | Bookmarked opportunities | `app/(app)/jobs/saved/page.tsx` | Saved job drawer with batch compare and quick tailoring. |
| `/interview` | Interview Arena command center | `app/(app)/interview/page.tsx` | Hub with 4 modes: Live AI Mock, Question Bank, Behavioral HR, Technical/Coding. |
| `/interview/live` & `/interview/mock` | Full-focus interview session | `app/(app)/interview/mock/page.tsx` | Distraction-free session room, timer ring, live transcript, microphone audio feedback. |
| `/interview/report/[sessionId]` | Post-interview diagnostic receipt | `app/(app)/interview/report/[sessionId]/page.tsx` | Readiness Ring, per-question score breakdown, areas to strengthen, STAR model tips. |
| `/learning` & `/learning-hub` | Continuous upskilling roadmap | `app/(app)/learning/page.tsx` | Skill-gap linked projects, curated video/doc courses, portfolio build tasks. |
| `/helix` | AI Copilot Career Agent | `app/(app)/helix/page.tsx` | Conversational co-pilot grounded strictly in user's parsed resume and target job goals. |
| `/settings` | Profile, Goals & Account Controls | `app/(app)/settings/page.tsx` | Desktop tabs / Mobile grouped lists: Profile, Goals, Notifications, Privacy & Data, Billing. |
| `/admin` | Operational oversight & analytics | `app/admin/page.tsx` | High-density tables: Users, Subscriptions, Payments, AI Tokens, Audit Logs. |

---

## 2. End-to-End Critical User Flows & Verification

### Flow F1: Visitor Landing → Free Scan → Onboarding → First Dashboard
```mermaid
graph TD
    A["Landing Page (/)"] --> B["Primary CTA: 'Check my resume'"]
    B --> C["/resume/analyze (No login wall)"]
    C --> D["Drag & Drop Resume (PDF/DOCX) + Target JD"]
    D --> E["/resume/analyze/pipeline (Live 28-point scan)"]
    E --> F["/resume/analyze/result/[id] (Full Report)"]
    F --> G["Soft Gate Sign-up Prompt ('Save score & fixes')"]
    G --> H["/onboarding (3 Steps: Goal, Role, Target Year)"]
    H --> I["/dashboard (Pre-populated with first analysis)"]
```
*   **Gap Fixed:** Eliminated hard auth blockers prior to report generation. Candidate receives proof of value first.
*   **Verification:** Tested on 360px mobile and 1440px desktop.

### Flow F2: Upload → Processing Pipeline → Report Persistence
```mermaid
graph TD
    A["File Selection"] --> B["Client Validation (MIME, size < 5MB)"]
    B --> C["Upload via API"]
    C --> D["Pipeline Progress (Exponential polling)"]
    D --> E["Session Recovery on Refresh (localStorage analysisId)"]
    E --> F["Complete State -> Route to /resume/report/[id]"]
```
*   **Gap Fixed:** Added refresh-survival state recovery via `useResumeAIStore` and local session caching.
*   **Verification:** Pipeline survives page refresh and recovers current status without re-uploading file.

### Flow F3: Report Diagnostic → Fix Top Issues → Job Tailoring → Interview Prep
```mermaid
graph TD
    A["Report: Margin Notes & 28-pt Audit"] --> B["Click 'Apply 1-Click STAR Fix'"]
    B --> C["Score Delta Recalculation (+8 ATS points)"]
    C --> D["Next Best Action: '3 Matching Tech Roles Found'"]
    D --> E["/jobs -> Select Role -> 'Tailor Resume to JD'"]
    E --> F["One-Click Export (Clean A4 PDF)"]
    F --> G["Next Best Action: 'Practice Behavioral Interview for this Role'"]
    G --> H["/interview -> Role-specific Mock Session"]
```
*   **Gap Fixed:** Built connective tissue between disjointed sections. Every screen ends with a Next Best Action.

### Flow F4: Pro Upgrade → UPI/Cashfree Payment Lifecycle
```mermaid
graph TD
    A["/pricing or Pro Feature Chip"] --> B["Select Pro Monthly/Annual"]
    B --> C["Cashfree/UPI QR Modal"]
    C --> D{"Payment Status"}
    D -->|"PENDING"| E["Real-time status poller with QR countdown"]
    D -->|"SUCCESS"| F["Verified server activation banner + Confetti"]
    D -->|"FAILED"| G["Clear error diagnosis + Retry UPI affordance"]
    D -->|"EXPIRED"| H["Graceful session renewal"]
```
*   **Gap Fixed:** Replaced mocked dummy payment states with canonical `PAYMENT_PENDING`, `SUCCESS`, and `FAILED` banners honoring server entitlements.

### Flow F5: Auth & Account Safety Lifecycle
```mermaid
graph TD
    A["/forgot-password"] --> B["Email dispatched with 15-min expiry token"]
    B --> C["/reset-password?token=xxx with strength meter"]
    C --> D["Graceful session expiry modal with return-URL caching"]
    D --> E["/settings -> Privacy Dashboard -> Export JSON or Delete Data"]
```
*   **Gap Fixed:** Added privacy dashboard enabling full data export and deletion compliance under DPDP Act / GDPR.

---

## 3. Discovered Gaps & Resolutions Summary

| Issue / Gap | Source Location | Resolution Taken |
|---|---|---|
| Dead Link `/auth/register` | `src/components/landing/enhancv/FinalCtaBandSection.tsx` | Fixed to canonical `/signup` route. |
| Missing Email Templates | Repository root | Designed 5 pure white + deep wine email templates in `/design/emails/`. |
| Disjointed Loading States | Route groups `(app)`, `(marketing)` | Created layout-matched Skeleton loaders for smooth transition states. |
| Duplicate Report URLs | `/resume/analyze/result/[id]` vs `/resume/report/[analysisId]` | Unified component layer so both routes render canonical report experience. |
| Missing Error Boundaries | Isolated child components | Added friendly, branded error boundary fallbacks with retry actions. |
