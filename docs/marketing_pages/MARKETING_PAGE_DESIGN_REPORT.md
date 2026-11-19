# HIREVIX MARKETING PAGE DESIGN REPORT
**Design System, Typography Standards & Visual Engineering**  
**Version:** 3.0.0  
**Updated:** 2026-11-19

---

## 1. Design Direction: Luxury SaaS & Editorial Clarity

The Hirevix visual language is specifically engineered to look like a mature, precision-built career intelligence platform rather than a generic AI landing page.

Key aesthetic characteristics:
1. **Pristine White Canvas**: Pure white background (`#FFFFFF`) with ultra-soft lavender surfaces (`#FAF8FF`) to create gentle hierarchy without visual clutter.
2. **Precision Border Discipline**: Subtle, elegant borders (`#E9E2FF` and `border-[#E9E2FF]/80`) defining card bounds and tabular layouts.
3. **Calibrated Purple Accents**: Primary action purple (`#6941F5`) paired with focused dark hover states (`#5427D9`), complemented by deep navy headings (`#1B1535`).
4. **Hero Moroccan Trellis Pattern**: `HeroPatternOverlay` rendering a fine black quatrefoil/trellis pattern at 16% opacity with vertical gradient fade mask, adding subtle tactile depth.

---

## 2. Typography Hierarchy

| Role | Font Family | Weight | Tracking & Leading | Usage |
|---|---|---|---|---|
| **Display Headings** | Satoshi | Bold (700) | `tracking-tight leading-[1.12]` | Page H1s, Major Section H2s |
| **Section Titles** | Satoshi | Bold (700) | `tracking-tight leading-snug` | Card titles, Feature groups |
| **Body & Narrative** | General Sans | Regular / Medium (400/500) | `leading-relaxed` | Paragraphs, descriptions, bullet items |
| **Microcopy & Data** | JetBrains Mono | Medium / Bold (500/700) | `uppercase tracking-wider` | Eyebrow badges, plan tiers, timestamps |

---

## 3. Responsive Breakpoint Matrix

Both the Pricing and About pages were designed mobile-first and verified across 4 canonical responsive viewports:

| Device Viewport | Width | Layout Adjustments | Mobile Overflow Check |
|---|---|---|---|
| **Desktop Ultra** | 1440px | 3-column pricing grid, 3-column pillar grid, 4-column audience grid | `scrollWidth === clientWidth` (Pass) |
| **Laptop / Desktop**| 1024px | 3-column cards, 2-column problem grid, responsive table with horizontal scroll | `scrollWidth === clientWidth` (Pass) |
| **Tablet** | 768px | 2-column cards, stacked vision/mission cards, collapsed sidebar | `scrollWidth === clientWidth` (Pass) |
| **Mobile Standard** | 390px | Single-column cards, full-width buttons, accessible table scroll | `scrollWidth === clientWidth` (Zero Overflow) |

---

## 4. Component Architecture

```
frontend/app/(marketing)/
├── pricing/
│   └── page.tsx              # Pricing Hub with 3 tiers, matrix, enterprise & 10 FAQs
└── about/
    └── page.tsx              # Editorial Brand Story with 9 narrative sections
```

Shared components utilized:
- `MarketingNavbar`: Universal fixed header with left logo, center navigation, right login/register actions.
- `HirevixFooter`: Universal footer with platform status, product links, and legal terms.
- `HeroPatternOverlay`: Procedural trellis overlay beneath hero headings.
- `QRPaymentModal`: Dynamic client-side UPI QR checkout modal.
