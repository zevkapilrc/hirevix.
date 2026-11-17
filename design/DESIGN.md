# Hirevix Design Specification & System Manifesto
**Document:** `/design/DESIGN.md`  
**Role:** Lead Product Designer & Staff Frontend Engineer  
**Product:** Hirevix — AI Career Operating System for students and early-career professionals  
**Status:** Canonical Single Source of Truth (Supersedes all prior draft decisions)  
**Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion (Lenis smooth scroll on desktop, Vaul bottom sheets on mobile)  
**Execution Boundary:** Frontend only — zero modifications to backend APIs, auth handlers, databases, payments, ATS engine, parser, or matching algorithms.

---

## 1. Product Spine & Core Philosophy

Hirevix is the connected Career Operating System. Instead of fragmented tools across ten disconnected browser tabs, Hirevix unites the entire candidate journey into one continuous thread:

$$\text{Resume} \longrightarrow \text{ATS Analysis} \longrightarrow \text{Career Intelligence} \longrightarrow \text{Job Matching} \longrightarrow \text{Interview Prep} \longrightarrow \text{Learning} \longrightarrow \text{Progress} \longrightarrow \text{Next Best Action}$$

### The Universal Screen Mandate
Every single screen must answer one immediate question for the candidate:
> **"What should I do next?"**

There are no dead ends, no decorative dashboard cards without a next action, and no ungrounded scores.

---

## 2. What We Deliberately Beat

| Target Paradigm | Industry Flaw (Competitor) | The Hirevix Standard |
|---|---|---|
| **Live Editor** | Enhancv / Novoresume: steep learning curve, multi-column templates that crash ATS parsers. | **"Resume Forge" Canvas:** Edit directly on the A4 preview with visible section drawers, labelled drag handles, full undo/redo (`Cmd/Ctrl+Z`), keyboard shortcuts, and non-destructive template switching that never loses entered text. |
| **Recruiter Skim** | Competitors show arbitrary percentages without explaining recruiter eye-path. | **Built-in Recruiter View:** An honest 6-second skim overlay with visual fixation heatmaps, CGPA/degree cutoff flags, and recruiter verdict summary. |
| **ATS Diagnostic** | Jobscan: 4 separate screens, repetitive paywalls, opaque scoring. | **Jobscan-Depth in ONE Scrollable Report:** Formatting + Keywords + ATS Heuristics + Content Quality in a single view with 28 deterministic checks, line-level citations, and "why & where" diagnostics. |
| **JD Match & Scoring** | Teal: rewards superficial keyword stuffing. | **Honest Match Scoring:** Real-time semantic and token matching that explicitly detects and penalizes keyword stuffing (*"This reads as stuffing — replace with demonstrated skill usage"*). |
| **Bullet Feedback** | Resume Worded: hallucinates fake statistics and invented metrics. | **"Needs Your Number":** The AI bullet assistant refuses to make up metrics; it identifies weak verbs and prompts: *"Needs your number: did you reduce latency, cut costs, or increase throughput?"*. The *"Validated against your resume"* badge only appears when real input was verified. |
| **Unified Loop** | Resume.io: siloed tracker and disconnected tools. | **Unified Career Thread:** Update a quantified bullet in your resume draft -> your ATS score updates instantly, your skill gap shrinks, your job matches recalculate, and your mock interview drills adjust questions. Connected via the persistent **Next Best Action bar**. |
| **Monetization Ethics**| Zety / ResumeGenius: predatory paywalls, blurred report bait, hidden auto-renewing trials. | **No Paywall Trap:** 100% of the diagnostic audit is free. Locked Pro features are disclosed *before* upload and on `/pricing`. Cancel subscription in 2 clicks. Transparent Indian student pricing (₹399/mo) with native UPI (GPay, PhonePe, Paytm). |
| **First-Scan Push** | Aggressive upgrade modal blocking report view. | **Calm Advisory:** Zero modal popups on initial scan. Exactly one calm Pro comparison card at the very end of the report. |

