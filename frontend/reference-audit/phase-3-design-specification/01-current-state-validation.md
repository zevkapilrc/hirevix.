# HIREVIX — PHASE 3 SPECIFICATION: CURRENT-STATE VALIDATION

**Document Reference:** `HRVX-P3-01-STATE-VALIDATION`  
**Status:** Canonical Reference Audit Validation  
**Date:** October 28, 2026  
**Auditor:** Principal Systems Architect & Lead UI/UX Engineer  
**Workspace:** `C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend`  

---

## 1. Executive Summary & Verification Methodology

This document independently validates every critical finding from Phase 1C and Phase 2 against the live Next.js 14.1.0 App Router codebase. All findings are classified under one of four strict epistemological categories:
- `CONFIRMED`: Directly verified through exact file inspection, AST pattern analysis, and runtime dependency traces.
- `PARTIALLY CONFIRMED`: Verified in code, but with nuances or caveats not fully captured in earlier high-level summaries.
- `CONTRADICTED`: Explicitly disproved by source code inspection.
- `UNVERIFIED`: Blocked by absence of running server, authenticated backend session, or unavailable third-party infrastructure.

---

## 2. Core Architectural Findings & Validation Status

### Finding 1: Design Tokens — Canonical Source vs. Legacy Wine Split
- **Status:** `CONFIRMED` (with empirical expansion).
- **Existing Implementation:**
  - `frontend/src/styles/tokens.css` (16,285 bytes, 529 lines) is the official single source of truth for the **Deep Navy & Pure White** visual design system. It explicitly defines `--navy-950: #0B1D33`, `--navy-900: #102844`, `--navy-800: #19395F`, down to `--navy-50: #F4F6F9`. It also defines backward-compatibility CSS variable aliases (e.g., `--wine-950: var(--navy-950)`).
  - `frontend/src/lib/designSystem.ts` (4,017 bytes, 152 lines) defines legacy JavaScript tokens titled `Hirevix Design System v3.0 (Deep Wine Luxury Editorial)` with hardcoded constants: `dark: "#30252A"`, `soft: "#F1E4E9"`, `hoverSurface: "#FDF5F7"`.
- **Evidence:**
  - Codebase AST search reveals `designSystem.ts` itself has **0 active external imports**; however, its hardcoded wine hex values (`#30252A`, `#F1E4E9`, `#FDF5F7`) are hardcoded directly across **60 separate component and page files**.
  - Major clusters include `app/(app)/profile/page.tsx` (62 occurrences), `src/components/home/CareerCommandCenterHome.tsx` (42 occurrences), `src/components/landing/QuickScanCard.tsx` (27 occurrences), `app/enterprise/layout.tsx` (24 occurrences), and 14 sub-components in `app/(app)/resume/analyze/result/[id]/components/report/`.
- **Proposed Redesign Change:** Purge all 60 files of inline `#30252A` and `#F1E4E9` hex codes; replace them with semantic Tailwind utility classes mapped to CSS custom properties (e.g., `text-navy-900`, `bg-navy-50`, `border-slate-200`).
- **Dependencies & Affected Routes:** Entire application surface, with highest density on Profile, Homepage, Enterprise, and Diagnostic Report.
- **Regression Risk:** Visual regression where text or borders become invisible if background contrast is not preserved during substitution.
- **Pre-Implementation Validation:** Visual token smoke test on 375px and 1440px viewports across the 60 target files.

---

### Finding 2: UI Component Duplication Across Three Directories
- **Status:** `CONFIRMED` (with structural discovery of a third unimported library).
- **Existing Implementation:**
  - `frontend/components/ui/` contains 38 files.
  - `frontend/src/components/ui/` contains 63 files.
  - Exactly **27 identical filenames** exist in both directories (`Accordion.tsx`, `Badge.tsx`, `Button.tsx`, `Card.tsx`, `CareerThread.tsx`, `Drawer.tsx`, `EmptyState.tsx`, `EvidenceChip.tsx`, `FeatureTile.tsx`, `FileDropzone.tsx`, `Input.tsx`, `MarginNote.tsx`, `NextBestActionBar.tsx`, `PricingCard.tsx`, `Progress.tsx`, `ReadinessRing.tsx`, `SectionHeader.tsx`, `Select.tsx`, `Skeleton.tsx`, `Stat.tsx`, `Tabs.tsx`, `Tag.tsx`, `Toast.tsx`, `Tooltip.tsx`, `album-rail.tsx`, `index.ts`, `neon-reveal.tsx`).
  - A third directory, `frontend/src/components/premium/` (30 files, ~250KB), contains yet another set of primitives (`Badge.tsx`, `Button.tsx`, `Card.tsx`, `Input.tsx`, `Modal.tsx`, `Progress.tsx`, `Skeleton.tsx`).
