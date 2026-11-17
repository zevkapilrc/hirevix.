# HIREVIX FULL PLATFORM REPOSITORY AUDIT REPORT
**Product:** HIREVIX — "Your AI Career Operating System"  
**Audit Team:** Principal Product Design & Architecture Team  
**Scope:** Full Technology Stack, Information Architecture, Data Flow, Security & UX Inventory  
**Status:** STEP 1 REPOSITORY AUDIT DELIVERABLE  
**Date:** November 5, 2026  

---

## 1. Executive Summary

This empirical repository audit establishes the technological foundation and architectural baseline of **Hirevix (CareerIQ-v3)** prior to implementing the master redesign.

### Key Findings:
1. **Core Technology Stack:**
   - **Frontend:** Next.js 14.1 (App Router), React 18.2, TypeScript 5.3, Tailwind CSS 3.4.
   - **Backend:** FastAPI (Python), PostgreSQL / Supabase, SQLite local fallbacks, Redis caching hooks.
   - **Design Architecture:** Canonical design tokens in `frontend/src/styles/tokens.ts` and `tokens.css`.
2. **Scope of Routes:**
   - Discovered **162 total page routes** spanning public marketing funnels, authenticated cockpits, administrative portals, enterprise interfaces, and dynamic detail routes.
   - Discovered **28 Next.js API routes** and **23 FastAPI backend route modules**.
3. **Deterministic Engines (Preserved Invariants):**
   - 28-point deterministic ATS parser (`backend/app/services/ats_engine.py` / `frontend/src/modules/templates/`).
   - STAR evidence verification pipeline (`Situation`, `Task`, `Action`, `Result`).
   - Multi-vector Career Radar similarity graphs.
   - UPI QR payment order state machine (`FREE`, `PAYMENT_PENDING`, `PRO_ACTIVE`, `PAYMENT_FAILED`, `PRO_EXPIRED`).
4. **Primary Deficits Identified:**
   - **Navigation Fragmentation:** Inconsistent navbar links across legacy route groups; missing the mandatory 8-item primary structure (*Home, Resume, Templates, Career, Interview, Jobs, Learning, Tools*).
   - **Promotional Bleed:** Authenticated pages occasionally featured oversized promotional marketing headers rather than focused workspace cockpits.
   - **Template Fidelity Gap:** Templates were historically represented via static mock SVGs rather than true 2x A4 renders with realistic sample personas.
   - **Lack of Deep Educational Content:** Pages lacked the editorial authority and hiring rubrics seen on established competitors like Enhancv.

---

## 2. Technology & Architecture Audit

### 2.1 Frontend Architecture (`frontend/`)
- **Framework:** Next.js 14.1.0 using App Router (`app/` directory).
- **TypeScript:** Strict type checking configured (`tsconfig.json`).
- **Styling:** Tailwind CSS 3.4 with centralized custom properties in `src/styles/tokens.css` and TypeScript declarations in `src/styles/tokens.ts`.
- **Typography:** Multi-font stack configured via `next/font`:
  - `Inter`: Primary body typography, UI labels, form controls.
  - `Sora`: Display headlines, section headers.
  - `Newsreader`: Editorial serif accents.
  - `JetBrains Mono`: ATS tags, diagnostic scores, monospace telemetry.
- **State Management:** Zustand stores (`useAuthStore`, `useCareerProfileStore`, `useTemplateEngineStore`, `useHelixStore`, `useSavedJobsStore`).
- **Icons:** HugeIcons + Lucide React (clean SVG vectors, zero emojis).

### 2.2 Backend Architecture (`backend/`)
- **Framework:** FastAPI with Python asynchronous route handlers.
- **Database & ORM:** SQLAlchemy with PostgreSQL (Supabase) and SQLite local development compatibility.
- **Authentication:** JWT Bearer tokens with Supabase session validation and role-based permissions (`admin`, `enterprise_admin`, `candidate`).
- **Payment Gateway:** Cashfree SDK + custom UPI QR verification pipeline with proof upload storage and admin review dashboard.

---

## 3. Route Discovery & Structural Classification

All 162 routes have been cataloged in [`ROUTE_INVENTORY.md`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/ROUTE_INVENTORY.md):

| Category | Route Count | Existing State & Finding | Planned Architectural Action |
| :--- | :--- | :--- | :--- |
| **Public Marketing** | 38 routes | High-level marketing pages (`/`, `/pricing`, `/about`, `/features/*`). | Rebuild with editorial cadence, real product captures, 14-section homepage rhythm. |
| **Authenticated Workspace** | 71 routes | User cockpit, Builder, Analyzer, Career Twin, Missions, Jobs, Interview. | Unify with compact headers, persistent breadcrumbs, and real-time live preview. |
| **Admin Portal** | 16 routes | Enterprise backoffice (`/admin/*`), payments, UPI proofs, user management. | Redesign with Linear-grade compact tables, filters, search, and audit trails. |
| **Authentication** | 4 routes | Login, signup, enterprise gateway. | Refined split-screen layouts with custom Gemini editorial illustrations. |
| **Dynamic Routes** | 8 routes | Parameterized detail views (`[slug]`, `[id]`, `[analysisId]`). | Standardize layout wrappers, breadcrumbs, and error fallbacks. |
| **System / Diagnostics** | 7 routes | Error boundaries, offline, maintenance, `/design/signals`. | Style with custom editorial error illustrations (`system-404`, `system-500`). |
| **Enterprise / Legacy** | 18 routes | Institutional campus placement and legacy paths. | Consolidate under official `/organizations` and `/higher-education` routes. |

---

## 4. Functionality & Security Preservation Invariants

The master redesign enforces strict preservation of existing logic:
1. **User Isolation:** All user documents, career profiles, and resume analyses are scoped to `auth.uid()`; zero global state leakage.
2. **Deterministic ATS Engine:** Scoring uses transparent, mathematically bounded rubrics (0 to 100); zero fabricated pass rates.
3. **Server-Enforced Subscription Logic:** Pro features remain gated on the server; the frontend displays statuses (`FREE`, `PAYMENT_PENDING`, `PRO_ACTIVE`, `PAYMENT_FAILED`, `PRO_EXPIRED`) returned by authenticated APIs.
4. **UPI Payment Security:** UTR references, payee VPA, and uploaded receipts must pass existing validation guardrails; admin approval required for manual activation.

---

## 5. Audit Conclusion & Next Steps

The repository possesses a strong, mature technological foundation with comprehensive backend services and extensive template capabilities. The primary deficit has been UI/UX fragmentation, inconsistent navigation hierarchies, and a lack of real product assets on public pages.

Following user approval of this audit and the accompanying planning documents, we will systematically implement the 8-phase execution roadmap.

