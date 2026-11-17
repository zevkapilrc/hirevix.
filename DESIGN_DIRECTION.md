# HIREVIX — DEFINITIVE VISUAL DESIGN DIRECTION
**Product:** HIREVIX — Your AI Career Operating System  
**Standard:** Exact Visual Replication Specification (White Canvas, Soft Lavender, Premium Purple Accents)  
**Status:** Architecture Blueprint (Step 4)  
**Date:** November 2026  

---

## 1. Executive Visual Standard & Replication Mandate

The visual architecture of Hirevix is strictly defined by the **Hirevix Definitive UI Reference Standard**:
- **White Background Canvas:** Clean, open, airy surfaces (`#FFFFFF`) with generous whitespace.
- **Soft Lavender Surfaces & Highlights:** Subtle, elegant container backgrounds (`#F8F7FF`, `#F3F0FF`, `#FAF8FF`) providing layered depth without visual noise.
- **Premium Purple Accents & Primary Buttons:** Deep, confident royal purple (`#7047EB` / `#6D28D9`) with refined lavender focus rings.
- **Subtle Gradient Radiance:** Soft, ambient purple-to-lavender gradients used sparingly on primary CTA buttons, hero badge accents, and active tab indicators.
- **Floating UI Cards with Soft Drop Shadows:** Elevation driven by multi-layered, low-opacity shadows (`rgba(112, 71, 235, 0.08)` and `rgba(16, 29, 53, 0.04)`).
- **Uniform Card Radius:** Exactly `20px` (`rounded-[20px]`) on content cards, modal windows, and preview panels; full pill radius (`rounded-full`) on buttons and category chips.
- **Editorial Typography Scale:** High-contrast, authoritative headings paired with clean, highly legible body copy (Sora / Inter).
- **Strict Visual Uniformity Across ALL 162 Routes:** The exact same aesthetic is maintained across Marketing, Resume Builder, Analyzer, Tailoring, Templates, Career, Interview, Jobs, Learning, Tools, and Admin Console.

---

## 2. Color Palette & Token Architecture

All colors are strictly centralized in CSS variables and Tailwind tokens. Arbitrary hard-coded hex values are forbidden.

### 2.1 The Master Hirevix Palette

| Color Role | Token Name | Hex Value | RGB / HSL | Usage Description |
|---|---|---|---|---|
| **Canvas Background** | `page` | `#FFFFFF` | `255, 255, 255` | Primary application canvas, body background |
| **Surface Card** | `surface` | `#FFFFFF` | `255, 255, 255` | Card surfaces, modals, popovers |
| **Soft Lavender Canvas** | `lavender-soft` | `#F8F7FF` | `248, 247, 255` | Hero backdrop tint, secondary bento cards |
| **Lavender Tint** | `lavender-tint` | `#F3F0FF` | `243, 240, 255` | Active states, hover fills, subtle tags |
| **Lavender Border** | `lavender-border`| `#EBE5FF` | `235, 229, 255` | Highlighted borders on featured cards |
| **Neutral Border** | `border-subtle` | `#E5E9F0` | `229, 233, 240` | Default card borders, table dividers |
| **Primary Brand Purple** | `purple-primary`| `#7047EB` | `112, 71, 235` | Primary buttons, active tabs, brand accents |
| **Purple Hover** | `purple-hover` | `#5E36D9` | `94, 54, 217` | Hover state for primary buttons |
| **Purple Deep Anchor** | `purple-deep` | `#4C2882` | `76, 40, 130` | High-contrast text on light purple tags |
| **Ink Primary Text** | `ink-primary` | `#0F172A` | `15, 23, 42` | Headings, titles, authoritative text |
| **Ink Secondary Text**| `ink-secondary`| `#475569` | `71, 85, 105` | Body paragraphs, descriptions, metadata |
| **Ink Muted Text** | `ink-muted` | `#64748B` | `100, 116, 139`| Captions, placeholders, disabled text |
| **Success Emerald** | `success` | `#10B981` | `16, 185, 129` | ATS passed metrics, verified skill badges |
| **Warning Amber** | `warning` | `#F59E0B` | `245, 158, 11` | ATS needs attention, pending payments |
| **Error Crimson** | `error` | `#EF4444` | `239, 68, 68` | ATS critical flaws, failed validation |

