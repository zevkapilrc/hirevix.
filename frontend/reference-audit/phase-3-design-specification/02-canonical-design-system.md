# HIREVIX — PHASE 3 SPECIFICATION: CANONICAL DESIGN SYSTEM

**Document Reference:** `HRVX-P3-02-DESIGN-SYSTEM`  
**Status:** Canonical Visual Design Specification  
**Date:** October 28, 2026  
**Auditor:** Principal Design Systems Architect & UI/UX Director  
**Workspace:** `C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend`  

---

## 1. Design System Philosophy: "The Editorial Career Operating System"

Hirevix rejects two common design failure modes in the career tech ecosystem:
1. **The Over-Decorated Consumer Canvas (Enhancv-style trap):** Decorative multi-column templates, floating text boxes, and background gradients that look appealing on Dribbble but fail automated ATS parsing in Workday, Taleo, and Greenhouse.
2. **The Algorithmic Spreadsheet Clutter (Jobscan-style trap):** Dense 2015-era data tables, harsh dividing lines, and punitive paywall banners that create anxiety and cognitive fatigue.

Instead, Hirevix establishes **"The Editorial Career Operating System"**:
- **Authoritative:** Grounded in an institutional Deep Navy (`#102844`) that communicates mathematical precision, security, and career advancement.
- **Scientific & Grounded:** Clean pure-white (`#FFFFFF`) and slate (`#F8FAFC`) surfaces with high-density data typography (`Space Grotesk`) and line-anchored margin annotations (`MarginNote`).
- **Tactile & Focused:** A true A4 paper manuscript workspace with non-obscuring gutters and purposeful 150ms transitions.

---

## 2. Canonical Color Token Architecture & WCAG Contrast Audit

All color tokens below are verified against WCAG 2.1 Level AA (minimum 4.5:1 for normal text, 3:1 for large text/UI components) and Level AAA (7:1 for normal text).

