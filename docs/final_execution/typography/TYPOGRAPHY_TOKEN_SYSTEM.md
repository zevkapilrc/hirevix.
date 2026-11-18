# HIREVIX TYPOGRAPHY ARCHITECTURE
## DOCUMENT 3: TYPOGRAPHY TOKEN SYSTEM

**Product:** Hirevix — Your AI Career Operating System  
**System Version:** 3.0 Production  
**Execution Phase:** Phase 16 — Master Typography System Migration  
**Approved Identity:** Satoshi + General Sans + Geist Mono

---

## 1. Design Token Architecture Overview

Hirevix implements a 3-layer typography token architecture:
1. **Primitive Layer (`src/styles/fonts.ts`):** Next.js localFont declarations binding binary WOFF2 font files to CSS variables (`--font-satoshi`, `--font-general-sans`, `--font-geist-mono`, `--font-caveat`).
2. **Semantic Token Layer (`src/styles/tokens.css`):** Canonical design tokens assigning functional roles (`--font-display`, `--font-heading`, `--font-body`, `--font-sans`, `--font-numeric`, `--font-mono`) and backwards-compatibility aliases.
3. **Utility Layer (`tailwind.config.ts` & `app/globals.css`):** Tailwind utility classes (`font-display`, `font-sans`, `font-numeric`, `font-mono`) and base HTML element styling (`h1`–`h6`, `body`, `p`, `button`, `input`).

```
[Local Variable WOFF2 Files]
          │
          ▼
[fonts.ts: next/font/local]
  ├── --font-satoshi
  ├── --font-general-sans
  └── --font-geist-mono
          │
          ▼
[tokens.css: Semantic Tokens]
  ├── --font-display: var(--font-satoshi)
  ├── --font-heading: var(--font-satoshi)
  ├── --font-body:    var(--font-general-sans)
  ├── --font-numeric: var(--font-general-sans) (tnum)
  └── --font-mono:    var(--font-geist-mono)
          │
          ▼
[Tailwind & Globals Layer]
  ├── h1..h6   -> var(--font-display)
  ├── body, p  -> var(--font-body)
  ├── .font-numeric, .tabular-nums -> var(--font-numeric)
  └── pre, code -> var(--font-mono)
```

---

## 2. Token Definitions & Variables

### 2.1 CSS Variables in `:root` (`src/styles/tokens.css`)

```css
:root {
  /* ── CANONICAL TYPOGRAPHY TOKENS (SATOSHI + GENERAL SANS) ─ */
  /* Primary Semantic Typeface Tokens referencing Next.js localFont CSS variables */
  --font-display: var(--font-satoshi), 'Satoshi', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-heading: var(--font-satoshi), 'Satoshi', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-body:    var(--font-general-sans), 'General Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-sans:    var(--font-general-sans), 'General Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-ui:      var(--font-general-sans), 'General Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-numeric: var(--font-general-sans), 'General Sans', sans-serif;
  --font-numbers: var(--font-general-sans), 'General Sans', sans-serif;
  --font-mono:    var(--font-geist-mono), 'Geist Mono', ui-monospace, SFMono-Regular, monospace;
  --font-editorial: 'Instrument Serif', Georgia, serif;

  /* Legacy Compatibility Aliases -> Satoshi & General Sans */
  --font-jakarta: var(--font-heading);
  --font-sora: var(--font-heading);
  --font-inter: var(--font-body);
  --font-dmsans: var(--font-body);
  --font-spacegrotesk: var(--font-body);
  --font-jetbrains-mono: var(--font-mono);
}
```

### 2.2 Tailwind Configuration (`tailwind.config.ts`)