---

## 3. Typography Architecture

Hirevix employs a disciplined 3-tiered typography system:

1. **Display & Headings:** `Sora` (or `Geist Sans` / `Plus Jakarta Sans`)
   - Font weights: `600` (SemiBold) and `700` (Bold)
   - Letter tracking: `-0.025em` (tight tracking for editorial impact)
   - Applied to: Hero headline, page titles, feature card headers
2. **Body & Interface:** `Inter`
   - Font weights: `400` (Regular), `500` (Medium), `600` (SemiBold)
   - Line height: `1.6` for long-form editorial, `1.4` for compact UI labels
   - Applied to: Navigation, forms, table data, body text, buttons
3. **Telemetry & Code:** `JetBrains Mono`
   - Applied to: 28-point ATS rubric scores, UTR numbers, keyword density metrics

### Typography Scale:
- `text-hero`: 56px / 64px line-height (Desktop), 36px / 44px (Mobile)
- `text-h1`: 40px / 48px line-height
- `text-h2`: 32px / 40px line-height
- `text-h3`: 24px / 32px line-height
- `text-h4`: 20px / 28px line-height
- `text-body-lg`: 18px / 28px line-height
- `text-body`: 15px / 24px line-height
- `text-caption`: 13px / 18px line-height
- `text-micro`: 11px / 16px line-height

---

## 4. Layout, Spacing & Container Hierarchy

- **Global Page Width:** `max-w-7xl` (1280px) for standard content; `max-w-screen-2xl` (1440px) for wide split-screen workstations.
- **Section Spacing:**
  - Desktop: `py-20` (80px) between major landing page sections.
  - Tablet: `py-14` (56px).
  - Mobile: `py-10` (40px).
- **Component Padding:**
  - Feature Cards: `p-8` (32px) on desktop, `p-6` (24px) on mobile.
  - Compact Cards: `p-5` (20px).
  - Workstation Panels: `p-6` (24px).
- **Border Radius Standards:**
  - Cards & Containers: `rounded-[20px]` (20px uniform radius).
  - Modals & Drawers: `rounded-[24px]` (24px).
  - Buttons & Badges: `rounded-full` (9999px pill).
  - Form Inputs: `rounded-xl` (12px).

---

## 5. Shadows & Elevation Standards

Multi-layered, diffuse shadows prevent the dated look of harsh black drop-shadows:
- **Card Rest State (`shadow-card`):**  
  `box-shadow: 0 4px 20px -2px rgba(112, 71, 235, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.03);`
- **Card Hover Elevation (`shadow-hover`):**  
  `box-shadow: 0 16px 36px -6px rgba(112, 71, 235, 0.12), 0 4px 12px -2px rgba(15, 23, 42, 0.04);`
- **Floating A4 Sheet Shadow (`shadow-a4`):**  
  `box-shadow: 0 20px 48px -12px rgba(15, 23, 42, 0.18), 0 8px 16px -4px rgba(15, 23, 42, 0.08);`
- **Dropdown & Modal Shadow (`shadow-popover`):**  
  `box-shadow: 0 24px 54px -12px rgba(15, 23, 42, 0.15), 0 6px 18px -4px rgba(112, 71, 235, 0.06);`

---

## 6. Strict Anti-Pattern & Restraint Rules

To ensure an elite, international SaaS standard:
1. **NO Fabricated Claims:** Zero tolerance for fake pass rates ("98% pass rate"), unearned certification badges (SOC2), fake company logos, or invented user testimonials.
2. **NO Excessive Glassmorphism:** No milky, illegible blurred containers over busy gradients. Surfaces are solid white (`#FFFFFF`) or soft lavender (`#F8F7FF`) with crisp borders.
3. **NO Clashing Neon Gradients:** No harsh purple-to-pink or rainbow gradients. Only tasteful, subtle tints of royal purple and soft lavender.
4. **NO Emoji Icons:** All icons are strictly Lucide React SVG components rendered with `1.5px` or `2px` stroke width in matching brand or neutral tokens.
5. **NO Lorem Ipsum:** All preview text, sample resumes, and cards use realistic professional personas (e.g., Priya Sharma, Staff Distributed Systems Engineer).

