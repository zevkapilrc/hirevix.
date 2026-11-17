# Hirevix Design Tokens — Single Source of Truth
**System:** Pure White Canvas + Deep Wine Editorial  
**Version:** 3.0 (Locked System)  
**Stack:** Next.js (App Router) + TypeScript + Tailwind + framer-motion + Lenis

---

## 1. Colour Tokens (Pure White + Dark Wine)

### 1.1 Canvas & Surfaces
| Token | Value | Role |
|---|---|---|
| `page` | `#FFFFFF` | **Primary page background everywhere.** No cream/paper off-white. |
| `surface` | `#FFFFFF` | Card surfaces, modal sheets, floating panels. |
| `tinted` | `#FBF3F5` | Very light wine tint sections (use sparingly, $\le 10\%$). |
| `dark-section` | `#2B0009` | Dark hero accent band, CTA band, and footer. |

### 1.2 Wine Brand Scale
| Token | Value | Role |
|---|---|---|
| `wine-950` | `#2B0009` | Dark sections, hero accent band, footer background. |
| `wine-900` | `#650015` | **Primary brand anchor** — primary buttons, logo mark, links, key accents. |
| `wine-800` | `#7D0A24` | Primary button hover state, active pill indicators. |
| `wine-700` | `#9A1E3A` | Focus ring, active nav indicators, chart primary. |
| `wine-500` | `#C2415D` | Secondary interactive accents, highlight badges. |
| `wine-200` | `#EFC3CE` | Delicate card hover borders, table dividers. |
| `wine-100` | `#F8E9ED` | Chip background, text selection background (`::selection`). |
| `wine-50`  | `#FCF5F7` | Subtle interactive hover state, ultra-soft hero radial accent. |

### 1.3 Ink Neutrals & Hairlines
| Token | Value | Role |
|---|---|---|
| `ink-900` | `#16101A` | Primary headlines, display text, maximum contrast (AA+ compliant). |
| `ink-700` | `#473D44` | Body text, explanations, subheads (AA+ compliant). |
| `ink-500` | `#766B72` | Muted captions, metadata labels, helper text. |
| `line`    | `#EBE4E7` | 1px hairline borders on cards, inputs, dividers, tables. |

### 1.4 Supporting Palette (Coolors-calibrated to harmonise with wine)
| Colour | Main Hex | Tint Hex | Role |
|---|---|---|---|
| **Gold** | `#C9A24B` | `#F6EDD6` | Premium/Pro tiers, rare single highlight per page. |
| **Deep teal** | `#0F4C4A` | `#E4F1EE` | Counter-colour: Jobs, growth, secondary success (`#1F8A7A` light). |
| **Sage** | `#A9C5B0` | `#EEF4F0` | Calm secondary chips, learning progress indicators. |
| **Slate indigo** | `#3B4A7A` | `#E9ECF6` | Info status, links in dense data tables, Career module. |
| **Coral** | `#E0603F` | `#FCEBE5` | Skill gaps, warning with energy, missing requirements. |

### 1.5 Module Accents (Micro-doses only: dots, chips, chart series only)
| Module | Value | Application |
|---|---|---|
| **Resume AI** | `#9A1E3A` | ATS score tags, resume audit markers. |
| **Career** | `#3B4A7A` | Trajectory paths, milestone chips. |
| **Jobs** | `#0F4C4A` | Job match %, salary ranges. |
| **Interview** | `#C98A1B` | Practice arena, vocal rubric chips. |
| **Learning** | `#7A4FC2` | Sprint badges, capstone tags. |
| **Skill Gap** | `#E0603F` | Missing competencies, skill bridge alerts. |

### 1.6 Semantic Status
| Status | Value | Background Tint |
|---|---|---|
| `success` | `#1F8A5B` | `rgba(31, 138, 91, 0.08)` / `#E4F1EE` |
| `warning` | `#C98A1B` | `rgba(201, 138, 27, 0.08)` / `#FDF9F0` |
| `danger`  | `#C2272D` | `rgba(194, 39, 45, 0.08)` / `#FDF2F2` |
| `info`    | `#3B4A7A` | `rgba(59, 74, 122, 0.08)` / `#E9ECF6` |

### 1.7 Visual Budget & Contrast Rules
- **Distribution:** 85% white/neutral, 10% wine, 5% supporting colours.
- **Dark wine-950 sections only for:** hero accent band, CTA band, footer, auth side panel, org pages.
- **Gold only for:** Pro badges and one premium highlight per page.
- **No Gradients:** Strictly no gradients except one ultra-soft `wine-50` radial wash behind the hero.
- **Card Hover:** Cards = white background + 1px `line` border; on hover, subtle lift (-3px) + `wine-200` border + wine-tinted shadow (`rgba(101,0,21,.10)`).
- **Selection:** `::selection` background is `wine-100` (`#F8E9ED`) with text in `wine-900` (`#650015`).
- **Focus Ring:** `outline: 2px solid #9A1E3A; outline-offset: 2px;`.

---

## 2. Typography Specification

Loaded via `next/font` for zero layout shift (CLS = 0) with `display: swap`.

