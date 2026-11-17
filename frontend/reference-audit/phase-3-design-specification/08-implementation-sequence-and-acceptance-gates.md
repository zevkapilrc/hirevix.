# HIREVIX — PHASE 3 SPECIFICATION: IMPLEMENTATION SEQUENCE & ACCEPTANCE GATES

**Document Reference:** `HRVX-P3-08-IMPLEMENTATION-SEQUENCE`  
**Status:** Staged, Reversible Implementation Roadmap  
**Date:** October 28, 2026  
**Auditor:** Principal Release Engineer & Systems Architect  
**Workspace:** `C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend`  

---

## 1. Release Philosophy: Staged, Dependency-Aware & Reversible

The redesign of a 160-page mission-critical production platform cannot be executed as a "big-bang" rewrite. It must proceed through five distinct, reversible stages. Each stage is gated by strict automated tests and manual acceptance criteria. If any gate fails, the change must be rolled back immediately without affecting other tiers.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       STAGED IMPLEMENTATION PIPELINE                        │
│                                                                             │
│  [ Stage 1: Design System Foundations ]                                     │
│                    │                                                        │
│                    ▼ (Gate 1 Passed)                                        │
│  [ Stage 2: Component Deduplication & Adapters ]                            │
│                    │                                                        │
│                    ▼ (Gate 2 Passed)                                        │
│  [ Stage 3: Navigation & Master Shell Consolidation ]                       │
│                    │                                                        │
│                    ▼ (Gate 3 Passed)                                        │
│  [ Stage 4: Staged Page-Family Redesign Rollout ]                           │
│                    │                                                        │
│                    ▼ (Gate 4 Passed)                                        │
│  [ Stage 5: Micro-Interactions, Telemetry & Final Polish ]                  │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Stage-by-Stage Implementation Specifications

### Stage 1: Design System Foundations & Token Unification
- **Objective:** Eliminate token divergence by making `tokens.css` the exclusive canonical source of truth and resolving the 60 files containing legacy wine hex codes.
- **Prerequisites:** All Phase 3 specification documents reviewed and approved.
- **Affected Files:**
  - `frontend/src/styles/tokens.css` (verify font-family variable bindings).
  - `frontend/src/lib/designSystem.ts` (deprecate hardcoded wine constants; re-export CSS variable maps).
  - 60 component/landing files containing `#30252A` and `#F1E4E9` (repoint to `text-navy-900`, `bg-navy-50`, `border-slate-200`).
- **Tests to Run:**
  - `npm run lint` / `tsc --noEmit`
  - `node --test tests/smoke.test.mjs`
- **Acceptance Criteria:**
  - Zero hardcoded `#30252A` or `#F1E4E9` instances remain in application components.
  - Page layouts render with proper contrast on `#FFFFFF` and `#F8FAFC`.
- **Rollback Approach:** Git revert of the foundation token commit.
- **Blocking Conditions:** Any TypeScript type errors or styling regressions in existing layouts block progression to Stage 2.

---

### Stage 2: Component Deduplication & Dual-Prop Adapters
- **Objective:** Resolve the 27 duplicate component filenames between `frontend/components/ui/` and `frontend/src/components/ui/` without breaking existing imports.
- **Prerequisites:** Stage 1 gate passed.
- **Affected Files:**
  - `frontend/src/components/ui/Button.tsx` (add `isLoading?: boolean`, `variant="tint"`, `asChild`).
  - `frontend/src/components/ui/Input.tsx` (add `leftIcon`, `rightIcon`, `error`).
  - `frontend/src/components/ui/Tag.tsx` (add `removable`, `onRemove`).
  - `frontend/components/ui/index.ts` (re-export canonical primitives from `@/src/components/ui`).
- **Tests to Run:**
  - `tsc --noEmit`
  - Automated component prop contract test.
  - Test `/tools/career-path` and `/tools/interview` (which import `@/components/ui`).
- **Acceptance Criteria:**
  - Both `loading` and `isLoading` props render loading spinners on buttons.
  - Zero broken imports across all 16 consumer files of `@/components/ui`.
