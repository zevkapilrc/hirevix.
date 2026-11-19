# HIREVIX — RESPONSIVE DESIGN SYSTEM SPECIFICATION
**Project:** Hirevix AI Career Operating System  
**Design Foundation:** Tailwind CSS, CSS Custom Tokens, Next.js 14 App Router  
**Target Viewports:** 320px, 360px, 375px, 390px, 414px, 430px, 768px, 820px, 1024px, 1280px, 1440px, 1920px  
**WCAG Compliance:** WCAG 2.2 AA (Target Size, Color Contrast, Reflow)  
**Status:** Approved Standard

---

## 1. FLUID TYPOGRAPHY HIERARCHY

All typography scales smoothly from ultra-compact 320px mobile viewports up to expansive 1920px desktop displays. We eliminate arbitrary font jumping and ensure readability without horizontal overflow.

| Token / Semantic Role | Mobile (320px – 430px) | Tablet (768px – 1024px) | Desktop (1280px – 1920px) | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (H1-Hero)** | `2.25rem (36px)` | `3.25rem (52px)` | `4.25rem (68px)` | `1.1` | `-0.035em` |
| **Primary Heading (H1)** | `1.875rem (30px)` | `2.5rem (40px)` | `3.0rem (48px)` | `1.15` | `-0.03em` |
| **Section Heading (H2)** | `1.5rem (24px)` | `1.875rem (30px)` | `2.25rem (36px)` | `1.2` | `-0.025em` |
| **Sub-heading (H3)** | `1.25rem (20px)` | `1.375rem (22px)` | `1.5rem (24px)` | `1.3` | `-0.02em` |
| **Card Title (H4)** | `1.0625rem (17px)`| `1.125rem (18px)` | `1.25rem (20px)` | `1.35` | `-0.015em` |
| **Body Large** | `1.0rem (16px)` | `1.0625rem (17px)`| `1.125rem (18px)` | `1.6` | `-0.01em` |
| **Body Base** | `0.9375rem (15px)`| `0.9375rem (15px)`| `1.0rem (16px)` | `1.55` | `0` |
| **Body Small** | `0.8125rem (13px)`| `0.875rem (14px)` | `0.875rem (14px)` | `1.5` | `0` |
| **Microcopy / Badges** | `0.6875rem (11px)`| `0.75rem (12px)`  | `0.75rem (12px)`  | `1.4` | `+0.02em` |

---

## 2. FLUID CONTAINER, GUTTER & SPACING SYSTEM

To guarantee zero horizontal scroll across all screens, layout containers use responsive padding classes rather than fixed pixel margins:

```tsx
// Outer Page Shell Gutters:
className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12"

// Standard Card Gutters:
className="p-4 sm:p-5 lg:p-6"
```

### Grid Column Distributions Across Breakpoints:

| Component Type | `< 640px` (Mobile) | `640px - 1023px` (Tablet) | `1024px - 1439px` (Desktop) | `≥ 1440px` (Ultrawide) |
| :--- | :--- | :--- | :--- | :--- |
| **Metric / KPI Cards** | 1 or 2 columns | 2 or 3 columns | 4 columns | 4 to 6 columns |
| **Resume Templates Grid** | 1 column | 2 columns | 3 columns | 4 columns |
| **Job Listings Feed** | 1 column | 1 column (split master-detail) | 2 columns (feed + detail) | 2 columns (feed + detail) |
| **Learning Courses** | 1 column | 2 columns | 3 columns | 4 columns |
| **Admin Ledgers** | 1 col cards / scroll table | Responsive scroll table | Full data grid | Expansive data grid |

---

## 3. TOUCH TARGET COMPLIANCE (WCAG 2.2 AA)

Under WCAG 2.2 Success Criterion 2.5.8 (Target Size - Minimum), all interactive elements must provide an adequate pointer target size:

