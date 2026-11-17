# HIREVIX — PHASE 3 SPECIFICATION: ROUTE-BY-ROUTE REDESIGN SPECIFICATION

**Document Reference:** `HRVX-P3-05-ROUTE-SPEC`  
**Status:** Comprehensive Route-by-Route Redesign Blueprint  
**Date:** October 28, 2026  
**Auditor:** Principal Product Designer & Lead Systems Architect  
**Workspace:** `C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend`  

---

## 1. Inventory & Route Architecture Overview

Hirevix comprises exactly **160 physical `page.tsx` route files** in the Next.js App Router tree. To ensure zero omissions, every route is categorized into one of **16 discrete page families** established in Phase 1C.

---

## 2. Page-Family Specifications

### Family 01 — Core Marketing & Public Presence (8 Pages)
- **Routes:** `/` (Home), `/about`, `/contact`, `/privacy`, `/terms`, `/refund`, `/faq`, `/features`.
- **Target User:** Prospective candidates, engineering students, recruiters, and career switchers evaluating Hirevix.
- **Shell & Navigation:** `MarketingLayout` with sticky frosted navbar, mega-menus, and comprehensive footer.
- **Page Structure (Flagship Homepage `/`):**
  1. *Section 1 (Hero Viewport):* Split-hero layout. Left column: Sora bold headline (*"The AI Career Operating System That Gets You Hired"*), DM Sans subtitle, primary CTA (*"Scan Your Resume Free"*), secondary CTA (*"Explore Templates"*), social proof text (*"Trusted by 50,000+ candidates across India and globally"*). Right column: Interactive floating ATS preview card showcasing a dynamic radial score dial (84/100) with animated pulse.
  2. *Section 2 (Hiring Partners & Trust Bar):* High-contrast monochrome logos of benchmark employers and campus drives.
  3. *Section 3 (Interactive ATS Teaser):* Drag-and-drop file dropzone accepting sample resumes to trigger instant demonstration parse.
  4. *Section 4 (Before/After Bullet Optimizer):* Interactive tabbed card showcasing weak bullet rewrites (*"Managed AWS servers"* -> *"Architected AWS infrastructure cutting latency by 35%"*).
  5. *Section 5 (4-Pillar Diagnostic Showcase):* Explaining the 28-point deterministic audit across Impact, ATS Integrity, Structure, and Skills.
  6. *Section 6 (Templates Carousel):* 4-column vector preview of ATS-approved single-column and modern templates with category filter pills.
  7. *Section 7 (Domestic Pricing Snapshot):* Clear comparison highlighting ₹99/mo domestic pricing vs $39/mo US alternatives.
  8. *Section 8 (Sitemap Footer):* Dense directory links, legal notices, and compliance badges.
- **Responsive Behavior:** Below 1024px, split hero stacks vertically. Below 768px, dropzone displays simplified tap-to-upload button.
- **Components to Retain/Adapt:** Retain `AtsScannerSimulator.tsx`, adapt `PricingCard.tsx`, replace inline wine tokens in `CareerCommandCenterHome.tsx`.
- **Acceptance Criteria:** LCP < 1.8s; zero layout shifts (CLS < 0.05); all interactive demos function with sample fallback data.

---

### Family 02 — Authentication & Account Gateways (7 Pages)
- **Routes:** `/login`, `/register`, `/auth/signin`, `/auth/signup`, `/auth/reset-password`, `/auth/verify-request`, `/auth/error`.
- **Target User:** Returning candidates, new registrants, and OAuth sign-in users.
- **Shell & Navigation:** `AuthShell` (clean, distraction-free centered card; no sidebar or mega-menu).
- **Structure:**
  - Card container: `max-w-md w-full mx-auto p-8 bg-white rounded-2xl shadow-xl border border-slate-200`.
  - Brand header with `HirevixEditorialLogo` and subtitle (*"Sign in to your Career Command Center"*).
  - 1-Click Social SSO: "Continue with Google" and "Continue with GitHub" high-contrast buttons.
  - Divider rule (*"Or continue with email"*).
  - Form Fields: Email input with validation icon + Password input with show/hide toggle.
  - Footer Links: "Forgot password?", "Don't have an account? Sign up".
