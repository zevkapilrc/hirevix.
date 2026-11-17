# HIREVIX — DEFINITIVE DESIGN SYSTEM SPECIFICATION
## Tokens • Typography • Geometry • Reusable Components • Visual Architecture

**Product:** HIREVIX — "Your AI Career Operating System"  
**Design Authority:** 9-Panel Definitive UI Reference Board (`media_1793896610615_c1abf525.jpg`)  
**Design Philosophy:** Original Lavender-Purple Brand Identity + Plus Jakarta Sans Editorial Elegance + Stripe-Grade Product Precision  
**Version:** 3.5 Production Enterprise  

---

## 1. Color Palette Foundation

The Hirevix color foundation uses pure white and clean neutral surfaces as the canvas foundation, soft lavender tints for intentional section rhythm and container backplates, and royal purple (`#6941F5`) exclusively for primary brand actions, focused states, and key telemetry indicators.

### 1.1 Brand Purple Scale

| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| `--purple-950` | `#17143F` | Deep Navy-Purple for text, high contrast headings, bottom banner |
| `--purple-900` | `#261763` | Deep purple accents and rich gradient endpoints |
| `--purple-800` | `#3B1B9C` | Active/pressed state on primary CTA buttons |
| `--purple-700` | `#5427D9` | **Deep Purple / Hover state** on primary CTA buttons and links |
| `--purple-600` | `#6941F5` | **PRIMARY BRAND ACCENT** (All primary buttons, active tabs, score gauges) |
| `--purple-500` | `#7C5CFF` | Secondary purple highlight and badge borders |
| `--purple-400` | `#9378FF` | Soft illustration fills and focus ring highlights |
| `--purple-300` | `#B3A0FF` | Subtle decorative borders and chart lines |
| `--purple-200` | `#D2C7FE` | Light chip outlines and focus outlines |
| `--purple-100` | `#E9E2FF` | Soft lavender borders for cards and pill containers |
| `--purple-50`  | `#F0ECFF` | Light lavender icon backplates and chip fills |

### 1.2 Lavender Surface Scale & Pastel Accents

| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| `--lavender-soft` | `#FAF8FF` | Alternate section backplates and bento container backgrounds |
| `--lavender-subtle`| `#F8F7FF` | Nav hover pill background, card interior containers |
| `--lavender-tint` | `#F0ECFF` | Light lavender icon backplates and active status badge fills |
| `--lavender-border`| `#E9E2FF` | Soft lavender card border and structural separator line |
| `--accent-pink`    | `#FCEBFA` | Light pink accent for creative cards & highlights |
| `--accent-mint`    | `#E6F7F0` | Soft mint green accent for verified ATS badges |
| `--accent-blue`    | `#EAF0FF` | Light blue accent for technology cards |

### 1.3 Canvas & Typography Ink

| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| `--canvas-white` | `#FFFFFF` | Base page canvas, primary card face, modal container |
| `--text-primary` | `#17143F` | Plus Jakarta Sans display headings, primary body titles (Deep Navy Ink) |
| `--text-secondary`| `#51607A` | Plus Jakarta Sans body copy, descriptive subtext, secondary labels |
| `--text-muted` | `#64748B` | Timestamp labels, unselected tab text, placeholder text |
| `--border-neutral`| `#E5E9F0` | Default header line, footer boundary, divider borders |

---

## 2. Typography Hierarchy

| Role | Font Family | Weight | Size Range | Tracking | Line Height |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Plus Jakarta Sans` | 700 / 800 | 44px – 54px | `-0.025em` | `1.1` |
| **Section H2** | `Plus Jakarta Sans` | 700 | 28px – 36px | `-0.02em` | `1.2` |
| **Card H3** | `Plus Jakarta Sans` | 600 | 18px – 22px | `-0.015em` | `1.3` |
| **Component H4** | `Plus Jakarta Sans` | 600 | 15px – 17px | `-0.01em` | `1.35` |
| **Interface Body** | `Plus Jakarta Sans` | 400 / 500 | 14px – 15px | `0` | `1.5` |
| **Microcopy / Caption**| `Plus Jakarta Sans`| 500 / 600 | 11px – 13px | `+0.01em` | `1.4` |
| **Telemetry / Code** | `JetBrains Mono` | 500 / 700 | 12px – 14px | `+0.02em` | `1.2` |

---

## 3. Geometry, Elevation & Corner Radii

To establish an intentional, modern product feel matching the reference board:

- **Action Buttons & Badges:** `rounded-full` (Pill controls).
- **Cards & Bento Tiles:** `rounded-[20px]` (20px uniform radius).
- **Workspace Containers & Modals:** `rounded-[24px]` (24px structural frame).
- **Icon Backplates:** `rounded-xl` or `rounded-lg` (8px to 12px).
- **Shadows:** Soft diffuse lavender glow: `shadow-[0_4px_20px_-2px_rgba(105,65,245,0.05)]`.

---

## 4. Reusable Component Catalog

All components are centralized in `frontend/src/components/ui/`:

1. **`Button`:**
   - `variant="primary"`: Royal Purple `bg-[#6941F5] hover:bg-[#5427D9] text-white rounded-full`.
   - `variant="secondary"`: Soft Lavender `bg-[#F0ECFF] hover:bg-[#E9E2FF] text-[#6941F5] rounded-full`.
   - `variant="outline"`: White canvas `bg-white border border-[#E9E2FF] hover:border-[#6941F5] text-[#17143F] rounded-full`.
   - `variant="ghost"`: Transparent `hover:bg-[#FAF8FF] text-[#51607A] hover:text-[#17143F] rounded-full`.

2. **`Input` & `Search`:**
   - Crisp white background `bg-white border border-[#E9E2FF] rounded-full px-4 py-2.5 text-xs text-[#17143F] placeholder-[#64748B] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/20`.

3. **`Card` & `BentoCard`:**
   - `rounded-[20px] bg-white border border-[#E9E2FF] p-6 shadow-xs hover:border-[#6941F5]/40 hover:shadow-md transition-all`.

4. **`ReadinessRing` & `ScoreGauge`:**
   - SVG circular progress meter displaying deterministic 0–100 scores with purple track `#6941F5` and soft lavender background rail `#F0ECFF`.

5. **`Tag` & `Badge`:**
   - `rounded-full px-3 py-1 text-[11px] font-semibold bg-[#F0ECFF] text-[#6941F5] border border-[#D2C7FE]`.
