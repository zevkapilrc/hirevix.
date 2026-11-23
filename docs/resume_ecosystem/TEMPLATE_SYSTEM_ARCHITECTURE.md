# TEMPLATE SYSTEM ARCHITECTURE
## 15 ATS-Optimized Template Renderers & Dynamic Formatting Engine

---

## 1. Registry Architecture

Every resume template in Hirevix is registered in `RESUME_TEMPLATES_REGISTRY` (`template-registry.ts`) and rendered through dedicated, high-performance React components:

1. `double-column` (Classic Two-Column, 65/35 split)
2. `ivy-league` (Prestigious Academic & Tech serif format)
3. `elegant` (Executive leadership format with subtle borders)
4. `crest` (C-Suite board presentation)
5. `single-column` (100% linear high-readability ATS standard)
6. `polished` (Sidebar contrast layout)
7. `imprint` (Ultra-dense 1-page compact layout)
8. `timeline` (Career milestone chronological track)
9. `creative` (Design & portfolio emphasized)
10. `stylish` (Modern typography accent)
11. `modern` (Clean product & engineering standard)
12. `contemporary` (Balanced dual-pane)
13. `timeline-logos` (Branded enterprise experience)
14. `classic` (Minimalist monochrome universal standard)
15. `high-performer` (Technical stack & metric dense)

---

## 2. Dynamic Column Remapping

Templates adapt to user column layout selections (`single`, `two-col-left`, `two-col-balanced`, `two-col-right`) dynamically without dropping data or requiring template recreation.
Section ordering honors the user's `sectionOrder` state array while preserving semantic HTML tags (`<header>`, `<section>`, `<article>`) for ATS DOM parsing.
