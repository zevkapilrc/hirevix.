# ENHANCV WEBSITE TEARDOWN REPORT
**Target Evaluated:** Enhancv.com (Full Public Experience)  
**Methodology:** Automated Playwright Chrome Analysis at 1440px Desktop & 390px Mobile Viewports  
**Audit Output Location:** `frontend/reference-audit/enhancv-teardown/`  
**Date:** October 30, 2026  

---

## 1. Executive Summary & Core Philosophy

Enhancv is recognized as an established benchmark in the resume SaaS industry. Our teardown reveals that its brand equity does **not** come from fancy 3D graphics or trendy AI visual effects. Instead, it succeeds through:
1. **Ultra-high-fidelity document rendering:** The resume documents themselves are the hero visuals. They are rendered with immaculate typography, real realistic bullet points, crisp grid margins, and tasteful color accents.
2. **Deep, editorial content authority:** Enhancv pages are not thin landing pages; they are comprehensive guides. The resume templates page contains 4,100+ words; role example pages contain 6,200+ words of granular hiring-manager guidance.
3. **Calm, rhythmically paced section design:** Alternating clean white surfaces, soft slate-gray background bands (`#F9FAFB`), deep indigo navy bands (`#171347`), and subtle indigo tints (`#EEF2FF`).
4. **Product-as-hero storytelling:** Features are shown through real application screenshots (diff views, ATS score gauges, keyword tag clouds), never through abstract or ambiguous clipart.

---

## 2. Page-by-Page Architectural Inventory

Across our 12 captured pages, the following section orders and content structures were documented:

### 2.1 Home (`https://enhancv.com/`)
- **Desktop Screenshot:** `home-desktop-1440px.png` | **Mobile:** `home-mobile-390px.png`
- **Total Word Count:** ~2,400 words | **Sections:** 13
- **Section Sequence & Rhythm:**
  1. **Hero:** High-contrast H1 (*"Land more interviews with Enhancv’s Resume Builder"*) in Rubik 48px, two primary CTAs (*"Create my resume"* / *"Get resume score"*), and an overlapping 3D-angled fan of 4 real A4 resume templates with soft ambient elevation shadows.
  2. **Social Proof & Logo Bar:** Trust signals from senior professionals with corporate logo badges.
  3. **Template Gallery Carousel:** Horizontal strip of 12+ template cards with hover lift and *"Start with this template"* action buttons.
  4. **ATS Compliance Band (Dark Surface):** High-contrast dark navy section explaining the ATS parsing engine with a real screenshot of the ATS diagnostic report.
  5. **Reviews Carousel:** Real, dated Trustpilot/customer review cards with star ratings and job titles.
  6. **AI Assistant 4-Card Grid:** 4 core capabilities (*AI text improvement, AI parsing, Skills finder, Translation*) each paired with a dedicated UI screenshot.
  7. **Feature Deep Dives (Alternating 4-Row Rhythm):**
     - Row 1: Bullet-point impact enhancement (before/after diff).
     - Row 2: One-click job description tailoring.
     - Row 3: 20+ specialized resume sections (Strengths, Philosophy, Daily Routine).
     - Row 4: ATS match score and keyword gap analysis.
  8. **Role-Based Examples Picker:** Interactive dropdown to view examples by job title (SWE, Marketing, Product).
  9. **Unified Career Hub (Sticky Tab Switcher):** *"One place to run your entire job search"* featuring 8 sticky tabs switching real app screenshots.
  10. **Target Audience Segments:** Fresh graduates, career switchers, and executives.
  11. **Research & Editorial Authority:** The Enhancv Career Research Lab featuring data-driven hiring studies.
  12. **FAQ Accordion:** 10+ comprehensive answers resolving user objections (ATS compliance, pricing, AI hallucination).
  13. **Final CTA & Mega Footer:** High-contrast banner and 6-column directory.