```typescript
fontFamily: {
  sans:      ["var(--font-general-sans)", "General Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
  general:   ["var(--font-general-sans)", "General Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
  body:      ["var(--font-general-sans)", "General Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
  ui:        ["var(--font-general-sans)", "General Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
  satoshi:   ["var(--font-satoshi)", "Satoshi", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
  heading:   ["var(--font-satoshi)", "Satoshi", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
  display:   ["var(--font-satoshi)", "Satoshi", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
  editorial: ["'Instrument Serif'", "Georgia", "serif"],
  numbers:   ["var(--font-general-sans)", "General Sans", "sans-serif"],
  numeric:   ["var(--font-general-sans)", "General Sans", "sans-serif"],
  mono:      ["var(--font-geist-mono)", "Geist Mono", "ui-monospace", "SFMono-Regular", "monospace"],
  hand:      ["var(--font-caveat)", "Caveat", "cursive"],
}
```

---

## 3. Scale, Hierarchy & Weight Matrix

| Token / Element | Size (`rem` / `px`) | Line Height | Letter Spacing | Weight | Typeface | Usage Context |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`text-display-xl`** | 3.5rem (56px) | 1.10 | -0.025em | 700 (Bold) | Satoshi | Marketing Hero headline |
| **`text-display-lg`** | 2.75rem (44px) | 1.15 | -0.020em | 700 (Bold) | Satoshi | Section display masthead |
| **`h1`** | 2.25rem (36px) | 1.20 | -0.015em | 700 (Bold) | Satoshi | Page primary title |
| **`h2`** | 1.875rem (30px) | 1.25 | -0.010em | 650 (Bold-Med) | Satoshi | Major feature section heading |
| **`h3`** | 1.5rem (24px) | 1.30 | -0.010em | 600 (Semibold) | Satoshi | Card & bento section heading |
| **`h4`** | 1.25rem (20px) | 1.35 | -0.005em | 600 (Semibold) | Satoshi | Group title, modal heading |
| **`h5`** | 1.125rem (18px) | 1.40 | 0.000em | 600 (Semibold) | Satoshi | Sub-group title, callout title |
| **`h6`** | 1.0rem (16px) | 1.40 | 0.000em | 600 (Semibold) | Satoshi | Micro-heading, table section header |
| **`body-lg` / `lead`** | 1.125rem (18px) | 1.65 | 0.000em | 400 (Regular) | General Sans | Lead paragraph, intro blurb |
| **`body` / `p`** | 1.0rem (16px) | 1.55 | 0.000em | 400 (Regular) | General Sans | Standard body paragraph, description |
| **`body-sm`** | 0.875rem (14px) | 1.50 | 0.005em | 400 / 500 | General Sans | Secondary info, list items, card text |
| **`caption` / `label`**| 0.75rem (12px) | 1.40 | 0.010em | 500 (Medium) | General Sans | Form labels, helper captions |
| **`eyebrow`** | 0.6875rem (11px)| 1.20 | 0.120em | 700 (Bold) | General Sans | Uppercase category eyebrow tag |
| **`font-numeric`** | Variable | 1.00 | -0.010em | 600 / 700 | General Sans | ATS scores, pricing, metrics (`tnum`) |
| **`code` / `mono`** | 0.8125rem (13px)| 1.45 | 0.000em | 500 (Medium) | Geist Mono | Technical IDs, tokens, hashes |

---

## 4. Tabular Numerals & Metric Precision

In data-heavy career platforms, numbers that jump horizontally when changing values create jitter and look amateurish. General Sans includes full OpenType tabular numeral support (`tnum`).

### CSS Rule in `app/globals.css`:
```css
[data-numeric="true"],
.tabular-nums,
.font-numeric {
  font-family: var(--font-general-sans), var(--font-numbers);
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}

.currency-symbol {
  font-family: var(--font-general-sans), var(--font-numbers);
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}
```

### Applied Use Cases:
1. **ATS Score Display:** An ATS score transitioning from `74/100` to `88/100` maintains an identical bounding box.
2. **Pricing Plans:** `₹99 / mo` and `₹199 / mo` align cleanly on currency symbol `₹` and digits.
3. **Career Twin Readiness Breakdown:** Metric bars, percentage labels (`65%`, `92%`), and interview confidence scores.
