# HIREVIX — PHASED IMPLEMENTATION & EXECUTION ROADMAP
**Product:** HIREVIX — Your AI Career Operating System  
**Standard:** 8-Phase Systematic Implementation & Production Verification Plan  
**Status:** Architecture Blueprint (Step 5 - Pending User Approval)  
**Date:** November 2026  

---

## 1. Phased Execution Overview

To guarantee zero regression, total fidelity to the **Hirevix Definitive UI Reference Standard (White Canvas, Soft Lavender, Royal Purple)**, and 100% preservation of deterministic backend logic, implementation proceeds systematically across eight distinct phases.

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Phase 1: IA & Navigation → Phase 2: Tokens & Design System → Phase 3: Public Platform (Home + 7 Hubs)   │
│ Phase 4: Flagship Resume Suite → Phase 5: Career & Jobs → Phase 6: Learning & Tools → Phase 7: Admin    │
│ Phase 8: Quality Assurance, TypeScript Validation & Multi-Viewport Verification                         │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Phase-by-Phase Execution Breakdown

### Phase 1 — Information Architecture & Navigation Foundations
- **Deliverables:**
  - Build universal, responsive `Navbar` supporting the strict 8-pillar hierarchy: Home, Resume, Templates, Career, Interview, Jobs, Learning, Tools.
  - Implement 7 compact, high-contrast `MegaMenu` dropdowns with parent links fully navigable.
  - Implement mobile slide-out `MobileAccordionDrawer` with touch targets `>= 44px`.
  - Wire dynamic auth menu (Guest CTAs vs. User Account Menu with `PRO_ACTIVE`, `FREE`, and `PAYMENT_PENDING` badge indicators).
- **Target Files:**
  - `frontend/src/navigation/components/Navbar.tsx`
  - `frontend/src/navigation/components/MegaMenu.tsx`
  - `frontend/src/navigation/components/MobileAccordion.tsx`
  - `frontend/src/navigation/components/UserAccountMenu.tsx`

---

### Phase 2 — Design System & Centralized Tokens
- **Deliverables:**
  - Update `tailwind.config.ts` and `frontend/app/globals.css` to encode the exact visual replication palette:
    - Pure white canvas (`#FFFFFF`)
    - Soft lavender tints (`#F8F7FF`, `#F3F0FF`, `#EBE5FF`)
    - Royal purple primary action (`#7047EB`, hover `#5E36D9`)
    - Ink typography (`#0F172A`, `#475569`, `#64748B`)
    - Uniform 20px card radius (`rounded-[20px]`) and pill buttons (`rounded-full`)
    - Multi-layered soft drop shadows (`shadow-card`, `shadow-hover`, `shadow-popover`)
  - Build core UI primitives: `Button`, `Card`, `BentoCard`, `Badge`, `Input`, `ScoreGauge`, `A4PreviewCanvas`, `DiffViewer`.
- **Target Files:**
  - `frontend/tailwind.config.ts`
  - `frontend/app/globals.css`
  - `frontend/components/ui/*`

---

### Phase 3 — Public Platform (Homepage & 7 Product Hubs)
- **Deliverables:**
  - **Homepage (`/`):** Complete editorial rebuild with all 22 specified sections in exact order (Hero, Value Prop, Product Previews, Showcase Bentos, Pipeline, Pricing, FAQ, Final CTA).
  - **7 Parent Hub Pages:**
    - `/resume` (Resume Suite Landing)
    - `/templates` (Template Hub)
    - `/career` (Career Intelligence Hub)
    - `/interview` (Interview Preparation Hub)
    - `/jobs` (Job Opportunities Hub)
    - `/learning` (Upskilling Hub)
    - `/tools` (Career Utility Directory)
  - **Supporting Pages:** `/pricing`, `/about`, `/organizations`, `/contact`, `/help`, `/privacy`, `/terms`, `/refund`.
- **Target Files:**
  - `frontend/app/page.tsx`
  - `frontend/app/(marketing)/*`

---