### 2.2 Resume Templates Hub (`/resume-templates/`)
- **Desktop:** `resume-templates-desktop-1440px.png` | **Mobile:** `resume-templates-mobile-390px.png`
- **Total Word Count:** 4,186 words | **Sections:** 15
- **Structure:**
  - Hero with category filters (Modern, Traditional, Simple, Creative, Tech, Academic).
  - 2-column and 3-column template preview grid with hover zoom and instant customization CTAs.
  - Comprehensive guide on template selection based on industry standards, ATS readability, and formatting rules.
  - Embedded FAQ specifically addressing template downloads (PDF vs DOCX, ATS parser safety).

### 2.3 Resume Examples by Role (`/resume-examples/software-engineer/`)
- **Desktop:** `resume-examples-swe-desktop-1440px.png` | **Mobile:** `resume-examples-swe-mobile-390px.png`
- **Total Word Count:** 6,237 words | **Sections:** 10
- **Structure:**
  - Full-page A4 interactive preview of an actual Software Engineer resume.
  - Section-by-section breakdown: Summary analysis, Experience bullet evaluation, Skills taxonomy, Education formatting.
  - Good vs. Bad bullet comparisons with explicit recruiter commentary.
  - Related role navigation (Full Stack, Backend, DevOps, Engineering Manager).

### 2.4 ATS Resume Checker (`/resources/resume-checker/`)
- **Desktop:** `resume-checker-desktop-1440px.png` | **Mobile:** `resume-checker-mobile-390px.png`
- **Total Word Count:** 1,522 words | **Sections:** 15
- **Structure:**
  - Immediate drag-and-drop file upload zone above the fold.
  - Sample diagnostic preview showing score gauge, formatting checks, and keyword match.
  - 4-pillar ATS explanation: File readability, Section headers, Quantified impact, Skill relevance.
  - Free vs. Pro comparison for advanced line-by-line recommendations.

### 2.5 AI Resume Builder Feature Page (`/ai-resume-builder/`)
- **Desktop:** `ai-resume-builder-desktop-1440px.png` | **Mobile:** `ai-resume-builder-mobile-390px.png`
- **Total Word Count:** 2,480 words | **Sections:** 15
- **Structure:**
  - Focused hero emphasizing generative AI assistance with human oversight.
  - Step-by-step interactive demonstration: 1. Input experience &rarr; 2. Generate STAR bullets &rarr; 3. Score against target job.
  - Side-by-side diff preview illustrating how AI refines passive phrasing into quantified achievements.

### 2.6 Dedicated Features Overview (`/features/`)
- **Desktop:** `features-desktop-1440px.png` | **Mobile:** `features-mobile-390px.png`
- **Structure:**
  - Grid of all 18 product capabilities grouped into: *Creation, Optimization, Tracking, and Distribution*.
  - Clean iconography with 2-line descriptions linking to deep feature detail pages.

### 2.7 Cover Letter Builder (`/cover-letter-builder/`)
- **Desktop:** `cover-letter-builder-desktop-1440px.png` | **Mobile:** `cover-letter-builder-mobile-390px.png`
- **Total Word Count:** 856 words | **Sections:** 14
- **Structure:**
  - Matching visual design to resume templates to ensure paired branding.
  - Dual template viewer showing coordinated Resume + Cover Letter letterhead styling.

### 2.8 Pricing & Plans (`/pricing/`)
- **Desktop:** `pricing-desktop-1440px.png` | **Mobile:** `pricing-mobile-390px.png`
- **Total Word Count:** 697 words | **Sections:** 15
- **Structure:**
  - Semi-annual, quarterly, and monthly plan switcher.
  - Transparent feature matrix comparing Free vs. Pro tiers.
  - Risk-reversal guarantees (refund policy, easy cancellation, data deletion rights).

### 2.9 Higher Education & Universities (`/higher-education/`)
- **Desktop:** `higher-education-desktop-1440px.png` | **Mobile:** `higher-education-mobile-390px.png`
- **Total Word Count:** 709 words | **Sections:** 13
- **Structure:**
  - Enterprise/institutional positioning for career centers and university placement offices.
  - Cohort analytics dashboard preview: Student completion rates, ATS readiness distributions, placement velocity.
  - Institutional case studies and administrative scheduling request.

