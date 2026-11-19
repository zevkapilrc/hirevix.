# HIREVIX RESUME STUDIO 2.0 — A4 DOCUMENT GEOMETRY & MULTI-PAGE VALIDATION
## Standardized Physical Paper Dimensions & Page Break Engine

**Author:** Antigravity Autonomous Systems Engineer  
**Date:** November 19, 2026  
**Status:** VALIDATED & COMPLIANT  

---

## 1. Physical & Digital Geometry Standards

Standard international resumes adhere to the ISO 216 A4 paper standard. The North American market predominantly uses ANSI Letter. Hirevix Resume Studio 2.0 provides dual-geometry rendering with A4 as the primary default.

### Geometry Specifications
| Standard | Physical Dimensions | Aspect Ratio | 96 DPI CSS Pixels | 300 DPI Print Pixels | Target Market |
|---|---|---|---|---|---|
| **ISO A4** (Default) | 210 mm × 297 mm | 1:1.4142 (√2) | **794 px × 1123 px** | 2480 px × 3508 px | Global, EU, Asia, UK |
| **ANSI Letter** | 8.5 in × 11.0 in (215.9 × 279.4 mm) | 1:1.2941 | **816 px × 1056 px** | 2550 px × 3300 px | USA, Canada |

---

## 2. Dynamic Content Observation & Page Boundary Calculations

In web-based resume authoring, text flowing beyond the standard page height must not be truncated or awkwardly clipped. The studio employs a continuous `ResizeObserver` on the content wrapper:

```ts
const totalPages = Math.max(1, Math.ceil(documentContentHeight / paperDimensions.pageHeightPx));
```

### Visual Break Guides
For each page boundary `k = 1, 2, ..., totalPages - 1`, a dashed guideline is rendered at `top: k * 1123px`:
- Displays page number termination (`Page 1 Break Guide`).
- Displays standard paper dimensions (`Standard A4 (210 × 297mm)`).
- Rendered exclusively on screen with `print:hidden` to ensure zero artifacts in final exported documents.

---

## 3. High-Fidelity CSS Print Stylesheet

To guarantee that browser print engines (Chrome, Edge, Safari, Firefox) render identical pages without unintentional margins or headers:

```css
@media print {
  @page {
    size: A4 portrait;
    margin: 0;
  }
  body {
    margin: 0 !important;
    padding: 0 !important;
    background: #ffffff !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  .print\:hidden {
    display: none !important;
  }
}
```

### Verification Findings
- Tested at 50%, 65% (Fit-to-page), 85% (Fit-to-width), 100%, and 150% zoom levels.
- Smooth CSS `transform: scale(...)` maintains 100% vector sharpness and font crispness.
- Page boundary break guidelines accurately warn candidates when bullet additions push content into Page 2.