---

## 3. Brand & Colour System

Hirevix enforces an editorial, high-contrast, pure white design language. **One accent colour per screen (Wine)**. Supporting colours are reserved exclusively for micro-dots, tags, and chart series.

### 3.1 Visual Budget Allocation
$$\text{Pure White \& Neutral Surface: } 85\% \quad\vert\quad \text{Deep Wine: } 10\% \quad\vert\quad \text{Supporting Accents: } 5\%$$

### 3.2 Canonical Palette
```
Page Background:    #FFFFFF (Pure White everywhere — strictly no off-white/cream paper)

Brand Wine Ramp:
  wine-950:         #2B0009  (Dark footer, CTA band, auth side panel, org pages)
  wine-900:         #650015  (PRIMARY BRAND ANCHOR — primary buttons, logo, key actions)
  wine-800:         #7D0A24  (Primary button hover state)
  wine-700:         #9A1E3A  (Active links, focus rings, primary charts)
  wine-500:         #C2415D  (Secondary interactive highlights)
  wine-200:         #EFC3CE  (Subtle card hover borders, table dividers)
  wine-100:         #F8E9ED  (Text selection background, subtle badges)
  wine-50:          #FCF5F7  (Hover surfaces, single ultra-soft radial wash behind hero)

Ink Neutrals:
  ink-900:          #16101A  (Headings, display numbers — WCAG 18.7:1 AA+)
  ink-700:          #473D44  (Body copy, descriptions — WCAG 10.4:1 AA+)
  ink-500:          #766B72  (Muted metadata, labels, captions — WCAG 5.1:1 AA)
  line:             #EBE4E7  (1px hairline borders, dividers, grid lines)

Curated Supporting Palette (Micro-doses only):
  Gold:             #C9A24B  | Tint: #F6EDD6 (Pro tier badges only — MAX ONCE PER PAGE)
  Deep Teal:        #0F4C4A  | Light: #1F8A7A | Tint: #E4F1EE (Success, Jobs, growth)
  Sage:             #A9C5B0  | Tint: #EEF4F0 (Calm secondary chips, learning progress)
  Slate Indigo:     #3B4A7A  | Tint: #E9ECF6 (Information, links in dense data tables, Career)
  Coral:            #E0603F  | Tint: #FCEBE5 (Skill gaps, high-energy warnings)

Semantic Status:
  success:          #1F8A5B  | Tint: #E4F1EE
  warning:          #C98A1B  | Tint: #FDF9F0
  danger:           #C2272D  | Tint: #FDF2F2
```

### 3.3 Colour Application Rules
1. **Dark Wine-950 Sections:** Strictly confined to 5 elements across the entire product:
   - Hero accent band teaser
   - Global marketing footer
   - Final CTA band
   - Auth side panel (left/right split)
   - Institutional / Enterprise organization pages
2. **Gradients:** Strictly forbidden, except for exactly one ultra-soft `wine-50` (`#FCF5F7`) radial wash behind the homepage hero.
3. **Shadows:** Wine-tinted only:
   - Small: `0 1px 2px rgba(101, 0, 21, 0.04)`
   - Medium: `0 8px 24px -8px rgba(101, 0, 21, 0.10)`
   - Large: `0 20px 48px -16px rgba(101, 0, 21, 0.14)`
4. **Contrast Gate:** Every text/background pair must meet or exceed WCAG 2.1 AA (4.5:1 for normal text, 3.0:1 for large UI). Validated automatically via `scratch/check_contrast.js`.

---

## 4. Typography Hierarchy

Typography carries hierarchy through scale, weight, and editorial serif pairing — **not by boxing everything in heavy grey rectangles**.

### 4.1 Fonts
- **Display Headings:** `Fraunces` variable serif (`opsz` + `SOFT` axes).
  - *Italic Accent Rule:* Exactly **ONE** word per headline is rendered in italic `wine-900` (`#650015`), accompanied by an animated SVG underline draw.