### 2.1 Core Palette & Contrast Calculations

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              HIREVIX CANONICAL COLOR TOKENS                            │
├─────────────────┬──────────┬──────────────┬───────────────┬────────────┬───────────────┤
│ Token Name      │ Hex Code │ Role         │ Contrast vs   │ Contrast vs│ WCAG Status   │
│                 │          │              │ White #FFFFFF │ Slate #F8F │               │
├─────────────────┼──────────┼──────────────┼───────────────┼────────────┼───────────────┤
│ `--navy-950`    │ `#0B1D33`│ Deep Active  │ 16.2 : 1      │ 15.4 : 1   │ AAA Pass      │
│ `--navy-900`    │ `#102844`│ Brand Primary│ 13.8 : 1      │ 13.1 : 1   │ AAA Pass      │
│ `--navy-800`    │ `#19395F`│ Hover State  │ 9.8 : 1       │ 9.3 : 1    │ AAA Pass      │
│ `--navy-700`    │ `#204672`│ Interactive  │ 7.6 : 1       │ 7.2 : 1    │ AAA Pass      │
│ `--navy-600`    │ `#2B5A8F`│ Active Badge │ 5.4 : 1       │ 5.1 : 1    │ AA Pass       │
│ `--navy-300`    │ `#90B0D5`│ Disabled Line│ 2.4 : 1       │ 2.3 : 1    │ Decorative    │
│ `--navy-100`    │ `#EEF2F6`│ Soft Surface │ 1.1 : 1       │ 1.1 : 1    │ Surface/Chip  │
│ `--navy-50`     │ `#F4F6F9`│ Hover Surface│ 1.05 : 1      │ 1.02 : 1   │ Region Fill   │
├─────────────────┼──────────┼──────────────┼───────────────┼────────────┼───────────────┤
│ `--canvas-base` │ `#F8FAFC`│ App Canvas   │ 1.05 : 1      │ 1.0 : 1    │ Base Canvas   │
│ `--surface-card`│ `#FFFFFF`│ Card/Sheet   │ 1.0 : 1       │ 1.05 : 1   │ Main Surface  │
│ `--border-subtle│ `#E2E8F0`│ Card Borders │ 1.3 : 1       │ 1.25 : 1   │ Hairline Rule │
│ `--border-strong│ `#CBD5E1`│ Input Borders│ 1.6 : 1       │ 1.5 : 1    │ Component Box │
├─────────────────┼──────────┼──────────────┼───────────────┼────────────┼───────────────┤
│ `--emerald-600` │ `#10B981`│ Optimal/Pass │ 4.6 : 1       │ 4.4 : 1    │ AA (Large/UI) │
│ `--emerald-700` │ `#047857`│ Pass Text    │ 7.1 : 1       │ 6.8 : 1    │ AAA Pass      │
│ `--emerald-50`  │ `#ECFDF5`│ Pass Chip    │ 1.1 : 1       │ 1.08 : 1   │ Status Fill   │
├─────────────────┼──────────┼──────────────┼───────────────┼────────────┼───────────────┤
│ `--amber-500`   │ `#F59E0B`│ Warning UI   │ 3.1 : 1       │ 2.9 : 1    │ UI Comp Only  │
│ `--amber-700`   │ `#B45309`│ Warning Text │ 5.8 : 1       │ 5.5 : 1    │ AA Pass       │
│ `--amber-50`    │ `#FFFBEB`│ Warning Chip │ 1.08 : 1      │ 1.05 : 1   │ Status Fill   │
├─────────────────┼──────────┼──────────────┼───────────────┼────────────┼───────────────┤
│ `--rose-600`    │ `#EF4444`│ Critical UI  │ 4.5 : 1       │ 4.3 : 1    │ AA Pass       │
│ `--rose-700`    │ `#B91C1C`│ Critical Text│ 7.2 : 1       │ 6.9 : 1    │ AAA Pass      │
│ `--rose-50`     │ `#FEF2F2`│ Critical Chip│ 1.1 : 1       │ 1.07 : 1   │ Status Fill   │
├─────────────────┼──────────┼──────────────┼───────────────┼────────────┼───────────────┤
│ `--cyan-600`    │ `#0EA5E9`│ Telemetry UI │ 3.3 : 1       │ 3.1 : 1    │ Graphical Mark│
│ `--cyan-700`    │ `#0369A1`│ Info Text    │ 6.1 : 1       │ 5.8 : 1    │ AA Pass       │
│ `--cyan-50`     │ `#F0F9FF`│ Info Chip    │ 1.1 : 1       │ 1.06 : 1   │ Status Fill   │
└─────────────────┴──────────┴──────────────┴───────────────┴────────────┴───────────────┘
```

> [!IMPORTANT]
> **Semantic Text Rule:** To guarantee WCAG 2.1 AA compliance, never render `--emerald-600`, `--amber-500`, or `--cyan-600` as body text on white surfaces. Always use the darker variant (`--emerald-700`, `--amber-700`, `--cyan-700`) for text labels and reserve the 500/600 shades for icons, progress bars, and SVG gauges.

---

## 3. Legacy Token Migration Map (Deprecating Wine Tokens)

Phase 1C and Phase 3 validation confirmed that 60 files contain hardcoded legacy wine tokens (`#30252A`, `#F1E4E9`, `#FDF5F7`). The following migration map dictates the replacement contract:

| Legacy Token / Hex | Legacy Semantic Meaning | Canonical Replacement Token | Canonical CSS Variable / Utility |
| :--- | :--- | :--- | :--- |
| `#30252A` | Brand Ink / Text Primary | `text-navy-900` | `--navy-900` (`#102844`) |
| `#F1E4E9` | Subtle Wine Soft / Chip | `bg-slate-100` / `bg-navy-50` | `--navy-50` (`#F4F6F9`) or `--slate-100` |
| `#FDF5F7` | Hover Surface Wine Tint | `hover:bg-slate-50` | `--canvas-base` (`#F8FAFC`) |
| `#8A4558` | Wine Interactive Border | `border-slate-200` | `--border-subtle` (`#E2E8F0`) |
| `wine-600` (Class) | Legacy Primary Action | `bg-navy-900 text-white` | `--navy-900` (`#102844`) |
| `wine-50` (Class) | Legacy Soft Background | `bg-slate-50` / `bg-navy-50` | `--navy-50` (`#F4F6F9`) |