1. **Minimum Dimensions**: Every clickable, tappable button, link, toggle, or input must have a target area of at least **`44px × 44px`** (or `min-h-[44px]`).
2. **Icon Buttons**: When rendering compact icon buttons (e.g., bookmark, close, chevron), use an outer wrapper with `min-h-[44px] min-w-[44px] flex items-center justify-center` even if the icon itself is 18px or 20px.
3. **Spacing Between Targets**: A minimum gap of **8px** (`gap-2`) must separate adjacent interactive targets to prevent accidental touches.
4. **Active & Pressed States**: All interactive mobile components must provide visual feedback upon touch (e.g., `active:scale-[0.98] transition-transform` or `active:bg-lavender-100`).

---

## 4. SAFE AREA INSETS (iOS & ANDROID GESTURES)

Mobile devices with display notches, dynamic islands, or software navigation bars require explicit safe area padding to prevent UI occlusion:

```css
/* CSS Token Declarations in tokens.css */
:root {
  --safe-area-top: env(safe-area-inset-top, 0px);
  --safe-area-bottom: env(safe-area-inset-bottom, 0px);
  --safe-area-left: env(safe-area-inset-left, 0px);
  --safe-area-right: env(safe-area-inset-right, 0px);
}
```

### Application Rules:
1. **Sticky Top Bars (`MarketingNavbar`)**: Must include `pt-[env(safe-area-inset-top,0px)]` on standalone PWA or full-bleed mobile views.
2. **Fixed Bottom Bar (`MobileBottomNav`)**: Must include `pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]`.
3. **App Shell Content Padding**: All scrollable content within `HirevixAppShell` must include `pb-24 lg:pb-8` to guarantee that content is never obscured by the persistent bottom navigation bar.

---

## 5. RESPONSIVE COMPONENT TRANSFORMATION PARADIGMS

### 5.1 Centered Modals vs. Mobile Bottom Sheets
- **Desktop (`≥ 768px`)**: Dialogs are centered on screen (`max-w-lg rounded-2xl shadow-2xl`).
- **Mobile (`< 768px`)**: Dialogs automatically transform into bottom sheets (`fixed inset-x-0 bottom-0 rounded-t-3xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom`). A top drag indicator bar (`w-12 h-1.5 bg-gray-300 rounded-full mx-auto my-2`) provides native tactile affordance.

### 5.2 Desktop Kanban Boards vs. Mobile Tabbed Card Lists
- **Desktop (`≥ 1024px`)**: 4-column horizontal Kanban board (`Applied`, `Interviewing`, `Offered`, `Rejected`).
- **Mobile (`< 1024px`)**: Segmented horizontal pill selector at the top showing stage counts (`Applied (12) | Interview (4) | Offer (1)`), rendering a clean vertical card feed for the selected stage.

### 5.3 Desktop Horizontal Milestones vs. Mobile Vertical Timeline
- **Desktop (`≥ 1024px`)**: Horizontal pipeline with connecting horizontal lines.
- **Mobile (`< 1024px`)**: Vertical timeline where each milestone is a stacked card connected by a continuous vertical gradient border (`border-l-2 border-violet-500 pl-4`).

### 5.4 Split-Screen Builders vs. Mobile Segmented Tabs
- **Desktop (`≥ 1024px`)**: Split view with 50% form editor on the left and 50% live A4 document preview on the right.
- **Mobile (`< 1024px`)**: Sticky tab bar at the top: `[ ✏️ Edit Content | 👁️ Live Preview ]`. The user toggles between full-screen editing and full-screen document inspection.

---

## 6. OVERFLOW PREVENTION & REFLOW DEFENSE

To guarantee zero horizontal scroll (`scrollWidth <= clientWidth`) across 320px–1920px:
1. **Root Overflows**: Enforce `overflow-x-clip` on `body`, `main`, and hero sections (preferring `overflow-x-clip` over `overflow-x-hidden` to preserve position sticky behavior).
2. **Flex Shrink Safety**: All text containers within flex items must carry `min-w-0` to allow `truncate` or wrapping without blowing out container width.
3. **Asset Constraints**: All images, SVGs, and media embeds must have `max-w-full h-auto`.
4. **Word Breaking**: Long URLs, email addresses, and technical tokens must use `break-words` or `break-all`.
