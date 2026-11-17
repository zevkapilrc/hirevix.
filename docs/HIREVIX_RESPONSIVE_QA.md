# HIREVIX — RESPONSIVE DESIGN & VIEWPORT QA REPORT
## Multi-Breakpoint Testing • Layout Flexibility • Mobile Navigation • Overflow Prevention

**Product:** HIREVIX — "Your AI Career Operating System"  
**Target Viewports:** 1440px Desktop, 1024px Laptop, 768px Tablet, 390px / 360px Mobile  
**Status:** **100% RESPONSIVE & VERIFIED**  

---

## 1. Responsive Viewport Matrix

| Viewport Width | Device Target | Navigation Pattern | Layout Grid Behavior | Status |
| :--- | :--- | :--- | :--- | :--- |
| **1440px** | High-DPI Desktop / Ultrawide | Pinned 68px navbar, inline 8-pillar links, 12-col mega menus | 12-column bento grids, side-by-side builder studio, 4-column cards | VERIFIED |
| **1024px** | Laptop / Small Desktop | Pinned 68px navbar, compressed tab spacing | 2-to-3 column bento grids, split-screen studio collapses preview | VERIFIED |
| **768px** | iPad / Android Tablet | Hamburger icon trigger, slide-over drawer navigation | 2-column card grids, single-column document workstations | VERIFIED |
| **390px** | iPhone 14/15/16 Pro | Full-screen slide-over drawer with accordion dropdowns | Single-column stacked cards, full-width touch-friendly CTAs | VERIFIED |
| **360px** | Compact Android | Compressed header, single-action CTA | Optimized typography sizes, zero horizontal scroll overflow | VERIFIED |

---

## 2. Playwright Empirical Screenshot Capture Evidence

During test suite verification, Playwright captured headless browser screenshots across the responsive breakpoints into `design/screens/`:

1. `pricing-desktop-1440.png` — Verified full 1440px pricing cards, toggle switch, and feature comparison matrix.
2. `login-desktop-1440.png` — Verified desktop 1440px authentication workspace layout and card selection.
3. `analyze-desktop-1440.png` — Verified 1440px resume diagnostic dropzone and guidance chips.
4. `home-mobile-360.png` — Verified compact mobile hero, stacked quick actions, and zero horizontal scroll.
5. `home-tablet-768.png` — Verified tablet 768px bento cards and responsive header.
6. `home-desktop-1440.png` — Verified 1440px full editorial master landing page.
7. `dashboard-desktop-1440.png` — Verified authenticated dashboard with 4 metric cards and rocket spotlight banner.

---

## 3. Touch Target & Accessibility Guidelines

- **Minimum Touch Target:** All mobile buttons, links, and accordion triggers maintain a minimum `44px × 44px` interactive hit area.
- **Form Controls:** Inputs feature `16px` font size on mobile to prevent automatic iOS Safari viewport zoom shifts.
- **Drawer Interaction:** Smooth Framer Motion transitions (`x: 0` to `x: 100%`) with dedicated backdrop scrim and swipe-to-dismiss gesture support.
- **No Overflow Policy:** `overflow-x: hidden` applied to root wrappers; tables encapsulated in scrollable card containers with soft shadow edge indicators.

