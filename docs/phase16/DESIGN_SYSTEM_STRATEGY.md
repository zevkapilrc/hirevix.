# Hirevix Phase 16.0 — Design System Strategy & Visual Identity Specification

**Date:** 2026-11-17  
**Auditor / Lead:** Principal Product Designer, Design Systems Engineer, Accessibility Specialist  
**Standards:** WCAG 2.1 AA Compliant · Enterprise SaaS Polish · Linear & Stripe Caliber  

---

## 1. Executive Summary

This specification establishes the definitive design system, typography architecture, color palette, token scale, and component guidelines for the Hirevix platform.

The objective is to eliminate visual inconsistency, retire frivolous decorative tropes (neon glows, heavy glassmorphism, repetitive card matrices), and establish an intentional, high-contrast, editorial SaaS aesthetic.

---

## 2. Typography System Evaluation & Selection

We evaluated three industry-leading typography candidates against the specific requirements of an AI Career Operating System (high numeric density, diagnostic checklists, executive reports, resume previews, and marketing readability):

| Evaluation Criteria | **Inter** | **Plus Jakarta Sans** | **Geist** |
|---|---|---|---|
| **Editorial Character** | High utility, but looks generic/ubiquitous | Distinctive, modern, premium editorial feel | High developer appeal, but feels cold/clinical |
| **Numeric & Tabular Clarity** | Good tabular figures | Exceptional tabular lining numbers for scores | Excellent mono/tabular alignment |
| **Headline Visual Weight** | Neutral; lacks brand distinction | Strong, confident geometric presence | Modernist, but lacks consumer career warmth |
| **Text Layer Readability** | Outstanding down to 10px | Outstanding down to 11px with warm open counters | Crisp at all sizes |
| **Brand Fit for Hirevix** | Safe fallback | **PRIMARY BRAND CHOICE** | Excellent technical accent |

### Definitive Selection: Plus Jakarta Sans + Inter + Space Grotesk
- **Primary Brand & Headings:** **Plus Jakarta Sans** (`--font-jakarta`) — Provides the distinctive, confident, premium identity required to stand out from generic AI resume builders.
- **Interface & Long-form Prose:** **Inter** (`--font-inter`) — Provides frictionless readability in complex configuration forms, legal documents, and detailed ATS feedback.
- **Data, Scores & Metrics:** **Space Grotesk** (`--font-spacegrotesk`) — Delivers immediate numeric punch for ATS percentages, percentile rankings, salary numbers, and countdown timers.

### Typographic Hierarchy & Scale
| Token | Font Family | Size (Desktop / Mobile) | Weight | Line Height | Tracking | Use Case |
|---|---|---|---|---|---|---|
| `text-display` | Plus Jakarta Sans | 56px / 36px | 800 (Extrabold) | 1.1 | -0.03em | Homepage Hero, Milestone Announcements |
| `text-h1` | Plus Jakarta Sans | 40px / 28px | 700 (Bold) | 1.15 | -0.025em | Major Page Headers, Executive Reports |
| `text-h2` | Plus Jakarta Sans | 28px / 22px | 700 (Bold) | 1.25 | -0.02em | Section Headers, Module Titles |
| `text-h3` | Plus Jakarta Sans | 22px / 18px | 600 (Semibold) | 1.3 | -0.015em | Card Titles, Modal Headers, Step Groups |
| `text-h4` | Plus Jakarta Sans | 18px / 16px | 600 (Semibold) | 1.35 | -0.01em | Subsections, Checklist Categories |
| `text-body-lg` | Inter | 16px / 15px | 400 / 500 | 1.5 | 0 | Lead Paragraphs, Descriptions |
| `text-body` | Inter | 14px / 14px | 400 / 500 | 1.5 | 0 | Default Interface Text, Form Fields |
| `text-body-sm` | Inter | 13px / 12px | 400 / 500 | 1.45 | +0.005em | Secondary Labels, Table Cells, Captions |
| `text-caption` | Inter | 12px / 11px | 500 | 1.4 | +0.01em | Timestamps, Footnotes, Badges |
| `text-data-hero`| Space Grotesk | 48px / 36px | 700 | 1.0 | -0.02em | Overall ATS Score (e.g., "88/100") |
| `text-data-md`  | Space Grotesk | 24px / 20px | 600 | 1.1 | -0.01em | Metric Tiles, Salary Numbers |

---

## 3. Cohesive Color Architecture

Reconciles the token conflict between `tokens.css` (Violet/Lavender/Ink) and `designSystem.ts` (Legacy Navy/Wine) into a unified enterprise palette:

### 3.1 Primary Canvas & Surfaces
- **White Canvas (`--color-surface`):** `#FFFFFF` — Pure white for card interiors, tables, and elevated components.
- **Airy Base Canvas (`--lav-50`):** `#FAF8FF` — Warm, subtle lavender-tinted background providing soft depth without glare.
- **Subtle Surface (`--lav-100`):** `#F3EFFF` — Hover fills, inactive pills, and input background surfaces.
- **Dividers & Hairlines (`--border-light`):** `#E7E3F5` — Crisp 1px hairline borders that structure data cleanly.