- **UI & Body:** `Geist` (with system fallback to `Inter`), weights 400, 500, 600.
- **Eyebrows, IDs & Metadata:** `JetBrains Mono`, uppercase, 11–12px, tracking `+0.08em`.
- **Margin Notes & Signatures:** `Caveat` (`--font-hand`), maximum **ONCE per page**, rotated $-2^\circ$.

### 4.2 Fluid Clamp Scale
| Level | Font & Weight | Size (Clamp) | Line Height | Tracking |
|---|---|---|---|---|
| **Display XL** | Fraunces 500 | `clamp(2.75rem, 6vw + 1rem, 5.5rem)` | 1.02 | `-0.025em` |
| **Headline 1** | Fraunces 500 | `clamp(2.25rem, 4vw + 1rem, 4.0rem)` | 1.05 | `-0.025em` |
| **Headline 2** | Fraunces 500 | `clamp(1.875rem, 2.5vw + 1rem, 2.75rem)` | 1.10 | `-0.020em` |
| **Headline 3** | Fraunces 600 | `1.50rem` (24px) | 1.20 | `-0.015em` |
| **Headline 4** | Fraunces 600 | `1.25rem` (20px) | 1.30 | `-0.010em` |
| **Body Large** | Geist 400 | `1.125rem` (18px) | 1.65 | `0` |
| **Body Base** | Geist 400 | `1.00rem` (16px) | 1.60 | `0` |
| **Small UI** | Geist 400/500 | `0.875rem` (14px) | 1.50 | `0` |
| **Caption** | Geist 500 | `0.75rem` (12px) | 1.40 | `+0.010em` |
| **Eyebrow / ID** | JetBrains Mono 500 | `0.75rem` (11–12px) | 1.40 | `+0.080em` |

### 4.3 Typography Rules
- Enforce `font-variant-numeric: tabular-nums;` on every single score, price, date, percentage, and metric.
- Headings: `text-wrap: balance;`, hyphenation strictly off.
- Max line length for body prose: `62ch`.
- Generous line-height (`1.6`) for long-form reading comfort.

---

## 5. Spacing, Geometry & Shape

### 5.1 8-Point Grid
All spacing is calculated in increments of 8px: `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px`, `128px`.

- **Containers:** Standard `1200px` (`max-w-content`), Wide `1360px` (`max-w-wide`).
- **Section Padding:**
  - Desktop: `128px` (`py-32`)
  - Tablet: `96px` (`py-24`)
  - Mobile: `64px` (`py-16`)
- **Visual Ratio:**
  - Marketing pages: **Whitespace-heavy** (~40% content : 60% negative space).
  - App workspace: **High-density functional grid** (~70% content : 30% negative space).

### 5.2 Radius Hierarchy
- **Chips / Pills / Badges:** `999px` (`rounded-chip`)
- **Primary Buttons:** `12px` (`rounded-btn`)
- **Inputs & Form Controls:** `10px` (`rounded-input`)
- **Cards & Bento Boxes:** `16px` (`rounded-card`)
- **Panels, Modals & Sheets:** `24px` (`rounded-panel`)

### 5.3 Hairlines & Strokes
- Dividers, card edges, and table rows use 1px solid `line` (`#EBE4E7`).
- Icons: `Lucide React` with uniform `1.5px` stroke width.

---

## 6. Signature Components

### 6.1 Career Thread
A delicate 2px wine leader line that connects sections down public marketing pages and indicates progression across app modules.
- Desktop: animated SVG path scrubbed via scroll progress (`useCareerThreadScroll`).
- Mobile: subtle vertical border connecting stage cards.

### 6.2 Margin Notes
Handwritten manuscript annotations positioned beside resume preview lines.
- Label: `Caveat` cursive in `wine-900` (`#650015`), rotated $-2^\circ$.
- Interaction: Click line -> expands flyout with exact ATS explanation, evidence citation, and "Apply fix" action.

