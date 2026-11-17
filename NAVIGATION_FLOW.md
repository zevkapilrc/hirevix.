# HIREVIX — NAVIGATION FLOW & MEGA MENU ARCHITECTURE
**Product:** HIREVIX — Your AI Career Operating System  
**Standard:** 8-Pillar Desktop Mega Menus, Mobile Accordion Drawer & Complete User Journey Flows  
**Status:** Architecture Blueprint (Step 3)  
**Date:** November 2026  

---

## 1. Primary Desktop Navigation Architecture

The global navigation bar sits at `z-index: 50` at the top of every public and top-level authenticated page. It maintains a clean, spacious height (68px), pure white background (`#FFFFFF`), refined border (`border-b border-[#E5E9F0]`), and subtle soft shadow (`0 2px 12px rgba(16, 29, 53, 0.04)`).

### Desktop Navbar Layout (1440px):
```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [HIREVIX LOGO]   Home  Resume ▾  Templates ▾  Career ▾  Interview ▾  Jobs ▾  Learning ▾  Tools ▾       │
│                                                                        [Sign In]  [Get Started →]      │
└────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Desktop Mega Menu Specifications

Each product menu triggers on intentional hover (150ms delay) or click, opening a compact, beautifully padded (24px) floating container with soft lavender highlights (`#F8F7FF`), clean borders (`#E5E9F0`), and subtle shadows (`0 16px 36px -8px rgba(16, 29, 53, 0.12)`).

> [!IMPORTANT]
> The parent navigation item label is ALWAYS a direct clickable link to that pillar's parent overview page. Clicking "Resume" navigates to `/resume`. Clicking "Templates" navigates to `/templates`. It is never merely a dead dropdown trigger.

---

