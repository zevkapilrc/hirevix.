# Hirevix Phase 16 — Master Implementation Roadmap & Governance

**Date:** 2026-11-17  
**Auditor / Team:** Full Multidisciplinary Product Engineering Team  
**Governing Standard:** Strict phase-by-phase execution with test verification and no unreviewed rewrites  

---

## 1. Executive Roadmap Overview

This roadmap details the sequential transformation of the Hirevix platform from its current state into an enterprise-grade AI Career Operating System. 

In strict adherence to the Phase 16 protocol, each phase represents a self-contained product milestone with explicit acceptance criteria, automated test verification, and visual proof before proceeding to subsequent phases.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       HIREVIX PHASE 16 EXECUTION FLOW                       │
├─────────────────┬─────────────────┬───────────────────┬─────────────────────┤
│   PHASE 16.0    │   PHASE 16.1    │    PHASE 16.2     │     PHASE 16.3      │
│ Discovery/Audit │  Design System  │ Application Shell │ Page-by-Page Transf.│
│   (COMPLETED)   │   & Tokens      │ & Global Nav      │  (Domains A through │
├─────────────────┼─────────────────┼───────────────────┼────────── J) ───────┤
│   PHASE 16.4    │   PHASE 16.5    │    PHASE 16.6     │  PHASES 16.7 - 16.8 │
│ Frontend-Backend│     Feature     │ Multi-Viewport    │  Performance, A11y, │
│ Traceability    │  Completeness   │ Quality Assurance │  Full Regression    │
└─────────────────┴─────────────────┴───────────────────┴─────────────────────┘
```

---

## 2. Phase-by-Phase Implementation Plan

### Phase 16.0 — Full Product Discovery & Audit (COMPLETED)
- **Scope:** Complete discovery of all 190 routes, 23 Next.js API handlers, 22 backend router modules, 68 database models, and shadow component directories.
- **Deliverables:**
  - `docs/phase16/PRODUCT_INVENTORY.md`
  - `docs/phase16/ROUTE_DESIGN_AUDIT.md`
  - `docs/phase16/FRONTEND_BACKEND_MAPPING.md`
  - `docs/phase16/DESIGN_SYSTEM_STRATEGY.md`
  - `docs/phase16/IMPLEMENTATION_ROADMAP.md`
- **Acceptance Criteria:** 100% routes accounted for; zero invented statistics; repository-verified facts only.

---

### Phase 16.1 — Canonical Design System Foundation & Component Unification
- **Objective:** Eliminate token discrepancy, retire legacy Navy/Wine tokens, resolve duplicate component shadow directories (`frontend/components/ui/` vs `frontend/src/components/ui/`), and implement unified design primitives.
- **Tasks:**
  1. Unify `tokens.css` with the approved palette: White surfaces (`#FFFFFF`), Lavender base (`#FAF8FF`), Royal Purple (`#5B3FD9`), and Deep Ink (`#1B1535`).
  2. Implement standardized typography scale with Plus Jakarta Sans, Inter, and Space Grotesk.
  3. Consolidate and enhance core primitives: `Button`, `Input`, `Select`, `Dropdown`, `Dialog`, `Tabs`, `Tooltip`, `Card`, `Badge`, `Skeleton`, `EmptyState`, `ErrorPanel`.
  4. Ensure all primitives have built-in `focus-visible` rings, loading states, and dark/light support.
- **Acceptance Criteria:** Zero TypeScript errors; all 82 existing regression tests pass; duplicate component directory deprecated cleanly.

---

### Phase 16.2 — Universal Application Shell, Navigation & Command Center
- **Objective:** Establish seamless, responsive, and visually harmonious navigation across public, authenticated, and mobile views.
- **Tasks:**
  1. Refactor `MarketingNavbar.tsx` and `HirevixFooter.tsx` to match the Linear/Stripe design standard (crisp 1px hairline borders, high contrast).
  2. Modernize authenticated application shell (`Sidebar`, `ContextNavbar`, `ProfileMenu`) with clean collapse behavior.
  3. Perfect `MobileBottomNav.tsx` and mobile drawer navigation at 360px and 390px.
  4. Upgrade `GlobalCommandCenterUniversal.tsx` (Cmd+K) with instant route search and recent actions.
- **Acceptance Criteria:** Zero navigation overflow; seamless keyboard navigation; active route indicators accurate across all 190 routes.

---

### Phase 16.3 — Domain-by-Domain Experience Transformation

#### Phase 16.3A: Marketing & Public Surfaces (21 Routes)
- Redesign Homepage (`/`), Features (`/features/*`), Pricing (`/pricing`), About (`/about`), and FAQ (`/faq`).
- Remove frivolous purple glows and generic illustrations; introduce high-fidelity UI previews, clear benefit callouts, and clean pricing toggles.

#### Phase 16.3B: Resume Ecosystem (16 Routes)
- Redesign Resume Analyzer (`/resume/analyze`), Multi-step Builder (`/resume/builder`), Tailoring (`/resume/tailoring`), and Master ATS Report (`/resume/report/[id]`).
- Structure the ATS report into an executive summary, interactive 28-point inspection checklist, side-by-side text preview, and 1-click issue remediations.

