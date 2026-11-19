# HIREVIX — MOBILE NAVIGATION ARCHITECTURE SPECIFICATION
**Project:** Hirevix AI Career Operating System  
**Component Scope:** `MarketingNavbar.tsx`, `MobileBottomNav.tsx`, `GlobalNavbar.tsx`, Context Nav  
**Device Targets:** 320px to 1023px viewports  
**Standard:** WCAG 2.2 AA Compliance, Zero Horizontal Scroll, iOS Safe Area Native Ergonomics  
**Status:** Approved Specification

---

## 1. DUAL-NAV ARCHITECTURAL OVERVIEW

Hirevix employs a specialized dual-navigation model optimized for mobile ergonomics:

```
┌──────────────────────────────────────────────────────────┐
│ PUBLIC STATE (Unauthenticated)                           │
│ Top: Sticky 72px Navbar with Brand Logo & Hamburger Icon │
│ Drawer: Slide-out menu with Tools Accordion & Auth CTAs   │
│ Bottom: No bottom bar (clean landing browsing experience)│
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│ AUTHENTICATED STATE (Candidate Operating System)         │
│ Top: Sticky Navbar with Brand Logo, Bell, Search, Avatar │
│ Bottom: Persistent 5-Item Floating Navigation Bar        │
│   [ 1. Home | 2. Career | 3. Resume | 4. Jobs | 5. More ] │
│ "More" Drawer: Rapid access to Interview, Learning, etc. │
└──────────────────────────────────────────────────────────┘
```

---

## 2. AUTHENTICATED MOBILE BOTTOM NAVIGATION (`MobileBottomNav.tsx`)

### 2.1 The 5 Primary Navigation Pillars
The mobile persistent bottom bar features exactly 5 primary destinations, pinned to the bottom of the viewport on all screens `< 1024px`:

| Slot | Label | Destination Route | Icon | Active Matching Rules |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Home** | `/dashboard` | `Home` | `pathname === "/dashboard" \|\| pathname === "/home"` |
| **2** | **Career** | `/career` | `Compass` | `pathname.startsWith("/career") \|\| pathname.startsWith("/skill-")` |
| **3** | **Resume** | `/resume` | `FileText` | `pathname.startsWith("/resume") \|\| pathname.startsWith("/ats-") \|\| pathname.startsWith("/document-")` |
| **4** | **Jobs** | `/jobs` | `Briefcase` | `pathname.startsWith("/jobs") \|\| pathname.startsWith("/job-") \|\| pathname.startsWith("/application-") \|\| pathname.startsWith("/saved-jobs")` |
| **5** | **More** | `Trigger Sheet` | `MoreHorizontal` | Opens the 11-item bottom sheet |

### 2.2 The "More" Bottom Sheet Architecture
Tapping the "More" button triggers a native-feeling slide-up bottom sheet with an interactive 2-column or 3-column grid containing all secondary modules and account actions:

1. **Interview Intelligence**: `/interview` (`Mic` icon, rose theme accent)
2. **Learning Hub**: `/learning` (`BookOpen` / `GraduationCap` icon, amber theme accent)
3. **Resume & Career Templates**: `/templates` (`LayoutTemplate` icon, purple theme accent)
4. **Career & AI Tools**: `/tools` (`Sparkles` icon, sky theme accent)
5. **My Profile**: `/profile` (`User` icon, slate theme accent)
6. **My Progress**: `/dashboard#progress` (`TrendingUp` icon, emerald theme accent)
7. **Saved Items**: `/saved-jobs` (`Bookmark` icon, teal theme accent)
8. **Plans & Billing**: `/pricing` (`CreditCard` icon, indigo theme accent)
9. **Notifications**: `/notifications` (`Bell` icon with unread badge)
10. **Account Settings**: `/settings` (`Settings` icon)
11. **Sign Out**: Action button triggering Firebase `signOut()`, clearing session and redirecting to `/`

### 2.3 Strict Route Suppression Rules
To preserve immersive workflows and prevent visual clutter, `MobileBottomNav` is **STRICTLY SUPPRESSED** (returns `null`) on:
1. **Public Authentication Routes**:
   - `/login`, `/register`, `/signup`, `/forgot-password`, `/reset-password`, `/verify`, `/career-onboarding`
2. **Admin Console Routes**:
   - All routes starting with `/admin` (`/admin/*`)
3. **Full-Screen Active Mock Interview Sessions**:
   - `/interview/mock`
   - Any sub-route matching `/interview/session/*` or `/interview/room/*`
   - *Rationale*: Active mock interviews require maximum screen real estate for webcam video feeds, audio waveforms, timer counters, and response inputs without accidental tab navigation.
4. **Enterprise Routes**:
   - All routes starting with `/enterprise` (`/enterprise/*`)

### 2.4 iOS Safe Area & Elevation Tokens
```css
/* Container styling for MobileBottomNav */
.mobile-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 40;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-top: 1px solid #EBE5FF;
  padding-top: 0.5rem;
  padding-bottom: calc(0.5rem + env(safe-area-inset-bottom, 0px));
  box-shadow: 0 -4px 20px -2px rgba(23, 20, 63, 0.06);
}
```

---

## 3. PUBLIC MARKETING MOBILE NAVIGATION (`MarketingNavbar.tsx`)

### 3.1 Sticky Header Architecture
- **Height**: Fixed 72px with `backdrop-blur-md` and `border-b border-border-light`.
- **Left**: Official Hirevix wordmark & logo (minimum tap area 44px).
- **Right**:
  - Unauthenticated: "Log In" link + Hamburger Menu Toggle button (`min-h-[44px] min-w-[44px]`).
  - Authenticated: Search trigger, Notification bell with unread badge, and Avatar / Profile dropdown trigger.

### 3.2 Slide-Out Drawer & Accordion System
- Sliding drawer transitions in from top-right with `z-index: 50`.
- Includes touch-friendly navigation links with minimum touch targets of 44px (`min-h-[44px]`).
- Accordion for "Tools" expands smoothly to reveal 8 tool sub-links with color-coded category badges.
- Footer features high-contrast primary CTA ("Sign up free" button with arrow icon) and secondary CTA ("Log in").

---

## 4. ACCESSIBILITY & ARIA COMPLIANCE

1. **Navigation Landmarks**: Bottom navigation wrapped in `<nav role="navigation" aria-label="Mobile Bottom Navigation">`.
2. **Current Page Indication**: Active tab marked with `aria-current="page"`.
3. **More Sheet Semantics**: More trigger carries `aria-expanded={isOpen}` and `aria-haspopup="dialog"`.
4. **Sheet Focus Management**: When the More sheet opens, focus shifts to the close button; pressing `Escape` closes the sheet and returns focus to the More trigger.
5. **Touch Feedback**: `active:scale-95` on bottom navigation buttons with subtle spring physics.