### 2.1 Resume Mega Menu (`/resume`)
```
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  Build Resume                      │  Analyze Resume                                         │
│  Create an ATS-compliant resume    │  Evaluate ATS compatibility, structure, & 28 metrics     │
│  with intelligent writing advice.  │  with deterministic scoring.                            │
│  → /resume/builder                 │  → /resume/analyzer                                     │
├────────────────────────────────────┼─────────────────────────────────────────────────────────┤
│  Resume Tailoring                  │  My Resumes                                             │
│  Adapt your resume to match exact  │  Manage, version, organize, and export your             │
│  target job requirements.          │  saved documents and variants.                          │
│  → /resume/tailor                  │  → /resume/my-resumes                                   │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 2.2 Templates Mega Menu (`/templates`)
```
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  Resume Templates                  │  Cover Letter Templates                                 │
│  15 production-tested designs      │  Harmonized cover letter designs that match             │
│  built for verified ATS parsing.   │  your resume aesthetic.                                 │
│  → /templates/resume               │  → /templates/cover-letter                              │
├────────────────────────────────────┼─────────────────────────────────────────────────────────┤
│  Job Description Templates         │  Professional Branding                                  │
│  Benchmark industry job criteria   │  Tailored LinkedIn headlines, biographical summaries,   │
│  and standard skill taxonomy.      │  and personal brand frameworks.                         │
│  → /templates/job-description      │  → /templates/professional-branding                     │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 2.3 Career Mega Menu (`/career`)
```
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  Career Explorer                   │  Career Roadmap                                         │
│  Discover technology roles, market │  Build a chronological, milestone-driven pathway        │
│  demand, and salary benchmarks.    │  toward your target position.                           │
│  → /career/explorer                │  → /career/roadmap                                      │
├────────────────────────────────────┼─────────────────────────────────────────────────────────┤
│  Career Twin                       │  Proof of Skill Passport                                │
│  Context-aware AI career co-pilot  │  Verifiable proof of technical skills backed by         │
│  grounded in your real experience. │  project artifacts and STAR validations.                │
│  → /career/twin                    │  → /career/skill-passport                               │
├────────────────────────────────────┴─────────────────────────────────────────────────────────┤
│  Adaptive Career Missions                                                                    │
│  Actionable, bite-sized weekly career tasks to propel your professional growth.              │
│  → /career/missions                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 2.4 Interview Mega Menu (`/interview`)
```
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  Interview Dashboard               │  Question Bank                                          │
│  Readiness scores, saved sessions, │  1,000+ categorized behavioral, technical, and          │
│  and upcoming interview timelines. │  situational interview questions.                       │
│  → /interview/dashboard            │  → /interview/questions                                 │
├────────────────────────────────────┼─────────────────────────────────────────────────────────┤
│  Interview Preparation             │  Mock Interview                                         │
│  Craft verifiable answers using    │  Practice real-time interactive mock sessions           │
│  the structured STAR framework.    │  with instant performance telemetry.                    │
│  → /interview/preparation          │  → /interview/mock                                      │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 2.5 Jobs Mega Menu (`/jobs`)
```
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  Find Jobs                         │  Saved Jobs                                             │
│  Search verified opportunities     │  Access bookmarked opportunities and monitor            │
│  matched against your live resume. │  listing status changes.                                │
│  → /jobs                           │  → /jobs/saved                                          │
├────────────────────────────────────┼─────────────────────────────────────────────────────────┤
│  My Applications                   │  Application Tracker                                    │
│  Complete chronological log of     │  Desktop-grade visual Kanban pipeline to track          │
│  all submitted roles and dates.    │  progress from Saved to Offer.                          │
│  → /jobs/applications              │  → /jobs/tracker                                        │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 2.6 Learning Mega Menu (`/learning`)
```
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  Explore Learning                  │  Structured Courses                                     │
│  Skill-focused directory to close  │  Targeted technical and leadership courses              │
│  identified career gaps.           │  curated for high-impact roles.                         │
│  → /learning                       │  → /learning/courses                                    │
├────────────────────────────────────┼─────────────────────────────────────────────────────────┤
│  Learning Paths                    │  Categories                                             │
│  End-to-end curriculums for full   │  Browse learning resources by domain: Cloud, AI,        │
│  career transitions and steps.     │  Frontend, Backend, System Architecture.                │
│  → /learning/paths                 │  → /learning/categories                                 │
├────────────────────────────────────┴─────────────────────────────────────────────────────────┤
│  My Learning                                                                                 │
│  Track active courses, progress milestones, and completed certifications.                    │
│  → /learning/my-learning                                                                     │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 2.7 Tools Mega Menu (`/tools`)
```
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│  All Career Tools                  │  Resume Tools                                           │
│  Central directory of standalone   │  Bullet rewriters, action verb optimizers, and          │
│  career utilities and calculators. │  executive summary generators.                          │
│  → /tools                          │  → /tools/resume                                        │
├────────────────────────────────────┼─────────────────────────────────────────────────────────┤
│  Writing Tools                     │  Career & Job Tools                                     │
│  Cold outreach drafts, LinkedIn    │  Salary negotiation counter-offer scripts and           │
│  bios, and recommendation drafters.│  trajectory forecasting calculators.                    │
│  → /tools/writing                  │  → /tools/career                                        │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Right Header Actions & State Transitions

### 3.1 Guest State (Unauthenticated)
- **Sign In Link:** Text button navigating to `/login`.
- **Get Started CTA:** High-contrast purple pill button (`bg-[#7047EB] hover:bg-[#5E36D9] text-white px-5 py-2.5 rounded-full font-medium shadow-sm`) navigating to `/signup` or directly launching `/resume/builder`.

### 3.2 Authenticated State
- **User Avatar Trigger:** Compact circular avatar with initials or profile photo.
- **Status Indicator Pill:** Shows current server-validated license tier:
  - `PRO_ACTIVE`: Premium badge with purple tint (`bg-[#F3F0FF] text-[#7047EB] border border-[#DDD6FE]`).
  - `FREE`: Neutral free badge (`bg-[#F3F5F9] text-[#51607A]`).
  - `PAYMENT_PENDING`: Amber status badge (`bg-[#FFFBEB] text-[#B45309]`).
- **Account Dropdown Menu:**
  - User Name & Email display
  - `/dashboard` — Unified Career Command Center
  - `/profile` — Personal Details & Career Objectives
  - `/resume/my-resumes` — Document Vault
  - `/jobs/tracker` — Application Pipeline
  - `/learning/my-learning` — Upskilling Progress
  - `/settings` — Account & Security Settings
  - `/billing` — Plan, Invoices & Pro Management
  - `Sign Out` — Clears Supabase auth session and redirects cleanly to `/`.

---

## 4. Mobile Navigation Drawer & Accordion Architecture

On viewports `< 1024px`, the horizontal navbar collapses to a clean 60px header with the Hirevix logo on the left and a hamburger toggle on the right.

### Mobile Drawer Mechanics:
1. **Trigger:** Tapping the menu button slides in a full-height drawer from the right (width: 320px or 100vw on screens < 360px).
2. **Backdrop:** Translucent backdrop (`bg-black/40 backdrop-blur-sm`) closes the drawer on tap.
3. **Pillar Accordions:** Each of the 8 navigation pillars is an expandable accordion row:
   - Tapping the pillar row expands its sub-routes with smooth CSS height transition.
   - A dedicated right arrow button on the pillar header allows direct navigation to the parent overview page (`/resume`, `/templates`, etc.).
4. **Touch Target Guarantee:** Every tap target is strictly `>= 44px` in height to guarantee WCAG AA compliance.
5. **Fixed Action Footer:** Bottom of the mobile drawer pins persistent buttons:
   - For Guests: `[Sign In]` and `[Get Started]`
   - For Authenticated: `[My Resumes]` and `[Sign Out]`

---

## 5. End-to-End User Journey Flows

### Journey A: Create a New Resume
```mermaid
graph LR
  Home["Home (/)"] --> Builder["/resume/builder"]
  Builder --> TemplateSelect["Select Template (/templates/resume)"]
  TemplateSelect --> Editor["Live Editor + A4 Canvas"]
  Editor --> AIDraft["STAR Bullet AI Assistance"]
  AIDraft --> ATSCheck["Instant ATS Check (/resume/analyzer)"]
  ATSCheck --> FinalPDF["Export Clean PDF"]
```
1. User lands on `/` or clicks `Build Resume` in the navbar.
2. Selects an initial template from the 15 production designs.
3. Enters profile, work experience, and projects in the split-screen workstation.
4. AI writing copilot suggests quantifiable STAR achievements based on real inputs.
5. Live A4 canvas updates synchronously with zero lag.
6. User clicks `Run ATS Check` to verify compliance with the 28-point rubric.
7. Exports pixel-perfect, text-selectable A4 PDF.

---

### Journey B: Improve an Existing Resume
```mermaid
graph LR
  ResumeHub["/resume"] --> Analyzer["/resume/analyzer"]
  Analyzer --> Upload["Upload PDF/DOCX"]
  Upload --> Diagnostic["28-Point Deterministic Audit"]
  Diagnostic --> Review["Inspect Line-by-Line Flaws"]
  Review --> AutoFix["Fix Issues in Builder (/resume/builder)"]
  AutoFix --> Download["Download Polished Resume"]
```
1. User uploads existing resume file to `/resume/analyzer`.
2. Deterministic parser evaluates text extractability, contact fields, section hierarchy, action verb density, and quantifiable metrics.
3. System displays overall score (0-100) and line-by-line red/amber/green highlights.
4. User clicks `[Fix All Issues in Resume Builder]`.
5. Data is seamlessly imported into `/resume/builder` with problematic bullets flagged for one-click improvement.

---

### Journey C: Tailor Resume to a Specific Job
```mermaid
graph LR
  JobView["/jobs/[id]"] --> Tailor["/resume/tailor"]
  Tailor --> MatchEngine["Keyword Gap & Requirement Extractor"]
  MatchEngine --> DiffView["Original vs Suggested STAR Bullets"]
  DiffView --> AcceptChanges["Accept Verified Edits"]
  AcceptChanges --> SaveVariant["Save Tailored Variant in My Resumes"]
  SaveVariant --> Pipeline["Log to Application Tracker (/jobs/tracker)"]
```
1. User browses `/jobs` and selects an opportunity at `/jobs/[id]`.
2. Clicks `[Tailor Resume for this Job]`.
3. System extracts must-have hard skills and requirements from the job description.
4. Compares against user's active resume and highlights missing keywords.
5. AI suggests tailored bullet modifications grounded strictly in the user's verified past experience.
6. User reviews side-by-side diff, accepts edits, and saves a dedicated variant in `/resume/my-resumes`.
7. Role is automatically logged to the `Applied` column in `/jobs/tracker`.

---

### Journey D: Career Development & Upskilling
```mermaid
graph LR
  CareerHub["/career"] --> Explorer["/career/explorer"]
  Explorer --> ChooseRole["Target Role: Staff Engineer"]
  ChooseRole --> Roadmap["/career/roadmap"]
  Roadmap --> SkillGaps["Identify Skill Gaps (e.g. Distributed Consensus)"]
  SkillGaps --> Learning["/learning/courses"]
  Learning --> Mission["/career/missions"]
  Mission --> Passport["Verify Proof in /career/skill-passport"]
```
1. User visits `/career/explorer` to inspect target roles and salary trajectories.
2. Selects "Set as Target Career Goal", generating a personalized milestone roadmap at `/career/roadmap`.
3. Identifies specific technical gaps (e.g. Distributed Consensus, Kafka).
4. Direct link routes user to relevant courses in `/learning/courses`.
5. User completes project challenges via `/career/missions`.
6. Verified project proofs and GitHub links are added to `/career/skill-passport`.

---

### Journey E: Targeted Interview Preparation
```mermaid
graph LR
  JobOrCareer["Job or Target Role"] --> Interview["/interview"]
  Interview --> QBank["/interview/questions"]
  QBank --> SelectQ["Choose High-Frequency Question"]
  SelectQ --> PrepStudio["/interview/preparation (STAR Studio)"]
  PrepStudio --> StarWorksheet["Draft Situation, Task, Action, Result"]
  StarWorksheet --> Feedback["Real-Time Metric & Action Feedback"]
  Feedback --> Vault["Saved in Answer Vault"]
```
1. Candidate navigates to `/interview/questions` and filters by target role.
2. Selects a behavioral or technical question.
3. Opens `/interview/preparation` to structure response using guided STAR worksheet.
4. System validates that the "Action" is technically substantive and "Result" includes a measurable metric.
5. Response is saved to Candidate's personal Answer Vault for quick pre-interview review.

---

### Journey F: Cover Letter Generation
```mermaid
graph LR
  Templates["/templates/cover-letter"] --> PreviewCL["Preview Matching Design"]
  PreviewCL --> BuilderCL["Cover Letter Builder"]
  BuilderCL --> AttachResume["Sync with Active Resume Data"]
  AttachResume --> AddJob["Input Target Role & Company"]
  AddJob --> ExportCL["Download Cohesive Application Package"]
```
1. User selects a cover letter template that visually matches their resume at `/templates/cover-letter`.
2. Syncs personal contact information and core achievements directly from active resume.
3. Enters hiring manager name and company mission.
4. Generates a concise, high-impact 3-paragraph letter.
5. Downloads matching PDF alongside resume.