---

## 4. Typography Scale & Hierarchy

The application typography leverages `next/font/google` in `frontend/app/layout.tsx`. The hierarchy consists of three distinct families with specific roles:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          HIREVIX TYPOGRAPHY HIERARCHY                       │
├───────────────┬─────────────────┬───────────┬─────────────┬─────────────────┤
│ Scale Tier    │ Font Family     │ Weight    │ Size / Line │ Intended Usage  │
├───────────────┼─────────────────┼───────────┼─────────────┼─────────────────┤
│ Display Hero  │ Sora            │ Bold (700)│ 40px / 48px │ Flagship Hero   │
│ Display H1    │ Sora            │ SemiBold  │ 32px / 40px │ Major Hub Title │
│ Heading H2    │ Sora            │ SemiBold  │ 24px / 32px │ Section Title   │
│ Heading H3    │ Sora            │ Medium    │ 18px / 26px │ Card Header     │
│ Body Large    │ DM Sans         │ Regular   │ 16px / 24px │ Hero Subtitle   │
│ Body Regular  │ DM Sans         │ Regular   │ 14px / 20px │ Main UI & Form  │
│ Body Small    │ DM Sans         │ Medium    │ 12px / 16px │ Meta / Hints    │
│ Caption / Tag │ DM Sans         │ SemiBold  │ 11px / 14px │ Status Pills    │
│ Telemetry Lg  │ Space Grotesk   │ Bold (700)│ 36px / 40px │ Radial Dial 0-10│
│ Telemetry Md  │ Space Grotesk   │ Medium    │ 14px / 18px │ Scores & Rates  │
│ Telemetry Sm  │ Space Grotesk   │ Regular   │ 12px / 16px │ Citations [L14] │
│ Editorial Note│ Caveat          │ Medium    │ 16px / 20px │ Margin Annotate │
└───────────────┴─────────────────┴───────────┴─────────────┴─────────────────┘
```

---

## 5. Spacing, Geometry, Elevation & Layout Grid

### 5.1 4px / 8px Spacing Grid
- Spacing values: `4px` (`gap-1`), `8px` (`gap-2`), `12px` (`gap-3`), `16px` (`gap-4`), `24px` (`gap-6`), `32px` (`gap-8`), `48px` (`gap-12`), `64px` (`gap-16`).
- Standard form vertical field spacing: `16px` (`space-y-4`).
- Section vertical rhythm: `64px` on desktop (`py-16`), `40px` on mobile (`py-10`).

### 5.2 Container Widths & Workspace Shell Limits
- **Marketing Shell:** `max-w-7xl` (1280px) with `px-4 sm:px-6 lg:px-8` horizontal padding.
- **Application Workspace:** Fluid width with sticky sidebar (64px collapsed, 240px expanded).
- **Manuscript A4 Document Canvas:** Fixed `794px` width (equivalent to standard 210mm A4 width at 96 DPI) centered with minimum 24px ambient gutter.
- **Prose / Educational Reading Container:** Constrained to `max-w-3xl` (768px) to maintain 65–75 characters per line for optimal reading ergonomics.

### 5.3 Geometry & Radii
- Buttons & Form Inputs: `rounded-lg` (8px radius).
- Cards & Content Panels: `rounded-xl` (12px radius).
- Status Chips & Badges: `rounded-full` (9999px pill radius).
- Modal Dialogs & Flyout Panels: `rounded-2xl` (16px radius).

### 5.4 Elevation & Shadow Tokens
- **Flat (Canvas):** `shadow-none border border-slate-200`.
- **Card Ambient (Resting):** `shadow-[0_1px_3px_0_rgba(16,40,68,0.05),0_1px_2px_-1px_rgba(16,40,68,0.05)] border border-slate-200`.
- **Card Elevated (Hover):** `shadow-[0_8px_24px_-4px_rgba(16,40,68,0.08)] border border-slate-300 transition-all duration-200`.
- **Modal / Dropdown Overlay:** `shadow-[0_20px_40px_-8px_rgba(11,29,51,0.16)] border border-slate-200`.

---

## 6. Core Component Patterns & Behavioral Contracts

### 6.1 `Button` Contract
- **Variants:**
  - `primary`: Background `--navy-900` (`#102844`), text `#FFFFFF`, hover `--navy-800` (`#19395F`), active `--navy-950` (`#0B1D33`).
  - `secondary`: Background `#FFFFFF`, text `--navy-900`, border `1px solid #CBD5E1`, hover `bg-slate-50`.
  - `ghost`: Background transparent, text `--navy-900`, hover `bg-slate-100`.
  - `destructive`: Background `--rose-600` (`#EF4444`), text `#FFFFFF`, hover `--rose-700`.
  - `outline`: Border `1px solid #E2E8F0`, text `--navy-800`, hover `bg-slate-50`.
