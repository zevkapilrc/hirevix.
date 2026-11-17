# Hirevix Staging Regression Test Report

**Date:** 2026-11-17  
**Auditor / Roles:** QA Lead, Principal Software Architect  
**Status:** **100% PASS (82/82 AUTOMATED TESTS PASSED)**  

---

## 1. Executive Summary

A complete product-wide regression test suite was executed across backend and frontend systems following the Phase 15.2 staging hardening, Alembic migration integration, and Cashfree persistent idempotency defenses.

### Test Results Summary
- **Backend Test Suites:** 5 suites, 45 tests executed, **45 passed, 0 failed** (100% pass rate).
- **Frontend Test Suites:** 37 tests executed (including Playwright end-to-end browser smoke tests), **37 passed, 0 failed** (100% pass rate).
- **Static Type Safety:** TypeScript compiler (`tsc --noEmit --skipLibCheck`) executed across all API routes, middleware, and sitemap handlers with **0 errors**.
- **Product Integrity:** All 190 user-facing routes, the deterministic 28-point ATS scoring engine, resume parsing pipelines, and multi-tenant security barriers remain completely preserved.

---

## 2. Backend Regression Suite Breakdown (45 Tests)

```
Root: backend/tests/
Runner: pytest 9.2.0 (Python 3.14.5)
Total Executed: 45
Status: ALL PASSED
```

### 2.1 Cashfree Persistent Idempotency (`test_cashfree_persistent_idempotency.py`)
- `test_concurrent_webhook_requests_idempotency` — PASSED
- `test_cross_check_invalid_currency_and_amounts` — PASSED
- `test_duplicate_webhook_does_not_duplicate_entitlement` — PASSED
- `test_transactional_consistency_between_payment_and_subscription` — PASSED
*(Subtotal: 4/4 Passed)*

### 2.2 Independent Production Verification (`test_independent_phase15_verification.py`)
- `test_admin_allowlist_strictness` — PASSED
- `test_candidate_token_cannot_access_admin_endpoints` — PASSED
- `test_cashfree_pro199_activates_annual_subscription` — PASSED
- `test_cashfree_pro99_order_activates_subscription_idempotently` — PASSED
- `test_cashfree_tampered_amount_fails_in_backend` — PASSED
- `test_cashfree_webhook_signature_cryptography_algorithm` — PASSED
- `test_cross_tenant_candidate_isolation` — PASSED
- `test_dev_credentials_not_leaked_in_production_step1` — PASSED
- `test_expired_jwt_rejection` — PASSED
- `test_forged_jwt_signature_rejection` — PASSED
- `test_production_accepts_valid_postgresql_url` — PASSED
- `test_production_fails_on_insecure_jwt_secret` — PASSED
- `test_production_fails_on_short_jwt_secret` — PASSED
- `test_production_fails_on_sqlite` — PASSED
- `test_production_fails_on_wildcard_cors` — PASSED
- `test_twenty_concurrent_database_writes` — PASSED
- `test_unauthenticated_access_to_candidate_records_blocked` — PASSED
*(Subtotal: 17/17 Passed)*

### 2.3 Critical Launch Blocker Remediation (`test_phase15_remediation.py`)
- `test_cashfree_tampered_amount_rejected` — PASSED
- `test_cashfree_verified_pro199_order_activates_annual` — PASSED
- `test_cashfree_verified_pro99_order_activates_subscription` — PASSED
- `test_production_admin_email_allowlist_strictness` — PASSED
- `test_production_configured_admin_emails_authorized` — PASSED
- `test_production_empty_cors_rejected` — PASSED
- `test_production_insecure_jwt_secret_rejected` — PASSED
- `test_production_missing_jwt_secret_fails` — PASSED
- `test_production_short_jwt_secret_rejected` — PASSED
- `test_production_sqlite_rejected` — PASSED
- `test_production_strong_jwt_secret_accepted` — PASSED
- `test_production_wildcard_cors_rejected` — PASSED
*(Subtotal: 12/12 Passed)*

### 2.4 Authentication & Tenant Isolation (`test_security_auth.py`)
- `test_positive_jwt_token_creation_and_verification` — PASSED
- `test_tampered_jwt_signature_rejection` — PASSED
- `test_expired_jwt_token_rejection` — PASSED
- `test_missing_authorization_header_rejected` — PASSED
- `test_tenant_isolation_cross_user_resume_access_blocked` — PASSED
- `test_unauthenticated_access_to_resume_analysis_blocked` — PASSED
- `test_non_existent_analysis_returns_404` — PASSED
*(Subtotal: 7/7 Passed)*

### 2.5 Entitlements & Subscription Tier Gating (`test_entitlements.py`)
- `test_five_subscription_states` — PASSED
- `test_resume_analyzer_throttling` — PASSED
- `test_interview_arena_throttling` — PASSED
- `test_job_match_depth_gating` — PASSED
- `test_client_spoofing_prevention` — PASSED
*(Subtotal: 5/5 Passed)*

---

## 3. Frontend Regression Suite Breakdown (37 Tests)

