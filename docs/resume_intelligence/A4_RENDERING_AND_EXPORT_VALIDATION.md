# HIREVIX — A4 RENDERING & PDF EXPORT VALIDATION
## Pixel-Perfect Multi-Page A4 Geometry, Page-Break Avoidance & Watermark Policy

**Print Canvas:** `frontend/src/modules/templates/components/ResumeTemplateRenderer.tsx`  
**Dimensions:** 794px width x 1123px min-height (Standard A4 @ 96 DPI)  

---

## 1. Multi-Page A4 Dimensions

```
   ┌────────────────────────────────────────────────────────┐  ▲
   │ Margin Top: 10mm                                       │  │
   │                                                        │  │
   │  ┌──────────────────────────────────────────────────┐  │  │
   │  │  HEADER: Candidate Name & Contact               │  │  │
   │  └──────────────────────────────────────────────────┘  │  │
   │                                                        │  │
   │  ┌──────────────────────────────────────────────────┐  │  │
   │  │  SECTION 1: Professional Experience              │  │  │
   │  │  • Bullet 1 (break-inside: avoid)                │  │  │ 1123px
   │  │  • Bullet 2 (break-inside: avoid)                │  │  │ (Page 1)
   │  └──────────────────────────────────────────────────┘  │  │
   │                                                        │  │
   │  ┌──────────────────────────────────────────────────┐  │  │
   │  │  SECTION 2: Education                            │  │  │
   │  └──────────────────────────────────────────────────┘  │  │
   │                                                        │  │
   │ Margin Bottom: 8mm                                     │  │
   └────────────────────────────────────────────────────────┘  ▼
   ══════════════════════════════════════════════════════════ Page Break
   ┌────────────────────────────────────────────────────────┐  ▲
   │ Margin Top: 10mm                                       │  │
   │                                                        │  │
   │  ┌──────────────────────────────────────────────────┐  │  │
   │  │  SECTION 3: Key Projects (Clean Continuation)    │  │  │ 1123px
   │  └──────────────────────────────────────────────────┘  │  │
   │                                                        │  │
   │  ┌──────────────────────────────────────────────────┐  │  │
   │  │  FOOTER: Created with Hirevix.com (Free Tier)    │  │  │ (Page 2)
   │  └──────────────────────────────────────────────────┘  │  │
   │ Margin Bottom: 8mm                                     │  │
   └────────────────────────────────────────────────────────┘  ▼
```

---

## 2. Page Break Avoidance Rules (`break-inside-avoid`)

In older implementations, multi-page resumes printed with text lines sliced horizontally across the bottom edge of page 1 and top of page 2.

### Solution Implemented
1. All individual entries (`<div className="space-y-1">` for jobs, education, projects) and sections are marked with `break-inside-avoid` and `page-break-inside: avoid;`.
2. The print CSS injected into `ResumeTemplateRenderer.tsx` enforces:
   ```css
   @media print {
     @page {
       size: A4 portrait;
       margin: 10mm 8mm;
     }
     body {
       background: white !important;
       -webkit-print-color-adjust: exact !important;
       print-color-adjust: exact !important;
     }
     .resume-print-page {
       box-shadow: none !important;
       border: none !important;
       width: 100% !important;
       max-width: 100% !important;
       min-height: auto !important;
       padding: 0 !important;
       margin: 0 !important;
     }
     section, .break-inside-avoid {
       break-inside: avoid !important;
       page-break-inside: avoid !important;
     }
   }
   ```
3. Browsers and PDF export engines automatically move any entry that would overflow the A4 page boundary cleanly to the top of the next page.

---

## 3. Watermark Policy (Free Tier vs. Pro Entitlement)

- **Free Tier:** Renders a clean, tasteful footer tag at the bottom of the final page:  
  `Created with Hirevix.com • Resume Intelligence`
- **Pro Tier:** When `data.preferences?.isPro === true` (verified via server-side entitlement check on user session), `WatermarkBadge` evaluates to `null` and the document prints completely unbranded.
