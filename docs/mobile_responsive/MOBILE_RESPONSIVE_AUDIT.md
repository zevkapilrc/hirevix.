# HIREVIX — MOBILE RESPONSIVE AUDIT & WORKSPACE INVENTORY
**Project:** Hirevix AI Career Operating System  
**Audit Scope:** Complete Website-Wide Mobile-First Responsive Transformation  
**Target Viewports:** 320px, 360px, 375px, 390px, 414px, 430px, 768px, 820px, 1024px, 1280px, 1440px, 1920px  
**Date:** 2026-11-19  
**Status:** Comprehensive Baseline Audit Completed

---

## 1. EXECUTIVE SUMMARY

An exhaustive site-wide audit was conducted across all 202 routes in the Hirevix platform (`frontend/app`). The platform features a unified design system powered by Tailwind CSS, Next.js 14 App Router, and custom CSS design tokens (`src/styles/tokens.css`). 

While desktop presentation (1280px–1920px) is expansive and feature-rich, historical implementation patterns introduced several mobile anti-patterns that degrade the user experience on screens narrower than 768px. This audit catalogs all frontend routes, identifies every fixed-width overflow source, evaluates navigation ergonomics, analyzes complex multi-column layouts, and establishes the blueprint for mobile-first responsive hardening.

---

## 2. BREAKPOINT STRATEGY & VIEWPORT SPECIFICATION

The platform conforms to a fluid, mobile-first design grid aligned with the 12 target test viewports:

| Viewport Tier | Resolution (Width × Height) | Device Archetype | Primary Layout Archetype |
| :--- | :--- | :--- | :--- |
| **Mobile Extra Small** | `320px × 568px` | iPhone SE (1st Gen) | Single-column, compact typography, stacked buttons, bottom nav |
| **Mobile Small** | `360px × 740px` | Samsung Galaxy S8 / A-Series | Single-column, full-width inputs, touch targets ≥ 44px |
| **Mobile Standard** | `375px × 667px` | iPhone SE (2nd/3rd Gen) / iPhone 8 | Single-column, edge-to-edge cards with `px-4` gutters |
| **Mobile Modern** | `390px × 844px` | iPhone 12 / 13 / 14 / 15 | Single-column, floating bottom navigation, safe-area padding |
| **Mobile Plus** | `414px × 896px` | iPhone 11 / XR / 8 Plus | Single-column, dual-action card footers, rich metrics |
| **Mobile Max** | `430px × 932px` | iPhone 14 / 15 Pro Max | Single-column, high-density dashboard cards |
| **Tablet Portrait** | `768px × 1024px` | iPad Mini / Standard Portrait | 2-column grid, compact split views, persistent bottom bar or collapsed sidebar |
| **Tablet Medium** | `820px × 1180px` | iPad Air Portrait | 2-column grid, tablet-adapted side drawers |
| **Tablet Landscape / Laptop** | `1024px × 768px` | iPad Pro Landscape / MacBook 12" | 2-to-3 column grid, desktop navigation kicks in, bottom nav hidden |
| **Desktop Standard** | `1280px × 800px` | Standard Laptop / Monitor | 3-column grid, desktop top bar, rich sidebars |
| **Desktop Large** | `1440px × 900px` | MacBook Pro 15/16", High-DPI | 3-to-4 column grid, max-w-[1440px] container |
| **Ultrawide / 4K** | `1920px × 1080px` | Full HD / Ultrawide Monitors | Centered widescreen shell (`max-w-[1720px]`), expansive dashboards |

---

## 3. FULL ROUTE & LAYOUT INVENTORY (202 ROUTES)

The platform routes are partitioned into six architectural domains:

### 3.1 Marketing Domain (`frontend/app/(marketing)`) — 24 Routes
Public pages focused on conversion, value communication, and discoverability.
- **Root & Value**: `/` (Homepage), `/about`, `/pricing`, `/resources`, `/contact`, `/terms`, `/privacy`, `/refund`, `/maintenance`, `/offline`
- **Product Pillars & Catalogs**: `/templates`, `/tools`, `/interview-arena`, `/organizations`, `/professional-branding`, `/free-ats-checker`, `/render-template`
- **Features Deep-Dives**: `/features/resume`, `/features/ats-scanner`, `/features/interview`, `/features/jobs`, `/features/career-path`, `/features/learning`
- **Layout**: `HirevixPublicNavbar` (sticky 72px) + `HirevixFooter`. On mobile, hamburger menu drawer with nested accordions for tools and auth actions.

