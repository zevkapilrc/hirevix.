# Hirevix Phase 16.0 — Route Design & Visual Quality Audit

**Date:** 2026-11-17  
**Auditor:** Principal Product Designer, Senior UX Architect, Accessibility Specialist  
**Target:** Visual polish, information architecture, interaction design, responsive behavior, and accessibility across all 190 routes.  

---

## 1. Executive Summary

This audit evaluates the visual language, typography hierarchy, information density, component consistency, and responsive behavior across all 10 product domains.

While earlier phases achieved technical zero-overflow at 360px and functional stability, this deep UX audit identifies significant design debt:
1. **Visual Anti-Patterns:** Pervasive use of decorative purple glows, aggressive glassmorphism backgrounds (`backdrop-blur-md bg-white/10`), and neon animations (`neon-reveal.tsx`) that detract from enterprise credibility.
2. **Repetitive Card Grids:** Over-reliance on uniform 3-column card layouts where structured data, data tables, comparative views, or timeline graphs would communicate information much more effectively.
3. **Typography Inconsistencies:** Multiple competing font families (`Plus_Jakarta_Sans`, `Sora`, `Inter`, `DM_Sans`, `Space_Grotesk`, `Caveat`, `JetBrains_Mono`) loaded concurrently, causing typographic noise and layout shift.
4. **State Handling Deficits:** Incomplete error boundaries and skeleton loaders on secondary routes; several pages render blank screens while fetching before abruptly popping in content.
5. **Accessibility Gaps:** Low contrast on subtle placeholder text, missing explicit focus-visible rings on custom interactive cards, and missing `aria-live` announcements during file uploads and real-time AI generation.

---

## 2. Domain-by-Domain Design Evaluation

### Domain A: Public Marketing & Brand (21 Routes)
- **Current State:** Visually dynamic with hero animations, feature highlights, and pricing calculators.
- **Identified Deficiencies:**
  - Hero sections on `/features/*` suffer from oversized badges and excessive glowing radial gradients.
  - Testimonial and social proof cards use generic placeholder avatars and lack enterprise visual restraint.
  - Pricing page has too many competing CTA buttons and badges ("POPULAR", "BEST VALUE", "INSTANT UNLOCK") which create visual clutter.
- **Target Direction:** Align with Stripe and Linear design standards: clean white/neutral canvas, precise 1px hairline borders (`border-ink-100`), crisp typographic contrast, and restrained lavender accents.

### Domain B: Resume Ecosystem (16 Routes)
- **Current State:** High feature density across Builder, Analyzer, Tailoring, and ATS Report.
- **Identified Deficiencies:**
  - The ATS Diagnostic Report (`/resume/report/[analysisId]`) has 2,000+ lines in a single file with mixed modal states, tabs, and nested cards.
  - Critical metrics (Overall ATS Score, Keyword Density, Formatting Check) compete for visual dominance rather than following a clear narrative hierarchy.
  - Silent fallback to `mockAnalysis.ts` occurs when an ID is unresolvable instead of showing a helpful, branded error recovery state.
- **Target Direction:** Inspired by Enhancv and modern diagnostic dashboards: clear executive score summary, interactive issue inspection panel, side-by-side resume text preview with inline highlight annotations, and actionable "Fix in 1 Click" workflows.

### Domain C: Templates Ecosystem (8 Routes)
- **Current State:** Card gallery with preview thumbnails, tag filters, and basic ATS badges.
- **Identified Deficiencies:**
  - Template preview cards are passive images; candidates cannot see font pairings, margin sizes, or structural section layouts before selecting.
  - Filter bar becomes crowded on tablet viewports (768px).
- **Target Direction:** Interactive preview sheet with live theme/accent toggling, typography zoom, section rearrangement demo, and clear ATS parseability rating.

### Domain D: Career Intelligence, Twin & Passport (18 Routes)
- **Current State:** High conceptual value with Career Twin, Skill DNA, and Adaptive Missions.
- **Identified Deficiencies:**
  - Visual graphs in `/career-path` and `/skill-dna` use custom SVG drawing that lacks consistent tooltip interactions and keyboard focus.
  - Information density is uneven: some pages have massive empty whitespace between sections while others cram 4 radar charts into a single viewport.
- **Target Direction:** Structured telemetry dashboards: unified Readiness Ring gauge, chronological milestone timelines, clear skill gap delta visualizations, and exportable Proof-of-Skill passport badges.

### Domain E: Interview Studio & Arena (21 Routes)
- **Current State:** Comprehensive technical and behavioral interview prep suites with audio and text modes.
- **Identified Deficiencies:**
  - Live simulation view (`/interview/session/[id]`) lacks clear visual states for listening vs speaking vs analyzing.
  - Question bank lists have inconsistent pagination and lack fast keyword filtering on mobile.