### 3.2 Brand Purple & Actions
- **Primary Brand Action (`--violet-600`):** `#5B3FD9` — Primary CTA buttons, active tabs, and primary links. Contrast ratio on white: **5.6:1** (Passes WCAG AA).
- **Primary Hover (`--violet-700`):** `#4A31B8` — Interactive hover state. Contrast: **7.4:1** (Passes WCAG AAA).
- **Deep Violet (`--violet-800`):** `#3A2692` — Active/pressed states.
- **Restrained Lavender (`--lav-200`):** `#E9E2FF` — Soft badge backgrounds and secondary borders.
- **Active Focus Ring (`--lav-300`):** `#D9CEFF` — High-visibility keyboard focus rings.

### 3.3 Deep Ink & Text Hierarchy
- **Primary Headings (`--ink-900`):** `#1B1535` — Deep ink with a microscopic purple undertone. Contrast on white: **14.2:1**.
- **Secondary / Body Text (`--ink-700`):** `#3B3558` — Subheadings, active labels. Contrast: **9.1:1**.
- **Muted / Supporting Text (`--ink-500`):** `#6B6585` — Timestamps, descriptions. Contrast on white: **4.6:1** (Passes WCAG AA).
- **Decorative Hairlines Only (`--ink-300`):** `#B7B2CC` — Non-text decorative rules and disabled borders.

### 3.4 Semantic Status Colors
- **Success (`--status-success`):** `#16A34A` (Background: `#F0FDF4`, Border: `#DCFCE7`) — High ATS scores (80-100), passing checks.
- **Warning (`--status-warning`):** `#D97706` (Background: `#FFFBEB`, Border: `#FEF3C7`) — Medium scores (60-79), missing keywords.
- **Danger (`--status-danger`):** `#DC2626` (Background: `#FEF2F2`, Border: `#FEE2E2`) — Critical issues, parsing errors.
- **Info (`--status-info`):** `#2563EB` (Background: `#EFF6FF`, Border: `#DBEAFE`) — Informational notes, tips.

---

## 4. Spacing, Elevation & Token Scale

### 4.1 Spacing Scale (4px Baseline Grid)
- `space-1` (4px), `space-2` (8px), `space-3` (12px), `space-4` (16px), `space-6` (24px), `space-8` (32px), `space-12` (48px), `space-16` (64px).

### 4.2 Corner Radii
- **`rounded-sm` (6px):** Badges, tags, tooltips, small icons.
- **`rounded-md` (10px):** Form inputs, buttons, dropdown menus, table rows.
- **`rounded-lg` (14px):** Standard cards, modal dialogs, drawer panels.
- **`rounded-xl` (20px):** Hero showcase containers, bento grid parents.
- **`rounded-full` (9999px):** Pills, avatar badges, toggle switches.

### 4.3 Elevation & Shadows (Neutral, Restrained)
- **`shadow-xs`:** `0 1px 2px rgba(18, 13, 43, 0.04)` (Hairline card depth)
- **`shadow-sm`:** `0 2px 4px rgba(18, 13, 43, 0.06)` (Interactive hover state)
- **`shadow-md`:** `0 4px 12px rgba(18, 13, 43, 0.08)` (Dropdown menus, popovers)
- **`shadow-lg`:** `0 12px 32px rgba(18, 13, 43, 0.12)` (Modals, floating action bars)
*(Notice: Blurry purple glow shadows are completely eliminated).*

---

## 5. Strict Anti-Patterns to Eliminate

1. **NO Blurry Purple Glows:** Prohibit `shadow-[0_0_50px_rgba(115,85,234,...)]` and floating glowing orbs that obscure content.
2. **NO Heavy Glassmorphism:** Replace translucent `backdrop-blur-md bg-white/10` with solid white `#FFFFFF` cards bordered by clean 1px hairline `#E7E3F5`.
3. **NO Decorative Meaningless Icons:** Every icon must communicate specific status or context. Do not decorate headings with random sparkles or wizard wands.
4. **NO Uniform 3-Card Grids Everywhere:** Replace monotonous card grids with specialized layouts:
   - Resumes & Tailoring -> Side-by-side inspection canvas.
   - Applications -> Dynamic Kanban or dense data table.
   - Interview Prep -> Dedicated audio/text practice terminal.
   - Learning -> Milestone tree and progress roadmap.
5. **NO Unnecessary Motion:** Micro-interactions must complete within 200ms. Respect `prefers-reduced-motion` at all times.

---

## 6. Component Architecture & Unification Plan

Consolidate all UI components into a single canonical path: `frontend/src/components/ui/`:

| Component | Standardized Variants | Required Interaction Properties |
|---|---|---|
| **Button** | `primary`, `secondary`, `outline`, `ghost`, `danger` | Explicit loading spinner state; keyboard focus ring; disabled handling |
| **Input** | `default`, `error`, `success` | Floating label or clear top label; inline error message; clear button |
| **Card** | `flat`, `bordered`, `interactive`, `elevated` | Consistent 14px radius; 1px `#E7E3F5` border; subtle hover transition |
| **ReadinessRing** | `sm` (40px), `md` (80px), `lg` (120px) | Animated SVG arc with Space Grotesk numeric center; color-coded bands |
| **Skeleton** | `text`, `avatar`, `card`, `table-row` | High-polish shimmer with neutral `#F3EFFF` background |
| **Modal / Dialog** | `standard`, `fullscreen`, `sheet` | Accessible `Dialog.Portal`; focus trap; escape key listener; backdrop blur |
| **EmptyState** | Domain-specific illustrated states | Clear title, description, and primary CTA button (never blank text) |
| **ErrorPanel** | `inline`, `fullscreen-boundary` | Clear error description, status code, and "Try Again" trigger |