- **Preserved Business Logic:** NextAuth session handling, Firebase auth bridge, redirect parameter preservation (`REDIRECT_KEY`).
- **Acceptance Criteria:** Accessible form validation with `aria-invalid` and `aria-describedby`; autofocus on email field; tab order logical.

---

### Family 03 — Core Dashboard & User Workspaces (8 Pages)
- **Routes:** `/dashboard`, `/profile`, `/settings`, `/account`, `/notifications`, `/workspace`, `/workspace/hub`, `/workspace/activity`.
- **Target User:** Authenticated candidate actively managing their job search and application assets.
- **Shell & Navigation:** `DashboardLayout` with collapsible left sidebar and top telemetry bar.
- **Structure (Flagship Dashboard `/dashboard`):**
  1. *Welcome & Readiness Banner:* Candidate greeting with overall Career Readiness Score ring (`ReadinessRing`) and Next Best Action pill (*"Your resume ATS score is 68. Fix 2 formatting issues to reach 85+"*).
  2. *Core Metrics Strip:* 4 telemetry cards: (a) Active Resume Score, (b) Tracked Applications (e.g. 12), (c) Interview Practice Readiness (78%), (d) Verified Skill Badges (3).
  3. *Main 2-Column Grid:*
     - Left (60%): Active documents card with 1-click "Edit in Builder" and "Run ATS Scan" actions; recent job match feed with match percentages.
     - Right (40%): Application pipeline summary mini-board; upcoming interview prep checklist; recommended skill missions.
- **Responsive Behavior:** Below 1024px, 2-column grid collapses to 1-column stack. Bottom nav mounts on mobile.
- **Acceptance Criteria:** Loads in <1.2s from cached local session; renders graceful skeleton loading cards during data fetch.

---

### Family 04 — Resume Analysis, ATS Diagnostic & Optimization (12 Pages)
- **Routes:** `/resume/analyze`, `/resume/report/[id]`, `/resume-ai`, `/ats-checker`, `/resume/fixer`, `/resume/report/demo`, `/resume/audit`, `/resume/scanner`, `/resume/match`, `/resume/report/share/[token]`, `/tools/ats-checker`, `/tools/jd-analyzer`.
- **Target User:** Candidate auditing their resume against ATS parsers or specific job descriptions.
- **Shell & Navigation:** `DashboardLayout` for reports; clean `PublicReportShell` for shared token links.
- **Structure (Flagship Diagnostic Report `/resume/report/[id]`):**
  1. *Report Header:* Resume title, file format badge (`PDF · Parsed in 2.8s`), overall score gauge (`AtsScoreMeter` / `ScoreDial`), and primary action button (*"Open in Builder to Auto-Fix"*).
  2. *The 4 Diagnostic Pillars (Accordions):*
     - **Pillar 1: ATS Integrity & Extraction (13 Checks):** File encoding, single-column reading order, contact completeness, OCR validation, margins, font compatibility.
     - **Pillar 2: Structure & Schema (5 Checks):** Standard section headers (Experience, Education, Skills), reverse chronological timeline, standardized dates.
     - **Pillar 3: Impact & Experience Metrics (5 Checks):** Quantifiable metrics, action verb openings, STAR phrasing, concise bullet length, absence of first-person pronouns.
     - **Pillar 4: Skills & Job Match Alignment (5 Checks):** Categorized technical skills, contextual project mentions, no subjective star ratings, cloud/containerization evidence.
  3. *Interactive Document Preview with `MarginNote` Gutters:*
     - Dual-column workspace: Center displays the parsed resume text. Right gutter displays interactive `MarginNote` cards anchored to flagged line numbers.
     - Clicking a `MarginNote` highlights the corresponding text on the resume and displays an AI-suggested rewrite with an "Accept Rewrite" button.
  4. *ATS X-Ray Mode Toggle:* Button in top bar that flips view from styled document to raw OCR plain text as seen by older Taleo parsers.
- **Preserved Business Logic:** All 28 checks from `universalAtsEngine.ts` and `AtsChecks28Modal.tsx`.
- **Acceptance Criteria:** All 28 checks correctly evaluated; zero visual layout breaks on 375px mobile (gutter collapses into expandable drawer).

