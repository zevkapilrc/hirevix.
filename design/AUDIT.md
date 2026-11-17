# Hirevix Master UI/UX Redesign — Technical & Architectural Audit
**Role:** Staff Product Designer & Senior Frontend Engineer  
**Status:** Audit Completed & Approved for Implementation  
**Date:** October 2026  
**Brand Identity:** "Deep Wine, Editorial Light"  
**Repository:** `Hirevix-v3` (`/frontend`)

---

## 1. Executive Summary & Design Read
* **Brief Inference:** Hirevix is an AI Career Operating System for students and early-career professionals (Resume → ATS Analysis → Career Intelligence → Job Matching → Interview Prep → Learning → Progress → Next Best Action).
* **Design Read:** "AI Career Operating System for ambitious early-career professionals, with an editorial product-precision language (Linear + Stripe + Enhancv + Notion caliber), leaning toward Deep Wine (#650015, #2B0009) + Warm Paper (#FBF8F6) + Crisp Surface (#FFFFFF) with Fraunces serif display, Geist/Inter UI, and signature Margin Notes / Career Thread elements."
* **Core Dials:**
  - `DESIGN_VARIANCE: 7` (Restrained, disciplined grid with thoughtful asymmetry)
  - `MOTION_INTENSITY: 6` (Physical springs, scroll-reveals, score counters, stroke ring animations)
  - `VISUAL_DENSITY: 4` (Breathable editorial structure, non-crowded cards, 8pt spacing grid)

---

## 2. Inventory of Existing Routes & Page Mappings

