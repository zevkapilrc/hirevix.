# HIREVIX TYPOGRAPHY ARCHITECTURE
## DOCUMENT 1: FONT SELECTION AND BRAND RATIONALE

**Product:** Hirevix — Your AI Career Operating System  
**System Version:** 3.0 Production  
**Execution Phase:** Phase 16 — Master Typography System Migration  
**Approved Identity:** Satoshi (Display / Brand) + General Sans (Product Interface / Body) + Geist Mono (Technical / Code)

---

## 1. Executive Summary & Brand Thesis

Hirevix is the AI Career Operating System designed for ambitious students and early-career professionals navigating an ultra-competitive global hiring landscape. The platform unifies deterministic 28-point ATS resume scoring, career twin readiness metrics, skill DNA diagnostics, live mock interview simulations, and job matching.

In consumer and enterprise software, typography is not decorative; it is the physical architecture of trust, perceived rigor, and cognitive speed. Generic, over-indexed open-source fonts like default Inter or standard Roboto flatten an interface, projecting the aura of an unpolished weekend template or an off-the-shelf admin dashboard. Conversely, hyper-stylized editorial display fonts impair scanning velocity in high-density data views such as ATS audits and resume builders.

The combination of **Satoshi** and **General Sans** (designed and distributed by the Indian Type Foundry via Fontshare) creates a distinctive, modern European neo-grotesque and modernist sans-serif harmony that solves both requirements simultaneously:
1. **Satoshi** provides authoritative, high-craft brand presence, sculptural letterforms, and confident geometric balance for marketing headlines, heroes, and prominent page titles.
2. **General Sans** provides neutral, exceptionally legible, high-density performance for UI components, form controls, navigation, and tabular data without visual fatigue.
3. **Geist Mono** provides ultra-crisp monospaced alignment for technical tokens, deterministic checksums, and ATS debug logs.

---

## 2. Anatomical Comparison: The Anti-Slop Rationale

| Dimension | Legacy Stack (Inter + Space Grotesk + Plus Jakarta Sans) | Approved Stack (Satoshi + General Sans + Geist Mono) | Strategic & Psychological Advantage |
| :--- | :--- | :--- | :--- |
| **Brand Expression** | Fragmented; 3 Google Fonts competed for attention across routes. | Unified; Clear division of labor between display (Satoshi) and interface (General Sans). | Eliminates visual dissonance. Conveys intentional art direction and institutional prestige. |
| **Display Character** | Space Grotesk created quirky, tech-bro eccentricities inappropriate for career advancement. | Satoshi introduces sculptural elegance, balanced geometric proportions, and refined terminals. | Serious, aspirational, and commanding without appearing pretentious or eccentric. |
| **Interface Readability** | Inter rendered generic and over-exposed across AI SaaS landing pages. | General Sans offers wider apertures, optimized counters, and clear letter distinction at 11px–14px. | Reduces cognitive strain during long resume-editing and interview-prep sessions. |
| **Numerals & Metrics** | Space Grotesk produced wide tabular numbers that frequently broke table cell paddings. | General Sans native tabular figures (`tnum`) align vertically with mathematical rigor. | Perfect column alignment for ATS scores (0–100), pricing (₹99 / ₹199), and readiness percentages. |
| **Technical Tokens** | Unstandardized JetBrains Mono vs system mono fallbacks. | Geist Mono provides purpose-built developer readability with balanced character widths. | Sharp contrast between conversational feedback and deterministic machine outputs. |

---

## 3. Detailed Typeface Specifications

### 3.1 Primary Brand & Display Typeface: Satoshi
- **Origin & Foundry:** Designed by Indian Type Foundry (ITF), distributed via Fontshare.
- **Classification:** Modernist Geometric Neo-Grotesque with humanized warm terminals.
- **Role in Hirevix:** 
  - Wordmark and primary logotype accents.
  - Marketing hero headlines (`text-display-xl`, `text-display-lg`).
  - Page level titles (`H1`, `H2`, `H3`).
  - Modal headers, dialog titles, and feature category mastheads.
