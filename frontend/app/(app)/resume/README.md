# Hirevix Resume Intelligence Architecture & UX Reference

## Overview
This subsystem powers the core resume audit and optimization flow of Hirevix. Designed with an Apple-caliber aesthetic, Deep Wine (`#7A1230`) brand identity, and the fluid 3-step UX flow inspired by Enhancv's resume checker:
1. **Resume Upload Page (`/resume/analyze`)** — Centered 1120px layout with real trust metrics, 28px radius wine-50 drop card, client-side validation with actionable fix instructions, paste-text option, 4-step workflow, and 8-category inspection grid.
2. **Scanning Transition Experience (`/resume/analyze/pipeline`)** — Full-screen focused scanning experience with a horizontal wine laser line sweeping the uploaded document preview, live section detection highlights (Contact, Summary, Experience, Education, Skills, Projects), and an honest vertical stepper tied to the 5 real pipeline stages (`Extraction` → `Validation` → `ATS Engine` → `Recruiter Simulation` → `Insights`).
3. **Resume Analysis Report Page (`/resume/analyze/result/[id]`)** — 3-zone Enhancv-style desktop layout:
   - **Sticky Left Rail (320px):** Circular score ring with count-up animation, honest readiness disclaimer, category mini progress bars, recruiter simulation verdict, machine parsability meter, issue counters, and primary "Fix with AI" wine pill CTA.
   - **Center Main Scroll:** Top AI executive summary, Next Best Action card with real point gain, categorized accordion findings with exact resume evidence quotes and before/after diffs using `[add your number]` placeholders, keywords panel, and section scorecards.
   - **Collapsible Right Rail (420px):** Live document viewer synchronized with finding hovers/clicks and toggleable raw ATS plain text mode.
   - **Bottom Strip:** 4 Career Intelligence link cards connecting to Career Radar, Skill Gap, Interview Arena, and Recommended Jobs.

---

## Design Tokens & System
- **Primary Color:** `--wine-600` (`#7A1230`)
- **Wine Scale:** `--wine-50` (`#FCF3F5`) through `--wine-950` (`#2A0510`)
- **Neutrals:** Light: `#FFFFFF`, `#F5F5F7`, border `#D2D2D7`, text `#1D1D1F`, text-2 `#6E6E73`. Dark: bg `#0B0305`, surface `#1C1C1E`.
- **Status Tints (10% tint):** Success `#1F8A4C`, Warning `#C77700`, Danger `#D1242F`, Info `#0A6CFF`.
- **Backdrop Blobs:** Low-opacity `--wine-400`, `--accent-rose` (`#E8A0B4`), and `--accent-sand` (`#F2D6C9`) on 20s gentle drift loop. Zero blue/purple neon AI gradients.
- **Typography:** `-apple-system, "SF Pro Display", Inter, system-ui`, `font-variant-numeric: tabular-nums` for all metrics.
- **Radii:** Cards `24px`/`28px`, Buttons `9999px` (pill), Inputs `12px`.

---

## File Map
```
frontend/
├── app/(app)/resume/analyze/
│   ├── page.tsx                                  # Page 1: Upload Hero & Drop Card
│   └── pipeline/
│       ├── page.tsx                              # Transition: Full-screen scanner
│       ├── types.ts                              # Pipeline stage & detection types
│       ├── hooks/usePipelineStream.ts            # Stage stream & elapsed timer hook
│       └── components/
│           ├── FocusShell.tsx                    # Full-screen ambient dark chassis
│           ├── ResumeScanner.tsx                 # Left: Document laser sweep & outlines
│           ├── PipelineTimeline.tsx              # Right: 5-stage vertical stepper
│           └── CompletionModal.tsx               # Count-up score completion dialog
└── app/(app)/resume/analyze/result/[id]/
    ├── page.tsx                                  # Page 2: Flagship 3-zone report
    ├── components/
    │   ├── report/
    │   │   ├── ReportHeader.tsx                  # 56px app top bar with score & actions
    │   │   ├── AtsTransparencyDrawer.tsx         # 28-point ATS inspection drawer
    │   │   └── CareerIntelligenceStrip.tsx       # Bottom 4 platform gateway cards
    │   └── split/
    │       ├── LeftScoreRail.tsx                 # 320px Sticky Left Rail
    │       ├── CenterFindingsFeed.tsx            # Center Scroll Findings & Diff Feed
    │       └── RightSyncViewer.tsx               # 420px Collapsible Live Sync Viewer
    └── data/
        ├── mockAnalysis.ts                       # Verified analysis data model
        └── mockSplitViewData.ts                  # Document line & issue diff model
```

---

## Keyboard Shortcuts
| Key | Action |
|---|---|
| `J` | Select next finding card & sync right viewer |
| `K` | Select previous finding card & sync right viewer |
| `A` | Apply / unapply fix for currently active finding |
| `I` | Ignore / restore active finding |
| `Escape` | Close 28-point ATS drawer / active modals |

---

## Backend Gaps (Truthful Empty & Unavailable States)
1. **Live Server-Sent Event (SSE) Stream:**
   - Current Next.js endpoint `/api/analyze-resume` returns a single JSON promise rather than a streaming SSE pipe. The UI presents deliberate, real-time stage progression during processing.
2. **Server-Side Headless PDF Exporter:**
   - There is no `/api/export-report-pdf` endpoint; the UI uses `window.print()` with clean print stylesheets instead of faking a PDF download.
3. **Direct LinkedIn OAuth Scraping:**
   - Direct LinkedIn profile import is unavailable; the UI provides direct text pasting and file upload rather than non-functional LinkedIn buttons.
4. **Multi-Version Cloud Sync for Unauthenticated Users:**
   - Multi-version historical rollbacks require cloud database persistence; unauthenticated users see a truthful CTA to login to retain multi-version histories.
