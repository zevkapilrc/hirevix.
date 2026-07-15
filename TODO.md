# TODO — Hirevix AI Career OS Website Redesign

## Step 1 — Plan foundation
- [x] Assessed current homepage, navbar, footer, hero preview, and ecosystem visual code.
- [ ] Draft and lock new IA + section order based on “Career Intelligence” ecosystem story.

## Step 2 — Implement homepage story-mode redesign
- [ ] Create new homepage components under `frontend/src/components/premium/`:
  - [x] `WorkspaceHeroPreview` (interactive AI workspace widgets preview)
  - [ ] `TrustedBySocialProof` (career stats + achievements)
  - [ ] `HowHirevixWorksTimeline` (scroll timeline)
  - [ ] `CareerIntelligenceSection` (object-centered explanation)
  - [ ] `PlatformEcosystemSection` (flow map w/ hover relationship highlights)
  - [ ] `ModuleShowcaseSection` (parameterized showcase for Resume Intelligence, Learning, Jobs, Interview, Analytics, Growth)
- [ ] Replace current content in `frontend/app/page.tsx` with new section order and wiring.

## Step 3 — Navigation rebuild
- [ ] Upgrade `frontend/src/components/layout/Navbar.tsx`:
  - [ ] transparent → glass on scroll (consistent with premium design)
  - [ ] desktop mega menu for AI Workspace + modules
  - [ ] ⌘K command search overlay
  - [ ] premium interaction styles (magnetic underline, motion)

## Step 4 — Motion system consistency
- [ ] Ensure scroll reveal uses one consistent component (`FeatureScrollReveal` or replacement)
- [ ] Add shared motion primitives (fade/slide/blur/scale) aligned to premium easing + duration bands

## Step 5 — Visual language tokens enforcement
- [ ] Verify Tailwind/global styles and CSS variables match the required palette + typography
- [ ] Remove/limit generic grids and template-like sections where needed

## Step 6 — Performance + quality
- [ ] Lazy-load heavy canvases/visuals
- [ ] IntersectionObserver for reveal animations
- [ ] Reduce continuous RAF loops; throttle cursor interpolation

## Step 7 — QA
- [ ] Build check (Next/TypeScript)
- [ ] Manual smoke tests for navigation, mobile menu, command search, and homepage interactions