#### Phase 16.3C: Templates Ecosystem (8 Routes)
- Upgrade Template Gallery (`/templates/*`) with live interactive previews, font toggle, ATS parseability scores, and categorized filter drawers.

#### Phase 16.3D: Career Intelligence (18 Routes)
- Elevate Career Twin (`/career-twin`), Skill DNA (`/skill-dna`), Adaptive Missions (`/career/missions`), and Graph Explorer (`/career-explorer`) into structured telemetry dashboards.

#### Phase 16.3E: Interview Studio & Arena (21 Routes)
- Transform Interview Arena (`/interview/arena`), Live Session (`/interview/session/[id]`), and Rubric Review (`/interview/report/[id]`) into an executive rehearsal studio.

#### Phase 16.3F: Jobs & Opportunities (11 Routes)
- Redesign Job Search (`/jobs`), Fit Engine (`/job-match`), and Application Tracker (`/jobs/tracker`) with high-density table views and responsive Kanban.

#### Phase 16.3G: Learning Ecosystem & Paths (7 Routes)
- Redesign Course Catalog (`/learning/courses`), Roadmap (`/learning-roadmap`), and Skill Progress (`/learning/progress`).

#### Phase 16.3H: Career Tools & Utilities (13 Routes)
- Standardize all 13 tools (LinkedIn Optimizer, Cover Letter, Elevator Pitch, Salary Predictor) onto a unified two-pane "Tool Canvas" layout.

#### Phase 16.3I: Candidate Dashboard, Profile & Billing (10 Routes)
- Redesign Candidate Dashboard (`/dashboard`), Profile (`/profile`), Settings (`/settings/*`), and Subscription Management (`/subscription`).

#### Phase 16.3J: Admin & Enterprise Portals (28 Routes)
- Polish Administrative Governance (`/admin/*`) and University Enterprise (`/enterprise/*`) with dense data tables, audit filters, and export controls.

---

### Phase 16.4 — Frontend-Backend Alignment & Verification
- Verify that every user interaction on all 190 pages communicates with its corresponding backend API endpoint using canonical `/api/v1/*` contracts.
- Eliminate silent client fallbacks for missing data; replace with informative, actionable error states.

### Phase 16.5 — End-to-End Workflow Completeness
- Exercise actual business logic across the 5 core candidate journeys:
  1. Upload -> Parse -> ATS Score -> Tailor -> Export.
  2. Search Job -> Calculate Match -> Save -> Track Application.
  3. Select Role -> Start Arena Session -> Answer Question -> View Rubric Score.
  4. View Skill Gap -> Accept Adaptive Mission -> Complete Task -> Update Twin.
  5. Select Pro Plan -> Sandbox Order -> Confirm Webhook -> Access Gated Features.

### Phase 16.6 — Multi-Viewport Visual & Technical Verification
- Run automated browser tests across 5 canonical viewports (360px, 390px, 768px, 1024px, 1440px).
- Verify zero horizontal overflow, no clipped text, no broken modal boundaries, and capture representative screenshots.

### Phase 16.7 — Performance, Core Web Vitals & Accessibility
- Lighthouse audit on representative routes (target: >90 Performance, >95 Accessibility).
- Ensure 100% WCAG AA contrast compliance and full keyboard navigation.

### Phase 16.8 — Master Regression & Acceptance Sign-off
- Execute full test suite (backend pytest, frontend node tests, Playwright workflows, TypeScript checks).
- Produce final Phase 16 completion report.

---

## 3. Risk Matrix & Mitigation Strategies

| Risk | Impact | Mitigation Strategy |
|---|---|---|
| **Breaking Existing Routes or Layouts** | High | Pre-flight route regression testing; preserve existing Next.js App Router folder structure and layout hierarchies. |
| **Silent Mock Fallbacks Masking Backend Bugs** | High | Remove silent catch blocks that return fake success data; log real diagnostic errors and display retry controls. |
| **Component Regression During Unification** | Medium | Maintain re-export compatibility in `frontend/components/ui/index.ts` while pointing implementations to canonical `frontend/src/components/ui/`. |
| **Performance Degradation from Rich Visuals** | Medium | Eliminate heavy CSS backdrop-blur filters and unoptimized SVGs; rely on CSS variables and lightweight 1px borders. |
| **Mobile Breakage on Complex Dashboards** | Medium | Employ responsive container queries and collapsible sidebars; enforce zero horizontal overflow at 360px. |

---

## 4. Phase 16.0 Completion & Sign-off Gate

**Status:** **PHASE 16.0 DISCOVERY AND AUDIT COMPLETE**  
The entire platform has been audited, all 190 routes discovered and categorized, design tokens analyzed, frontend-to-backend mappings established, and this implementation roadmap authored.

**Next Immediate Step:** Awaiting user review and authorization to proceed to **Phase 16.1 (Canonical Design System Foundation & Component Unification)**.

