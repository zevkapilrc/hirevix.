# HIREVIX — DEFINITIVE DESIGN SYSTEM SPECIFICATION
## Tokens • Typography • Geometry • Reusable Components • Visual Architecture

**Product:** HIREVIX — "Your AI Career Operating System"  
**Design Authority:** Forest & Mist SaaS Architecture + Permanent Global Typography System  
**Typography Identity (Permanent & Non-Negotiable):** Manrope + Inter + Geist Mono  
**Version:** 4.0 Permanent Typography & Forest-Mist Enterprise  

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

## 2. Permanent Global Typography System (Non-Negotiable)

Treat **Manrope + Inter + Geist Mono** as Hirevix's official and permanent typography identity across the entire application (marketing website, auth, dashboards, resume builder studio UI, ATS analyzer, AI career copilot, job search & tracker, interview prep, learning platform, pricing, Super Admin, Finance Admin, and all dialogs, modals, forms, tables, cards, dropdowns, and navigation elements).

### 2.1 Official Role Specifications

| Element | Font Family | Font Weight | CSS Family Token | CSS Weight Token | Utility / Attribute |
| :--- | :--- |---:| :--- | :--- | :--- |
| **Hero headings** | `Manrope` | `750` | `--font-hero-heading` | `--font-weight-hero` | `.type-hero` / `[data-typography-role="hero"]` / `#hero h1` |
| **Page headings** | `Manrope` | `700` | `--font-page-heading` | `--font-weight-page-heading` | `h1` / `.type-page-heading` / `[data-typography-role="page-heading"]` |
| **Section headings** | `Manrope` | `600` | `--font-section-heading` | `--font-weight-section-heading` | `h2`–`h6` / `.type-section-heading` / `[data-typography-role="section-heading"]` |
| **Body text** | `Inter` | `400` | `--font-body-text` | `--font-weight-body` | `body`, `p`, `.type-body` / `[data-typography-role="body"]` |
| **Buttons** | `Inter` | `600` | `--font-button` | `--font-weight-button` | `button`, `[role="button"]`, `.hirevix-btn-*`, `.type-button` |
| **Navigation** | `Inter` | `500` | `--font-navigation` | `--font-weight-navigation` | `nav a`, `[role="navigation"] a`, `.type-nav` |
| **Dashboard numbers** | `Inter` | `600` | `--font-dashboard-number` | `--font-weight-dashboard-number` | `[data-numeric="true"]`, `.tabular-nums`, `.type-dashboard-number` |
| **Technical labels** | `Geist Mono` | `400` | `--font-technical-label` | `--font-weight-technical-label` | `.font-mono`, `code`, `pre`, `kbd`, `.type-tech-label` |

### 2.2 Font Loading & Token Architecture

- **Loader (`frontend/src/styles/fonts.ts`):** `Manrope` (variable `200..800`, supporting `750`, `700`, `600`) and `Inter` (variable `100..900`, supporting `400`, `500`, `600`) loaded via `next/font/google` with `display: "swap"`; `GeistMono` loaded via `geist/font/mono` (`next/font/local`, variable `100..900` woff2).
- **Root Layout (`frontend/app/layout.tsx`):** Applies `${fontManrope.variable} ${fontInter.variable} ${fontGeistMono.variable}` to `<html>`.
- **Tokens (`frontend/src/styles/tokens.css`, `frontend/src/styles/tokens.ts`, `frontend/tailwind.config.ts`):** Single source of truth for all font-family and font-weight tokens.
- **Global Enforcement (`frontend/app/globals.css`):** Base and unlayered role enforcement guarantees automatic inheritance across existing and future components without scattered `fontFamily` declarations. User-selected A4 resume paper templates inside `[data-resume-paper="true"]` / `.hirevix-paper-preserve` are explicitly isolated from UI typography overrides.

### 2.3 Future Modification Policy

Future redesigns, feature additions, and Taste Skill updates **may** modify font sizes, line heights, letter spacing, responsive typography, text alignment, and visual hierarchy — but must **never** alter or replace the official font families (`Manrope`, `Inter`, `Geist Mono`) or their specified role weights (`750`, `700`, `600`, `400`, `600`, `500`, `600`, `400`) without explicit owner approval.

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

---