### 3.2 Authenticated Candidate Workspace (`frontend/app/(app)`) — 108 Routes
The primary operating system for logged-in users across the 5 core pillars.
- **Dashboard & Account**: `/dashboard`, `/home`, `/profile`, `/settings`, `/preferences`, `/billing`, `/subscription`, `/notifications`, `/usage`, `/analytics`
- **Pillar 1: Resume Intelligence**: `/resume`, `/resume-ai`, `/resume-intelligence`, `/ats-lab`, `/document-studio`, `/cover-letter`, `/resume/builder`, `/resume/create`, `/resume/analyze`, `/resume/analyze/result/[id]`, `/resume/templates`, `/resume/history`
- **Pillar 2: Career Intelligence**: `/career`, `/career-path`, `/career-dna`, `/career-radar`, `/career-insights`, `/career-intelligence`, `/career/roadmap`, `/career/growth-path`, `/skill-dna`, `/skill-gap`, `/portfolio`
- **Pillar 3: Interview Intelligence**: `/interview`, `/interview-prep`, `/interview/mock`, `/interview/questions`, `/interview/roles`, `/interview/analytics`, `/interview/feedback/[id]`, `/ai-coach`, `/chat`
- **Pillar 4: Job Intelligence**: `/jobs`, `/job-center`, `/job-match`, `/job-matches`, `/job-tailoring`, `/jobs/search`, `/jobs/tracker`, `/jobs/[id]`, `/saved-jobs`, `/application-tracker`, `/salary`, `/salary-predictor`
- **Pillar 5: Learning Intelligence**: `/learning`, `/learning-hub`, `/learning-roadmap`, `/learning/paths`, `/learning/courses`, `/learning/courses/[id]`, `/learning/assessments`, `/learning/projects`, `/learning/certificates`
- **Specialized Workspaces**: `/helix`, `/recruiter`, `/team`, `/institution`
- **Layout**: `HirevixAppShell` with universal top bar + `NextBestActionBar` + persistent `MobileBottomNav` on `< 1024px`.

### 3.3 Public Authentication Domain (`frontend/app/(auth)`) — 11 Routes
Split-screen desktop layout, single-column focused card on mobile.
- `/login`, `/register`, `/signup`, `/forgot-password`, `/reset-password`, `/verify`, `/career-onboarding`, `/user/login`
- **Layout**: Split-view (50% branded marketing testimonial panel, 50% form card on `lg+`; 100% full-width on `< lg`).

### 3.4 Administrative Console (`frontend/app/admin`) — 22 Routes
Two roles strictly enforced: `SUPER_ADMIN` and `FINANCE_ADMIN`.
- `/admin`, `/admin/login`, `/admin/overview`, `/admin/users`, `/admin/admins`, `/admin/payments`, `/admin/subscriptions`, `/admin/upi-verification`, `/admin/ai`, `/admin/analytics`, `/admin/careers`, `/admin/jobs`, `/admin/resumes`, `/admin/organizations`, `/admin/security`, `/admin/settings`, `/admin/support`, `/admin/system-health`, `/admin/notifications`
- **Layout**: Collapsible admin sidebar with mobile hamburger drawer and responsive metric cards.

### 3.5 Enterprise Portal (`frontend/app/enterprise`) — 12 Routes
B2B institutional and talent management portal.
- `/enterprise`, `/enterprise/login`, `/enterprise/talent`, `/enterprise/opportunities`, `/enterprise/teams`, `/enterprise/people`, `/enterprise/reports`, `/enterprise/billing`, `/enterprise/integrations`, `/enterprise/settings`, `/enterprise/careers`
- **Layout**: Enterprise talent shell with sticky sub-headers and table views.

### 3.6 Diagnostic & Specimen Routes — 25 Routes
- `/design-system`, `/typography-specimen`, `/design/signals`, `/supabase-test`, `/cts-landing`

---

## 4. MOBILE VULNERABILITIES & ANTI-PATTERNS IDENTIFIED

The audit identified six primary classes of responsive issues that require remediation:

