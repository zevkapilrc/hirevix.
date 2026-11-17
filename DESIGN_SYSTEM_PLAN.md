# HIREVIX — DESIGN SYSTEM & REUSABLE COMPONENT SPECIFICATION
**Product:** HIREVIX — Your AI Career Operating System  
**Standard:** Enterprise Component Library Architecture & Token Integration  
**Status:** Architecture Blueprint (Step 4)  
**Date:** November 2026  

---

## 1. Component Library Architecture Overview

The Hirevix design system is organized into modular, headless-ready React components styled exclusively through Tailwind utility classes mapped to our centralized token system. Every component enforces accessibility (WCAG AA), supports full keyboard navigation, and adheres strictly to the **White Canvas, Soft Lavender, and Royal Purple** visual direction.

---

## 2. Reusable Component Catalog & Specifications

### 2.1 Navigation & Structure Components
- **`Navbar`:**
  - Sticky header (68px height), pure white background (`bg-white`), subtle border (`border-b border-[#E5E9F0]`).
  - Supports the strict 8-pillar hierarchy: Home, Resume, Templates, Career, Interview, Jobs, Learning, Tools.
  - Houses the MegaMenu popover controller and dynamic auth status trigger (Guest CTAs vs. User Account Menu).
- **`MegaMenu`:**
  - Absolute positioned floating card (`rounded-[20px]`, `p-6`, `bg-white`, `border border-[#E5E9F0]`, `shadow-popover`).
  - 2-column or 3-column grid featuring high-contrast title links and 2-line descriptive subtext.
  - Hover highlight with soft lavender tint (`hover:bg-[#F8F7FF]`).
- **`MobileAccordionDrawer`:**
  - Slide-out sheet (`320px` width) for viewports `< 1024px`.
  - Accessible accordion rows for each of the 8 pillars with touch target heights `>= 44px`.
  - Esc key dismiss, body scroll locking, and click-outside backdrop.
- **`Footer`:**
  - Master 6-column editorial footer with product directories, legal links, status indicator, and copyright.

---

### 2.2 Core Action & Input Primitives
- **`Button`:**
  - **Primary (`variant="primary"`):** Royal purple pill (`bg-[#7047EB] hover:bg-[#5E36D9] text-white px-6 py-2.5 rounded-full font-medium shadow-sm transition-all duration-200 active:scale-[0.98]`).
  - **Secondary (`variant="secondary"`):** Lavender tint pill (`bg-[#F3F0FF] hover:bg-[#EBE5FF] text-[#7047EB] border border-[#DDD6FE] px-6 py-2.5 rounded-full font-medium`).
  - **Outline (`variant="outline"`):** Clean neutral border (`border border-[#E5E9F0] hover:bg-[#F8F7FF] text-[#0F172A] px-6 py-2.5 rounded-full font-medium`).
  - **Ghost (`variant="ghost"`):** Borderless (`hover:bg-[#F8F7FF] text-[#475569] hover:text-[#0F172A] px-4 py-2 rounded-lg`).
  - **Danger (`variant="danger"`):** Crimson pill (`bg-[#EF4444] hover:bg-[#DC2626] text-white px-6 py-2.5 rounded-full font-medium`).
- **`Input` & `Textarea`:**
  - Base styling: `bg-white border border-[#E5E9F0] rounded-xl px-4 py-2.5 text-[#0F172A] placeholder-[#64748B] focus:outline-none focus:border-[#7047EB] focus:ring-2 focus:ring-[#7047EB]/20 transition-all`.
  - Integrated validation error state (`border-[#EF4444] focus:ring-[#EF4444]/20`).
- **`Select` / `Dropdown`:**
  - Accessible listbox with custom chevron, search filtering inside dropdown, and clean keyboard navigation.
- **`SegmentedControl`:**
  - Pill-shaped container (`bg-[#F3F5F9] p-1 rounded-full`) housing active tab switches (e.g. Monthly vs. Annual pricing).

---

### 2.3 Feedback, Telemetry & Status Badges
- **`StatusBadge`:**
  - Pill badge (`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider`).
  - Variants:
    - `PRO_ACTIVE`: `bg-[#F3F0FF] text-[#7047EB] border border-[#DDD6FE]`
    - `FREE`: `bg-[#F3F5F9] text-[#475569] border border-[#E5E9F0]`
    - `PAYMENT_PENDING`: `bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]`
    - `PAYMENT_FAILED` / `EXPIRED`: `bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]`
- **`ScoreGauge`:**
  - Deterministic SVG circular progress indicator (0 to 100) displaying ATS composite rating.
  - Color transitions dynamically based on score:
    - 0-59: Crimson (`#EF4444`)
    - 60-79: Amber (`#F59E0B`)
    - 80-100: Emerald (`#10B981`)
  - Displays large central numeric readout with sub-metric labels.

---

### 2.4 Document Workstation & Presentation Components
- **`A4PreviewCanvas`:**
  - Scaled, pixel-perfect container rendering 210mm x 297mm A4 sheets.
  - Multiple page pagination with visual page break gaps and page number badges.
  - Zoom controller (50% to 150%) with "Fit to Width" and "Fit to Screen" presets.
  - Selectable text guarantee: renders standard HTML DOM elements with exact CSS print styles.
- **`DiffViewer`:**
  - Side-by-side or inline comparison component for resume tailoring and STAR bullet rewrites.
  - Highlights added impact metrics and keywords in emerald green (`bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]`).
  - Highlights removed vague phrases in soft crimson (`bg-[#FEF2F2] text-[#991B1B] line-through`).
- **`TemplateCard`:**
  - Card container (`rounded-[20px] bg-white border border-[#E5E9F0] p-4 shadow-card hover:shadow-hover transition-all duration-300`).
  - Renders 2x WebP A4 thumbnail with subtle scale on hover (`group-hover:scale-[1.02]`).
  - Hover actions overlay with `[Use Template]` primary pill and `[Quick View]` modal trigger.

---

### 2.5 Workflow & Pipeline Components
- **`KanbanBoard` (Application Tracker):**
  - Horizontal scrolling container with 6 status columns (`Saved`, `Tailored`, `Applied`, `Assessment`, `Interview`, `Offer`).
  - Drag-and-drop cards with smooth drop indicators and optimistic status updates with backend rollback on error.
- **`RoadmapTimeline`:**
  - Vertical or horizontal milestone step track with connected lines, active milestone pulse indicators, and task checklists.
- **`StarBulletEditor`:**
  - Contextual text input equipped with AI suggestion popovers that detect missing metrics or weak passive verbs.

---

### 2.6 Overlays, Modals & Utility States
- **`ModalDialog`:**
  - Centered dialog container (`rounded-[24px] bg-white border border-[#E5E9F0] p-8 shadow-popover max-w-lg w-full`).
  - Traps keyboard focus, closes on Esc or backdrop tap.
- **`ConfirmationDialog`:**
  - Explicit confirmation for destructive actions (e.g. deleting a resume, rejecting a payment).
- **`SkeletonLoader`:**
  - Shimmering placeholder (`bg-gradient-to-r from-[#F3F5F9] via-[#E5E9F0] to-[#F3F5F9] animate-pulse rounded-xl`) matching target typography and card bounds.
- **`EmptyState`:**
  - Honest, helpful empty state (e.g. "No saved jobs yet") with descriptive guidance and a direct action CTA.