- **Rollback Approach:** Revert `frontend/components/ui/index.ts` to restore isolated local implementations.
- **Blocking Conditions:** Any missing prop error or broken button behavior blocks progression to Stage 3.

---

### Stage 3: Navigation & Master Shell Consolidation
- **Objective:** Standardize on `MarketingLayout` and `DashboardLayout`, removing duplicate headers and eliminating sidebar collisions.
- **Prerequisites:** Stage 2 gate passed.
- **Affected Files:**
  - `frontend/app/(app)/layout.tsx` (wrap authenticated routes in unified `DashboardLayout`).
  - `frontend/app/(marketing)/features/layout.tsx` (remove rogue collapsible sidebar that collided with marketing header).
  - `frontend/src/components/layout/MobileBottomNav.tsx` (ensure it only mounts on authenticated mobile routes, not on public marketing or admin pages).
- **Tests to Run:**
  - `node --test tests/adminAuthAndRouting.test.mjs`
  - Multi-viewport navigation test across 390px, 768px, and 1440px.
- **Acceptance Criteria:**
  - Marketing pages have only the sticky frosted top header and footer.
  - Authenticated dashboard pages have the unified collapsible 64px/240px sidebar and top telemetry bar.
  - Mobile bottom navigation clears screen bottom with `pb-20` padding and does not clip content.
- **Rollback Approach:** Restore previous layout files.
- **Blocking Conditions:** Any layout collision (double navbar, double sidebar) blocks progression to Stage 4.

---

### Stage 4: Staged Page-Family Redesign Rollout
- **Objective:** Redesign page surfaces family by family, prioritizing flagship high-impact pages first.
- **Execution Sub-Stages:**
  - **Stage 4A (Flagship Pages):**
    - Flagship Homepage (`/`): Split-hero with interactive radial ATS preview and monochrome logo bar.
    - ATS Diagnostic Report (`/resume/report/[id]`): 4-pillar accordions, radial score dial, and anchored `MarginNote` gutters.
    - A4 Resume Builder (`/resume/builder`): 3-zone editor with live A4 paper canvas and zoom controls.
    - Transparent Pricing (`/pricing` & `/checkout`): Domestic ₹99/mo UPI QR checkout with UTR verification.
  - **Stage 4B (Core Workspaces):**
    - Job Tracker (`/jobs/tracker`): Dual-view toggle (Kanban vs Spreadsheet).
    - AI Mock Interview (`/interview` & `/interview/[id]`): Audio waveform visualizer and ElevenLabs speech.
    - Career Twin (`/twin`) & Proof-of-Skill Passport (`/passport`).
  - **Stage 4C (Enterprise & Administration):**
    - Enterprise Workspace (`/enterprise/*`) and Admin Payments Panel (`/admin/payments`).
  - **Stage 4D (Long-Tail Pages):**
    - Learning hub, legal pages, utility error pages, and standalone tools.
- **Tests to Run:**
  - All 6 native test suites: `node --test tests/*.test.mjs`.
  - Manual verification on 390px mobile, 768px tablet, and 1440px desktop.
- **Acceptance Criteria:**
  - All 160 pages render with the canonical Deep Navy & Pure White design language.
  - Zero functional regressions in ATS scoring, resume editing, UPI checkout, or voice interviews.
- **Rollback Approach:** Individual page components can be reverted independently due to modular isolation.
- **Blocking Conditions:** Any failure in `tests/atsEngine.test.mjs` or `tests/upiPayment.test.mjs` blocks deployment immediately.

---

### Stage 5: Micro-Interactions, Telemetry & Final Polish
- **Objective:** Finalize 150ms transitions, optimize SVG radial gauges, verify `prefers-reduced-motion`, and perform final accessibility audit.
- **Prerequisites:** Stage 4 complete across all page families.
- **Affected Files:** Framer motion variants, SVG gauge animations, keyboard focus indicators.
- **Tests to Run:**
  - Full automated lighthouse accessibility audit (Target: 95+ Score).
  - WCAG contrast verification on all rendered surfaces.
- **Acceptance Criteria:**
  - Zero layout shifts (CLS < 0.05).
  - Tab order flows logically with 2px visible focus rings.
  - Screen reader announcements work on ATS scan results.

---
*End of Document 08.*