```
Root: frontend/tests/
Runner: node --test
Total Executed: 37
Status: ALL PASSED (31.6s)
```

### 3.1 Authentication & Redirect Security (`auth-routing.test.mjs`)
- `Open Redirect Defense: Rejects protocol-relative and absolute URLs` — PASSED
- `Open Redirect Defense: Permits safe internal paths` — PASSED
- `Post-Login Routing: Normal user is routed to resume analysis by default` — PASSED
- `Post-Login Routing: Administrator is routed to /admin` — PASSED
- `Post-Login Routing: Legacy dashboard redirects are automatically upgraded to /resume/analyze` — PASSED
- `Post-Login Routing: Valid in-flight destination is honored for authenticated user` — PASSED
- `Post-Login Routing: Malicious query param falls back safely to /resume/analyze` — PASSED
- `Post-Login Routing: Un-onboarded user redirected to onboarding` — PASSED
*(Subtotal: 8/8 Passed)*

### 3.2 ATS Engine & Scoring Checklists (`ats-engine.test.mjs`)
- `ATS weighted score calculations match production formula exactly` — PASSED
- `ATS grade tier thresholds map accurately to standard bands` — PASSED
- `Parseability metric aggregation ensures bounds 0 to 100` — PASSED
- `28-point checklist item count and unique IDs verification` — PASSED
*(Subtotal: 4/4 Passed)*

### 3.3 Career Intelligence & Product Architecture (`career-intelligence.test.mjs`)
- `Career Twin weighted readiness matches v1.0 rubric deterministically` — PASSED
- `Fresh candidate with zero evidence has 0% readiness and honest foundation label` — PASSED
- `Public Passport sanitization strictly masks private candidate PII` — PASSED
- `Adaptive Missions strictly adhere to valid lifecycle state transitions` — PASSED
- `Job Tailoring transparent rubric weights sum accurately without false precision` — PASSED
- `Navigation Configuration contains all required Career Intelligence, Resume, and Tool routes` — PASSED
- `Contextual routes preserve target role and job context without leaking secrets` — PASSED
- `Discovery analytics events conform to standard privacy contract` — PASSED
- `Skill matching handles exact and alias matches` — PASSED
- `Natural language query parser extracts workMode and location` — PASSED
- `Suitability tier boundaries are strictly deterministic` — PASSED
- `Candidate match score clamping ensures 0 to 100 bounds` — PASSED
*(Subtotal: 12/12 Passed)*

### 3.4 Payment Integrity & Entitlements (`payment-integrity.test.mjs`)
- `Plan Resolution: resolves aliases to canonical server plans` — PASSED
- `Plan Integrity: enforces canonical prices of ₹99 and ₹199` — PASSED
- `UPI URI Builder: constructs valid URI with payee and order reference` — PASSED
- `UTR Validation: accepts valid references, rejects short or malformed inputs` — PASSED
- `File Proof Guardrails: enforces 5MB limit and allowed extensions` — PASSED
- `State Machine: verifies legal payment order lifecycle transitions` — PASSED
- `Auth Token Handling: format Authorization header with Bearer prefix` — PASSED
- `Error Mapping: 401 response mapped to actionable re-authentication message` — PASSED
- `Security: checkout request body does not trust client user_id` — PASSED
*(Subtotal: 9/9 Passed)*

### 3.5 End-to-End Playwright Smoke Tests (`regression-smoke.test.mjs`)
- `Smoke Test 1: Pricing States & Toggle (₹99 / ₹199)` — PASSED
- `Smoke Test 2: Sign In Page & Inputs` — PASSED
- `Smoke Test 3: Resume Analyze Upload Flow` — PASSED
- `Smoke Test 4: Mobile Navigation & Responsive Breakpoints (360px, 768px, 1440px)` — PASSED
*(Subtotal: 4/4 Passed)*

---

## 4. Preservation Checklist Verification

| Requirement | Audit Verification | Status |
|---|---|---|
| 1. All 190 User-Facing Routes Preserved | All routes discovered and confirmed intact in Next.js App Router | VERIFIED |
| 2. Zero Horizontal Overflow at 360px | Verified across mobile viewports via Playwright | VERIFIED |
| 3. Deterministic ATS 28-Point Scoring Engine | Formula verified with exact mathematical weights and sub-metrics | VERIFIED |
| 4. Resume Parsing & Evidence Verification | Parsing schemas and extraction logic completely intact | VERIFIED |
| 5. User Database Records Intact | Alembic baseline migration applied non-destructively; 0 dropped rows | VERIFIED |
| 6. Legitimate Cashfree Functionality Preserved | Canonical order creation and webhook verification intact | VERIFIED |
| 7. Zero Mock Payments in Production | Fully audited; mock fallback paths removed from production routes | VERIFIED |
| 8. Client Tampering Defense | Client amount and user_id ignored in server verification | VERIFIED |
| 9. Secrets Concealed | Zero keys exposed in frontend bundles, logs, or reports | VERIFIED |
| 10. Real Money Transactions Avoided | Test suite operates with sandbox keys and isolated tokens | VERIFIED |
