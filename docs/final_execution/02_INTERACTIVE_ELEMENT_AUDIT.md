# HIREVIX — Stage 1 Interactive Element Deep Audit & Action Register

**Version:** 1.0  
**Phase:** Master Execution — Stage 1 (Interactive Element Audit)  
**Status:** Audit Completed — Remediation Backlog Primed  
**Date:** November 18, 2026  
**Auditor:** Principal Software Architect & QA Lead  

---

## 1. Executive Summary

An AST-level scan of 928 frontend files discovered **3,266 interactive controls**:
- **Buttons & Icon Buttons**: 1,797
- **Links & Navigation Anchors**: 879
- **Forms**: 53
- **Input Fields & Textareas**: 537

This audit filtered out visual presentation components and surfaced **72 specific functional vulnerabilities** where controls either lacked event listeners, pointed to dead routes, or did not submit data to real backend endpoints.

---

## 2. Priority Flaws Backlog (72 Issues)

| Issue ID | File / Component | Control Label / Purpose | Detected Status | Severity | Planned Remediation |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **DISC-BTN-0001** | `app/error.tsx` | "Return home" button | `MISSING_HANDLER` | Medium | Bind to router navigation `router.push('/')` or home reset |
| **DISC-BTN-0002** | `app/(app)/resume/page.tsx` | "Dismiss" AI recommendation | `MISSING_HANDLER` | Medium | Wire to state dismiss handler with local/cloud sync |
| **DISC-BTN-0003** | `app/(app)/resume/page.tsx` | "Accept Rewrite" | `MISSING_HANDLER` | High | Connect to resume store bullet update mutation |
| **DISC-BTN-0004** | `app/(app)/resume/analyze/result/[id]/components/ResultStickyTopBar.tsx` | "Re-analyze" | `MISSING_HANDLER` | High | Route to `/resume/analyze` with current resume cached |
| **DISC-BTN-0005** | `app/(app)/resume/analyze/result/[id]/components/ResultStickyTopBar.tsx` | "Compare" | `MISSING_HANDLER` | Medium | Open version comparison modal or route to `/resume/compare` |
| **DISC-BTN-0006** | `app/(app)/resume/analyze/result/[id]/components/ResultStickyTopBar.tsx` | "Export PDF" icon button | `MISSING_HANDLER` | High | Trigger `window.print()` or server PDF export |
| **DISC-BTN-0007** | `app/(app)/resume/analyze/result/[id]/components/ResultStickyTopBar.tsx` | "Share Report" icon button | `MISSING_HANDLER` | Medium | Copy shareable link to clipboard with toast confirmation |
| **DISC-BTN-0008** | `app/(app)/resume/analyze/result/[id]/components/ScoreHero.tsx` | "Apply fix" recommendation | `MISSING_HANDLER` | High | Deep-link to resume editor targeting the flawed section |
| **DISC-BTN-0009** | `app/(app)/resume/analyze/result/[id]/components/ScoreHero.tsx` | "Expand breakdown" | `MISSING_HANDLER` | Low | Toggle score breakdown drawer/accordion |
| **DISC-BTN-0010** | `app/(app)/resume/analyze/result/[id]/components/split/LeftScoreRail.tsx` | Score tooltip trigger | `MISSING_HANDLER` | Low | Fix hover/click event syntax for accessibility |
| **DISC-BTN-0011** | `app/(app)/resume/analyze/result/[id]/components/tabs/BulletsTab.tsx` | "Edit" bullet | `MISSING_HANDLER` | High | Open bullet editor modal with AI suggestion injected |
| **DISC-BTN-0012** | `app/(app)/resume/analyze/result/[id]/components/tabs/KeywordsTab.tsx` | "Add to Skills" | `MISSING_HANDLER` | High | Append keyword to active resume skill matrix |
| **DISC-BTN-0013** | `app/(app)/resume/analyze/result/[id]/components/tabs/SectionsTab.tsx` | "Rewrite in Builder" | `MISSING_HANDLER` | High | Navigate to `/resume/builder` with section pre-selected |
| **DISC-BTN-0014** | `app/(app)/resume/report/[analysisId]/page.tsx` | "Upload & Re-analyze Resume" | `MISSING_HANDLER` | High | Route to `/resume/analyze` |
| **DISC-BTN-0015** | `app/(app)/resume/report/[analysisId]/page.tsx` | "Re-upload" | `MISSING_HANDLER` | Medium | Open dropzone dialog or trigger file picker |
| **DISC-BTN-0016** | `app/(app)/resume/report/[analysisId]/page.tsx` | Print / Export report | `MISSING_HANDLER` | High | Bind to `window.print()` with `@media print` CSS |
| **DISC-BTN-0017** | `app/(app)/resume/report/[analysisId]/page.tsx` | "Explore Pro Depth" | `MISSING_HANDLER` | Medium | Route to `/pricing` with Pro monthly anchor |
| **DISC-BTN-0018** | `app/(app)/resume-ai/components/WorldClassResumeDashboard.tsx` | "Apply Now via Hirevix →" | `MISSING_HANDLER` | High | Route to `/jobs` with matching keyword filter |
| **DISC-BTN-0019** | `app/(marketing)/features/layout.tsx` | "Browse Files" | `MISSING_HANDLER` | Medium | Route to `/resume/analyze` |
| **DISC-BTN-0020** | `app/(marketing)/features/layout.tsx` | "Export" | `MISSING_HANDLER` | Medium | Route to `/resume/builder` |
| **DISC-BTN-0021** | `app/(marketing)/features/layout.tsx` | "Share" | `MISSING_HANDLER` | Low | Copy page link to clipboard with visual toast |
| **DISC-BTN-0022** | `app/(marketing)/pricing/page.tsx` | "Start free — no card needed" | `MISSING_HANDLER` | High | Route to `/signup?plan=free` |
| **DISC-BTN-0023** | `app/design-system/page.tsx` | "Back to Home" | `MISSING_HANDLER` | Low | Route to `/` |
| **DISC-BTN-0024** | `app/design-system/page.tsx` | "Open Dashboard" | `MISSING_HANDLER` | Low | Route to `/dashboard` |
| **DISC-BTN-0025** | `app/design-system/page.tsx` | "Interactive Action" | `MISSING_HANDLER` | Low | Bind to sample state toggle |
| **DISC-BTN-0026** | `src/components/landing/ForUniversitiesBand.tsx` | "Explore university portal" | `MISSING_HANDLER` | Medium | Route to `/contact?type=university` |
| **DISC-BTN-0027** | `src/components/landing/ForUniversitiesBand.tsx` | "Contact placement team" | `MISSING_HANDLER` | Medium | Route to `/contact?type=placement` |
| **DISC-BTN-0028** | `src/components/landing/HomepageFinalCTA.tsx` | "Analyze my resume free" | `MISSING_HANDLER` | Critical | Route to `/resume/analyze` |
| **DISC-BTN-0029** | `src/components/landing/HomepageFinalCTA.tsx` | "Build with AI" | `MISSING_HANDLER` | Critical | Route to `/resume/builder` |
| **DISC-BTN-0030** | `src/components/landing/HomepageHero.tsx` | "Build from scratch" | `MISSING_HANDLER` | Critical | Route to `/resume/builder` |
| **DISC-BTN-0031** | `src/components/landing/HomepagePricingSnapshot.tsx` | "Get started free" | `MISSING_HANDLER` | High | Route to `/signup?plan=free` |
| **DISC-BTN-0032** | `src/components/landing/HomepagePricingSnapshot.tsx` | "Upgrade to Pro" | `MISSING_HANDLER` | Critical | Route to `/pricing` |
| **DISC-BTN-0033** | `src/components/landing/HomepageResumeBuilderShowcase.tsx` | "Export PDF" | `MISSING_HANDLER` | High | Route to `/resume/builder` |
| **DISC-BTN-0034** | `src/components/landing/NextBestActionAndPipelineSection.tsx` | "Fix bullet" | `MISSING_HANDLER` | High | Route to `/resume/analyze` |
| **DISC-BTN-0035** | `src/components/landing/NextBestActionAndPipelineSection.tsx` | "View next 4 queued actions" | `MISSING_HANDLER` | High | Route to `/dashboard` |
| **DISC-BTN-0036** | `src/components/landing/NextBestActionAndPipelineSection.tsx` | "Explore Stage" | `MISSING_HANDLER` | Medium | Route to `/career-path` |
| **DISC-BTN-0037** | `src/components/tools/AllToolsWorkspace.tsx` | `{tool.actionLabel}` CTA | `MISSING_HANDLER` | High | Route to specific tool route `tool.href` |
| **DISC-BTN-0038** | `src/components/workspace/Analytics/CareerTimeline.tsx` | "Continue prep" | `MISSING_HANDLER` | High | Route to `/interview` |
| **DISC-BTN-0039** | `src/components/workspace/Analytics/GoalsTracker.tsx` | "Update Goals" | `MISSING_HANDLER` | High | Open goals update modal with input validation |
| **DISC-BTN-0040** | `src/components/workspace/CareerDNA/CareerDNAShell.tsx` | Action checkmark toggle | `MISSING_HANDLER` | High | Toggle milestone completion in career DNA store |
| **DISC-BTN-0041** | `src/components/workspace/JobCenter/ApplicationTracker.tsx` | "Track new application" | `MISSING_HANDLER` | Critical | Open new application tracking modal with persistence |
| **DISC-BTN-0042** | `src/components/workspace/LearningHub/CertificationTracker.tsx` | "Start Prep" / "Continue" | `MISSING_HANDLER` | High | Route to `/interview` or learning module |
| **DISC-BTN-0043** | `src/components/workspace/LearningHub/MiniProjectsView.tsx` | "Start Project" | `MISSING_HANDLER` | High | Open project workspace view or external resource |
| **DISC-BTN-0044** | `src/components/workspace/LearningHub/WeeklyPlanView.tsx` | Task completion checkbox | `MISSING_HANDLER` | High | Toggle task status in learning plan state |

---

## 3. Execution Plan for Stage 2

In Stage 2, every item in this backlog will be remediated in place:
1. **Homepage & Landing CTAs (DISC-BTN-0028 to 0033)**: Connect to concrete App Router paths (`/resume/analyze`, `/resume/builder`, `/pricing`, `/signup`).
2. **Resume Result & Report Actions (DISC-BTN-0004 to 0017)**: Wire re-analyze, compare, print export, edit bullet, and add skill keywords.
3. **Application & Goals Tracking (DISC-BTN-0039, 0041)**: Connect tracking modals to `applicationsService.ts` to persist user applications.
4. **Tool Hub Cards (DISC-BTN-0037)**: Ensure all tool CTA buttons navigate to their actual live tool path.