---

### Family 05 — Resume Building, Templates & Visual Customization (14 Pages)
- **Routes:** `/resume/builder`, `/templates`, `/templates/[category]`, `/editor`, `/templates/modern`, `/templates/ats`, `/templates/executive`, `/templates/preview/[id]`, `/builder/new`, `/builder/[id]`, `/cover-letter`, `/cover-letter/builder`, `/cover-letter/templates`, `/document-studio`.
- **Target User:** Candidate writing, structuring, and designing an ATS-compliant resume or cover letter.
- **Shell & Navigation:** `FocusShell` (distraction-free topbar with Document Name, Undo/Redo, Zoom Slider, Download PDF, and Pro Upgrade status; no left navigation sidebar to maximize canvas space).
- **Structure (Flagship Resume Builder `/resume/builder`):**
  - **Left Rail (300px):** Collapsible section tree (Contact, Summary, Experience, Education, Skills, Projects, Certifications). Reorder sections via drag handles. Add custom sections. Floating tabs for Typography (Font selector, font size slider 9pt–12pt) and Spacing (line-height, margins).
  - **Center Canvas (Fluid):** True A4 paper sheet (`794px` width at 100% zoom) centered in neutral slate workspace (`#F8FAFC`). Direct WYSIWYG text editing on click. Red dotted guideline indicates page break boundary. Zoom controls: 50%, 75%, 100%, 125%, 150%, Fit-to-Width.
  - **Right Rail (300px Collapsible):** Real-time ATS Telemetry & Assistant Dock. Displays live score updating as text is typed. Flags missing metrics or weak verbs instantly.
- **Responsive Behavior:** On screens <1024px, right telemetry collapses to drawer. On screens <768px, center paper canvas is replaced with clean structured form view + floating "Preview PDF Sheet" bottom sheet.
- **Preserved Business Logic:** Local storage autosave, undo/redo history stack, export payload schema to PDF generator.
- **Acceptance Criteria:** Typing latency < 16ms (60 FPS); zoom does not distort typography; export generates valid PDF matching preview.

---

### Family 06 — Job Discovery, Matching & Tracker Pipeline (10 Pages)
- **Routes:** `/jobs`, `/jobs/[id]`, `/jobs/tracker`, `/jobs/match`, `/jobs/saved`, `/jobs/applied`, `/jobs/recommendations`, `/tools/jobs`, `/tools/jd-analyzer`, `/jobs/pipeline`.
- **Target User:** Candidate organizing their active application pipeline and matching roles against their resume.
- **Shell & Navigation:** `DashboardLayout`.
- **Structure (Flagship Job Tracker `/jobs/tracker`):**
  - *View Toggle:* Prominent segmented control allowing instant switch between **Kanban Board** and **Spreadsheet Table View**.
  - *Kanban View:* 5 columns: *Bookmarked*, *Applied*, *Interviewing*, *Offered*, *Archived*. Draggable cards with Job Title, Company, Salary Range, and Tailored Resume version badge.
  - *Table View:* High-density sorting table with columns: Company, Position, Stage, Applied Date, Follow-up Due, Next Best Action.
  - *Job Match Sidecar:* Clicking any card opens a slide-out drawer comparing candidate skills against the job description with missing hard/soft skill tags.
- **Acceptance Criteria:** Drag-and-drop state updates persist to backend/localStorage; table view sortable by date and salary.

---

### Family 07 — Interview Preparation, Practice & AI Mock Tools (9 Pages)
- **Routes:** `/interview`, `/interview/[id]`, `/interview/practice`, `/interview/arena`, `/interview/feedback/[id]`, `/interview/questions`, `/tools/interview`, `/interview/prep`, `/interview/history`.
- **Target User:** Candidate practicing technical and behavioral interviews with real-time AI feedback.
- **Shell & Navigation:** `FocusShell` during live sessions; `DashboardLayout` for prep and history.
- **Structure (Flagship Live Interview `/interview/[id]`):**
  - *Interviewer Persona Card:* AI Avatar with dynamic audio waveform visualizer active during speech.
  - *Speech Engine:* Powered by `elevenLabsService.ts` with browser Web Speech API fallback.
  - *Transcript Feed:* Real-time live transcript display with turn-taking indicator (*"Interviewer Speaking..."* / *"Listening to Candidate..."*).
  - *Controls Bar:* Mute/Unmute microphone button, "End Session", "Skip Question".
  - *Post-Session Feedback Screen:* Composite score across 4 metrics (*Clarity, STAR Structure, Technical Depth, Confidence*), line-by-line answer transcript with suggested improvements.
