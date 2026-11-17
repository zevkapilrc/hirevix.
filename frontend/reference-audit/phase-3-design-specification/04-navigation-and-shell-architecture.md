# HIREVIX — PHASE 3 SPECIFICATION: NAVIGATION & SHELL ARCHITECTURE

**Document Reference:** `HRVX-P3-04-SHELL-ARCHITECTURE`  
**Status:** Navigation Systems & Application Scaffolding Blueprint  
**Date:** October 28, 2026  
**Auditor:** Principal UX Systems Architect  
**Workspace:** `C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend`  

---

## 1. Executive Summary & Existing Shell Fragmentation

The Phase 1C audit revealed that navigation in Hirevix is currently fragmented across multiple overlapping shells and layout controllers:
- `app/layout.tsx` indiscriminately renders `MobileBottomNav` globally across all pages, including marketing and admin pages.
- `app/(marketing)/features/layout.tsx` mounts a 64px/240px application sidebar inside a marketing route group, colliding with the top `Navbar`.
- `app/(app)/layout.tsx` is an empty pass-through `<>{children}</>`, forcing individual pages to mount their own ad-hoc shells (`HirevixAppShell`, `GlobalNavbar`, or inline headers).
- At least 5 distinct header implementations exist (`GlobalNavbar`, `Navbar`, `LandingNavbar`, `HirevixPublicNavbar`, `DashboardHeader`).

To resolve this, Hirevix standardizes on **Two Master Shells** plus **Four Dedicated Exception Shells**.

---

## 2. Master Shell Architecture & Route Allocation

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          HIREVIX SHELL TAXONOMY                             │
├────────────────────┬─────────────────────────────┬──────────────────────────┤
│ Shell Name         │ Target Page Families        │ Primary Architectural    │
│                    │                             │ Characteristics          │
├────────────────────┼─────────────────────────────┼──────────────────────────┤
│ 1. Marketing Shell │ Family 01 (Public Home/About)│ Sticky frosted header    │
│    (`MarketingLayout`)Family 04 (Templates Gallery) │ (`backdrop-blur-md`), mega│
│                    │ Family 11 (Public Pricing)  │ menus, footer sitemap,   │
│                    │ Family 14 (Legal, Privacy)  │ standard document scroll.│
├────────────────────┼─────────────────────────────┼──────────────────────────┤
│ 2. Application Shell│ Family 03 (Core Dashboard) │ Collapsible left sidebar │
│    (`DashboardLayout`)Family 02 (ATS Diagnostics) │ (64px/240px), 56px sticky│
│                    │ Family 05 (Jobs Tracker)    │ telemetry topbar, docked │
│                    │ Family 06 (Interview Arena) │ viewport (`h-screen overflow│
│                    │ Family 07 (Career Twin)     │ -hidden`), internal scroll│
├────────────────────┼─────────────────────────────┼──────────────────────────┤
│ 3. Focus / Canvas  │ Family 03 (Resume Builder)  │ Distraction-free full    │
│    Shell           │ Family 06 (Live Interview)  │ viewport, minimal tools  │
│                    │                             │ header, no sidebar.      │
├────────────────────┼─────────────────────────────┼──────────────────────────┤
│ 4. Auth & Checkout │ Family 10 (Login, Register) │ Centered card layout,    │
│    Shell           │ Family 11 (UPI QR Checkout) │ isolated security header,│
│                    │ Family 10 (Onboarding)      │ zero navigation leakage. │
├────────────────────┼─────────────────────────────┼──────────────────────────┤
│ 5. Enterprise Shell│ Family 13 (Campus/Enterprise)│ Multi-tenant org switcher│
│                    │                             │ sidebar, batch tables.   │
├────────────────────┼─────────────────────────────┼──────────────────────────┤
│ 6. Admin Shell     │ Family 12 (Admin Diagnostics)│ High-density tabular     │
│                    │                             │ sidebar, UTR approvals.  │
└────────────────────┴─────────────────────────────┴──────────────────────────┘
```

---

## 3. Shell Specification & Behavioral Contracts

### 3.1 Shell 1: Marketing Shell (`MarketingLayout`)
- **Container Architecture:** Normal HTML body scroll. `<main id="main-content" className="flex-1 w-full pt-16">`.
- **Desktop Header (>=1024px):**
  - Height: `64px`. Sticky pinned: `sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200/80`.
  - Left: `HirevixLogo` linking to `/`.
  - Center: Mega-menu navigation links:
    - *Resume Tools* (ATS Checker, Resume Builder, Executive Fixer).
    - *Templates* (Modern, ATS-Approved, Single-Page, Technical).
    - *Career Intelligence* (Job Matching, Interview Prep, Salary Benchmark).
    - *Pricing* (Direct link to `/pricing`).
  - Right:
    - Unauthenticated: "Sign In" ghost button + "Analyze Resume Free" navy button.
    - Authenticated: "Go to Dashboard" button + mini user avatar dropdown.
- **Mobile Header (<1024px):**
  - Height: `56px`. Brand logo left, hamburger icon right.
  - Triggering hamburger opens a full-screen accessible slide-out Sheet (`Drawer`) with smooth 200ms slide transition, trapping focus and disabling body scroll.
- **Footer:** Deep multi-column sitemap with category links, security disclosure, copyright, and domestic pricing guarantee badge.

### 3.2 Shell 2: Application Shell (`DashboardLayout`)
- **Container Architecture:** Fixed viewport height (`h-screen w-screen overflow-hidden flex bg-slate-50`). Page scroll ownership is delegated to `<main id="main-content" className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">`.
- **Left Collapsible Sidebar:**
  - Expanded Width: `240px`. Collapsed Width: `64px`. Transition: `transition-all duration-300 ease-in-out`.
  - Persistent Icon Rail: Icons remain visible at 64px width with tooltips.
  - Header: Logo icon at 64px, full wordmark at 240px + collapse toggle button (`ChevronLeft` / `ChevronRight`).
  - Organized Nav Groups:
    1. *Overview:* Dashboard (`/dashboard`), Profile (`/profile`).
    2. *Resume Studio:* 28-Pt ATS Scanner (`/resume/analyze`), Document Editor (`/resume/builder`), Templates (`/templates`).
    3. *Job Search:* Job Tracker CRM (`/jobs/tracker`), Match Engine (`/jobs/match`).
    4. *Career Arena:* Mock Interview (`/interview`), Career Twin (`/twin`), Proof-of-Skill Passport (`/passport`), Skill Missions (`/learning`).
  - Footer Controls: Plan Status Pill (`PRO` or `FREE Upgrade`), Settings, Logout.
