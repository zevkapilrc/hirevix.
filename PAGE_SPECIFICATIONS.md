# HIREVIX — COMPLETE PAGE-BY-PAGE SPECIFICATIONS
**Product:** HIREVIX — Your AI Career Operating System  
**Standard:** Exhaustive 17-Field Design & Engineering Contract per Page  
**Status:** Architecture Blueprint (Step 3)  
**Date:** November 2026  

---

## 1. Specification Matrix Overview

Every page across the Hirevix ecosystem is documented with strict architectural precision. No generic repeated layouts are allowed. Every page has an authentic, verified purpose, a deterministic backend dependency list, and explicit responsive and error behaviors.

---

## 2. Public Platform & Core Products

### 2.1 Home — Master Editorial Landing Page
- **Page Name:** Home / Career Operating System Landing
- **Route:** `/`
- **Purpose:** Position Hirevix as the comprehensive Career OS that goes far beyond a simple resume builder. Introduce the 8 pillars, demonstrate real product value, and convert visitors into active users.
- **Audience:** Guest / Returning Visitors
- **Breadcrumb:** None (Root)
- **Sections (Exact Top-to-Bottom Order):**
  1. Primary Global Navbar (8 pillars, Sign in, Get started)
  2. Hero Section with authoritative headline and value proposition
  3. Main Headline: *"Your career deserves more than a resume."*
  4. Supporting Description: *"Build your professional identity, discover opportunities and grow your career with intelligent tools in one connected platform."*
  5. Primary CTA: `[Create your resume]`
  6. Secondary CTA: `[Explore Hirevix]`
  7. Real Hirevix Product Preview (Hero Template Fan + Live ATS Gauge mockup)
  8. Resume AI Showcase (Split-screen live editor preview)
  9. Templates Showcase (A4 carousel of 15 production templates)
  10. Resume Analysis Showcase (28-point ATS rubric breakdown)
  11. Job Tailoring Showcase (Before vs. After diff engine)
  12. Career Intelligence Showcase (Skill radar & trajectory visualization)
  13. Interview Preparation Showcase (STAR method question breakdown)
  14. Jobs Showcase (Live job cards with match scores)
  15. Learning Showcase (Curated career path cards)
  16. Tools Showcase (Interactive bullet optimizer & salary tool cards)
  17. How Hirevix Works (4-step pipeline: Parse → Verify → Advise → Propel)
  18. Connected Career Journey (Cross-product flowchart diagram)
  19. Pricing Preview (Free vs. Pro tier cards with transparent feature matrix)
  20. Platform FAQ (Accordion with verified answers, no fabricated claims)
  21. Final High-Conversion CTA Banner
  22. Master Editorial Footer
- **Components:** `Navbar`, `HeroHeader`, `TemplateFan`, `ScoreGauge`, `FeatureBento`, `DiffViewer`, `PipelineStep`, `PricingCard`, `FaqAccordion`, `Footer`
- **Primary CTA:** `[Create your resume]` → Destination: `/resume/builder`
- **Secondary CTA:** `[Explore Hirevix]` → Destination: `#features` (smooth scroll to Section 8)
- **Interactions:** Hover card tilt, interactive template preview switcher, FAQ accordion toggle, mobile navigation drawer.
- **Destinations:** `/resume/builder`, `/resume/analyzer`, `/templates`, `/pricing`, `/login`
- **Related Pages:** `/resume`, `/templates`, `/pricing`, `/about`
- **Loading State:** Skeleton hero with shimmer effect matching typography dimensions.
- **Empty State:** N/A (Static marketing page with dynamic user status check).
- **Error State:** Fallback offline banner if static assets fail to load.
- **Responsive:** 1440px desktop (asymmetric fan), 768px tablet (2-column stacked), 390px mobile (single column, full-width buttons).
- **Backend Dependencies:** Optional `GET /api/v1/auth/session` for user greeting / pro status chip.

---

### 2.2 Resume Suite Landing — `/resume`
- **Page Name:** Resume Overview & AI Suite
- **Route:** `/resume`
- **Purpose:** Serve as the unified command center for all resume-related capabilities (building, analyzing, tailoring, and saved vaults).
- **Audience:** Guest / Free / Pro
- **Breadcrumb:** `Home > Resume`
- **Sections (Exact Top-to-Bottom Order):**
  1. Resume AI Hero Section
  2. Supporting Description explaining deterministic parsing and AI-assisted drafting
  3. Feature Selection Matrix (3 primary cards: Build Resume, Analyze Resume, Tailor Resume)
  4. Resume Builder Interactive Preview
  5. ATS Analyzer Engine Preview (28-point rubric highlights)
  6. Resume Tailoring Preview (Side-by-side keyword matching)
  7. How It Works (4-phase document lifecycle)
  8. AI Writing Assistance (Contextual STAR bullet recommendations)
  9. Template Integration Grid (Deep link to `/templates/resume`)
  10. Product Benefits (ATS compatibility, multi-format export, privacy isolation)
  11. Resume FAQ (Technical details on ATS parsing and PDF compilation)
  12. Primary Action CTA Banner
