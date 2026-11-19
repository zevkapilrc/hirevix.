# HIREVIX — SHARED COMPONENT RESPONSIVENESS SPECIFICATION
**Project:** Hirevix AI Career Operating System  
**Scope:** Design System & Shared UI Components (`frontend/src/components/*`, `frontend/components/ui/*`)  
**Target Viewports:** 320px to 1920px  
**Status:** Implemented Standard

---

## 1. MODALS, DIALOGS & DRAWERS

### 1.1 The Desktop Centered to Mobile Bottom-Sheet Paradigm
On desktop displays (`≥ 768px`), modals appear as centered overlay dialogs with backdrop blur and max-width bounds (`max-w-md`, `max-w-lg`, `max-w-2xl`).

On mobile displays (`< 768px`), centered modals cause ergonomic friction because thumbs cannot easily reach the top close button or form inputs. All modals automatically transform into **Native Slide-Up Bottom Sheets**:

```tsx
// Responsive Modal Container Pattern:
<div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4">
  <div 
    className="w-full sm:max-w-lg bg-white dark:bg-[#16123D] 
               rounded-t-3xl sm:rounded-2xl 
               p-5 sm:p-6 
               max-h-[88vh] sm:max-h-[90vh] overflow-y-auto 
               shadow-2xl animate-in slide-in-from-bottom sm:zoom-in-95 duration-200"
  >
    {/* Drag Handle Indicator (Visible only on mobile) */}
    <div className="w-12 h-1.5 bg-ink-200 dark:bg-white/20 rounded-full mx-auto mb-3 sm:hidden" />
    
    {/* Dialog Content */}
    ...
  </div>
</div>
```

### 1.2 Focus & Scroll Trapping
- When a sheet or modal opens, `document.body.style.overflow = "hidden"` prevents double-scrolling of the underlying page.
- Clean unmount cleans up body styles automatically.
- Pressing `Escape` or tapping the backdrop closes the modal.

---

## 2. DATA TABLES & LEDGERS

Tables with 5+ columns (such as `/admin/payments`, `/admin/users`, `/jobs/tracker`) naturally exceed the 320px–430px mobile viewport width.

### 2.1 Responsive Table Container with Gradient Scroll Indicators
Every tabular component is wrapped in an `overflow-x-auto` wrapper with `-webkit-overflow-scrolling: touch`:

```tsx
<div className="relative w-full rounded-2xl border border-border-light overflow-hidden bg-white">
  <div className="overflow-x-auto w-full scrollbar-thin scrollbar-thumb-ink-200">
    <table className="w-full text-left text-sm min-w-[640px]">
      ...
    </table>
  </div>
</div>
```

### 2.2 Table-to-Card Responsive Transformation
For high-priority mobile workflows (e.g., Job Applications, Admin Payments, Saved Resumes), tables adaptively render:
- **Desktop (`≥ 768px`)**: Standard tabular rows with headers.
- **Mobile (`< 768px`)**: Stacked vertical cards where column titles become inline labels, optimizing for thumb reading without requiring horizontal panning.

---

## 3. FORM INPUTS & TOUCH ERGONOMICS

### 3.1 iOS Auto-Zoom Prevention
iOS Safari automatically zooms in on any `<input>`, `<select>`, or `<textarea>` whose computed `font-size` is smaller than `16px`, causing disorienting layout jumps.
- **Strict Rule**: All text inputs have a base font size of **`16px` (`text-base` or `text-[16px]`) on mobile (`< sm`)**, which can scale to `text-sm (14px)` on desktop (`sm:text-sm`).
- Minimum height is enforced across all inputs: `min-h-[44px]`.

### 3.2 File Dropzones (`ResumeUploadDropzone`)
On desktop, file dropzones support drag-and-drop. On mobile:
- Large, clear tap area (`min-h-[140px]`).
- Explicit "Tap to browse files" label.
- Supports direct camera or document picker triggering via `<input type="file" accept=".pdf,.docx,.txt" />`.

---

## 4. TABS & SEGMENTED CONTROLS

### 4.1 Scrollable Tab Strips
When rendering category tabs (e.g., Template Filters, Job Stages, Learning Paths):
- Container uses `flex items-center gap-2 overflow-x-auto scrollbar-none py-1 -mx-4 px-4 sm:mx-0 sm:px-0`.
- Tab pills have `shrink-0 min-h-[40px] px-3.5 rounded-full text-xs font-semibold`.
- Selected tab remains clearly illuminated with high contrast (`bg-violet-600 text-white`).

---

## 5. TOAST NOTIFICATIONS & FLOATING ALERTS

- **Desktop**: Pinned to bottom-right or top-right corner.
- **Mobile (`< 768px`)**: Pinned to **top-center** (`top-4 left-4 right-4 max-w-sm mx-auto`).
- *Rationale*: Floating toasts at the bottom on mobile collide with the persistent `MobileBottomNav` bar and obscuring vital tab navigation. Placing toasts at the top guarantees immediate visibility without layout obstruction.
