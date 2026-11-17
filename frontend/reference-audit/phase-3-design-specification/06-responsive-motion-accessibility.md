# HIREVIX — PHASE 3 SPECIFICATION: RESPONSIVE, MOTION & ACCESSIBILITY

**Document Reference:** `HRVX-P3-06-RESPONSIVE-MOTION`  
**Status:** Multi-Viewport Responsiveness & Accessibility Blueprint  
**Date:** October 28, 2026  
**Auditor:** Lead Accessibility Specialist & Frontend Systems Architect  
**Workspace:** `C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend`  

---

## 1. Viewport Test Matrix & Breakpoint Architecture

Hirevix standardizes on six core validation viewports mapping to Tailwind CSS breakpoint conventions:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          HIREVIX BREAKPOINT MATRIX                          │
├───────────────────┬──────────────┬──────────────┬───────────────────────────┤
│ Viewport Category │ Dimensions   │ Tailwind Key │ Benchmark Target Device   │
├───────────────────┼──────────────┼──────────────┼───────────────────────────┤
│ Mobile Compact    │ 360 × 800    │ `< sm`       │ Android Entry / Small View│
│ Mobile Standard   │ 390 × 844    │ `sm` (640px) │ iPhone 12/13/14/15        │
│ Tablet Portrait   │ 768 × 1024   │ `md` (768px) │ iPad Mini / Standard 10"  │
│ Tablet Landscape  │ 1024 × 768   │ `lg` (1024px)│ iPad Pro 11" / Small Mac  │
│ Desktop Standard  │ 1440 × 900   │ `xl` (1280px)│ MacBook Pro 14" / Laptop  │
│ Desktop Wide HD   │ 1920 × 1080  │ `2xl` (1536px│ External 24"-27" Monitor  │
└───────────────────┴──────────────┴──────────────┴───────────────────────────┘
```

---

## 2. Multi-Viewport Transformation Rules by Page Family

### 2.1 Marketing & Public Surfaces (Family 01, 11, 15)
- **>= 1280px (Desktop):** Split-screen heroes (50/50); 4-column template card grid; full horizontal mega-menus; 64px vertical section padding (`py-16`).
- **768px – 1024px (Tablet):** Split-screen heroes switch to stacked 60/40 presentation; 2-column template grid; mega-menus collapse to 2-column drawers; 48px section padding (`py-12`).
- **360px – 390px (Mobile):** 1-column linear stack; full-width CTA buttons; templates displayed in horizontal swipe carousel with peek margins (`w-[85vw] snap-center`); header collapses to hamburger icon opening full-height accessible Sheet; section padding `py-8 px-4`.

### 2.2 ATS Diagnostic Workspace (Family 04)
- **>= 1280px (Desktop):** Dual-rail layout. Left/Center: Parsed document text (`w-[65%]`). Right: Sticky gutter housing `MarginNote` cards (`w-[35%]`) parallel to flagged lines.
- **768px – 1024px (Tablet):** Document width expands to 75%; `MarginNote` gutter shrinks to 25% or docks into a collapsible right rail with badge counters on the document lines.
- **360px – 390px (Mobile):** `MarginNote` gutter is completely removed from horizontal flow. Flagged lines in the resume display inline numbered chip badges (`[1]`, `[2]`). Tapping a badge opens a modal bottom sheet displaying the violation and suggested rewrite. The overall ATS Score Dial shrinks from 120px to 72px and is pinned in a sticky top progress banner.

### 2.3 Resume Builder & Canvas Workspace (Family 05)
- **>= 1280px (Desktop):** 3-zone layout: Left Section Tree (280px) + Center A4 Paper Canvas (794px at 100% zoom) + Right Telemetry Dock (280px).
- **768px – 1024px (Tablet):** Right telemetry dock collapses into a toggleable slide-over drawer. Center canvas auto-scales to `75%` (`transform: scale(0.75)` or CSS `zoom: 0.75`).
- **360px – 390px (Mobile):** The live A4 visual paper canvas is **hidden by default** on mobile to prevent horizontal overflow and microscopic text. The workspace switches to a clean, full-width structured form editor (Accordion cards for Experience, Education, Skills) with a persistent floating bottom bar: *"Preview PDF Sheet"* (tapping opens an interactive pinch-to-zoom PDF preview).

### 2.4 Job Tracker Pipeline (Family 06)
- **>= 1280px (Desktop):** Full 5-column Kanban board (*Bookmarked, Applied, Interviewing, Offered, Archived*) with drag-and-drop physics.
- **768px – 1024px (Tablet):** Horizontal scrollable Kanban container with column snap points, or 1-click switch to spreadsheet table view.
- **360px – 390px (Mobile):** Kanban board switches to a **segmented tabbed carousel** showing 1 stage at a time (*"Applied (4)"* / *"Interviewing (2)"*) or a consolidated chronological card list sorted by upcoming action date.

---

## 3. Purposeful Motion Specification

Hirevix rejects decorative motion that delays user tasks or creates vestibular discomfort. Every animation must serve a clear cognitive purpose:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          HIREVIX MOTION DIRECTIVES                          │
├────────────────────┬──────────┬──────────────┬──────────────────────────────┤
│ Interaction        │ Duration │ Easing Curve │ Cognitive Purpose            │
├────────────────────┼──────────┼──────────────┼──────────────────────────────┤
│ Modal / Sheet Open │ 200ms    │ `ease-out`   │ Establish spatial context    │
│ Modal / Sheet Close│ 150ms    │ `ease-in`    │ Swift, non-blocking dismiss  │
├────────────────────┼──────────┼──────────────┼──────────────────────────────┤
│ Accordion Expand   │ 200ms    │ `cubic-bezier│ Reveal hidden diagnostic data│
│                    │          │ (0.4,0,0.2,1)│ smoothly without page jump   │
├────────────────────┼──────────┼──────────────┼──────────────────────────────┤
│ ATS Radial Gauge   │ 800ms    │ `ease-out`   │ Build confidence as score    │
│ Fill on Load       │          │              │ dials up from 0 to actual    │
├────────────────────┼──────────┼──────────────┼──────────────────────────────┤
│ MarginNote Highlight│ 250ms   │ `ease-out`   │ Draw eye from line to gutter │
├────────────────────┼──────────┼──────────────┼──────────────────────────────┤
│ Button Active State│ 100ms    │ `ease-out`   │ Tactile press feedback       │
│                    │          │ `scale(0.98)`│                              │
├────────────────────┼──────────┼──────────────┼──────────────────────────────┤
│ Toast Notification │ 200ms    │ `ease-out`   │ Slide-in confirmation        │
└────────────────────┴──────────┴──────────────┴──────────────────────────────┘
```

### Reduced-Motion Fallback Contract
```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
When `prefers-reduced-motion: reduce` is active, radial dials snap immediately to their final values, accordions toggle instantaneously, and modals appear via pure opacity without sliding.

---

## 4. Accessibility (a11y) & WCAG 2.1 AA Compliance

### 4.1 Keyboard Traversal & Logical Focus Flow
1. **Interactive Element Focus Rings:** All interactive controls (`button`, `a`, `input`, `select`, `textarea`) must exhibit an unambiguous focus ring:
   `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102844] focus-visible:ring-offset-2`.
2. **Focus Trapping in Overlays:** When any modal (`QRPaymentModal`, `AtsChecks28Modal`) or mobile drawer is open:
   - Focus is automatically placed on the first interactive element or close button.
   - Tab and Shift+Tab cycle exclusively within the overlay.
   - Pressing `Escape` closes the overlay and restores focus to the trigger button.
3. **Skip to Main Content:** The root layout includes an accessible skip-link targeting `<main id="main-content">`.

### 4.2 ARIA Semantic Markup
- **Accordions:** `<button aria-expanded={isOpen} aria-controls={`section-${id}`}>` paired with `<div id={`section-${id}`} role="region">`.
- **ATS Telemetry:** Live scan progress announcements use `<div role="status" aria-live="polite">` so screen readers announce completion without interrupting speech.
- **Active Navigation:** Current page links must provide `aria-current="page"`.
- **Form Error Feedback:** Inputs with errors must link to their error message using `aria-invalid="true"` and `aria-describedby={`error-${fieldId}`}`.

### 4.3 Mobile Touch Ergonomics
- All interactive targets on mobile viewports must meet the minimum `44px × 44px` physical touch bounding box requirement (padding applied when visual size is smaller).
- Bottom navigation clearance: Main layout containers must provide `pb-24` on mobile to ensure zero overlap with `MobileBottomNav` and device home indicator gestures (`env(safe-area-inset-bottom)`).

---
*End of Document 06.*