- **Components:** `PageHeader`, `ActionCard`, `InteractivePreviewMock`, `StepFlow`, `BenefitGrid`, `FaqAccordion`
- **Primary CTA:** `[Build a Resume]` → Destination: `/resume/builder`
- **Secondary CTA:** `[Analyze Existing Resume]` → Destination: `/resume/analyzer`
- **Interactions:** Tab switching between Build, Analyze, and Tailor interactive previews.
- **Destinations:** `/resume/builder`, `/resume/analyzer`, `/resume/tailor`, `/resume/my-resumes`
- **Related Pages:** `/templates/resume`, `/career/skill-passport`, `/tools/resume`
- **Loading State:** Refined skeleton placeholders for preview cards.
- **Empty State:** N/A
- **Error State:** Standard route error boundary with retry action.
- **Responsive:** Fluid multi-column collapsing to single stacked cards on mobile.
- **Backend Dependencies:** None for static view; authenticated sessions fetch `GET /api/v1/resumes` count.

---

### 2.3 Resume Builder — `/resume/builder`
- **Page Name:** Resume Builder Studio
- **Route:** `/resume/builder`
- **Purpose:** Provide a desktop-class, distraction-free environment for creating, editing, and customizing ATS-compliant resumes with real-time A4 rendering.
- **Audience:** Free / Pro (Guests prompted to save progress via quick sign-in)
- **Breadcrumb:** `Home > Resume > Builder`
- **Sections / Layout:**
  - **Top Toolbar:** Back navigation, document title input, autosave status indicator (`Saved`, `Saving...`, `Offline`), Undo/Redo controls, Template switcher modal trigger, Download PDF/DOCX button, Share button.
  - **Left Section Rail:** Draggable navigation list for resume sections:
    - Personal Information
    - Professional Summary
    - Work Experience (STAR structured)
    - Education
    - Technical & Soft Skills
    - Projects & Portfolio
    - Certifications & Licenses
    - Languages
    - Custom Sections
  - **Center Form Workstation:** Section-specific form editors, rich bullet inputs with AI enhancement recommendations, date pickers, and reorder grips.
  - **Right Live A4 Preview:** Scaled, pixel-perfect A4 canvas matching production PDF output, page break indicators, zoom controls (50% to 150%), single/multi-page toggle.
- **Components:** `EditorToolbar`, `SectionNavRail`, `BulletPointInput`, `A4CanvasPreview`, `TemplatePickerModal`, `AiSuggestionPopover`
- **Primary CTA:** `[Download PDF]` → Triggers client-side / backend headless Chromium PDF generation.
- **Secondary CTA:** `[Run ATS Check]` → Pipes active document payload directly to `/resume/analyzer`.
- **Interactions:** Live two-way data binding with preview, drag-and-drop section reordering, real-time autosave with debounce (800ms), keyboard shortcuts (`Ctrl+Z`, `Ctrl+S`).
- **Destinations:** `/resume/analyzer`, `/resume/tailor`, `/templates/resume`
- **Related Pages:** `/resume/my-resumes`, `/career/skill-passport`
- **Loading State:** Full workspace skeleton with pulsating A4 sheet.
- **Empty State:** Initial onboarding prompt: "Start from scratch" or "Upload existing resume to auto-fill".
- **Error State:** Inline validation badges on required fields; toast notification on network save failure with offline cache fallback.
- **Responsive:** Desktop: 3-column split view; Tablet: collapsible left rail; Mobile: bottom sheet tab toggle between "Editor" and "A4 Preview".
- **Backend Dependencies:** `POST /api/v1/resumes/save`, `POST /api/v1/resumes/export-pdf`, `GET /api/v1/resumes/[id]`.

---

### 2.4 Resume Analyzer — `/resume/analyzer`
- **Page Name:** ATS Resume Diagnostic & Scorer
- **Route:** `/resume/analyzer`
- **Purpose:** Analyze resume files (PDF, DOCX) against the 28-point deterministic ATS rubric, identifying structural flaws, missing keywords, and weak bullet points.
- **Audience:** Guest (1 free scan) / Free / Pro
- **Breadcrumb:** `Home > Resume > Analyzer`
- **Sections (Exact Top-to-Bottom Order):**
  1. Diagnostic Header & Subtitle
  2. Explanation of 28-point deterministic rubric (Formatting, Content, Keywords, Sections)
  3. Document Dropzone (PDF, DOCX up to 10MB)
  4. Supported Formats & Privacy Assurance (Zero data selling, private memory parsing)
  5. Optional Target Job Description Input (Textarea or URL)
  6. Primary Action: `[Run Comprehensive Scan]`
  7. Animated Diagnostic Progress Experience (parsing text, checking fonts, evaluating STAR metrics)
  8. Overall Score Gauge (Deterministic 0-100 score)
  9. ATS Compatibility Assessment (Pass / Needs Attention / Critical Flaws)
  10. Keyword Density & Relevance Breakdown
  11. Content & Impact Quality (Action verb frequency, quantifiable metrics detection)
  12. Formatting Diagnostics (Font standard compliance, margin checks, column structure)
  13. Section-by-Section Health Audit
  14. Line-by-Line Bullet Point Recommendations (Red = Flaw, Amber = Weak, Green = Strong)
  15. Prioritized Actionable Improvement Checklist
  16. Conversion CTA: `[Fix All Issues in Resume Builder]`