- **Preserved Business Logic:** Signed session token handling; audio blob caching; graceful fallback when voice API is unreachable.
- **Acceptance Criteria:** Audio plays within 500ms of question arrival; mic permission prompt cleanly handled with user-friendly denial guidance.

---

### Family 08 — Career Intelligence, Market Readiness & Twin (8 Pages)
- **Routes:** `/twin`, `/career-intelligence`, `/career-intelligence/readiness`, `/career-intelligence/salary`, `/career-intelligence/market`, `/career-intelligence/skills`, `/career-intelligence/dna`, `/career-path`.
- **Target User:** Candidate exploring salary benchmarks, role transitions, and skill competitiveness.
- **Shell & Navigation:** `DashboardLayout` wrapping nested `career-intelligence/layout.tsx`.
- **Structure:**
  - *Digital Twin Readiness Radar:* Interactive 6-axis SVG radar chart (`SkillDNAVisual`) plotting candidate competencies against target senior roles.
  - *Market Demand Benchmarks:* Live salary distribution bands (25th percentile, median, 75th percentile) for target role across Indian and global tech hubs.
  - *Gap Trajectory Map:* Step-by-step milestone path to reach the next compensation tier.
- **Acceptance Criteria:** Chart axes scale responsively; data points exhibit clear hover tooltips with salary figures.

---

### Family 09 — Proof-of-Skill Passport & Verification (7 Pages)
- **Routes:** `/passport`, `/passport/[username]`, `/verify`, `/verify/[token]`, `/skills/passport`, `/portfolio`, `/profile/public`.
- **Target User:** Candidate showcasing verifiable technical proof (GitHub repos, live code assessments) to recruiters.
- **Shell & Navigation:** `DashboardLayout` for candidate view; clean `PublicPortfolioShell` for public shareable links.
- **Structure:**
  - Verified Candidate Header with cryptographic hash token badge and "Verified by Hirevix" emblem.
  - GitHub Proof Cards: Analyzed repositories showing commit velocity, language breakdown, code quality score, and containerization evidence.
  - Skill Badges: Interactive verifiable credentials with issue date and expiration.
- **Acceptance Criteria:** Public `/passport/[username]` loads with zero auth requirement; displays verified badges accurately.

---

### Family 10 — Learning Hub, Skill Missions & Roadmaps (8 Pages)
- **Routes:** `/learning`, `/learning/[skill]`, `/missions`, `/missions/[id]`, `/roadmaps`, `/tools/learning`, `/skills/curriculum`, `/learning/saved`.
- **Target User:** Candidate upskilling to close ATS-identified skill gaps.
- **Shell & Navigation:** `DashboardLayout`.
- **Structure:**
  - Node-based visual skill tree (`ReactFlow` / interactive SVG) mapping sequential prerequisites (e.g., *TypeScript -> Next.js -> System Design*).
  - Mission Challenge Cards with completion progress bar, estimated time to finish, and resulting ATS score boost (+4 pts).
- **Acceptance Criteria:** Interactive nodes highlight on click; mission completion status updates candidate Career Twin automatically.

---

### Family 11 — Networking, Mentorship & Collaboration (6 Pages)
- **Routes:** `/mentors`, `/mentors/[id]`, `/network`, `/community`, `/peer-review`, `/referrals`.
- **Target User:** Candidate seeking mock interviews with human senior engineers or peer resume feedback.
- **Shell & Navigation:** `DashboardLayout`.
- **Structure:** Filterable mentor directory with experience tags (Google, Microsoft, Flipkart), hourly booking calendar modal, and verified review cards.

---