### 2.1 Font Families
- **Display:** `Fraunces` variable serif (`opsz` + `SOFT` axes), weights 500–600, tracking `-0.025em`.
  - *Accent Rule:* Italic used ONLY on exactly ONE accent word per headline, rendered in `wine-900`.
- **UI / Body:** `Geist` (with fallback to `Inter`), weights 400, 500, 600.
  - *Tabular Numbers:* `font-variant-numeric: tabular-nums;` enforced on all scores, percentages, prices, and metrics.
- **Metadata / Eyebrows:** `JetBrains Mono` 500, 11–12px, uppercase, tracking `+0.08em`.
- **Margin Notes / Script:** `Caveat` (`--font-hand`), maximum 1 use per page on handwritten annotations.

### 2.2 Fluid Scale (clamp-based)
| Class | Clamp Expression | Line-Height | Tracking |
|---|---|---|---|
| `text-display` | `clamp(2.75rem, 6vw + 1rem, 5.5rem)` | `1.02` | `-0.025em` |
| `text-h1` | `clamp(2.25rem, 4vw + 1rem, 4rem)` | `1.05` | `-0.025em` |
| `text-h2` | `clamp(1.875rem, 2.5vw + 1rem, 2.75rem)` | `1.1` | `-0.02em` |
| `text-h3` | `1.5rem` | `1.2` | `-0.015em` |
| `text-h4` | `1.25rem` | `1.3` | `-0.01em` |
| `text-body-lg` | `1.125rem` | `1.65` | `0` |
| `text-body` | `1.0rem` | `1.6` | `0` |
| `text-small` | `0.875rem` | `1.5` | `0` |
| `text-caption` | `0.75rem` | `1.4` | `+0.01em` |
| `text-eyebrow` | `0.75rem` (11–12px) | `1.4` | `+0.08em` |

### 2.3 Editorial Typography Rules
- Maximum reading line length: `62ch`.
- Headings balance: `text-wrap: balance;` on all headings.
- Paragraphs: `text-wrap: pretty;`.
- Hyphenation: strictly off for headings.
- Alignment: left-aligned by default; centered only for short CTA bands.

---

## 3. Geometry, Spacing & Shape

### 3.1 8-Point Grid & Padding
- **Base Grid:** 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px.
- **Section Padding:**
  - Desktop: `128px` (`py-32`)
  - Tablet: `96px` (`py-24`)
  - Mobile: `64px` (`py-16`)
- **Containers:** Standard `1200px` (`max-w-content`), Wide `1360px` (`max-w-wide`).

### 3.2 Border Radii
| Element | Radius Value |
|---|---|
| **Chip / Badge** | `999px` (`rounded-full`) |
| **Button** | `12px` (`rounded-btn`) |
| **Input / Form field** | `10px` (`rounded-input`) |
| **Card / Box** | `16px` (`rounded-card`) |
| **Panel / Modal / Drawer**| `24px` (`rounded-panel`) |

### 3.3 Shadows & Borders
- **Hairlines:** 1px `line` (`#EBE4E7`) everywhere instead of heavy fills.
- **Shadows:**
  - `sm`: `0 1px 2px rgba(101, 0, 21, 0.04)`
  - `md`: `0 8px 24px -8px rgba(101, 0, 21, 0.10)`
  - `lg`: `0 20px 48px -16px rgba(101, 0, 21, 0.14)`

---

## 4. Motion System Specification

Centralized in `/src/lib/motion.ts`.

### 4.1 Physics & Easing
- **Entrance Easing:** `ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`
- **Transition Easing:** `ease-in-out` = `cubic-bezier(0.65, 0, 0.35, 1)`

### 4.2 Durations & Timing
| Name | Duration | Usage |
|---|---|---|
| `micro` | `150ms` (`0.15s`) | Button press, toggle, tooltip, chip hover. |
| `base` | `280ms` (`0.28s`) | Modal entrance, card hover, tab switch. |
| `section` | `640ms` (`0.64s`) | Section reveal on scroll, panel slide. |
| `hero` | `900ms` (`0.9s`) | Hero headline line mask, thread draw. |
| `stagger` | `70ms` (`0.07s`) | Stagger delay between sequential children. |

### 4.3 Motion Components
1. **Lenis Smooth Scroll:** `lerp: 0.1`, smooth scroll across public marketing pages, disabled on `prefers-reduced-motion`.
2. **Scroll Progress Bar:** 2px wine bar pinned to the top of the viewport.
3. **Headline Line-by-Line Reveal:** Overflow-hidden wrapper with `translateY(100%)` to `translateY(0)` stagger.
4. **Accent Underline Draw:** SVG path stroke drawing left to right (600ms) under the single italic word.
5. **Career Thread:** SVG wine leader line connecting sections with `pathLength` bound to scroll progress.
6. **Margin Notes Pop-in:** Spring animation (`stiffness: 260, damping: 24`).
7. **Readiness Ring:** Circular progress bar animated from 0 to target score.
8. **Reduced Motion:** When `prefers-reduced-motion` is active, animations fall back to immediate opacity fades without position shifts or scrubbing.