- **Evidence:**
  - Direct diffing shows files with identical names have **incompatible APIs**. For example, `frontend/components/ui/Button.tsx` accepts `isLoading?: boolean`, `variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "tint"`, and `asChild?: boolean`. Conversely, `frontend/src/components/ui/Button.tsx` accepts `loading?: boolean` (not `isLoading`), lacks `"tint"`, and hardcodes pill styling (`rounded-full`).
  - `frontend/components/ui` barrel is imported by 16 files (mostly in `app/(marketing)/tools/*`).
  - `frontend/src/components/ui` barrel is imported by workspace hubs.
  - `frontend/src/components/premium` has **0 external imports** across the entire application; it is an orphaned prototype library.
- **Proposed Redesign Change:** Establish `frontend/src/components/ui/` as the single canonical target. Implement dual-prop adapters (`loading || isLoading`) before migrating imports. Safely archive `src/components/premium/`.
- **Dependencies & Affected Routes:** All 160 pages.
- **Regression Risk:** High — Broken buttons, missing loading spinners, unstyled tags, or layout crashes if props are misaligned.
- **Pre-Implementation Validation:** Full TypeScript typecheck (`tsc --noEmit`) and component unit test harness before deleting any file.

---

### Finding 3: Typography & Font Loading Architecture
- **Status:** `CONFIRMED`.
- **Existing Implementation:**
  - `frontend/app/layout.tsx` imports and configures Google Fonts via `next/font/google`:
    - `Sora` (`--font-sora`, display/headings)
    - `DM_Sans` (`--font-dmsans`, body/interface)
    - `Space_Grotesk` (`--font-spacegrotesk`, numeric/data telemetry)
    - `Caveat` (`--font-caveat`, handwriting/annotations)
  - Fonts are injected as CSS variables on `<html>` and the `<body>` applies `font-sans antialiased text-[#172B45]`.
- **Evidence:**
  - Lines 8–38 of `frontend/app/layout.tsx`. Zero external `<link>` tags to Google Fonts CDN, ensuring zero layout shift (CLS) and full privacy/GDPR compliance.
- **Proposed Redesign Change:** Retain `next/font/google` in `app/layout.tsx`. Ensure Tailwind configuration correctly binds `font-sans: ["var(--font-dmsans)", "sans-serif"]`, `font-display: ["var(--font-sora)", "sans-serif"]`, and `font-mono: ["var(--font-spacegrotesk)", "monospace"]`.
- **Dependencies & Affected Routes:** Global application typography.
- **Regression Risk:** Low.
- **Pre-Implementation Validation:** Verify CSS font-family cascade in browser devtools.

---

### Finding 4: Navigation Shell Hierarchy & Fragmentation
- **Status:** `CONFIRMED`.
- **Existing Implementation:**
  - Exactly 6 Next.js layout files exist:
    1. `frontend/app/layout.tsx` (Root layout)
    2. `frontend/app/(app)/layout.tsx` (App layout)
    3. `frontend/app/admin/layout.tsx` (Admin layout)
    4. `frontend/app/enterprise/layout.tsx` (Enterprise layout)
    5. `frontend/app/(marketing)/features/layout.tsx` (Features layout)
    6. `frontend/app/(app)/career-intelligence/layout.tsx` (Career intelligence layout)
  - `app/layout.tsx` renders `MobileBottomNav` globally on every page (even on marketing pages and admin).
  - `app/(app)/layout.tsx` is an auth wrapper that returns `<>{children}</>` without rendering an application shell. Consequently, individual application pages either wrap themselves in `HirevixAppShell` (11 pages), `GlobalNavbar` (25 pages), or render custom ad-hoc headers.
  - `app/(marketing)/features/layout.tsx` unexpectedly renders a collapsible 64px/240px sidebar, causing a collision with the marketing header.
- **Evidence:**
  - Layout file inspection confirms lack of shared shell in `(app)/layout.tsx`.
- **Proposed Redesign Change:** Standardize on two master shells:
  1. `MarketingLayout` for public acquisition routes.
  2. `DashboardLayout` for authenticated candidate workflows in `app/(app)/layout.tsx`.
- **Dependencies & Affected Routes:** All 160 pages.
- **Regression Risk:** High — Nested double sidebars, clipped content, or broken route transitions.
- **Pre-Implementation Validation:** Page-by-page layout containment verification across all 16 page families.

---

### Finding 5: Deterministic 28-Point ATS Scoring Implementation
- **Status:** `CONFIRMED`.
- **Existing Implementation:**
  - Core implementation resides in `frontend/src/modules/resume-ai/services/universalAtsEngine.ts` and `frontend/src/components/resume/AtsChecks28Modal.tsx`.
  - The 28 checks are concrete mathematical rules grouped into 6 categories:
    1. *Contact* (Checks 1–4): Name in first 5 lines, email format, phone, GitHub/portfolio link.
    2. *Extraction & OCR* (Checks 5–9): No rasterized text in images, single-column reading order, UTF-8 encoding, no hidden/white text, file size <10MB.
    3. *Structure & Schema* (Checks 10–14): Experience header, Education header, Skills header, reverse chronological order, standardized date format.
    4. *Experience & Bullets* (Checks 15–19): Action verb openings, quantifiable metrics, concise bullet length (15–30 words), STAR phrasing, no first-person pronouns.
    5. *Skills & Keywords* (Checks 20–24): Grouped by category, contextual mentions in experience, absence of subjective star ratings, target role density (>75%), cloud/containerization evidence.
    6. *Typography & Layout* (Checks 25–28): ATS-safe standard fonts, minimum 10pt text, 0.5-inch margins, 1-page target for <3 years experience.
