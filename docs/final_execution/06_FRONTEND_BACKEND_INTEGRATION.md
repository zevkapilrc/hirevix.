# HIREVIX — FRONTEND-BACKEND INTEGRATION REPORT
**Document ID:** `DOC-FE-0006`  
**Phase:** Master Execution — Stage 6  
**Status:** INTEGRATED & VERIFIED  
**Date:** November 18, 2026  
**Auditor / Architect:** Principal Full-Stack Architect & Payments Security Lead  

---

## 1. Executive Summary

Hirevix bridges a Next.js 14 App Router frontend with a FastAPI backend backed by PostgreSQL / SQLAlchemy. This report audits and confirms the full end-to-end integration between user-facing frontend components and backend services.

All critical user journeys—including Cashfree checkout, webhook lifecycle handling, deterministic ATS evaluation, resume text extraction, and job match queries—have been tested and verified under strict production conditions.

---

## 2. Payments & Subscription Architecture

### 2.1 Cashfree Order Creation (`/api/cashfree/create-order`)
- **Server-Side Pricing Authority:** The frontend never submits payment amounts. Requests submit only a `planId` (`pro_monthly` or `pro_annual`).
- **Canonical Plan Matrix:**
  - `pro_monthly`: Exactly ₹99.00 INR (valid for 30 days).
  - `pro_annual`: Exactly ₹199.00 INR (valid for 365 days).
- **Client User-ID Immunity:** The backend extracts candidate identity exclusively from the verified Firebase session JWT (`request.state.user.uid`), rejecting any spoofed client-supplied user identifiers.

### 2.2 Cashfree Webhook Processing (`/api/cashfree/webhook`)
- **HMAC SHA-256 Verification:** Signatures are cryptographically computed from `x-webhook-timestamp` and raw request body using `CASHFREE_SECRET_KEY`. Any mismatch immediately returns HTTP 401.
- **Persistent Idempotency:** Webhooks check the `payment_transactions` database table. Duplicate webhooks for already-processed orders return HTTP 200 without creating duplicate subscription records or extending entitlements twice.
- **Cross-Currency & Tamper Protection:** Webhook amounts and currencies are strictly validated against the original order record before activating any entitlement.

### 2.3 Verified Automated Test Coverage
All payment flows are validated by automated backend tests in `tests/test_cashfree_persistent_idempotency.py` and `tests/test_phase15_remediation.py`:
- `test_cashfree_pro99_order_activates_subscription_idempotently`: PASSED
- `test_cashfree_pro199_activates_annual_subscription`: PASSED
- `test_cashfree_tampered_amount_fails_in_backend`: PASSED
- `test_duplicate_webhook_does_not_duplicate_entitlement`: PASSED
- `test_concurrent_webhook_requests_idempotency`: PASSED

---

## 3. Resume Processing & ATS Scoring Integration

### 3.1 Document Extraction & Parsing
1. **Extraction Pipeline (`/api/resume/parse`):**
   - Ingests PDF/DOCX via multi-part form data.
   - Extracts raw text stream with structure preservation and OCR fallback.
2. **Semantic Analysis (`/api/parse-resume`):**
   - Transcribes text into a canonical `ResumeData` object (skills, work history, projects, metrics, certifications).
3. **Deterministic 28-Point ATS Diagnostic Engine:**
   - Evaluates resume across 5 mathematical pillars: Content Impact, Formatting & ATS Parseability, Skills Alignment, Executive Readability, and Metric Density.
   - Outputs consistent scores bounded strictly between 0 and 100.

---

## 4. Multi-Tenant Candidate Isolation & Security

- **Row-Level User Separation:** Candidate resume analyses, job applications, and career goals are strictly scoped to `owner_id == user.uid`.
- **Admin Guardrails:** Administrative routes (`/admin/*` and backend `/api/admin/*`) strictly verify administrator email allowlists, rejecting candidate credentials with HTTP 403.
- **Automated Verification:**
  - `test_cross_tenant_candidate_isolation`: PASSED
  - `test_candidate_token_cannot_access_admin_endpoints`: PASSED
  - `test_admin_allowlist_strictness`: PASSED

---

## 5. Integration Summary Matrix

| Integration Domain | Frontend Module | Backend Endpoint | Status |
|:---|:---|:---|:---:|
| **Payments** | `CashfreeCheckoutModal.tsx` | `POST /api/cashfree/create-order` | VERIFIED |
| **Webhooks** | Server Route Handler | `POST /api/cashfree/webhook` | VERIFIED |
| **Resume Text** | `Dropzone.tsx`, `features/layout.tsx` | `POST /api/resume/parse` | VERIFIED |
| **AI Parsing** | `FeaturesLayout`, `ResumeContext` | `POST /api/parse-resume` | VERIFIED |
| **Job Market** | `JobCenter`, `JobExplorer` | `GET /api/jobs/search` | VERIFIED |
| **Authentication** | `FirebaseAuthContext.tsx` | Firebase Auth & JWT Middleware | VERIFIED |
