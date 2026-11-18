# HIREVIX TYPOGRAPHY ARCHITECTURE
## DOCUMENT 5: RESPONSIVE TYPOGRAPHY QUALITY ASSURANCE

**Product:** Hirevix — Your AI Career Operating System  
**System Version:** 3.0 Production  
**Execution Phase:** Phase 16 — Master Typography System Migration  
**Approved Identity:** Satoshi + General Sans + Geist Mono

---

## 1. Responsive Viewport Matrix & Scaling Policy

Typography in Hirevix is engineered with responsive fluid constraints to ensure legibility, prevent awkward word wraps, and maintain optical balance across all device form factors.

| Viewport Tier | Screen Width | Primary Heading (`H1`) Scale | Display Hero Scale | Body Text Scale | Line Height Ratio | Max Line Measure (`ch`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile Compact** | 360px–479px | 1.875rem (30px) | 2.25rem (36px) | 0.9375rem (15px) | 1.50 | 38–48 ch |
| **Mobile Standard**| 480px–767px | 2.0rem (32px) | 2.5rem (40px) | 1.0rem (16px) | 1.55 | 45–55 ch |
| **Tablet** | 768px–1023px | 2.25rem (36px) | 2.75rem (44px) | 1.0rem (16px) | 1.55 | 55–65 ch |
| **Desktop Standard**| 1024px–1439px | 2.5rem (40px) | 3.25rem (52px) | 1.0rem (16px) | 1.60 | 60–72 ch |
| **Desktop Large** | 1440px–1919px | 2.75rem (44px) | 3.5rem (56px) | 1.0625rem (17px)| 1.60 | 65–75 ch |
| **Ultrawide** | 1920px+ | 3.0rem (48px) | 4.0rem (64px) | 1.125rem (18px) | 1.65 | 70–80 ch |

---

## 2. Breakpoint-Specific Audit & Verification

### 2.1 Mobile Viewport (360px — 414px)
- **H1 / Display Heroes:** 
  - Word breaks and overflow checks: Satoshi letterforms remain intact with zero horizontal scrollbar triggers.
  - Negative tracking adjusted from `-0.025em` to `-0.015em` on mobile viewports to prevent glyph collision on small screens.
- **Body & Paragraphs:** 
  - Standard body text scales to 15px with line height of 1.5, ensuring comfortable reading without excessive vertical scrolling.
- **Interactive Controls (Buttons & Inputs):** 
  - Touch targets maintain a minimum vertical height of 48px.
  - Button text rendered in General Sans Medium (`font-medium`) with `text-sm` (14px) and zero counter-clipping.
- **Tabular Figures & Metrics:** 
  - ATS score circle cards (`88/100`) and pricing cards (`₹99 / mo`) fit within 360px cards without wrapping currency symbols onto separate lines.
- **Verification Evidence:** `design/screens/home-mobile-360.png` captured and verified via Playwright.

### 2.2 Tablet Viewport (768px — 1023px)
- **Grid & Bento Layouts:** 
  - 2-column bento grids transition gracefully. Section headings in Satoshi `H2` (`1.875rem`) provide clear hierarchy above card subheads.
- **Sidebar & Navigation:** 
  - Navigation drawer typography remains crisp with 14px General Sans link labels and 11px uppercase category eyebrows.
- **Verification Evidence:** `design/screens/home-tablet-768.png` captured and verified via Playwright.

### 2.3 Desktop Viewport (1440px — 1920px)
- **Hero & Marketing Impact:** 
  - Hero headline `text-display-xl` (56px) in Satoshi Bold creates striking brand prestige without awkward typographic orphans.
  - Multi-column dashboards (`/dashboard`, `/resume/analyze`, `/pricing`) display razor-sharp column headers, metric alignment, and badge styling.
- **Verification Evidence:** `design/screens/home-desktop-1440.png`, `design/screens/pricing-desktop-1440.png`, and `design/screens/typography-specimen-verified.png` captured and verified via Playwright.

---

## 3. Micro-Typographic Verification Checklist

| Criterion | Specification | Observed Status | Verification Method |
| :--- | :--- | :--- | :--- |
| **No Text Overlaps** | Line heights >= 1.2x font size on all headings. | **Pass** | Playwright automated visual inspection. |
| **No Truncation Glitches** | Proper use of `truncate`, `line-clamp-2`, or `break-words`. | **Pass** | 360px viewport stress tests. |
| **Accidental Monospace** | Monospace restricted strictly to `pre`, `code`, hashes. | **Pass** | Computed font inspection on `body`, `h1`, `p`. |
| **Tabular Numbers Alignment**| Digits 0–9 occupy uniform horizontal advance widths. | **Pass** | Visual comparison on `/typography-specimen`. |
| **Font Smoothing** | `-webkit-font-smoothing: antialiased` on `html`. | **Pass** | CSS inspection in `app/globals.css`. |
| **Optical Alignment** | Currency symbol `₹` baseline matches adjacent digits. | **Pass** | Verified in `.currency-symbol` utility class. |