### 2.10 About Us & Company (`/about/`)
- **Desktop:** `about-desktop-1440px.png` | **Mobile:** `about-mobile-390px.png`
- **Structure:**
  - Origin narrative and mission statement.
  - Real leadership and core team photos with authentic bios.
  - Remote-first operational culture, office locations, and career links.

### 2.11 Blog Index & Career Research Post (`/blog/` & `/blog/career-ladder-study/`)
- **Desktop:** `blog-index-desktop-1440px.png`, `study-post-desktop-1440px.png` | **Mobile:** `390px`
- **Total Word Count (Study Post):** 6,082 words
- **Structure:**
  - Deep empirical research with custom statistical charts, data tables, and methodology citations.
  - High editorial standards establishing domain authority in recruitment algorithms.

---

## 3. Design System & Craft Details

### 3.1 Typography Scale (Computed)
| Element | Desktop Size | Mobile Size | Line Height | Weight | Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | 48px | 32px | 1.15 | 800 Bold | Primary page headline |
| **Section H2** | 38px | 26px | 1.25 | 700 Bold | Major thematic headers |
| **Subhead H3** | 28px | 22px | 1.30 | 600 SemiBold | Feature card and module titles |
| **Card H4** | 20px | 18px | 1.40 | 600 SemiBold | Subsection titles |
| **Body Large** | 18px | 16px | 1.60 | 400 Regular | Lead introductory paragraphs |
| **Body Base** | 16px | 15px | 1.60 | 400 Regular | General descriptive copy |
| **Caption/Tag**| 13px | 12px | 1.40 | 500 Medium | Badges, tags, and timestamps |

### 3.2 Spacing & Layout Rhythm
- **Vertical Section Spacing:** `80px` to `120px` on desktop; `48px` to `64px` on mobile.
- **Max Content Width:** `1200px` standard container; `1440px` max fluid wrapper.
- **Card Padding:** `24px` to `36px` on desktop cards; `20px` on mobile.
- **Border Radius:** Uniform `20px` to `24px` on interactive cards; `32px` on pills and buttons.
- **Elevation:** 2-tier subtle shadows with slight cool-slate tint (`rgba(23, 19, 71, 0.08)` and `rgba(23, 19, 71, 0.14)`).

### 3.3 Component Inventory
1. **Interactive Buttons:** High-contrast solid pills (`px-8 py-4 rounded-full font-medium`) with subtle scale transforms on hover.
2. **Template Fan Hero:** Overlapping tilted A4 cards with real document typography, drop shadows, and responsive stack on mobile.
3. **Sticky Tab Navigator:** Multi-step pipeline tabs that remain anchored while scrolling through detailed feature screenshots.
4. **Interactive Diff Inspector:** Visual red/green strike-through and highlight chips showing STAR phrasing improvements.
5. **Rating Summary Strip:** Aggregate reviews with verified platform stars and review submission prompts.
6. **Mega Footer:** 6 distinct categorized columns with over 35 deep links, localized language selectors, and legal policies.

### 3.4 Imagery & Visual Language
- **100% Real Document Graphics:** Every template is rendered with real names, real job history, and authentic typography—never lorem ipsum or placeholder gray bars.
- **Authentic Product Interfaces:** Screenshots display real browser chrome, realistic scores (e.g., 84/100), and actual keyword tags.
- **Absence of Visual Gimmicks:** Zero generic purple/pink AI gradients, zero hand-drawn doodles, and zero stock 3D emojis.

---

## 4. Voice, Tone & Microcopy Analysis
- **Tone:** Direct, authoritative, calm, and empowering.
- **Perspective:** Focuses on the user’s career progression rather than software features.
- **Action-Oriented Verbs:** *"Land more interviews"*, *"Eliminate guesswork"*, *"Stand out to recruiters"*.
- **Radical Clarity:** Explains how ATS works without myth-making or fear-mongering.

