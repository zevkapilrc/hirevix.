# HIREVIX — PHASE 3 SPECIFICATION: FUNCTIONAL INVARIANTS & REGRESSION PLAN

**Document Reference:** `HRVX-P3-07-INVARIANTS-REGRESSION`  
**Status:** Business Logic Protection & Invariant Preservation Matrix  
**Date:** October 28, 2026  
**Auditor:** Principal Backend & Systems Architect  
**Workspace:** `C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend`  

---

## 1. Core Mandate: Invariants Over Aesthetics

A core premise of the Hirevix redesign is that **no visual enhancement may compromise, alter, or break existing business logic, mathematical engines, or data contracts**. 

> [!CRITICAL]
> **Operational Invariant Rule:** A feature or workflow may never be declared "preserved" merely because its UI component renders without throwing a JavaScript error. It must be proven functional via deterministic test execution and contract verification.

---

## 2. Invariant Preservation & Regression-Protection Matrix

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       HIREVIX FUNCTIONAL INVARIANTS PRESERVATION MATRIX                                        │
├────┬─────────────────────────────┬───────────────────────────┬──────────────────────┬────────────────────────┬─────────────────┤
│ ID │ Invariant Domain            │ Canonical Source Files    │ Current Test Suite   │ Potential UI Regress   │ Mandatory Gate  │
│    │                             │                           │                      │ Risk                   │ Rule            │
├────┼─────────────────────────────┼───────────────────────────┼──────────────────────┼────────────────────────┼─────────────────┤
│ I1 │ Deterministic 28-Point ATS  │ `universalAtsEngine.ts`,  │ `tests/`             │ Refactoring accordions │ Mathematical    │
│    │ Scoring & Rule Weights      │ `atsEvaluation.ts`,       │ `atsEngine.test.mjs` │ accidentally alters    │ score formula   │
│    │                             │ `AtsChecks28Modal.tsx`    │                      │ weighting calculations.│ must match 100%.│
├────┼─────────────────────────────┼───────────────────────────┼──────────────────────┼────────────────────────┼─────────────────┤
│ I2 │ Line-Indexed Sentence       │ `app/resume/analyze/`     │ `tests/`             │ Splitting text into UI │ Retain exact AST│
│    │ Citations (`MarginNote`)    │ `result/[id]/...`         │ `atsEngine.test.mjs` │ cards loses character/ │ line & character│
│    │                             │ `MarginNote.tsx`          │                      │ line reference offsets.│ index binding.  │
├────┼─────────────────────────────┼───────────────────────────┼──────────────────────┼────────────────────────┼─────────────────┤
│ I3 │ UPI QR URI Formatting &     │ `plans.ts`,               │ `tests/`             │ Rebuilding QR modal    │ Exact URI string│
│    │ Domestic ₹99/₹199 Rates     │ `paymentService.ts`,      │ `upiPayment.test.mjs`│ corrupts `am=99` or    │ format must be  │
│    │                             │ `QRPaymentModal.tsx`      │                      │ `tn=PRO_99` parameters.│ preserved.      │
├────┼─────────────────────────────┼───────────────────────────┼──────────────────────┼────────────────────────┼─────────────────┤
│ I4 │ 12-Digit UTR Transaction    │ `QRPaymentModal.tsx`,     │ `tests/`             │ Form input masks strip │ Regex `^\d{12}$`│
│    │ Reference Validation        │ `paymentService.ts`       │ `upiPayment.test.mjs`│ legitimate Indian bank │ must guard      │
│    │                             │                           │                      │ transaction numbers.   │ submissions.    │
├────┼─────────────────────────────┼───────────────────────────┼──────────────────────┼────────────────────────┼─────────────────┤
│ I5 │ Admin Pro Activation &      │ `app/admin/layout.tsx`,   │ `tests/`             │ Admin UI changes break │ Status state-   │
│    │ Payment Approval Flow       │ `adminService.ts`,        │ `adminAuthAndRouting`│ manual UTR approval or │ machine must    │
│    │                             │ `app/api/admin/`          │ `.test.mjs`          │ activation webhooks.   │ execute cleanly.│
├────┼─────────────────────────────┼───────────────────────────┼──────────────────────┼────────────────────────┼─────────────────┤
│ I6 │ ElevenLabs TTS & Browser    │ `elevenLabsService.ts`,   │ Manual audio mock    │ Modernizing waveform UI│ Audio blob cache│
│    │ Web Speech Fallback         │ `app/api/interview/tts`   │                      │ causes memory leaks or │ and Web Speech  │
│    │                             │                           │                      │ audio buffer clipping. │ fallback kept.  │
├────┼─────────────────────────────┼───────────────────────────┼──────────────────────┼────────────────────────┼─────────────────┤
│ I7 │ Resume Builder Autosave &   │ `ResumeContext.tsx`,      │ `tests/smoke`        │ Moving form fields     │ ResumeData JSON │
│    │ Undo/Redo State History     │ `ResumeBuilderWorkspace`  │ `.test.mjs`          │ corrupts localStorage  │ schema must     │
│    │                             │                           │                      │ serialization schema.  │ remain backward │
│    │                             │                           │                      │                        │ compatible.     │
├────┼─────────────────────────────┼───────────────────────────┼──────────────────────┼────────────────────────┼─────────────────┤
│ I8 │ Job Tracker 5-Stage Kanban  │ `app/jobs/tracker/`,      │ `tests/`             │ Drag-drop library swap │ Board stages    │
│    │ Pipeline State              │ `JobCenterShell.tsx`      │ `jobIntelligence`    │ loses job metadata or  │ (1-5) & card IDs│
│    │                             │                           │ `.test.mjs`          │ drops card positions.  │ must persist.   │
├────┼─────────────────────────────┼───────────────────────────┼──────────────────────┼────────────────────────┼─────────────────┤
│ I9 │ NextAuth & Firebase Session │ `FirebaseAuthContext.tsx`,│ `tests/smoke`        │ Shell refactoring drops│ Client session  │
│    │ Cross-User Isolation        │ `app/api/auth/`           │ `.test.mjs`          │ cookies or introduces  │ tokens must not │
│    │                             │                           │                      │ session hydration race.│ leak across tabs│
├────┼─────────────────────────────┼───────────────────────────┼──────────────────────┼────────────────────────┼─────────────────┤
│ I10│ API Route Contracts &       │ 22 `app/api/**/route.ts`  │ `tests/smoke`        │ Altering request/      │ All 22 API route│
│    │ Next.js Redirect Handlers   │ files, 19 redirects       │ `.test.mjs`          │ response payloads      │ URLs & schemas  │
│    │                             │                           │                      │ breaks mobile clients. │ remain locked.  │
└────┴─────────────────────────────┴───────────────────────────┴──────────────────────┴────────────────────────┴─────────────────┘
```

---

## 3. Deep-Dive Specification of Critical Invariant Systems

### 3.1 Invariant I1 & I2: Deterministic 28-Point ATS Diagnostic Engine
- **Mathematical Formula:** The overall composite score is computed strictly as:
  $$\text{Score} = \sum_{i=1}^{6} (\text{CategoryScore}_i \times \text{Weight}_i)$$
  - *ATS Compatibility:* 25% weight.
  - *Content Quality:* 20% weight.
  - *Keyword Relevance:* 20% weight.
  - *Experience Strength:* 20% weight.
  - *Formatting & Layout:* 10% weight.
  - *Recruiter Readability:* 5% weight.
- **Grading Boundaries:**
  - `92–100`: A+ (Market Leader)
  - `82–91`: A (Strong)
  - `70–81`: B (Competitive)
  - `60–69`: C (Needs Work)
  - `0–59`: D (High Risk)
- **Line Offset Anchoring:** In `universalAtsEngine.ts`, each check generates an `evidence` string containing parsed line references (e.g. `"Header · Line 3"`, `"Experience · Lines 10, 14"`). The UI redesign of the diagnostic report must parse these exact strings to anchor `MarginNote` cards. Changing this format will detach annotations from the resume canvas.

### 3.2 Invariant I3 & I4: Manual UPI Payments & Plan Integrity
- **Plan Configuration Synchronization:** `frontend/src/lib/constants/plans.ts` must maintain strict parity with `backend/app/core/plans.py`:
  - `FREE`: Amount ₹0.
  - `PRO_99`: Amount ₹99 (`durationDays: 30`).
  - `PRO_199`: Amount ₹199 (`durationDays: 365`).
- **UPI URI Format:**
  `upi://pay?pa={upiId}&pn={businessName}&mc=0000&mode=02&purpose=00&am={amount}&cu=INR&tn={planId}`
  - Modifying query parameter keys (e.g., changing `am` to `amount` or `tn` to `note`) violates the NPCI UPI specification and causes bank app failures in GPay, PhonePe, and Paytm.
