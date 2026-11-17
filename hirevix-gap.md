# HIREVIX VS. ENHANCV — COMPREHENSIVE GAP ANALYSIS & ACTION PLAN
**Target:** Full Product-Led Rebuild of HIREVIX to match and exceed the visual craftsmanship, depth, and brand authority of Enhancv.com while staying 100% original.  
**Invariants:** Zero fake reviews/logos/metrics, UI/UX layer only, preserve deterministic engines & server-enforced Pro states, canonical tokens only.  
**Date:** October 30, 2026  

---

## 1. High-Level Gaps Across the Experience

| Evaluation Dimension | Enhancv Current State | Hirevix Current State | Gap & Required Solution |
| :--- | :--- | :--- | :--- |
| **Document Representation** | Overlapping A4 templates rendered from real typography, authentic bullet points, realistic layouts. | Abstract SVG/mock cards without realistic full-document fidelity. | **Build Asset Pipeline (Step 2a):** Render all 12-15 Hirevix templates to 2x A4 WebP from real code with sample personas. |
| **Product Interface Proof** | Screenshots of actual product features (diff views, ATS score gauges, keyword taggers). | Visual components exist in app, but marketing pages use generic UI mockups. | **Build Screenshot Pipeline (Step 2b):** Seed demo account and capture real app UI at 2x in device frames with navy shadows. |
| **Content Depth & Guidance** | 2,000 to 6,000 words per page; deep hiring rubrics, recruiter commentary, empirical studies. | High-level summary copy, short feature blurbs, minimal educational depth. | **Deep Content Writing:** Expand every page with real recruiter guidelines, ATS technical details, and honest advice. |
| **Social Proof & Reviews** | Hundreds of dated reviews with verified author names, job titles, and star ratings. | Purged fake testimonials; currently shows minimal reviews or blank state. | **Honest Social Proof:** Active *"Be among the first reviewers"* collection module + authentic early tester feedback. |
| **Visual Architecture** | Alternating soft light/navy bands, sticky multi-tab navigators, structured mega footers. | Standard section stacks without continuous editorial cadence. | **Structured Rhythmic Rebuild:** Implement alternating background tokens, sticky tabbed cockpits, and a 6-column mega footer. |

---

## 2. Page-by-Page Gap Inventory & Implementation Requirements

### 2.1 Landing Page (`/`)
- **Current State:** Redesigned with unified tokens and signals, but hero still features a mock card rather than real rendered resume templates. Feature sections lack real app screenshots.
- **Identified Gaps:**
  1. *Hero:* Needs an editorial light surface (`#F4F7FB`), big Sora headline, dual CTAs (*"Build my resume"* / *"Get free resume score"*), and an overlapping fan of 4 real rendered templates with depth and "Sample" tags.
  2. *Template Picker Strip:* Needs a horizontal strip of 12+ distinct, named template cards with hover lift, tilt, and instant *"Start with this template"* action.
  3. *Stats Row:* Must display real database counters or an honest guarantees row (28 ATS checkpoints, ₹99/₹199 fair pricing, 100% private data).
  4. *ATS Optimization Band:* Dark Navy `#102844` surface with real 28-point parser explanation, 3 check bullets, and an authentic screenshot of the ATS diagnostic report.
  5. *Reviews Section:* Honest review module: dated verified reviews if present, or an authentic review collection invitation without fake ratings.
  6. *AI Assistant Matrix:* 4-card grid (*Write, Parse, Skills Finder, Tailor*) each with a real UI capture showing actual AI suggestions.
  7. *Alternating Feature Rows (x4):*
     - Row 1: Improve text (real before/after STAR bullet diff).
     - Row 2: One-click job tailoring.
     - Row 3: 20+ specialized career sections.
     - Row 4: ATS match score and keyword gap analysis.
  8. *Role Examples Picker:* Role dropdown with live interactive preview of genuine role resumes.
  9. *Unified Career Hub (Sticky Tabs):* 8 sticky tabs (*Resume Builder, ATS Checker, Cover Letter, Import, Job Tracker, Interview Arena, Job Match, Career Radar*) with real UI captures and 3 bullet proof points.
  10. *Target Audiences:* Dedicated cards for Students/Freshers, Career Switchers, and Colleges with custom Gemini editorial illustrations.
  11. *Trust & Founder Story:* Authentic narrative (*"Built with precision in Tamil Nadu, India"*), transparent testing methodology, and links to career studies.
  12. *FAQ Accordion:* 12+ deep, honest, authoritative answers resolving ATS myths, pricing, AI hallucination guardrails, and data privacy.
  13. *Support & Mega Footer:* Desk-objects scene illustration and comprehensive 6-column directory.