| Route | Current Implementation | Target Redesign Experience | Status / Action |
|---|---|---|---|
| `/` | `frontend/app/page.tsx` (Enhancv-style 15 sections) | Deep Wine + Paper editorial homepage: annotated resume hero, Career Thread, 5 questions horizontal tabs, Resume Intelligence split, Career+Jobs bento, Interview+Learning cards, How it works, templates preview, universities band, honest pricing teaser, FAQ, CTA band. | Redesign to Deep Wine / Paper / Fraunces standard |
| `/resume/analyze` | `frontend/app/(app)/resume/analyze/page.tsx` | State A (Upload): Centered large FileDropzone, drag/drop PDF/DOCX, optional JD collapsible, 3 trust notes, sample report quick-load. | Redesign with Deep Wine dropzone & instant validation |
| `/resume/analyze/pipeline` | `frontend/app/(app)/resume/analyze/pipeline/page.tsx` | State B (Scanning): 2-column live scan. Left: resume preview with laser scan line. Right: vertical checklist (Extracting → Validating evidence → 28 ATS checks → Recruiter view → Suggestions) with elapsed time & error/retry. | Polish with Deep Wine theme & refresh survival |
| `/resume/analyze/result/[id]` & `/resume/report/[analysisId]` | `frontend/app/(app)/resume/analyze/result/[id]/page.tsx` | State C (Report): Top row big Readiness Ring (ATS score) + category mini-scores + Recruiter verdict badge + one-line summary. Left 60%: annotated resume (Margin Notes). Right 40%: severity issues with Evidence Chips & "Apply fix". Bottom next steps stepper. | Unify & elevate to signature editorial report |
| `/resume/create` | `frontend/app/(app)/resume/create/page.tsx` & `/builder` | "Resume Forge": Template picker → 3-pane editor (left section nav, center form with evidence-only AI assist, right live A4 preview with typography & spacing controls). Autosave status + live ATS score. | Upgrade layout & styling with Deep Wine tokens |
| `/resume` | `frontend/app/(app)/resume/page.tsx` | Resume workspace: Grid of candidate resumes (thumbnail, score, last analyzed, actions), "New resume" / "Upload & analyze", version comparison. | Rebuild with clean cards & Readiness Rings |
| `/dashboard` | `frontend/app/(app)/dashboard/page.tsx` | App shell dashboard (no heavy sidebar): Next Best Action bar, 5 score cards (Career Strength, ATS, Job Match, Interview Readiness, Skill Progress with delta), Recommended Actions checklist, Career Radar, Recommended Jobs, Skill Gaps, Growth Path timeline. | Redesign with Deep Wine tokens & Next Best Action |
| `/career` | `frontend/app/(app)/career-radar`, `career-path` | Career Radar, Growth Path (month-by-month timeline on Career Thread), Skill Gap (current vs target skills bars). | Consolidate and skin with module indigo/coral accents |
| `/jobs` | `frontend/app/(app)/jobs/page.tsx`, `job-match` | List/detail split view, match ring, "Why it matches", external apply, Kanban applications tracker (Saved → Applied → Interview → Offer → Rejected). | Modernize with teal module accent & clean split |
| `/interview` | `frontend/app/(app)/interview/page.tsx` | Interview Arena: Live Interview, Mock Interview, Quiz, Question Bank. Full-focus session screen, Readiness Ring results, per-answer feedback. | Refine with amber module accent & calm focus mode |
| `/learning` | `frontend/app/(app)/learning/page.tsx` | Personalized roadmap cards by skill, resource list, portfolio project ideas, skill gap link. | Polish with violet module accent |
| `/pricing` | `frontend/app/(marketing)/pricing/page.tsx` | Monthly/annual toggle, Free vs Pro cards, sticky comparison table, honest UPI/Cashfree note, payment status badges. | Update with Deep Wine brand tokens & server plan data |
| `/templates` | `frontend/app/(marketing)/templates/page.tsx` | Template Hub: filter chips (Resume, Cover Letter, Job Apps, Branding), masonry grid with ATS-friendly badges, detail preview modal. | Polish typography & card elevations |
| `/tools` | `frontend/app/(marketing)/tools/page.tsx` | Hub with 7 tool tiles with module accents, clean input/result split layouts. | Align with design system |
| `/organizations` | `frontend/app/enterprise/page.tsx` & `/organizations` | Dual landing for Universities & Placement Cells + Enterprises. Demo booking form, batch readiness heatmap, skill distribution. | Elevate to dark wine-950 executive aesthetic |
| `/about` | `frontend/app/(marketing)/about/page.tsx` | Editorial story hero (serif), product principles, roadmap preview, honest contact. | Rebuild with warm Fraunces typography |
| `/signin`, `/signup` | `frontend/app/(auth)/signin`, `signup` | Split-screen: Left auth form (Google + email/password), right dark wine-950 panel with Career Thread art. Post-signup 3-step onboarding. | Redesign with deep wine visual anchor |
| `/settings` | `frontend/app/(app)/settings/page.tsx` | Tabs: Profile, Career goals, Notifications, Privacy & data export/delete, Subscription, Security. | Clean settings panels |
| `/admin` | `frontend/app/admin/page.tsx` | High-density administrative workspace: Users, Subscriptions, Payments, System health, AI usage, Audit logs. | Consistent design tokens |
| `/design-system` | *New Dev Route* | Complete living showcase of all UI primitives, states, tokens, buttons, rings, margin notes. | Create under `frontend/app/design-system` |

---

## 3. Component & State Inventory

### 3.1 State Stores (Zustand & Context)
- `useResumeAIStore`: Active uploaded file, target JD, analysis state, current diagnostic report data.
- `useCareerProfileStore`: Candidate profile, readiness score, target roles, skill proficiencies.
- `useNotificationStore`: Bell notifications, system alerts, read/unread states.
- `useTemplateEngineStore`: Active resume template ID, color theme, typography choices.
- `FirebaseAuthProvider`: User authentication, session tokens, user metadata.
- `ResumeProvider`: Backward-compatible legacy context bridging file uploads.

### 3.2 APIs & Backend Contracts (Preserved Exactly)
- `/api/analyze-resume` & `/api/resume/analysis/[id]`: Consumes FastAPI backend 28-check ATS engine and evidence verification.
- `/api/parse-resume`: Multipart PDF/DOCX text & section parser.
- `/api/cashfree/*`: Cashfree payment tokenization, order creation, UPI QR verification, subscription webhooks.
- `/api/groq/*` & `/api/ai/*`: LLM bullet rewriter and summary generation (evidence-only rule).
- `/api/admin/*`: Admin metrics, user list, payment history.

---

## 4. Design System Tokens Mapping

