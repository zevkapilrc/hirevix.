# Hirevix Design Tokens — Pure White + Dark Wine (Locked System v3.0)

**Art Direction:** Senior Art Director + Design Engineer locked specification.  
**Distribution Budget:** 88% White/Neutral, 9% Wine, 3% Accents.  
**Canvas:** Pure `#FFFFFF` everywhere. Paper background is eliminated.  
**Tinted Sections:** `#FBF3F5` (very light wine tint, used sparingly).  
**Dark Accent Bands:** `#2B0009` (hero accent band, CTA band, and footer only).

---

## 1. Colour Tokens

### 1.1 Canvas & Neutrals
| Token | Hex Value | Purpose |
|---|---|---|
| `page` | `#FFFFFF` | Page canvas background everywhere |
| `surface` | `#FFFFFF` | Cards, elevated dialogs, floating inspector panels |
| `tinted` | `#FBF3F5` | Very light wine tinted sections (used sparingly) |
| `line` | `#EBE4E7` | 1px hairline borders on cards, inputs, and dividers |
| `ink-900` | `#16101A` | Display titles, H1–H4 headings (AA+ contrast on white) |
| `ink-700` | `#473D44` | Body copy, descriptive text (AA+ contrast on white) |
| `ink-500` | `#766B72` | Muted captions, metadata labels, secondary timestamps |

### 1.2 Brand Wine Hierarchy
| Token | Hex Value | Purpose |
|---|---|---|
| `wine-950` | `#2B0009` | Dark sections: hero accent band, CTA, footer only |
| `wine-900` | `#650015` | Brand anchor — primary buttons, logo, links, key accents |
| `wine-800` | `#7D0A24` | Primary button hover state |
| `wine-700` | `#9A1E3A` | Focus ring (2px with 2px white offset), active accents |
| `wine-500` | `#C2415D` | Secondary interactive accents, progress fills |
| `wine-200` | `#EFC3CE` | Subtle card hover borders, delicate outlines |
| `wine-100` | `#F8E9ED` | Chip backgrounds, text selection highlight |
| `wine-50` | `#FCF5F7` | Soft inner containers, dropzone idle state |

### 1.3 Module Accents (Strictly $\le 3\%$ Visual Budget: dots, chips, chart series only)
| Module | Hex Value | Purpose |
|---|---|---|
| **Resume** | `#9A1E3A` | Resume AI, ATS scores, tailoring chips |
| **Career** | `#4B5BD6` | Career Radar, growth paths, milestone markers |
| **Jobs** | `#117A6F` | Job matches, requisition cards, salary indicators |
| **Interview** | `#C98A1B` | Interview Arena, mock questions, readiness scores |
| **Learning** | `#7A4FC2` | Learning modules, curriculum tracks |
| **Skill gap** | `#E0603F` | Missing competencies, skill bridge actions |

### 1.4 Semantic States
| State | Hex Value | 50 Tint Background |
|---|---|---|
| `success` | `#1F8A5B` | `rgba(31, 138, 91, 0.08)` / `#E8F6EF` |
| `warning` | `#C98A1B` | `rgba(201, 138, 27, 0.08)` / `#FCF4E8` |
| `danger` | `#C2272D` | `rgba(194, 39, 45, 0.08)` / `#FCEAEB` |
| `info` | `#4B5BD6` | `rgba(75, 91, 214, 0.08)` / `#EEF0FC` |

---

## 2. Typography

Loaded via `next/font` with `display: swap` for zero layout shift (CLS < 0.05).

- **Display & Headings:** `Sora` (weights 400, 500, 600, 700, 800), tracking `-0.02em` to `-0.03em`.
- **UI & Body:** `DM Sans` (weights 400, 500, 600, 700), low contrast, balanced x-height for crystalline legibility.
- **Numbers & Metrics (Data):** `Space Grotesk` (weights 400, 500, 600, 700) with `tabular-nums` for all scores, prices, deltas, timestamps, and IDs with zero jitter.
- **Accent Script:** `Caveat` (margin notes and handwritten annotations).