- **Key Anatomical Traits:**
  - Distinctive curved lowercase 't' and open 'e' counter that prevents ink clogging at large optical sizes.
  - Clean vertical stroke terminations that project stability and decisiveness.
  - Subtle optical kerning suited for negative letter spacing (`tracking-tight` / `-0.02em` at `H1`/`Display`).
- **Target Weights:**
  - `700 (Bold)`: Display hero banners, landing page marketing headlines, H1.
  - `650 / 600 (Semibold)`: H2 and H3 section banners, card headers.
  - `500 (Medium)`: Subtitle accents, tab active indicators.

### 3.2 Primary Product Interface & Body Typeface: General Sans
- **Origin & Foundry:** Designed by Indian Type Foundry (ITF), distributed via Fontshare.
- **Classification:** Contemporary Neo-Grotesque optimized for screen rendering and dense micro-typography.
- **Role in Hirevix:**
  - All body copy (`p`, `span`, descriptions).
  - Interactive UI controls: buttons, input fields, selects, toggle pills, badges, dropdowns.
  - Data tables, checklist items, audit breakdowns, and progress indicators.
  - Tabular numerals for all ATS scores, pricing tiers, match percentages, and salary estimates.
- **Key Anatomical Traits:**
  - Generous x-height ensuring effortless readability at sizes as small as 10px (`text-[10px]`, `text-xs`).
  - Open apertures on 'c', 'e', 's', and 'a' that maximize distinguishability on mobile displays and low-DPI monitors.
  - Full variable weight interpolation (200 through 700) enabling nuanced visual hierarchy without layout shifts.
- **Target Weights:**
  - `400 (Regular)`: Body paragraphs, secondary descriptions, helper text, explanations.
  - `500 (Medium)`: Form labels, navigation links, table headers, card metadata.
  - `600 (Semibold)`: Primary buttons, active state indicators, highlighted metric labels.
  - `700 (Bold)`: Tabular numeric scores, pricing figures (`₹99`, `₹199`).

### 3.3 Monospaced Technical Typeface: Geist Mono
- **Origin & Foundry:** Designed by Vercel in collaboration with Basement Studio.
- **Classification:** Modern screen-optimized programming monospace.
- **Role in Hirevix:**
  - Restricted strictly to code snippets, API response payloads, unique ticket IDs (`HVX-2026-XXXX`), cryptographic hashes, and raw ATS parser telemetry.
  - Never used for ordinary body text, general labels, or standard numeric badges.
- **Key Anatomical Traits:**
  - Unambiguous glyph distinctions between zero `0`, capital `O`, lowercase `l`, and numeral `1`.
  - Consistent character widths guaranteeing column alignment in diagnostic panels.

---

## 4. Preservation of Candidate Document Output Typography

A critical architectural distinction is enforced between **Application Interface Typography** and **Candidate Document Typography**:
- **Application Interface:** Strictly standardized on Satoshi + General Sans + Geist Mono.
- **Candidate Document Typography:** When candidates generate resumes, CVs, or cover letters in the Resume Builder and Document Studio (`src/modules/templates/`), they retain intentional document-specific font choices (e.g., Garamond, Georgia, Merriweather, Times New Roman, Roboto, Modern Sans). Recruiters and enterprise ATS systems in traditional industries (finance, law, healthcare) often expect classic serif formats.
- **System Guarantee:** Application UI shells, buttons, preview toolbars, and metadata inspectors use Satoshi and General Sans, while the document canvas sandbox renders the candidate's chosen document typeface with fidelity.

---

## 5. Architectural Verification

1. **Zero External Font Server Runtime Requests:** Both fonts are self-hosted in WOFF2 format inside `frontend/public/fonts/`. No runtime calls to Google Fonts, Adobe Typekit, or third-party CDNs exist in production builds.
2. **Deterministic Font Metric Matching:** Fallback arrays (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`) are configured with size-adjust and matching ascent/descent metrics to eliminate Cumulative Layout Shift (CLS = 0.000).
3. **WCAG 2.1 AA Compliance:** High-contrast color tokens paired with appropriate font weights guarantee contrast ratios exceeding 4.5:1 for normal body text and 3:1 for large display text across both Light and Dark themes.