### 4.1 Primary Brand Palette ("Pure White & Deep Wine")
- `page`: `#FFFFFF` (Pure white page background everywhere)
- `surface`: `#FFFFFF` (Cards, elevated panels, modal dialogs)
- `wine-950`: `#2B0009` (Dark hero/footer base, deepest text)
- `wine-900`: `#650015` (Brand anchor — primary buttons, logo, key accents)
- `wine-800`: `#7D0A24` (Hover of primary)
- `wine-700`: `#9A1E3A` (Active links, chart primary, focus rings)
- `wine-500`: `#C2415D` (Secondary accents, highlights)
- `wine-200`: `#EFC3CE` (Borders on tinted surfaces, card hover borders)
- `wine-100`: `#F8E9ED` (Selection background, micro-chips)
- `wine-50`: `#FCF5F7` (Subtle hover surfaces, soft radial wash)
- `ink-900`: `#16101A` (Headings)
- `ink-700`: `#473D44` (Body text)
- `ink-500`: `#766B72` (Muted labels)
- `line`: `#EBE4E7` (Hairlines/dividers)

### 4.2 Supporting Palette (Coolors-calibrated to harmonise with wine)
- `gold`: `#C9A24B`, tint `#F6EDD6` (Pro/premium badges, rare single highlight)
- `teal`: `#0F4C4A`, light `#1F8A7A`, tint `#E4F1EE` (Growth, Jobs, counter-colour)
- `sage`: `#A9C5B0`, tint `#EEF4F0` (Calm secondary chips, learning progress)
- `indigo`: `#3B4A7A`, tint `#E9ECF6` (Info, dense tables, Career module)
- `coral`: `#E0603F`, tint `#FCEBE5` (Skill gaps, high-energy warnings)

### 4.3 Module Accent Accents (Dots, chips, chart series only: <= 5% visual budget)
- `module-resume`: `#9A1E3A` (Wine)
- `module-career`: `#3B4A7A` (Slate Indigo)
- `module-jobs`: `#0F4C4A` (Deep Teal)
- `module-interview`: `#C98A1B` (Amber)
- `module-learning`: `#7A4FC2` (Violet)
- `module-skillgap`: `#E0603F` (Coral)

### 4.4 Semantic Status
- `success`: `#1F8A5B` (tint `rgba(31, 138, 91, 0.08)`)
- `warning`: `#C98A1B` (tint `rgba(201, 138, 27, 0.08)`)
- `danger`: `#C2272D` (tint `rgba(194, 39, 45, 0.08)`)
- `info`: `#3B4A7A` (tint `rgba(59, 74, 122, 0.08)`)

### 4.4 Typography Scale
- Display / Headings: `Fraunces` variable serif (-0.02em tracking, weights 500-600)
- UI & Body: `Geist` / `Inter` variable (neutral, crisp, readable)
- Monospace / Numbers: `JetBrains Mono` with `tabular-nums`

---

## 5. Architectural Risks & Mitigation Strategies

1. **Risk: Breaking Backend API Contracts**
   - *Mitigation:* Strictly zero changes to FastAPI endpoints, request headers, payload shapes, or payment flows. Only consume and display data.
2. **Risk: Pipeline Upload & Polling Failure on Refresh**
   - *Mitigation:* The analysis ID and resume metadata are stored immediately in `sessionStorage` and reflected in URL parameters (`/resume/report/[analysisId]`). The pipeline polls with exponential backoff (max 30s timeout) and includes graceful retry/upload buttons.
3. **Risk: Layout Drift & Inconsistent Radii**
   - *Mitigation:* Enforce centralized tokens in `/src/styles/tokens.css` and `tailwind.config.ts`. Lock radius hierarchy: buttons (12px), chips (9999px), cards (20px), large panels (28px).
4. **Risk: Accessibility & Contrast (WCAG AA)**
   - *Mitigation:* Verify minimum 4.5:1 contrast for all text over paper/rose surfaces. Ensure focus rings are visible (`focus-visible:ring-2 focus-visible:ring-wine-700`). Add `prefers-reduced-motion` fallbacks across all animations.
5. **Risk: Social Proof Hallucination**
   - *Mitigation:* Zero fake user counts, fabricated logos, or made-up testimonials. Honest product component previews only.