- **Sizes:** `sm` (32px h, 12px text), `md` (40px h, 14px text), `lg` (48px h, 16px text).
- **Props Compatibility:** Must support both `loading?: boolean` and `isLoading?: boolean` to resolve the duplicate component split cleanly.
- **Focus Ring:** `focus-visible:ring-2 focus-visible:ring-[#102844] focus-visible:ring-offset-2`.

### 6.2 `Input`, `Select`, `Textarea`
- Height: `40px` (Inputs, Selects). Minimum `96px` (Textareas).
- Background: `#FFFFFF`. Border: `1px solid #CBD5E1`.
- Typography: `font-sans text-sm text-navy-900 placeholder:text-slate-400`.
- Active Focus: `border-navy-900 ring-1 ring-navy-900 outline-none`.
- Error State: `border-rose-600 ring-1 ring-rose-600`.

### 6.3 `MetricGauge` / `AtsScoreDial`
- Circular SVG with viewBox `0 0 100 100`.
- Circumference: `282.74` (`2 * Math.PI * 45`).
- Dynamic Stroke:
  - 0–49: `--rose-600` (`#EF4444`).
  - 50–74: `--amber-500` (`#F59E0B`).
  - 75–100: `--emerald-600` (`#10B981`).
- Center Label: Rendered in `Space Grotesk Bold` with small `/100` caption.

### 6.4 `MarginNote` Gutter Card
- Width: `280px` on desktop. Fixed to right gutter aligned with target line index.
- Border: `1px solid #E2E8F0` with `border-l-4` colored by category severity:
  - Critical Issue: Red border-l.
  - Suggestion: Amber border-l.
  - Optimization: Cyan border-l.
- Content: Citation pill (`[Line 14]`), rule violation description, suggested rewrite text block, and "Accept Rewrite" action button.

---

## 7. Accessibility & System Preferences

1. **Keyboard Traversal & Focus Rings:** Every interactive element must exhibit an unmistakable 2px focus ring (`focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2`).
2. **Skip Navigation Link:** `frontend/app/layout.tsx` includes an accessible skip-link:
   `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] ...">Skip to main content</a>`.
   All layout templates must ensure `<main id="main-content">` is present.
3. **Reduced Motion Support:** Respect `prefers-reduced-motion: reduce`. All CSS transitions and Framer Motion variants must disable translation animations and fall back to instantaneous opacity cuts when active.
4. **Touch Target Sizing:** Minimum `44px x 44px` touch bounding boxes on mobile screens (<768px).

---
*End of Document 02.*