---

### 2.2 Resume Templates Hub (`/templates`)
- **Current State:** Dynamic template catalog exists with filtering, but previews are flat images or basic cards.
- **Identified Gaps:**
  1. Missing 12-15 distinct, named templates rendered to A4 WebP at 2x from real code:
     - *Modern Tech*, *Executive Minimal*, *Compact Engineering*, *Two-Column Creative*, *Timeline Academic*, *Classic Corporate*, *Fresher Foundation*, *Data & AI Specialist*, etc.
  2. Needs hero fan preview composition and high-res hover zoom.
  3. Lacks comprehensive template selection guide: which template fits which industry, ATS compatibility rules for multi-column vs single-column, font choice recommendations.
  4. Needs instant template preview modal with color palette customization.

---

### 2.3 Resume Examples Hub & Role Pages (`/examples` & `/examples/[role]`)
- **Current State:** Basic examples page without deep role-specific hiring rubrics.
- **Identified Gaps:**
  1. Needs comprehensive role-specific pages starting with high-demand careers (Software Engineer, Frontend Developer, Data Scientist, Product Manager, Fresher / Student).
  2. Each role page must feature:
     - Real, reviewed A4 resume render (labeled "Sample").
     - Recruiter analysis breakdown: why this resume works, common mistakes for this role.
     - Section-by-section breakdown (Summary, Experience bullets, Technical stack, Projects).
     - Good vs. Bad bullet comparisons with quantified STAR evidence.
     - Role-specific ATS keywords list (e.g., CI/CD, React, TypeScript, System Design).

---

### 2.4 Public Free ATS Resume Checker (`/resources/resume-checker` or `/resume-checker`)
- **Current State:** Directs users straight into the authenticated upload flow (`/resume/analyze`).
- **Identified Gaps:**
  1. Lacks a dedicated public explainer landing page for the ATS checker with zero-login immediate upload entry.
  2. Needs rate-limited public diagnostic preview showing:
     - Score gauge (0–100)
     - 4 core categories: File formatting, Section headers, STAR bullet impact, Skill match.
     - Sample checklist demonstrating the 28-point deterministic audit.
  3. Clear upgrade CTA to unlock full line-by-line AI recommendations.

---

### 2.5 Dedicated Feature Explainer Pages (`/features/*`)
- **Current State:** Features are grouped inside dashboard or general tabs.
- **Identified Gaps:**
  Each core product capability needs an independent, high-converting feature page:
  1. **AI Resume Builder (`/features/resume-builder`):** Focus on generative bullet drafting, real-time preview, and PDF compilation.
  2. **Resume Tailor (`/features/resume-tailor`):** Focus on matching resumes to specific job descriptions with keyword alignment.
  3. **Job Tracker (`/features/job-tracker`):** Focus on Kanban application pipeline, interview scheduling, and status tracking.
  4. **Career Radar (`/features/career-radar`):** Focus on multi-dimensional competency vector analysis and growth paths.
  5. **Skill Gap Navigator (`/features/skill-gap`):** Focus on missing required skills and targeted learning roadmaps.
  6. **Mock Interview Arena (`/features/interview-arena`):** Focus on voice/text AI roleplay, speech cadence analysis, and STAR rubric feedback.

---

### 2.6 Organizations & Higher Education (`/organizations` & `/higher-education`)
- **Current State:** Generic enterprise page with B2B SaaS boilerplate.
- **Identified Gaps:**
  1. Needs college placement cell orientation: helping placement directors manage 500+ student resumes, track cohort ATS readiness, and automate formatting verification.
  2. Cohort analytics preview: batch readiness score distribution, unverified bullet alerts, placement drive match rates.
  3. University case studies or institutional trial workflow.

---