### Fluid Scale (with `clamp()`)
| Level | Token / Class | CSS clamp Expression | Line Height | Tracking |
|---|---|---|---|---|
| **Display XL** | `text-display` | `clamp(2.75rem, 6vw + 1rem, 5.5rem)` | 1.02 | `-0.025em` |
| **H1** | `text-h1` | `clamp(2.25rem, 4vw + 1rem, 4rem)` | 1.05 | `-0.025em` |
| **H2** | `text-h2` | `clamp(1.875rem, 2.5vw + 1rem, 2.75rem)` | 1.10 | `-0.02em` |
| **H3** | `text-h3` | `1.5rem` (24px) | 1.20 | `-0.015em` |
| **H4** | `text-h4` | `1.25rem` (20px) | 1.30 | `-0.01em` |
| **Body L** | `text-body-lg` | `1.125rem` (18px) | 1.65 | normal |
| **Body** | `text-body` | `1.0rem` (16px) | 1.60 | normal |
| **Small** | `text-small` | `0.875rem` (14px) | 1.50 | normal |
| **Caption** | `text-caption` | `0.75rem` (12px) | 1.40 | `+0.01em` |
| **Eyebrow** | `text-eyebrow` | `0.75rem` (12px) | 1.40 | `+0.08em` |

### Typesetting Rules
- Maximum line length: `62ch` (`max-w-prose`)
- Headings: `text-wrap: balance;`, hyphenation off
- Paragraphs: `text-wrap: pretty;`
- Alignment: Left-aligned by default (centre only for short CTAs)
- Hierarchy created through weight contrast (600 vs 400), not size alone
- Selection color: `bg-[#F8E9ED]` (`wine-100`) on `text-[#650015]` (`wine-900`)

---

## 3. Spacing & Geometry

- **Base Grid:** 8pt harmonic grid
- **Containers:** Standard `1200px` (`max-w-container`), Wide `1360px` (`max-w-wide`)
- **Section Padding:** Desktop `128px`, Tablet `96px`, Mobile `64px` (`py-16 sm:py-24 lg:py-32`)
- **Border Radii:**
  - `chip`: `999px` (`rounded-chip` / `rounded-full`)
  - `button`: `12px` (`rounded-btn` / `rounded-xl`)
  - `input`: `10px` (`rounded-input`)
  - `card`: `16px` (`rounded-card` / `rounded-2xl`)
  - `panel`: `24px` (`rounded-panel` / `rounded-3xl`)
- **Shadows:** No shadow heavier than `rgba(101, 0, 21, 0.14)`
  - `sm`: `0 1px 2px rgba(101, 0, 21, 0.04)`
  - `md`: `0 8px 24px -8px rgba(101, 0, 21, 0.10)`
  - `lg`: `0 20px 48px -16px rgba(101, 0, 21, 0.14)`
- **Hairlines:** 1px hairlines (`border border-[#EBE4E7]`) everywhere instead of heavy solid fills

---

## 4. Motion System (`/lib/motion.ts`)

- **Easing Curves:**
  - `ease-out-expo`: `cubic-bezier(0.16, 1, 0.3, 1)` (entrances)
  - `ease-in-out`: `cubic-bezier(0.65, 0, 0.35, 1)` (transitions)
- **Durations:**
  - `micro`: `150ms` (hover, active tap, tooltips)
  - `base`: `280ms` (dropdowns, tabs, dialogs)
  - `section`: `640ms` (section reveal, accordions)
  - `hero`: `900ms` (hero entrance sequence)
  - `stagger`: `70ms` between sequential items
- **Global Behaviors:**
  - Smooth scroll via Lenis (`lerp: 0.1`), automatically disabled on `prefers-reduced-motion`
  - Page transition: 220ms fade + 8px rise, non-blocking
  - Scroll progress: 2px `#650015` hairline at top of viewport
  - Navbar: transparent at top, becomes white + 1px `#EBE4E7` line + subtle shadow after 24px; hides on scroll down, reveals on scroll up
- **Accessibility:** Respects `prefers-reduced-motion` with instant opacity fades (no parallax, no thread scrubbing, no count-ups)