### 6.3 Readiness Ring
The single canonical scoring visual across Hirevix.
- Ring gauge animated with cubic-bezier deceleration.
- Tabular numeral score in center with category delta label (`+6 vs last`).
- Micro status tag: `Competitive`, `Needs Work`, `Critical`.

### 6.4 Next Best Action Bar
Persistent context bar answering "what should I do next?".
- Displays highest leverage current task (e.g., *"Fix top 3 bullet metrics (+8 pts)"* or *"Apply to Razorpay requisition"*).
- Includes estimated completion time (e.g., `2 mins`) and 1-click action trigger.

### 6.5 Evidence Chips
Every diagnostic recommendation or AI insight carries a direct link to the exact line in the user's document that justified it.
- Format: `[Line 14 · Experience (98%)]`.
- Zero claims exist without receipts.

---

## 7. Motion System (`/lib/motion.ts`)

Motion clarifies; it never decorates. All motion runs exclusively on GPU-accelerated properties (`transform` and `opacity`).

### 7.1 Physics Presets
```ts
export const SPRINGS = {
  ui:     { type: "spring", stiffness: 300, damping: 30 }, // Buttons, pills, tabs
  soft:   { type: "spring", stiffness: 180, damping: 26 }, // Floating panels, modals
  snappy: { type: "spring", stiffness: 420, damping: 34 }, // Bottom sheet snap, drawer
  marginNote: { type: "spring", stiffness: 260, damping: 24, mass: 0.8 },
};

export const EASINGS = {
  easeOutExpo: [0.16, 1, 0.3, 1],
  easeInOut:   [0.65, 0, 0.35, 1],
};

export const DURATIONS = {
  micro:   0.15, // 150ms: toggle, button tap
  base:    0.28, // 280ms: modal open, card hover, tab switch
  section: 0.64, // 640ms: scroll reveals
  hero:    0.90, // 900ms: headline line masks, thread draw
};
```

### 7.2 Core Transitions
- **Card Hover:** Pointer-only lift `translateY(-3px)`, duration `200ms`, shadow elevation.
- **Button Tap:** `scale(0.98)` with slight arrow nudge `translateX(3px)`.
- **Page Transitions:** Fade in + `8px` translateY rise.
- **Count-Up Numerals:** 1.2s exponential deceleration for scores and prices.
- **Scroll Restoration & Lenis:** Smooth scroll with `lerp: 0.1` on desktop; native 60fps on mobile.
- **Reduced Motion:** When `prefers-reduced-motion` is active, all position shifts, scrubs, and scales collapse to instant opacity transitions (`0.01ms`).

---

## 8. Public Shell & App Shell Architectures

### 8.1 Public Marketing Shell
- **Sticky Navbar (72px):** Pure white `#FFFFFF` surface, subtle 1px hairline on scroll, hide on scroll-down, show on scroll-up.
  - Left: Hirevix wine mark + wordmark.
  - Center: Accessible mega-menus (*Resume AI*, *Templates*, *Tools*, *Organizations*, *Pricing*, *About*).
  - Right: *Sign in* link + *Start free* primary pill button.
- **Global Footer (Wine-950):** Deep `#2B0009` backdrop with large Fraunces serif wordmark, newsletter dispatch, structured 4-column directory, en-IN billing notes, and legal compliance links.

### 8.2 App Workspace Shell
- **Top Bar (56px):** Logo mark, module navigation tabs (*Dashboard*, *Resume*, *Career*, *Jobs*, *Interview*, *Learning*), command palette trigger (`Cmd/Ctrl+K`), Helix AI assistant button, notifications bell, and user avatar menu.
- **Next Best Action Bar:** Docked directly below top bar with persistent priority guidance.
- **Desktop Navigation Shortcuts:**
  - `Cmd/Ctrl + K`: Open Command Palette
  - `G` then `D`: Go to Dashboard
  - `G` then `R`: Go to Resume Workspace
  - `G` then `J`: Go to Jobs Kanban
  - `/`: Search
  - `?`: Open keyboard shortcuts cheat-sheet
