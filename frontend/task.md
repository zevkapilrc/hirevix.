# HireVix Master Build — Task Tracker

## Phase 1 — Service Layer & API Routes
- [x] `src/lib/services/types.ts` — shared service types
- [x] `app/api/analyze-resume/route.ts` — Gemini 5-dimension analysis
- [x] `app/api/jobs/route.ts` — Adzuna + JSearch merge
- [x] `app/api/learning/route.ts` — YouTube resources
- [x] `app/api/groq/route.ts` — Groq fast chat
- [x] `src/lib/services/geminiService.ts`
- [x] `src/lib/services/groqService.ts`
- [x] `src/lib/services/jobsService.ts`
- [x] `src/lib/services/learningService.ts`

## Phase 2 — ResumeContext Upgrade
- [x] `src/context/ResumeContext.tsx` — add `resumeAnalysis`, `skillGaps`, `setResumeAnalysis`

## Phase 3 — Bug Fixes (Section 0.1)
- [x] Remove hardcoded "Kapil Kumar" from `WorkspaceOnboarding.tsx`
- [x] Fix `ThemeProvider.tsx` — real light/dark toggle
- [x] Fix `globals.css` — light mode CSS variables + `prefers-reduced-motion`
- [x] Fix `WorkspaceShell.tsx` — glassmorphic pill toggle
- [x] Audit Navbar wrapping at 1024px

## Phase 4 — Resume AI
- [x] `ResumeAIWorkspace.tsx` — wire to `analyzeResume()`, show 5 sub-scores, summary rewrite, career suggestions, skill gaps, distinct gate copy

## Phase 5 — Job AI
- [x] `JobDiscovery.tsx` — real API call, semantic ranking, ghost job detector
- [x] `JobCenterShell.tsx` — Interview Prep sub-tab
- [x] Fix light mode in JobCenter components

## Phase 6 — Learning Path
- [x] `LearningHubShell.tsx` + `LearningRoadmapView.tsx` — YouTube resources per skill gaps, empty state

## Phase 7 — Templates
- [x] `app/(app)/templates/page.tsx` — Professional/Other split, resume prefill, Free/Premium tags

## Phase 8 — Home Page & Pricing
- [x] `app/page.tsx` — differentiator table, GSAP scroll reveals
- [x] Verify/create Pricing page

## Phase 9 — Verify
- [x] Build check (`npm run build`)
- [x] Manual spot check all pages

## Premium Adjustments
- [x] Enforce Light Theme only (default, layout attributes, switcher toggles removed)
- [x] Embed premium Dashboard Image Representation in homepage hero
- [x] Fix pricing page layout and cards for light theme compliance