- **Target Direction:** Professional recording studio UI: distinct live telemetry bar (speaking pace, filler word counter, timer), clean STAR framework guidance card, and post-interview comprehensive rubric scorecard.

### Domain F: Jobs & Opportunities (11 Routes)
- **Current State:** Search bar, filter sidebar, and job card listings.
- **Identified Deficiencies:**
  - Job cards repeat the same 4-line layout with minimal visual differentiation between remote, hybrid, or urgent roles.
  - Application Tracker (`/jobs/tracker`) Kanban columns suffer from horizontal scrolling issues on smaller tablet viewports.
- **Target Direction:** Enterprise ATS/Job Board feel: high-density table view toggle, clear salary and match score badges, sticky job preview drawer, and responsive drag-and-drop Kanban.

### Domain G: Learning Ecosystem & Paths (7 Routes)
- **Current State:** Course cards, progress bars, and syllabus accordions.
- **Identified Deficiencies:**
  - Cards look like generic blog posts rather than structured learning modules with estimated completion hours, difficulty badges, and skill ROI.
- **Target Direction:** Skill-aligned curriculum view: prerequisite path trees, interactive module checklists, and progress synchronization with Career Twin.

### Domain H: Career Tools & Utilities (13 Routes)
- **Current State:** Individual utility pages (LinkedIn Optimizer, Cover Letter Generator, Salary Predictor).
- **Identified Deficiencies:**
  - Each tool uses a slightly different form layout, button placement, and output card design.
  - Output copy/download actions are inconsistent.
- **Target Direction:** Standardized "Tool Canvas" template: input parameter panel on the left (or top on mobile), real-time AI generation canvas on the right, persistent copy/export toolbar, and historical output ledger.

### Domain I: Account, Dashboard & Settings (10 Routes)
- **Current State:** Master candidate dashboard and multi-tab settings.
- **Identified Deficiencies:**
  - Dashboard home has redundant navigation links that duplicate sidebar items.
  - Billing page layout does not clearly show subscription renewal dates, invoice PDF download buttons, or active plan features.
- **Target Direction:** Executive candidate command center: top-priority action card (e.g., "Next step to reach 85% ATS score"), unified activity stream, and clear self-service billing management.

### Domain J: Admin & Enterprise Experiences (28 Routes)
- **Current State:** High-security administrative and B2B university portals.
- **Identified Deficiencies:**
  - Data tables lack column sorting, CSV export, and bulk selection controls.
  - Metrics cards use simple text without trend sparklines or period comparisons.
- **Target Direction:** Enterprise-grade governance: high-density sorting tables, audit log filtering, role-based permission toggles, and institutional cohort reporting.

---

## 3. Interaction & State Design Audit

| State Type | Current Repository Assessment | Remediation Requirement |
|---|---|---|
| **Loading State** | Inconsistent: mix of spinning icons, CSS pulse blocks, and blank flashes | Standardize on structural Skeleton components matching exact target layout |
| **Empty State** | Text-only messages ("No items found") on several secondary pages | Branded empty state illustrations with clear primary action CTA button |
| **Error State** | Browser alert or console log on network drop | Inline contextual ErrorPanel with error code and actionable Retry button |
| **Success State** | Quick toast notification that auto-dismisses in 2s | Contextual confirmation banner + subtle toast with undo/view actions |

---

## 4. Multi-Viewport Responsiveness & Layout Boundaries

Evaluated across canonical test viewports:
- **360 × 800 (Small Mobile):** Zero horizontal overflow confirmed, but touch targets on pagination buttons and filter tags are occasionally < 44px.
- **390 × 844 (Standard Mobile):** Good layout flow; sticky bottom navigation works well.
- **768 × 1024 (Tablet Portrait):** Filter sidebars on Jobs, Templates, and Learning lack collapsible drawer behavior, pushing content downward.
- **1024 × 768 (Tablet Landscape):** Dual-column views can feel cramped; requires responsive flex wrapping.
- **1440 × 900 (Desktop):** Max container width needs strict bounding (`max-w-7xl` / `max-w-6xl`) to prevent excessive line length on widescreen monitors.

---

## 5. Accessibility Audit (WCAG 2.1 AA)

- **Color Contrast:** Muted text `#6B6585` on lavender background `#FAF8FF` achieves 4.6:1 (passes AA), but `#B7B2CC` fails on light backgrounds and must be restricted to non-text decorative dividers.
- **Focus Indicators:** Custom buttons and card tiles lack high-contrast `focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2` styling.
- **Semantic HTML:** Several card groups use nested `<div>` tags instead of semantic `<article>`, `<section>`, and `<nav>` elements.
- **Screen Reader Announcements:** Dynamic state changes (such as ATS score recalculation or AI answer streaming) lack `aria-live="polite"` regions.

