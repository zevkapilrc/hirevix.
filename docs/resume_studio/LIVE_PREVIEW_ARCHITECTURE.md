# Live Document Preview Architecture

## 1. Overview
The Live Document Preview (`LiveDocumentPreview.tsx`) renders real paper proportions inside an interactive viewport with zoom scaling, multi-page break visualizers, and paper format toggles.

---

## 2. Paper Proportions & Dimensional Specifications

| Format | Physical Dimensions | Standard Aspect Ratio | Screen Canvas at 96 DPI |
| :--- | :--- | :--- | :--- |
| **A4** (International) | `210mm × 297mm` | `1 : 1.414` | `794px × 1123px` |
| **US Letter** (North America) | `8.5in × 11in` | `1 : 1.294` | `816px × 1056px` |

---

## 3. Zoom Engine & Paper Scaling
The paper container uses CSS `transform: scale(zoom / 100)` anchored at `transform-origin: top center`:
- **Zoom Range**: `50%` to `150%` with step intervals of `10%`.
- **Fit-to-Width**: Dynamically scales to comfortable `90%` width.
- **100% Reset**: Direct toggle to physical pixel size (`100%`).
- **Smooth transitions**: `transition-transform duration-150 ease-out`.

---

## 4. Multi-Page Break Visualizer
An absolute indicator line is rendered dynamically at the first page boundary (`1123px` for A4, `1056px` for Letter):
```tsx
<div
  style={{ top: `${paperDimensions.pageHeightPx}px` }}
  className="absolute left-0 right-0 border-b border-dashed border-[#6941F5]/40 pointer-events-none z-20 print:hidden flex items-center justify-end pr-3"
>
  <span className="bg-[#6941F5]/10 text-[#6941F5] text-[9px] font-bold px-1.5 py-0.5 rounded-b -mb-4">
    Page 1 End Guide
  </span>
</div>
```
This lets candidates know immediately if content exceeds one page without guessing.

---

## 5. Filtered Preview Pipeline
Hidden sections are stripped via `useMemo` into `visibleResumeData` before rendering into `ResumeTemplateRenderer`:
```typescript
const visibleResumeData = useMemo(() => {
  const copy = { ...resumeData };
  if (hiddenSections.includes("summary")) copy.summary = "";
  if (hiddenSections.includes("experience")) copy.experience = [];
  // ... other sections
  return copy;
}, [resumeData, hiddenSections]);
```
This guarantees that hidden sections do not take up space or render on paper while completely preserving underlying candidate data.