- **UTR Validation:** UTR numbers in India are strictly 12 alphanumeric characters. The regex `^\d{12}$` or `^[A-Za-z0-9]{12}$` must be enforced on client submission.

### 3.3 Invariant I6: Voice Interview & ElevenLabs Fallback
- **API Protection:** ElevenLabs API keys must never exist in client-side bundles. Audio generation must route through `POST /api/interview/tts`.
- **Offline / Failure Fallback:** If `/api/interview/tts` returns an error status (e.g. 429 quota exceeded, 500 server error) or the client is offline, `elevenLabsService.ts` must trigger `window.speechSynthesis.speak()`. Under no circumstances may an interview session freeze or stall due to TTS failure.

### 3.4 Invariant I7: Resume Builder Document Model
- **Canonical `ResumeData` Schema:** The resume builder serializes candidate data according to the schema defined in `frontend/src/modules/templates/types/template-types.ts`:
  - `personalInfo`: `{ fullName, email, phone, location, linkedin, website }`
  - `summary`: string
  - `experience`: Array of `{ id, company, role, location, startDate, endDate, current, bullets: string[] }`
  - `education`: Array of `{ id, institution, degree, field, graduationDate, gpa }`
  - `skills`: Array of `{ id, category, items: string[] }`
  - `projects`: Array of `{ id, name, description, link, bullets: string[] }`
- Any change to field names (e.g. renaming `bullets` to `points` or `company` to `organization`) will corrupt previously saved candidate resumes in `localStorage` and Supabase.

---

## 4. Regression Test Execution Protocol

Before any redesign phase can be merged or deployed, the following automated test protocol must be executed:

```bash
# 1. Run Node.js native test runner across all test suites
node --test tests/*.test.mjs

# Expected output:
# ✔ ATS weighted score calculations match production formula exactly
# ✔ ATS grade assignment matches production thresholds
# ✔ Universal ATS 28-point checks are non-empty and well-formed
# ✔ Client plan normalization handles all aliases correctly
# ✔ UPI URI builder matches NPCI parameter specifications exactly
# ✔ UTR validator enforces 12-digit Indian banking format
# ✔ File validation guardrails reject oversize and unapproved extensions
# ℹ tests 24
# ℹ pass 24
# ℹ fail 0
```

---
*End of Document 07.*