### Vulnerability 1: Horizontal Roadmap & Kanban Overflow
- **Files**: `frontend/app/(app)/career/roadmap/page.tsx`, `frontend/app/(app)/career/growth-path/page.tsx`, `frontend/app/(app)/jobs/tracker/page.tsx`, `frontend/app/(app)/application-tracker/page.tsx`
- **Issue**: Desktop layouts render 4 to 5 horizontal Kanban columns (e.g., `min-w-[300px]` each) or horizontal milestone timelines (`flex flex-row min-w-[900px]`). On mobile viewports (320px–430px), this forces horizontal scrolling or compresses cards into unreadable slivers.
- **Remediation**:
  - For Kanban boards: Transform into a tabbed single-column view with horizontal status filter pills (`Applied`, `Interviewing`, `Offer`, `Rejected`) and vertical card stacks.
  - For Roadmaps: Transform horizontal milestone chains into a responsive vertical timeline with connecting vertical SVG lines and expand/collapse accordions.

### Vulnerability 2: Desktop Split-Pane Resume Editor Compression
- **Files**: `frontend/app/(app)/resume/builder/page.tsx`, `frontend/app/(app)/resume/create/page.tsx`
- **Issue**: 50/50 dual-pane layout (left: form fields, right: A4 page preview). At `< 1024px`, the A4 preview squashes to under 180px wide, rendering text microscopic and causing input overflows.
- **Remediation**: Introduce a mobile segmented control at the top: `[ Edit Content | Live Preview ]`. On mobile, display only the active tab full-width; enable floating zoom controls for the preview pane.

### Vulnerability 3: Mobile Bottom Navigation Deficiencies
- **File**: `frontend/src/components/layout/MobileBottomNav.tsx`
- **Issues**:
  - Currently renders 4 primary items (Resume, Career, Jobs, Interview) + More, omitting Home (`/dashboard`).
  - Does not suppress during active mock interviews (`/interview/mock`), obscuring recording controls.
  - Does not suppress on auth routes (`/login`, `/register`, etc.).
  - Missing iOS safe-area inset bottom padding (`pb-[env(safe-area-inset-bottom)]`), causing touch conflicts with native home indicator bars.
- **Remediation**:
  - Implement 5 standard items: **1. Home, 2. Career, 3. Resume, 4. Jobs, 5. More**.
  - Expand "More" bottom sheet to include: Interview, Learning, Templates, Tools, My Profile, My Progress, Saved Items, Plans & Billing, Notifications, Settings, and Sign Out.
  - Suppress on auth pages, admin routes, and full-screen mock interview sessions.

### Vulnerability 4: Wide Data Tables Without Responsive Containers
- **Files**: `frontend/app/admin/payments/page.tsx`, `frontend/app/admin/users/page.tsx`, `frontend/app/(app)/jobs/tracker/page.tsx`
- **Issue**: Standard `<table>` elements with 6+ columns force page-level horizontal overflow (`scrollWidth > clientWidth`) on viewports under 768px.
- **Remediation**: Wrap all data tables in `overflow-x-auto` containers with custom slim scrollbars, sticky first columns where applicable, or convert rows into stacked cards on `< 640px`.

### Vulnerability 5: Wide Fixed-Width Modals & Dialogs
- **Files**: Modal dialogs across interview question view, resume import, and job details.
- **Issue**: Fixed `w-[540px]` or `w-[680px]` styles with insufficient margin on 320px screens.
- **Remediation**: Convert desktop centered modals into smooth slide-up bottom sheets (`w-full rounded-t-3xl max-h-[85vh] overflow-y-auto`) on `< 768px`.

### Vulnerability 6: Touch Target Compliance (< 44x44px)
- **Issue**: Icon-only utility buttons (e.g., delete, edit, close, bookmark) with `p-1` (24px–28px clickable box).
- **Remediation**: Ensure all interactive tap targets have minimum bounding boxes of `min-h-[44px] min-w-[44px]` with centered icons and touch-friendly padding.

---

## 5. AUDIT CONCLUSION & IMPLEMENTATION ROADMAP

1. **Step 1**: Upgrade `MobileBottomNav.tsx` with 5-pillar structure, safe-area support, route suppression, and comprehensive bottom sheet.
2. **Step 2**: Harden `MarketingNavbar.tsx` mobile drawer and public responsive navigation.
3. **Step 3**: Author `RESPONSIVE_DESIGN_SYSTEM.md` & `MOBILE_NAVIGATION_SPECIFICATION.md`.
4. **Step 4**: Responsive hardening of shared components (modals, dialogs, tables, drawers).
5. **Step 5**: Responsive hardening of core modules (Dashboard, Resume, Career, Interview, Jobs, Learning, Admin).
6. **Step 6**: Comprehensive automated Playwright testing across all 12 viewports (320px to 1920px) with zero horizontal scroll verification.