- **Mobile Navigation:**
  - Bottom Tab Bar (56px): *Dashboard*, *Resume*, *Jobs*, *Interview*, *More*.
  - Animated sliding wine indicator pill.
  - Floating Helix button (collapsing on scroll).
  - Vaul bottom sheets for all filters, actions, and issue drawers.

---

## 9. Voice, Copy & Communication Rules

1. **Plain, Specific, Human:** Every sentence must be something a human engineer or hiring manager would actually say.
2. **Verbs First:** CTAs and actions start with clear verbs:
   - *"Check my resume"* (not *"Get Started"*)
   - *"Fix this line"* (not *"Optimize"*)
   - *"View verified breakdown"* (not *"Discover More"*)
3. **Strict Banned Words (Reject All):**
   - No *"supercharge"*, *"seamless"*, *"unlock"*, *"revolutionary"*, *"leverage"*, *"cutting-edge"*, *"game-changing"*.
   - Never use *"AI-powered"* as a marketing pitch. Focus on the deterministic outcome (e.g., *"28-point Workday parser screening"*).
4. **Punctuation Discipline:** Maximum **ONE em dash** per page.
5. **Errors Say What Happened & What to Do:**
   - *Bad:* "Something went wrong. Error 500."
   - *Good:* "We couldn't parse your document. The PDF appears to be password-protected. Please remove the password and re-upload."
6. **Zero Fabricated Social Proof:** Strictly no fake user counts, stock corporate logos, or invented testimonials. The product is justified through its own transparent code, deterministic checks, and candidate control.

---

## 10. Explicit Anti-Patterns (Automatic Rejection)

Any component, layout, or copy violating these rules is automatically blocked from shipping:
1. **Gradient-heavy dark UI:** No purple-to-pink dark mode gradients.
2. **3D Render Blobs / Auroras:** No glowing floating spheres or abstract vector shapes.
3. **Glassmorphism Overload:** No heavy frosted glass effects that impair contrast.
4. **Monotonous Card Grids:** No repeating identical 3-up or 4-up cards down a page.
5. **Sparkle Emojis & AI Magic:** No sparkling stars (`✨`) claiming magical AI transformations.
6. **Fake Counters & Ticking Clocks:** No artificial urgency countdowns.
7. **Stock Photography:** No smiling generic office stock photos.
8. **Blurred Locked Content:** Never blur out resume feedback behind a paywall; show honest free feedback, and explain Pro features cleanly.
9. **First-Paint Popups:** No newsletter or upgrade modals interrupting the user's initial screen paint.
10. **Multiple Accent Colours:** Strictly maximum one accent colour per screen (Wine).

---

## 11. Quality Gates & Release Verification

1. **Zero Raw Hex / Px in Components:** All styling must draw strictly from `tokens.css`, `tokens.ts`, and `tailwind.config.ts`.
2. **Automated Contrast Check:** `scratch/check_contrast.js` must exit with code 0 before any release.
3. **Zero TypeScript Errors:** `npx tsc --noEmit` must pass with 0 errors.
4. **Performance Targets:** Lighthouse mobile scores $\ge 90$ across Performance, Accessibility, Best Practices, and SEO. LCP $< 2.2\text{s}$, INP $< 200\text{ms}$, CLS $< 0.05$.
5. **A11y (axe-core):** Zero serious or critical accessibility violations. All interactive elements have focus rings (`outline: 2px solid #9A1E3A; outline-offset: 2px`).
6. **Playwright Multi-Breakpoint Test Suite:** All flows (**F1–F5**) verified across `360x800`, `390x844`, `768x1024`, `1280x800`, and `1920x1080` with screens archived in `/design/screens/`.
7. **Human Design Audit:** Every route audited in `/design/HUMAN-CHECK.md` answering the four pre-flight questions with zero compromises.