### Phase 4 — Flagship Resume Product Suite
- **Deliverables:**
  - **Resume Builder (`/resume/builder`):** 3-column split workstation (Toolbar, Draggable Section Rail, Form Inputs with AI STAR assistant, Live Zoomable A4 Canvas).
  - **Resume Analyzer (`/resume/analyzer`):** 28-point deterministic ATS diagnostic results with circular score gauge, line-by-line red/amber/green bullet highlights, and "Fix in Builder" CTA.
  - **Resume Tailoring (`/resume/tailor`):** Keyword extraction, side-by-side diff comparison, and accept/reject controls.
  - **My Resumes (`/resume/my-resumes`):** Document vault with versioning and export controls.
  - **Templates Gallery (`/templates/resume`):** Integration of all 15 production templates with 2x WebP A4 renders.
- **Target Files:**
  - `frontend/app/(app)/resume/builder/*`
  - `frontend/app/(app)/resume/analyze/*`
  - `frontend/app/(app)/resume/tailor/*`
  - `frontend/app/(app)/resume/my-resumes/*`
  - `frontend/app/(marketing)/templates/*`

---

### Phase 5 — Career Intelligence, Jobs & Interview Suites
- **Deliverables:**
  - **Career Platform:**
    - `/career/explorer` (Role search, salary bands, skill requirements)
    - `/career/roadmap` (Milestone progress timeline)
    - `/career/twin` (Grounded career co-pilot)
    - `/career/skill-passport` (Verifiable project proofs)
    - `/career/missions` (Weekly career challenges)
  - **Interview Platform:**
    - `/interview/questions` (Filterable question bank)
    - `/interview/preparation` (Guided STAR worksheet studio)
    - `/interview/mock` (Interactive practice simulation)
  - **Jobs & Tracking:**
    - `/jobs` (Role discovery with personalized match scores)
    - `/jobs/[id]` (Job detail view with instant "Tailor Resume" CTA)
    - `/jobs/tracker` (Visual Kanban application pipeline)
- **Target Files:**
  - `frontend/app/(app)/career/*`
  - `frontend/app/(app)/interview/*`
  - `frontend/app/(app)/jobs/*`

---

### Phase 6 — Learning Platform & Tools Directory
- **Deliverables:**
  - **Learning Suite:**
    - `/learning/courses` (Curated technical courses)
    - `/learning/paths` (Role-specific transition curriculums)
    - `/learning/my-learning` (Personal progress tracker)
  - **Tools Directory:**
    - `/tools` (Centralized micro-tool directory)
    - Specialized tools (`/tools/resume`, `/tools/writing`, `/tools/career`, `/tools/job`, `/tools/interview`)
- **Target Files:**
  - `frontend/app/(marketing)/learning/*`
  - `frontend/app/(marketing)/tools/*`

---

### Phase 7 — Admin Operational Console
- **Deliverables:**
  - Modern, Linear-grade administrative tables with search, status filters, and pagination.
  - `/admin/overview` (Platform telemetry and system health)
  - `/admin/users` (User account management and license tier inspection)
  - `/admin/upi-verification` (Manual UTR verification desk with screenshot review, atomic Pro activation, and rejection dialogs)
  - `/admin/ai-usage` (Token consumption and parser latency metrics)
- **Target Files:**
  - `frontend/app/admin/*`

---

### Phase 8 — Comprehensive QA, Build Validation & Multi-Viewport Verification
- **Deliverables:**
  - Multi-viewport screenshot verification across Desktop (1440px), Tablet (768px), and Mobile (390px).
  - Full TypeScript compilation validation: `npx tsc --noEmit` with zero newly introduced type errors.
  - Next.js production build validation: `npm run build`.
  - Complete user journey verification (Journeys A through F).
  - Author and deliver final `QA_REPORT.md` and `IMPLEMENTATION_PROGRESS.md`.

---

## 3. Strict Pre-Implementation Stop Condition

> [!CAUTION]
> As mandated by Section 3.4, Section 17, and Section 21 of the master redesign specification:  
> **The multidisciplinary team must STOP HERE and present all audit findings, architecture deliverables, and the phased implementation plan for user review. No application source code will be modified until explicit user approval is granted.**