### 2.7 About Us, Mission & Standards (`/about`)
- **Current State:** Short mission statement with placeholder team references.
- **Identified Gaps:**
  1. Honest founder narrative: *"Why we built Hirevix in Tamil Nadu, India — to bridge the gap between freshers/switchers and modern ATS hiring systems."*
  2. Editorial Standards & Anti-Hallucination Charter: Our promise to never fabricate bullet points, invent fake metrics, or sell user data.
  3. Testing Methodology: Explanation of how we benchmark against top ATS parsers (Workday, Greenhouse, Lever).

---

### 2.8 Pricing & Honest Value (`/pricing`)
- **Current State:** Pricing cards with monthly/quarterly toggle.
- **Identified Gaps:**
  1. Needs full deep comparison table showing Free (₹0) vs. Pro (₹99 monthly / ₹199 quarterly).
  2. Transparent UPI QR payment workflow explanation.
  3. College/Student discount policy and honest money-back guarantee terms.
  4. 8+ pricing-specific FAQs.

---

### 2.9 Blog & Career Intelligence Research Lab (`/blog`)
- **Current State:** Basic blog index.
- **Identified Gaps:**
  1. Needs authentic career intelligence research articles:
     - *"ATS Parsing in 2026: An Empirical Audit of 28 Screening Rules"*
     - *"The STAR Method Guide for Fresh Graduates & Career Switchers"*
     - *"Why Resume Length Matters: 1-Page vs 2-Page Data Study"*
  2. Clear category tags, reading time, author attribution, and key takeaways boxes.

---

## 3. Required Asset Pipeline Deliverables (Pre-requisite for Page Work)

Before page-level implementation begins, Step 2 mandates building the real asset pipeline:
1. **`scripts/generate-template-renders.mjs`:** Playwright script rendering all 12-15 real Hirevix templates to 2x A4 WebP (`/public/marketing/templates/`).
2. **`scripts/capture-marketing.mjs`:** Seeded Playwright script capturing real app screens (Analyze report, score ring, line inspector, diff view, Career Radar, Skill Gap, Interview session, Job Match, Application board, Dashboard) in realistic device frames with navy shadows (`/public/marketing/screenshots/`).
3. **Desk-Objects & Pattern Library:** Clean SVG patterns and Gemini editorial illustrations for support, about, and section backgrounds (`/public/marketing/illustrations/`).

---

## 4. Execution Plan & Next Steps

1. **Phase 1: Asset Pipeline & Design Tokens / Patterns**
   - Implement template render script & generate 12-15 A4 template WebPs.
   - Implement app screenshot capture script & generate real UI mockups.
   - Generate desk-objects scene & SVG pattern library.
2. **Phase 2: Master Landing Page Rebuild**
   - Rebuild all 14 sections with real rendered assets, honest reviews state, 4-card AI grid, alternating feature rows, sticky tabs, and 12+ deep FAQs.
3. **Phase 3: Templates & Examples Hubs**
   - Rebuild `/templates` gallery with interactive filters & preview modal.
   - Build `/examples` hub and detailed role pages (SWE, PM, Data, Fresher).
4. **Phase 4: Public Tools & Feature Explainer Pages**
   - Build public unauthenticated ATS Resume Checker landing + tool.
   - Build dedicated feature pages (AI Resume Builder, Tailor, Job Tracker, Career Radar, Interview Arena).
5. **Phase 5: Company, Institutional, Pricing & Blog**
   - Rebuild `/pricing` with full comparison matrix & UPI guarantees.
   - Rebuild `/higher-education` for college placement cells.
   - Rebuild `/about` with authentic founding story and editorial standards.
   - Build `/blog` with empirical recruitment studies.
6. **Phase 6: In-App UI Polish & Cockpit Harmonization**
   - Restyle Dashboard, Analyze, Builder, Tools, and Admin to match the editorial precision aesthetic.
7. **Phase 7: Comprehensive QA & Parity Loop**
   - Audit 1440px and 390px viewports against Enhancv parity criteria.
   - Verify Lighthouse >= 90, zero axe AA failures, and green test suite.

---

*Awaiting user approval of `teardown.md` and `hirevix-gap.md` to begin Step 2 (Asset Pipeline).*