### Family 12 — Subscription, Billing, Checkout & Plans (9 Pages)
- **Routes:** `/pricing`, `/checkout`, `/payment/upi`, `/payment/verify`, `/payment/success`, `/payment/status`, `/billing`, `/account/subscription`, `/refund`.
- **Target User:** Candidate evaluating or purchasing Pro subscription tiers.
- **Shell & Navigation:** `MarketingLayout` for `/pricing`; `AuthShell` (clean checkout) for payment processing.
- **Structure (Flagship Pricing & Checkout `/pricing` & `/checkout`):**
  - *Billing Toggle:* Monthly vs Annual switch.
  - *Plan Cards:*
    - **Free Tier (₹0):** 1 master resume, 3 downloads/mo, basic ATS checks.
    - **Pro Monthly (₹99 / 30 Days) [Recommended]:** Unlimited ATS scans, live AI mock interviews, tailored resume downloads, role blueprints.
    - **Pro Annual (₹199 / 365 Days) [Best Value]:** All Pro features + VIP placement support, verified passport badge, direct recruiter matching.
  - *Domestic Checkout Modal (`QRPaymentModal.tsx`):*
    - Dynamic UPI URI string (`upi://pay?pa=...&pn=Hirevix&am=99&cu=INR&tn=PRO_99`).
    - High-resolution dynamic QR code for instant mobile scan with PhonePe, GPay, Paytm.
    - 12-digit UTR transaction reference input field + payment screenshot upload.
    - Instant verification status poller with fallback manual review notice.
- **Preserved Business Logic:** Synchronized with `plans.ts` and `paymentService.ts`.
- **Acceptance Criteria:** Zero currency confusion; domestic INR values clearly differentiated from USD global rates; UTR validation enforces exact length.

---

### Family 13 — Enterprise, Campus & Team Workspaces (11 Pages)
- **Routes:** `/enterprise`, `/enterprise/dashboard`, `/enterprise/candidates`, `/enterprise/teams`, `/enterprise/screening`, `/enterprise/reports`, `/enterprise/analytics`, `/enterprise/settings`, `/enterprise/jobs`, `/campus`, `/campus/placement`.
- **Target User:** University placement officers, corporate recruiters, and agency team leads.
- **Shell & Navigation:** `EnterpriseLayout` with multi-tenant organization switcher and high-density tabular layouts.
- **Structure:** Bulk candidate upload dropzone (batch CSV/PDF import), automated 28-point ATS screening matrix, exportable talent leaderboards.
- **Acceptance Criteria:** Multi-seat isolation enforced; organization switching retains state.

---

### Family 14 — Administrative & Diagnostic Panels (12 Pages)
- **Routes:** `/admin`, `/admin/login`, `/admin/users`, `/admin/payments`, `/admin/ats-telemetry`, `/admin/pricing`, `/admin/settings`, `/admin/audit-logs`, `/admin/verifications`, `/admin/health`, `/admin/promotions`, `/diagnostics`.
- **Target User:** Internal platform operators and payment verification officers.
- **Shell & Navigation:** `AdminLayout` (protected by admin authentication middleware).
- **Structure:** UTR payment approval dashboard with side-by-side screenshot viewer and 1-click "Approve Pro Activation" / "Reject" buttons. System API health monitors.

---

### Family 15 — System Utility, Status & Fallback Surfaces (8 Pages)
- **Routes:** `/404` (`not-found.tsx`), `/500` (`error.tsx`), `/maintenance`, `/offline`, `/status`, `/loading`, `/unauthorized`, `/blocked`.
- **Target User:** Users encountering system errors, broken links, or maintenance windows.
- **Shell & Navigation:** Standalone minimal layout with brand logo and home navigation button.
- **Structure:** Clear error illustration, diagnostic error code, and primary CTA (*"Return to Dashboard"*).

---

### Family 16 — Legacy & Standalone Workflows (23 Pages)
- **Routes:** `/tools/*` (12 standalone tool routes), legacy redirect aliases (`/app/dashboard`, `/home`, etc.).
- **Strategy:** Reconcile tool pages to use canonical primitives from `@/src/components/ui/`; ensure all redirect aliases resolve cleanly via `next.config.mjs` redirects rather than duplicate page controllers.

---
*End of Document 05.*