## 5. Permanent Global Navigation Architecture (Locked)

HIREVIX NAVIGATION IS A LOCKED PRODUCT ARCHITECTURE shared across all public and authenticated user-facing routes.

### 5.1 Official Navigation States & Exact Order

1. **Public Navigation (Before Login):**
   `[HIREVIX LOGO]` -> `Home` (`/`) -> `Resume` (`/resume`) -> `Templates` (`/templates`) -> `Pricing` (`/pricing`) -> `About` (`/about`) -> `Login` (`/login`) -> `Get Started` (`/signup`)
2. **Authenticated Navigation (After Login):**
   `[HIREVIX LOGO]` -> `Home` (`/dashboard`) -> `Resume` (`/resume`) -> `Career` (`/career`) -> `Jobs` (`/jobs`) -> `Interview` (`/interview`) -> `Templates` (`/templates`) -> `Learning` (`/learning`) -> `About` (`/about`) -> `[Notifications]` -> `[Profile]`

### 5.2 Authoritative Visibility Comparison Matrix

| Element | Before Login (Public) | After Login (Authenticated) |
|---|---|---|
| Logo (`HirevixLogo`) | Visible | Visible |
| Home | Visible (`/`) | Visible (`/dashboard`) |
| Resume | Visible (`/resume`) | Visible (`/resume`) |
| Templates | Visible (`/templates`) | Visible (`/templates`) |
| Pricing | Visible (`/pricing`) | Hidden |
| About | Visible (`/about`) | Visible (`/about`) |
| Career | Hidden | Visible (`/career`) |
| Jobs | Hidden | Visible (`/jobs`) |
| Interview | Hidden | Visible (`/interview`) |
| Learning | Hidden | Visible (`/learning`) |
| Login | Visible (`/login`) | Hidden |
| Get Started | Visible (`/signup`) | Hidden |
| Notifications | Hidden | Visible (real unread count only) |
| Profile | Hidden | Visible (`UserAccountDropdown`) |

### 5.3 Brand Colour & Typography Binding

- **Primary Navigation Brand Accent:** Deep Emerald `#174C3C` (active text, active indicator underline, `Get Started` primary button, unread badge, avatar mark).
- **Navigation Links:** `Inter 500` (`--font-navigation` / `.type-nav`), zero wrapping.
- **Navigation CTA Buttons (`Login`, `Get Started`):** `Inter 600` (`--font-button` / `.type-button`).

### 5.4 Responsive Behavior

- **Desktop (`>= 1024px`):** Single-line sticky header rendering the shared logo, exact ordered links, and auth-appropriate right-side controls without overlap or wrapping.
- **Tablet Portrait (`768px - 1023px`):** Clean single-line header with Logo + compact right controls and hamburger drawer toggle; opening the drawer renders the exact ordered menu items matching desktop visibility rules.
- **Mobile (`< 768px`):** Sticky header with hamburger toggle (`MobileNavDrawer`) plus `MobileBottomNav` (`< 1024px`). Both public and authenticated mobile menus preserve exact order and hide unauthorized actions (`Login`/`Get Started` vs `Notifications`/`Profile`). Menus close cleanly on navigation or `Escape`.

### 5.5 Component & Configuration Architecture

- **Authoritative Config:** `frontend/src/navigation/config/navigation.ts` (frozen config arrays + `getPrimaryNavigationItems` + `getNavigationVisibility` + `validateNavigationConfig`).
- **Global Navbar:** `frontend/src/navigation/components/MarketingNavbar.tsx` (wrapped by `HirevixAppShell`, `HirevixPublicNavbar`, `GlobalNavbar`, `ProductNavbar`). Auth state derives strictly from `FirebaseAuthContext` + `useAuthStore` without hardcoded overrides.
- **Reusable Subcomponents:** `HirevixLogo`, `PublicNavActions`, `MobileNavDrawer`, `NotificationDropdown`, `UserAccountDropdown`, `MobileBottomNav`.

### 5.6 Change Approval Policy

Future developers and AI coding agents may refine spacing, visual polish, animations, icons, dropdown layout, or accessibility — **never** the official navigation labels, menu order, visibility matrix, or shared brand logo requirement without explicit user approval. General UI/redesign requests (including Taste Skill updates) do **not** override this navigation architecture.