- **Top Telemetry Header:**
  - Height: `56px`. Sticky pinned inside workspace flex container.
  - Left: Active page title and breadcrumb trail.
  - Right:
    - Live ATS Score Pill (e.g., `84/100 Optimal`) linking to latest diagnostic report.
    - Notification Bell with unread counter badge.
    - User Avatar with dropdown menu (Account Settings, Billing, Theme, Sign Out).
- **Mobile Adaptation (<768px):**
  - Sidebar is completely hidden by default.
  - Top header displays hamburger icon which opens sidebar as a temporary modal drawer with backdrop scrim.
  - Persistent `MobileBottomNav` is mounted at bottom of screen with 5 core icons (*Home, Scanner, Builder, Jobs, Interview*). Main workspace container adds `pb-20` padding to prevent content clipping behind the bottom nav.

---

## 4. Keyboard Navigation, Focus & Safe Areas

1. **Skip Navigation Targets:** Every shell must output `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] ...">Skip to main content</a>`. The destination `<main id="main-content" tabIndex={-1}>` must be programmatically focusable.
2. **Mobile Safe Areas:** Ensure all fixed bottom bars (`MobileBottomNav`, floating CTA buttons) apply `padding-bottom: env(safe-area-inset-bottom, 16px)` to avoid overlapping home indicator bars on iOS devices.
3. **Modal & Drawer Focus Trapping:** When the mobile menu or any modal dialog is opened, focus must be trapped within the container. Pressing `Escape` must dismiss the overlay and return focus to the trigger button.
4. **Active Route Indication:** The active navigation item must be programmatically marked with `aria-current="page"` and styled with `bg-navy-900 text-white` (in sidebar) or `text-navy-900 font-semibold border-b-2 border-navy-900` (in topbar).

---
*End of Document 04.*

