# Resume Template System & Design Customizer

## 1. 15 Dedicated Data-Driven Layouts
Hirevix provides 15 canonical, ATS-optimized layout engines in `frontend/src/modules/templates/engine/templates/`:

1. **Double Column (`double-column`)**: 65/35 split providing a secondary rail for skills, credentials, and metrics while preserving top-to-bottom parser hierarchy.
2. **Ivy League (`ivy-league`)**: Prestigious serif typography, conservative spacing, and solid horizontal dividers. 100% ATS score guaranteed across Workday, Taleo, and BrassRing.
3. **Elegant (`elegant`)**: Clean header treatment and balanced white space for executive and senior roles.
4. **Crest (`crest`)**: Prominent executive masthead with badge indicators.
5. **Single Column (`single-column`)**: Universal single-column layout suited for entry-level and experienced professionals alike.
6. **Polished (`polished`)**: Modern structured grid with subtle left accent accents.
7. **Imprint (`imprint`)**: High-density compact corporate layout for candidates with 10+ years of employment history.
8. **Timeline (`timeline`)**: Chronological visual progression with clean date alignments.
9. **Creative (`creative`)**: Distinctive typography and layout for design, product, and media roles.
10. **Stylish (`stylish`)**: Contemporary aesthetic with subtle colored borders and modern sans-serif typography.
11. **Modern (`modern`)**: Bold headers and high legibility.
12. **Contemporary (`contemporary`)**: Editorial layout with wide margins and clear headings.
13. **Timeline with Logos (`timeline-logos`)**: Visual timeline with company identity integration.
14. **Classic (`classic`)**: Traditional time-tested resume format.
15. **High Performer (`high-performer`)**: Metric-forward layout designed to highlight numbers, revenues, and key achievements.

---

## 2. 15 Canonical Theme Palettes (`RESUME_BUILDER_THEMES`)
- `cobalt`: Deep technical blue
- `navy`: Classic corporate navy
- `burgundy`: Distinguished deep wine red
- `royal-blue`: High-energy executive blue
- `teal`: Modern tech teal
- `emerald`: Vibrant green accent
- `forest-green`: Conservative organic green
- `indigo`: Hirevix signature violet
- `purple`: Creative royal purple
- `crimson`: Decisive red accent
- `orange`: Product / design warm accent
- `brown`: Earthy editorial tone
- `slate`: Modern minimalist gray
- `charcoal`: High-contrast charcoal
- `black`: Monochrome 100% black and white

---

## 3. Typography Support (`TEMPLATE_FONTS`)
Supports 14 publication-grade font families:
- **Sans-Serif**: Inter, Roboto, Open Sans, Lato, Plus Jakarta Sans, DM Sans, Outfit, Geist, Sora.
- **Serif**: Merriweather, Georgia, Times New Roman, Source Serif.
- **Monospace**: Space Grotesk.

---

## 4. Content Preservation Guarantee
When switching between templates, fonts, or color themes:
- All section contents, achievements, bullet points, and dates are preserved without loss.
- Only the presentation layer transforms dynamically in real time.