- **Components:** `FileUploadDropzone`, `ScoreGauge`, `DiagnosticAccordion`, `KeywordTagGrid`, `BulletDiffCard`, `ChecklistSummary`
- **Primary CTA:** `[Fix Issues in Resume Builder]` → Opens `/resume/builder` pre-populated with parsed resume data.
- **Secondary CTA:** `[Download Diagnostic Report]` → Generates summary report PDF.
- **Interactions:** Drag-and-drop file upload, expandable section audits, copy recommendation text with 1 click.
- **Destinations:** `/resume/builder`, `/resume/tailor`
- **Related Pages:** `/resume`, `/tools/resume`
- **Loading State:** Multi-step progress bar showing active scanning phase (e.g. "Analyzing action verbs...").
- **Empty State:** Clean dropzone with sample report preview button ("View Sample Report").
- **Error State:** "Unable to extract text from scanned image/PDF" with guidance on OCR or alternative upload.
- **Responsive:** Full width on desktop with sticky score overview; single column on tablet/mobile.
- **Backend Dependencies:** `POST /api/v1/resume/parse-ats`, `POST /api/v1/resume/score-deterministic`.

---

### 2.5 Resume Tailoring — `/resume/tailor`
- **Page Name:** Job-Specific Resume Tailoring
- **Route:** `/resume/tailor`
- **Purpose:** Align a resume with a specific target job description, identifying critical keyword gaps and generating tailored bullet suggestions while strictly preventing AI hallucinations.
- **Audience:** Free (limited) / Pro
- **Breadcrumb:** `Home > Resume > Tailor`
- **Sections (Exact Top-to-Bottom Order):**
  1. Tailoring Studio Header & Purpose Explanation
  2. Step 1: Select Base Resume (from `/resume/my-resumes` or upload fresh)
  3. Step 2: Target Job Description Input (Paste JD text or select from `/jobs/saved`)
  4. Step 3: Job Requirements Extraction (Must-have skills, preferred qualifications, tech stack)
  5. Step 4: Relevance & Alignment Matrix
  6. Missing Keywords & Hard Skill Gaps
  7. Side-by-Side Content Comparison (Original vs. Suggested Bullet Rewrites)
  8. Evidence Grounding Checklist (Confirms suggestions are rooted in user's existing background)
  9. Interactive Accept / Reject Controls for each recommendation
  10. Review Tailored Document Summary
  11. Save as Tailored Resume Variant
  12. Download Tailored PDF
  13. Next Action CTA: `[Send to Application Tracker]`
- **Components:** `StepProgressBar`, `ResumeSelectorDropdown`, `JdInputTextarea`, `KeywordMatchBar`, `DiffComparisonRow`, `AcceptRejectButtonCluster`
- **Primary CTA:** `[Save Tailored Resume]` → Stores new version in `/resume/my-resumes`.
- **Secondary CTA:** `[Apply & Track in Jobs]` → Routes to `/jobs/tracker` with role pre-filled.
- **Interactions:** Toggle accept/reject on individual suggestions; real-time match score re-calculation.
- **Destinations:** `/resume/my-resumes`, `/jobs/tracker`, `/resume/builder`
- **Related Pages:** `/jobs/[id]`, `/interview/preparation`
- **Loading State:** Step-by-step keyword extraction shimmer.
- **Empty State:** Prompt to select an existing resume and paste a job listing.
- **Error State:** Warning if job description is too brief (<50 words) to extract meaningful requirements.
- **Responsive:** 2-column side-by-side on desktop; collapsible comparison drawers on mobile.
- **Backend Dependencies:** `POST /api/v1/resume/extract-jd-keywords`, `POST /api/v1/resume/tailor-bullets`.

---

## 3. Template Discovery & Previews

### 3.1 Templates Overview — `/templates`
- **Page Name:** Template Discovery Hub
- **Route:** `/templates`
- **Purpose:** Unified gateway for discovering all professional document designs: Resumes, Cover Letters, Job Descriptions, and Personal Branding.
- **Audience:** Guest / Free / Pro
- **Breadcrumb:** `Home > Templates`
- **Sections (Exact Top-to-Bottom Order):**
  1. Header & Creative Philosophy (Engineered for ATS parsing, crafted for humans)
  2. Search bar for templates by role or aesthetic
  3. Four Core Category Navigation Tabs:
     - Resume Templates
     - Cover Letter Templates
     - Job Description Templates
     - Professional Branding Templates
  4. Featured Template Showcase (Spotlight on top-performing designs)
  5. Category Cards with thumbnail previews
  6. Filter & Sorting Controls (ATS Optimized, Minimal, Modern, Executive, Student)
  7. Template Visual Grid (High-resolution 2x WebP A4 renders)
  8. Template Detail Hover Previews
  9. Customization Capabilities Overview (Fonts, margins, accent colors)
  10. Related Resource Links
  11. Template Platform FAQ
- **Components:** `CategoryTabs`, `FilterPillBar`, `TemplateCard`, `A4PreviewModal`, `ColorPalettePicker`
- **Primary CTA:** `[Use Template]` on cards → Opens `/resume/builder?template=[slug]`.
- **Secondary CTA:** `[Full Screen Preview]` → Opens zoomable modal.
- **Interactions:** Category filtering, live color swatch switching on cards, modal preview.
- **Destinations:** `/templates/resume`, `/templates/cover-letter`, `/templates/job-description`, `/templates/professional-branding`, `/resume/builder`
- **Related Pages:** `/resume/builder`, `/pricing`
- **Loading State:** Grid of skeleton cards with shimmer effect.
- **Empty State:** "No templates match your selected filters. Reset filters to see all designs."
- **Error State:** Error banner with quick retry.
- **Responsive:** 3 columns on large desktop, 2 columns on tablet, 1 column on mobile.
- **Backend Dependencies:** None (Template configurations are statically typed in frontend).

---

### 3.2 Resume Templates — `/templates/resume`
- **Page Name:** Resume Template Gallery
- **Route:** `/templates/resume`
- **Purpose:** Display all 15 production-ready, ATS-tested resume templates with real previews.
- **Audience:** Guest / Free / Pro
- **Breadcrumb:** `Home > Templates > Resume`
- **Sections:**
  1. Gallery Header
  2. Filter bar: All, Modern, Classic, Single-Column, Double-Column, Creative, Executive
  3. 15 Template Cards:
     - `double-column` (Modern 2-column layout)
     - `ivy-league` (Prestigious traditional serif layout)
     - `elegant` (Refined executive design)
     - `modern` (Clean tech-forward layout)
     - `contemporary` (Balanced editorial design)
     - `classic` (Universal ATS standard)
     - `single-column` (High-density technical layout)
     - `stylish` (Subtle accent hierarchy)
     - `timeline` (Chronological career milestone focus)
     - `timeline-with-logos` (Rich visual history)
     - `crest` (Distinguished formal design)
     - `imprint` (Bold typography accent)
     - `polished` (Minimalist perfection)
     - `high-performer` (Data-driven metric emphasis)
     - `creative` (Design & product portfolio focus)
  4. Individual Template Detail Modal with suitable roles, typography details, and ATS score.
  5. Bottom CTA Banner: "Need a custom look? Customize any template in the builder."
- **Components:** `TemplateGrid`, `FilterToolbar`, `TemplateModal`
- **Primary CTA:** `[Customize in Builder]` → `/resume/builder?template=[slug]`
- **Secondary CTA:** `[Preview A4]` → High-res modal preview.
- **Responsive:** Responsive grid: 3-col (desktop), 2-col (tablet), 1-col (mobile).

---

## 4. Career Intelligence Platform

### 4.1 Career Overview — `/career`
- **Page Name:** Career Intelligence Operating System
- **Route:** `/career`
- **Purpose:** Introduce the full career progression ecosystem: Role exploration, milestone roadmaps, context-aware AI twin, verifiable skill passports, and missions.
- **Audience:** Guest / Free / Pro
- **Breadcrumb:** `Home > Career`
- **Sections (Exact Top-to-Bottom Order):**
  1. Career Intelligence Hero Section
  2. Strategic Overview: Move from reactive job hunting to proactive career management
  3. Core Modules Grid:
     - Career Explorer (Role discovery & salary benchmarks)
     - Career Roadmap (Structured milestone progression)
     - Career Twin (Context-grounded career advisor)
     - Proof of Skill Passport (Verifiable evidence & STAR achievements)
     - Adaptive Career Missions (Targeted upskilling challenges)
  4. Market Alignment Telemetry (In-demand skills & emerging roles)
  5. Skill Gap Analysis Visualizer (Radar chart mockup)
  6. Career Roadmap Progression Walkthrough
  7. Career Twin Interactive Demo Card
  8. Skill Passport Verification Standard Overview
  9. Adaptive Missions Gamification Preview
  10. Integration with Learning & Jobs Ecosystem
  11. Career Progression FAQ
  12. Primary CTA Banner: `[Launch Your Career Journey]`
- **Components:** `HeroHeader`, `ModuleBentoGrid`, `RadarChart`, `TimelineStep`, `FaqAccordion`
- **Primary CTA:** `[Explore Roles]` → Destination: `/career/explorer`
- **Secondary CTA:** `[Build Your Career Roadmap]` → Destination: `/career/roadmap`
- **Destinations:** `/career/explorer`, `/career/roadmap`, `/career/twin`, `/career/skill-passport`, `/career/missions`
- **Related Pages:** `/learning`, `/jobs`, `/resume`
- **Loading State:** Refined skeleton placeholders.
- **Responsive:** Fluid multi-column collapsing to single column on mobile.

---

### 4.2 Career Explorer — `/career/explorer`
- **Page Name:** Career Explorer & Role Taxonomy
- **Route:** `/career/explorer`
- **Purpose:** Search and explore technology and business roles, salary benchmarks, required technical skills, and career ladder steps.
- **Audience:** Free / Pro
- **Breadcrumb:** `Home > Career > Explorer`
- **Sections:**
  1. Search & Filter Bar (Filter by domain: Engineering, Data, Product, Design, Security)
  2. Role Overview Cards (Title, median experience level, top 5 required skills)
  3. Role Detail Drawer / View:
     - Core Responsibilities
     - Essential Skills vs. Good-to-have Skills
     - Career Trajectory (Junior → Mid → Senior → Staff → Director)
     - Market Demand Index
     - Recommended Learning Paths
  4. Direct Action: `[Add Role as Target Goal]`
- **Components:** `SearchInput`, `FilterChipGroup`, `RoleCard`, `SkillTagList`, `TrajectoryTree`
- **Primary CTA:** `[Set as Target Career Goal]` → Populates `/career/roadmap`.
- **Secondary CTA:** `[View Open Jobs for this Role]` → Routes to `/jobs?role=[slug]`.
- **Backend Dependencies:** `GET /api/v1/career/roles`, `GET /api/v1/career/roles/[slug]`.

---

### 4.3 Career Roadmap — `/career/roadmap`
- **Page Name:** Career Milestone Roadmap
- **Route:** `/career/roadmap`
- **Purpose:** Map out a chronological, step-by-step pathway from current skill level to a target dream role with verified milestones.
- **Audience:** Free / Pro
- **Breadcrumb:** `Home > Career > Roadmap`
- **Sections:**
  1. Target Goal Summary Banner (Current Role → Target Role, Estimated Timeline)
  2. Milestone Timeline:
     - Phase 1: Foundational Skill Acquisition
     - Phase 2: Evidence-Backed Project Execution
     - Phase 3: Resume & Portfolio Alignment
     - Phase 4: Targeted Interview Preparation
     - Phase 5: Opportunity Application Pipeline
  3. Milestone Detail Card (Active milestone tasks, recommended courses, completion status)
  4. Progress Percentage Ring & Next Recommended Action
- **Components:** `RoadmapTimeline`, `MilestoneCard`, `ProgressRing`, `NextActionButton`
- **Primary CTA:** `[Start Next Milestone Task]` → Routes to corresponding mission or course.
- **Secondary CTA:** `[Adjust Target Goal]` → Opens role modifier dialog.
- **Backend Dependencies:** `GET /api/v1/career/roadmap`, `POST /api/v1/career/roadmap/update-milestone`.

---

### 4.4 Career Twin — `/career/twin`
- **Page Name:** Career Twin AI Advisory
- **Route:** `/career/twin`
- **Purpose:** An intelligent career co-pilot grounded strictly in the user's uploaded resumes, skill passport, and roadmap data—preventing generic chatbot hallucinations.
- **Audience:** Pro (Free tier has 3 preview questions)
- **Breadcrumb:** `Home > Career > Twin`
- **Sections:**
  1. Twin Status & Grounded Context Summary (e.g. "Grounded in: 1 Resume, 8 Verified Skills, Target: Senior Backend Engineer")
  2. Recommended Career Queries (Prompt pills: "Evaluate my promotion readiness", "Which skill should I learn next?", "Draft a salary counter-offer script")
  3. Message Stream (User messages + Assistant responses with cited evidence from user profile)
  4. Response Action Cards (e.g. "Add suggested skill to Skill Passport", "Create targeted resume variant")
  5. Message Input Bar with file attachment and tone toggle (Direct, Strategic, Executive)
- **Components:** `ContextChip`, `PromptPillList`, `ChatStream`, `ActionCard`, `ChatInput`
- **Primary CTA:** `[Send Query]`
- **Secondary CTA:** `[Sync Profile Data]`
- **Backend Dependencies:** `POST /api/v1/career/twin/message`, `GET /api/v1/career/twin/history`.

---

### 4.5 Proof of Skill Passport — `/career/skill-passport`
- **Page Name:** Proof of Skill Passport
- **Route:** `/career/skill-passport`
- **Purpose:** An honest, evidence-verified portfolio of competencies backed by real GitHub code, project artifacts, and STAR interview validations—never fake badges.
- **Audience:** Free / Pro
- **Breadcrumb:** `Home > Career > Skill Passport`
- **Sections:**
  1. Passport Header & Public Shareable URL Toggle
  2. Overall Competency Summary
  3. Skill Category Tabs (Languages, Frameworks, Architecture, Cloud, Soft Skills)
  4. Skill Evidence Cards:
     - Skill Name & Self-Reported Proficiency
     - Verification Status (`Verified with Project Evidence`, `Pending Review`, `Self-Reported`)
     - Linked Artifacts (GitHub PRs, Live URLs, STAR bullet points)
  5. Action: `[Add New Skill Proof]`
  6. Integration CTA: `[Export Verified Skills to Resume]`
- **Components:** `ShareToggle`, `SkillCard`, `VerificationBadge`, `ArtifactLinkList`, `AddSkillModal`
- **Primary CTA:** `[Add Skill Proof]` → Opens modal with URL/code evidence submission.
- **Secondary CTA:** `[Add to Resume]` → Injects verified skill into `/resume/builder`.
- **Backend Dependencies:** `GET /api/v1/career/passport`, `POST /api/v1/career/passport/add-skill`.

---

### 4.6 Adaptive Career Missions — `/career/missions`
- **Page Name:** Adaptive Career Missions
- **Route:** `/career/missions`
- **Purpose:** Actionable, bite-sized career progression tasks (e.g., "Add metrics to 3 resume bullets", "Complete System Design primer", "Conduct 1 Mock Interview").
- **Audience:** Free / Pro
- **Breadcrumb:** `Home > Career > Missions`
- **Sections:**
  1. Mission Tracker Header & Weekly Streak
  2. Active Missions List (Task title, objective, estimated time, XP reward)
  3. Completed Missions Archive
  4. Direct Action on Mission: `[Complete Mission Now]`
- **Components:** `StreakCounter`, `MissionCard`, `ProgressBar`, `RewardBadge`
- **Primary CTA:** `[Start Mission]` → Directs user to relevant product workflow.
- **Backend Dependencies:** `GET /api/v1/career/missions`, `POST /api/v1/career/missions/complete`.

---

## 5. Interview Preparation Platform

### 5.1 Interview Overview — `/interview`
- **Page Name:** Interview Preparation Hub
- **Route:** `/interview`
- **Purpose:** Full-spectrum preparation for technical, behavioral, and situational interviews with STAR-grounded answer structuring.
- **Audience:** Guest / Free / Pro
- **Breadcrumb:** `Home > Interview`
- **Sections (Exact Top-to-Bottom Order):**
  1. Interview Suite Hero Header
  2. Overview of Preparation Methodology (STAR framework: Situation, Task, Action, Result)
  3. Primary Feature Navigation:
     - Question Bank (1,000+ categorized real interview questions)
     - Answer Structuring Studio (Guided STAR worksheet)
     - Interactive Mock Interview (Real-time voice/text simulation)
     - Feedback & Performance Analytics
  4. Role-Specific Question Categories (Frontend, Backend, System Design, Product Management)
  5. Question of the Day Interactive Card
  6. STAR Answer Breakdown Walkthrough (Before vs. After structured response)
  7. Readiness Score Assessment Preview
  8. User Testimonials & Success Stories (Truthful aggregate stats only)
  9. Interview FAQ
  10. Primary CTA: `[Start Interview Practice]`
- **Components:** `HeroHeader`, `CategoryGrid`, `DailyQuestionCard`, `StarFrameworkDiagram`, `FaqAccordion`
- **Primary CTA:** `[Browse Question Bank]` → Destination: `/interview/questions`
- **Secondary CTA:** `[Launch Answer Studio]` → Destination: `/interview/preparation`
- **Destinations:** `/interview/questions`, `/interview/preparation`, `/interview/mock`
- **Related Pages:** `/jobs`, `/career/roadmap`

---

### 5.2 Question Bank — `/interview/questions`
- **Page Name:** Curated Interview Question Bank
- **Route:** `/interview/questions`
- **Purpose:** Searchable, filterable repository of real-world interview prompts categorized by topic, seniority, and question type.
- **Audience:** Free / Pro
- **Breadcrumb:** `Home > Interview > Question Bank`
- **Sections:**
  1. Search & Filter Bar (Behavioral, Technical, System Design, Culture Fit)
  2. Question Cards (Prompt text, frequency tag, difficulty level, sample answer preview)
  3. Question Detail View:
     - Full question prompt
     - What the interviewer is evaluating
     - Key pitfalls to avoid
     - Ideal STAR outline
     - Community shared answers (if authenticated)
  4. Action: `[Draft My Answer to this Question]`
- **Components:** `SearchFilterBar`, `QuestionCard`, `TagPill`, `StarOutlineBox`
- **Primary CTA:** `[Draft Answer]` → Opens `/interview/preparation?qid=[id]`.
- **Backend Dependencies:** `GET /api/v1/interview/questions`, `GET /api/v1/interview/questions/[id]`.

---

### 5.3 Interview Preparation & Answer Studio — `/interview/preparation`
- **Page Name:** STAR Answer Structuring Studio
- **Route:** `/interview/preparation`
- **Purpose:** Help candidates craft high-impact, verifiable behavioral answers using the 4-part STAR framework with real-time feedback on fluff vs. substance.
- **Audience:** Free / Pro
- **Breadcrumb:** `Home > Interview > Preparation`
- **Sections:**
  1. Active Question Header
  2. 4-Part Guided Input Workstation:
     - **Situation:** Context and challenge (keep concise)
     - **Task:** Candidate's specific responsibility
     - **Action:** Exact technical steps and decisions taken (substantive detail)
     - **Result:** Quantifiable outcome, metrics, and key lessons
  3. Real-Time Feedback Panel (Word count balance, action verb strength, metric detection)
  4. Action: `[Save to My Answer Vault]`
- **Components:** `StarStepForm`, `FeedbackGauge`, `MetricHighlighter`, `SaveButton`
- **Primary CTA:** `[Save Answer]`
- **Secondary CTA:** `[Practice Answering Aloud]`
- **Backend Dependencies:** `POST /api/v1/interview/answers/save`, `POST /api/v1/interview/answers/evaluate`.

---

## 6. Jobs Platform & Application Tracking

### 6.1 Jobs Discovery — `/jobs`
- **Page Name:** Job Opportunities & Discovery
- **Route:** `/jobs`
- **Purpose:** Search and filter verified open roles with intelligent matching against the user's primary resume.
- **Audience:** Guest / Free / Pro
- **Breadcrumb:** `Home > Jobs`
- **Sections (Exact Top-to-Bottom Order):**
  1. Job Discovery Hero Header & Search Bar (Title, Company, Keyword)
  2. Filter Toolbar (Location, Remote/Hybrid/Onsite, Experience Level, Job Type)
  3. Match Score Indicator (Shows personalized % match for authenticated users)
  4. Active Job Listings Grid
  5. Featured Verified Opportunities
  6. Job Category Browsing Pills
  7. Job Alert Subscription Drawer
  8. Application Pipeline Preview (Shows active counts: Saved, Applied, Interviewing)
  9. Related Career Intelligence Links
  10. Primary CTA: `[Upload Resume for Instant Matching]`
- **Components:** `JobSearchBar`, `FilterPills`, `JobCard`, `MatchScoreBadge`, `ApplicationStatusBar`
- **Primary CTA:** `[View Job Details]` → Destination: `/jobs/[id]`
- **Secondary CTA:** `[Save Job]` → Bookmarks role to `/jobs/saved`.
- **Destinations:** `/jobs/[id]`, `/jobs/saved`, `/jobs/tracker`, `/resume/tailor`
- **Related Pages:** `/resume/tailor`, `/interview`
- **Loading State:** Card skeletons with animated shimmer.
- **Empty State:** "No jobs found matching your criteria. Try adjusting your filters."
- **Backend Dependencies:** `GET /api/v1/jobs/search`, `POST /api/v1/jobs/match-score`.

---

### 6.2 Job Details — `/jobs/[id]`
- **Page Name:** Job Specification & Direct Tailoring
- **Route:** `/jobs/[id]`
- **Purpose:** Detailed review of an open role with direct integrations into resume tailoring and interview prep.
- **Audience:** Free / Pro
- **Breadcrumb:** `Home > Jobs > [Role Title]`
- **Sections:**
  1. Company & Role Header (Logo placeholder, Role Title, Company Name, Location, Salary Range if verified)
  2. Quick Metadata Chips (Work mode, Job type, Experience level, Posted date)
  3. Core Action Bar: `[Tailor Resume for this Job]`, `[Save Job]`, `[Apply on Company Site]`
  4. Full Job Description & Overview
  5. Key Responsibilities Checklist
  6. Required Technical & Soft Skills (Highlighting matched vs. missing skills from user profile)
  7. Qualifications & Educational Requirements
  8. Instant Match Score Breakdown (Skills match, Experience match, Keyword overlap)
  9. Interview Preparation Link: "Prepare for questions asked at [Company]"
  10. Similar Open Opportunities Carousel
- **Components:** `CompanyHeader`, `ActionBar`, `MatchScoreWidget`, `SkillChipGroup`, `JobMarkdownContent`
- **Primary CTA:** `[Tailor Resume for this Job]` → Routes to `/resume/tailor?jobId=[id]`.
- **Secondary CTA:** `[Apply Now]` → Opens external verified application URL.
- **Backend Dependencies:** `GET /api/v1/jobs/[id]`, `POST /api/v1/jobs/save`.

---

### 6.3 Application Tracker — `/jobs/tracker` (and `/jobs/applications`)
- **Page Name:** Visual Application Pipeline & Tracker
- **Route:** `/jobs/tracker`
- **Purpose:** A desktop-grade visual Kanban pipeline for tracking job applications from discovery to offer.
- **Audience:** Free / Pro
- **Breadcrumb:** `Home > Jobs > Tracker`
- **Sections:**
  1. Pipeline Header & Application Metric Summary (Total Applied, Active Interviews, Offers)
  2. Kanban Column Pipeline:
     - **Saved:** Bookmarked jobs pending review
     - **Tailored:** Resume adapted, application ready
     - **Applied:** Submission confirmed, awaiting response
     - **Assessment:** Technical screen / take-home test
     - **Interview:** Live interview rounds scheduled
     - **Offer:** Offer received, compensation review
     - **Archived / Rejected:** Closed applications
  3. Drag-and-drop Application Cards (Role, Company, Date Applied, Tailored Resume link, Next Action date)
  4. Action: `[Add Manual Application]` modal trigger
- **Components:** `KanbanBoard`, `KanbanColumn`, `ApplicationCard`, `NewApplicationModal`, `StatCardGroup`
- **Primary CTA:** `[Add Application]`
- **Secondary CTA:** `[Drag Card to Update Status]`
- **Interactions:** Drag-and-drop between status columns, click card to view internal notes and tailored resume.
- **Destinations:** `/jobs/[id]`, `/resume/builder`, `/interview/preparation`
- **Backend Dependencies:** `GET /api/v1/jobs/applications`, `POST /api/v1/jobs/applications/update-status`.

---

## 7. Learning Ecosystem & Upskilling

### 7.1 Learning Overview — `/learning`
- **Page Name:** Targeted Learning & Skill Mastery
- **Route:** `/learning`
- **Purpose:** Connect identified career skill gaps directly to high-quality, structured learning courses and tracks.
- **Audience:** Guest / Free / Pro
- **Breadcrumb:** `Home > Learning`
- **Sections (Exact Top-to-Bottom Order):**
  1. Learning Hero Section
  2. Skill-Driven Search Bar
  3. Browse by Core Skill Domain (Cloud, Machine Learning, Full-Stack, System Design, Leadership)
  4. Personalized Course Recommendations (Based on user's active resume skill gaps)
  5. Structured Learning Paths (End-to-end role transition curriculums)
  6. Featured Open-Access & Free Quality Resources
  7. Learning Progress Snapshot (For authenticated users)
  8. Proof of Skill Integration Banner ("Complete projects, verify in Skill Passport")
  9. Learning FAQ
  10. Primary CTA: `[Explore All Courses]`
- **Components:** `HeroHeader`, `SearchBar`, `DomainFilterPills`, `CourseCardGrid`, `PathCard`, `ProgressBanner`
- **Primary CTA:** `[Browse Courses]` → Destination: `/learning/courses`
- **Secondary CTA:** `[View Learning Paths]` → Destination: `/learning/paths`
- **Destinations:** `/learning/courses`, `/learning/paths`, `/learning/my-learning`, `/career/skill-passport`
- **Related Pages:** `/career/roadmap`, `/career/skill-passport`

---

## 8. Career Utilities Directory

### 8.1 Tools Overview — `/tools`
- **Page Name:** Career Tools & Utility Directory
- **Route:** `/tools`
- **Purpose:** A centralized directory of focused, high-utility micro-tools for quick career tasks.
- **Audience:** Guest / Free / Pro
- **Breadcrumb:** `Home > Tools`
- **Sections (Exact Top-to-Bottom Order):**
  1. Tools Directory Hero Header
  2. Quick Search & Category Filter Pills:
     - Resume Tools
     - Writing Tools
     - Career Tools
     - Job Search Tools
     - Interview Tools
  3. Featured Micro-Tools Grid (Interactive cards with live demo badges)
  4. Category Sections:
     - **Resume Tools:** Bullet Point Rewriter, Action Verb Suggester, Summary Generator
     - **Writing Tools:** Cold Outreach Generator, LinkedIn Headline Drafter, Cover Letter Assistant
     - **Career Tools:** Career Trajectory Forecaster, Skill Gap Calculator
     - **Job Tools:** Salary Negotiation Counter-Offer Drafter, Offer Comparison Calculator
     - **Interview Tools:** STAR Story Formulator, Behavioral Question Predictor
  5. Recently Used Tools (For returning authenticated users)
  6. How Tools Integrate into the Hirevix Career OS
  7. Bottom CTA: `[Unlock All Pro Tools]`
- **Components:** `ToolSearchBar`, `FilterPills`, `ToolGridCard`, `RecentToolsBar`, `IntegrationBanner`
- **Primary CTA:** `[Open Tool]` on each card → Launches designated micro-tool interface.
- **Destinations:** `/tools/resume`, `/tools/writing`, `/tools/career`, `/tools/job`, `/tools/interview`
- **Related Pages:** `/resume/builder`, `/career/roadmap`, `/interview`

---

## 9. Supporting & Business Pages

### 9.1 Pricing — `/pricing`
- **Page Name:** Transparent Pricing & Pro Plans
- **Route:** `/pricing`
- **Purpose:** Present straightforward, truthful pricing tiers with zero deceptive claims. Support both automated card checkout and manual UPI QR payment review.
- **Audience:** Guest / Free / Pro
- **Breadcrumb:** `Home > Pricing`
- **Sections:**
  1. Pricing Hero Header & Billing Toggle (Monthly / Annual with clear savings)
  2. Two Core Tier Cards:
     - **Free Forever Tier:** 1 Master Resume, Standard Templates, 3 ATS Scans/month, Basic Job Tracker, Community Question Bank.
     - **Hirevix Pro Tier:** Unlimited Resumes, All 15 Premium Templates, Unlimited 28-Point ATS Scans, AI Bullet Optimization, Contextual Career Twin, Priority Application Tracking, Full Export Suite.
  3. Complete Feature Comparison Table (40+ discrete line-item checks)
  4. Payment Methods: Instant UPI QR Code (PhonePe, GPay, Paytm) & Secure Gateway
  5. Honest 7-Day Refund Policy & Guarantee
  6. Transparent FAQ (No lock-in, easy cancellation, privacy guarantees)
- **Components:** `BillingToggle`, `PricingTierCard`, `FeatureComparisonTable`, `UpiPaymentCard`, `FaqAccordion`
- **Primary CTA:** `[Upgrade to Pro]` → Launches checkout or UPI submission modal.
- **Secondary CTA:** `[Start Free]` → Routes to `/signup`.
- **Backend Dependencies:** `GET /api/v1/payments/plans`, `POST /api/v1/payments/create-order`.

---

## 10. Admin Management Console (`/admin`)

### 10.1 Admin Overview & Verification Desk — `/admin`
- **Page Name:** Hirevix Administration Console
- **Route:** `/admin`
- **Purpose:** Internal operational desk for monitoring platform volume, inspecting user records, and performing manual UPI transaction verifications.
- **Audience:** Admin Only (`role === 'admin'`)
- **Breadcrumb:** `Admin > Overview`
- **Sections:**
  1. Telemetry KPI Grid (Active Users, Pro Subscribers, Daily ATS Scans, Pending UPI Reviews)
  2. Pending UPI Verifications Queue (Transaction ID, User Email, UTR, Screenshot link, Approve/Reject actions)
  3. Recent User Registrations Table
  4. System Engine Health (FastAPI latency, Parser error rates, Cloudinary storage quota)
- **Components:** `MetricCard`, `UpiVerificationTable`, `UserTable`, `StatusBadge`, `ActionDialog`
- **Primary CTA:** `[Approve UPI & Activate Pro]` → Executes atomic subscription activation.
- **Backend Dependencies:** `GET /api/v1/admin/stats`, `GET /api/v1/admin/upi/pending`, `POST /api/v1/admin/upi/verify`.