- **Evidence:**
  - Verified in `AtsChecks28Modal.tsx` lines 34–98 and `frontend/tests/atsEngine.test.mjs`.
- **Proposed Redesign Change:** Map the 6 categories into the 4 user-facing diagnostic pillars (*Impact & Metrics*, *ATS Integrity*, *Structure & Schema*, *Skills & Alignment*) without changing underlying rule evaluation or mathematical weights.
- **Dependencies & Affected Routes:** `/resume/analyze`, `/resume/report/[id]`, `/resume-ai`.
- **Regression Risk:** High — Breaking scoring calculation or invalidating stored candidate report IDs.
- **Pre-Implementation Validation:** Run `node --test tests/atsEngine.test.mjs` before and after UI changes.

---

### Finding 6: Pricing, Checkout & Domestic UPI Architecture
- **Status:** `CONFIRMED`.
- **Existing Implementation:**
  - Configured client plans in `frontend/src/lib/constants/plans.ts` (synchronized with `backend/app/core/plans.py`):
    - `FREE`: Price ₹0, 1 master resume profile, basic ATS match, 3 downloads/month.
    - `PRO_99`: Price ₹99 / 30 days ("Pro Monthly"), unlimited ATS audits, mock interviews, tailored resume downloads.
    - `PRO_199`: Price ₹199 / 365 days ("Pro Annual"), all Pro features + VIP placement support and verified candidate badge.
  - Payment execution handled by `src/lib/services/paymentService.ts` and `src/components/payment/QRPaymentModal.tsx`.
  - Domestic checkout uses dynamic UPI URI generation (`upi://pay?pa=...&pn=...&am=99&cu=INR&tn=PRO_99`) with UTR transaction reference input and admin verification.
- **Evidence:**
  - Lines 18–85 in `plans.ts` and test suite `frontend/tests/upiPayment.test.mjs`.
- **Proposed Redesign Change:** Polish pricing UI presentation and UPI QR display; preserve exact plan IDs (`PRO_99`, `PRO_199`), URI formatting, and UTR submission contracts.
- **Dependencies & Affected Routes:** `/pricing`, `/checkout`, `/admin/payments`.
- **Regression Risk:** Critical — Inability to collect domestic revenue or failure of Pro account activation.
- **Pre-Implementation Validation:** Run `node --test tests/upiPayment.test.mjs` and verify end-to-end payload parity.

---

### Finding 7: ElevenLabs Voice Synthesis & Graceful Fallback
- **Status:** `CONFIRMED`.
- **Existing Implementation:**
  - `frontend/src/lib/services/elevenLabsService.ts` exposes `speak(text, voiceId)`.
  - Synthesizes audio by making a POST request to internal server route `/api/interview/tts` (safely protecting API keys from client exposure).
  - Implements an in-memory `audioCache` Map to prevent duplicate billable API calls.
  - If server route fails or device is offline, it gracefully falls back to browser `window.speechSynthesis.speak(new SpeechSynthesisUtterance(text))`.
- **Evidence:**
  - Lines 1–45 of `frontend/src/lib/services/elevenLabsService.ts`.
- **Proposed Redesign Change:** Retain service logic intact; redesign the interview arena UI to include an active audio waveform visualizer and clear mic-permission status pills.
- **Dependencies & Affected Routes:** `/interview`, `/interview/[id]`, `/tools/interview`.
- **Regression Risk:** Medium — Loss of voice playback during live practice sessions.
- **Pre-Implementation Validation:** Test fallback audio synthesis with network disabled.

---

### Finding 8: Test Suites & Build Infrastructure
- **Status:** `CONFIRMED`.
- **Existing Implementation:**
  - `frontend/package.json` specifies:
    - `"scripts": { "dev": "next dev", "build": "next build", "start": "next start", "lint": "next lint", "test": "node --test tests/*.test.mjs" }`
  - Exactly 6 native Node.js test files exist in `frontend/tests/`:
    1. `adminAuthAndRouting.test.mjs`
    2. `atsEngine.test.mjs`
    3. `careerIntelligence.test.mjs`
    4. `jobIntelligence.test.mjs`
    5. `smoke.test.mjs`
    6. `upiPayment.test.mjs`
- **Evidence:**
  - Direct filesystem inspection of `frontend/tests/`.
- **Proposed Redesign Change:** Run all 6 test suites before and after any code modification. Expand test coverage to include UI component prop contracts.
- **Dependencies & Affected Routes:** CI/CD build gate.
- **Regression Risk:** Low.
- **Pre-Implementation Validation:** Verified tests run via Node.js native test runner without requiring Jest or external test daemons.

---
*End of Document 01.*

