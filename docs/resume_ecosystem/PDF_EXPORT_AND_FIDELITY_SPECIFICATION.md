# PDF EXPORT AND FIDELITY SPECIFICATION
## Pixel-Perfect A4 & Letter Document Generation

---

## 1. The Rendering Challenge

Standard client-side browser printing often introduces scaling distortions, page split clipping, and font rasterization artifacts when the editor UI is zoomed or responsive.

---

## 2. Hirevix Direct High-Fidelity Pipeline

To ensure 100% vector-sharp, unscaled A4 PDF exports, Hirevix implements a cloned unscaled canvas architecture:
1. Target `#hirevix-resume-print-canvas`.
2. Deep-clone the DOM node to an off-screen container (`left: -99999px`) with:
   - `transform: none`
   - `width: 794px` (A4 standard width at 96 DPI)
   - `minHeight: 1123px` (A4 standard height at 96 DPI)
   - `boxShadow: none; border: none; backgroundColor: #ffffff;`
3. Execute `html2pdf.js` with:
   - `scale: 2` (High-DPI retina canvas capture)
   - `useCORS: true`
   - `pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }`
   - `jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }`
4. Automatically name the file: `${candidateName}_-_Resume.pdf`.
5. Remove off-screen clone from DOM upon save completion.
6. Provide visual button state feedback (`isExportingPDF` with animated spinner).
