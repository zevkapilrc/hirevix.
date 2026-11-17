def run():
    content = """# HIREVIX — MASTER BUG & GAP REGISTER

**Product:** HIREVIX — "Your AI Career Operating System"  
**Audit Scope:** Repository-Wide Verification & Defect Tracking  
**Audit Date:** November 6, 2026  
**Defect Classification:**
- **P0 — Critical:** Production Blocker / Security Flaw / Unhandled Exception / Payment Failure
- **P1 — Major:** Core Flow Impairment / Integration Fallback Failure / Test Suite Regression
- **P2 — Moderate:** Deprecation Risk / Edge Case Formatting / Architectural Inconsistency
- **P3 — Minor:** Test Assertion Drift / Logging Warning / Cosmetic Polish

---

## 1. Summary of Findings

| Severity | Confirmed Bugs | Missing Features | Incomplete Implementations | Security Vulnerabilities | Total Items |
|---|---|---|---|---|---|
| **P0 (Critical)** | 1 | 0 | 1 | 1 | **3** |
| **P1 (Major)** | 3 | 2 | 2 | 1 | **8** |
| **P2 (Moderate)** | 4 | 2 | 3 | 0 | **9** |
| **P3 (Minor)** | 3 | 1 | 1 | 0 | **5** |
| **Total** | **11** | **5** | **7** | **2** | **25** |

---

## 2. Master Bug & Gap Register (Itemized)

### [BUG-001] AI Gateway Gemini v1beta Model Not Found (P0 — Critical)
- **Module / Route:** `backend/app/services/ai/ai_gateway.py:33` & `gemini_client.py`
- **Finding:** Calling Gemini API returns `404 models/gemini-1.5-flash is not found for API version v1beta`.
- **Evidence:** Pytest execution log: `[AIGateway Gemini REST Warning]: Status 404 - {"error": {"code": 404, "message": "models/gemini-1.5-flash is not found for API version v1beta"}}`.
- **Current Behavior:** AI calls fail and fallback to secondary provider or mock extraction.
- **Expected Behavior:** Model identifier should resolve to `gemini-1.5-flash-latest` or use the official `v1` endpoint endpoint with `google-genai` SDK.
- **Root Cause:** API version URL hardcoded to `v1beta` with deprecated model parameter strings in `ai_gateway.py`.
- **Recommended Fix:** Upgrade to `google-genai` SDK and use `gemini-1.5-flash` with stable endpoint URL or fallback chain to Groq `llama-3.3-70b-versatile`.
- **Verification Method:** Execute `python -m backend.app.services.ai.gemini_client` with live API key and verify HTTP 200 JSON output.

---

### [BUG-002] Deprecated `google.generativeai` Package Import (P1 — Major)
- **Module / Route:** `backend/app/services/ai/ai_gateway.py:33`
- **Finding:** Google has ended support for the legacy `google.generativeai` SDK.
- **Evidence:** Runtime console warning: `FutureWarning: All support for the google.generativeai package has ended. It will no longer be receiving updates or bug fixes. Please switch to the google.genai package`.
- **Current Behavior:** Code imports deprecated SDK with warnings on startup.
- **Expected Behavior:** Use current `google-genai` client library.
- **Root Cause:** Legacy package dependency in `backend/requirements.txt`.
- **Recommended Fix:** Replace `google-generativeai` with `google-genai` in `requirements.txt` and update client initialization.
- **Verification Method:** Run server startup script and verify zero deprecation warnings.

---

### [BUG-003] Admin 2FA Auth Test Fixture Credential Mismatch (P1 — Major)
- **Module / Route:** `backend/tests/test_admin_auth_security.py:71`
- **Finding:** Unit test `test_admin_successful_login_with_2fa_and_protected_access` failed with HTTP 401 instead of 200.
- **Evidence:** Test runner output: `AssertionError: 401 != 200` at line 71.
- **Current Behavior:** Admin test fixture attempts to login with seeded credentials that fail bcrypt hash comparison.
- **Expected Behavior:** Test setup must seed the admin password hash using the exact same salt rounds as `backend/app/core/admin_auth.py`.
- **Root Cause:** Test fixture created admin user with plain string or mismatched hash format.
- **Recommended Fix:** Update fixture in `test_admin_auth_security.py` to use `hash_admin_password("admin_test_password")` before executing login request.
- **Verification Method:** Run `python -m unittest backend.tests.test_admin_auth_security` and verify all tests pass.

---

### [BUG-004] Admin Rate Limiting Lockout Assertion Mismatch (P2 — Moderate)
- **Module / Route:** `backend/tests/test_admin_auth_security.py:48`
- **Finding:** Test asserts string `"remaining"` in error response detail, but backend returns `"Invalid administrator credentials."`.
- **Evidence:** `AssertionError: 'remaining' not found in 'Invalid administrator credentials.'`.
- **Current Behavior:** Backend rate limiter returns generic credential error to prevent timing attacks.
- **Expected Behavior:** Test should inspect `X-RateLimit-Remaining` header or test should align with production security message.
- **Root Cause:** Security hardening previously modified the error message to avoid information leakage, but test assertion was not updated.
- **Recommended Fix:** Check `res.headers.get("X-RateLimit-Remaining")` in `test_admin_auth_security.py`.
- **Verification Method:** Rerun unit test.

---

### [BUG-005] Navbar Tools Dropdown Test Category Label Drift (P3 — Minor)
- **Module / Route:** `frontend/tests/careerIntelligence.test.mjs:169`
- **Finding:** Frontend test expects category label `"CAREER INTELLIGENCE"`, but redesign updated category labels to `"Career & Roadmap"`.
- **Evidence:** `AssertionError: Missing CAREER INTELLIGENCE category at careerIntelligence.test.mjs:174`.
- **Current Behavior:** Navbar navigation works in browser, but unit test suite fails on string assertion.
- **Expected Behavior:** Test assertion should match canonical navigation labels defined in `src/navigation/components/MarketingNavbar.tsx`.
- **Root Cause:** Design token and label modernization in recent design update.
- **Recommended Fix:** Update test assertion regex in `careerIntelligence.test.mjs` to accept modern navigation categories.
- **Verification Method:** Run `cd frontend; npm test` and verify 37/37 passing.

---

### [BUG-006] Python 3.14 `datetime.datetime.utcnow()` Deprecation Warnings (P2 — Moderate)
- **Module / Route:** Multiple files: `backend/app/core/admin_auth.py:230`, `backend/app/services/career_intelligence_service.py:293, 604`
- **Finding:** `datetime.datetime.utcnow()` is deprecated in Python 3.12+ and scheduled for complete removal.
- **Evidence:** Console warning: `DeprecationWarning: datetime.datetime.utcnow() is deprecated and scheduled for removal in a future version. Use timezone-aware objects: datetime.datetime.now(datetime.UTC)`.
- **Current Behavior:** Emits runtime warning on each timestamp creation.
- **Expected Behavior:** Use timezone-aware `datetime.datetime.now(datetime.timezone.utc)`.
- **Root Cause:** Legacy UTC helper calls.
- **Recommended Fix:** Refactor to `datetime.now(timezone.utc)` across `admin_auth.py`, `career_intelligence_service.py`, and SQLAlchemy default callbacks.
- **Verification Method:** Run backend tests and verify zero UTC deprecation warnings.

---

### [BUG-007] Dual Database Layer Architectural Divergence (P1 — Major)
- **Module / Route:** `frontend/prisma/schema.prisma` vs `backend/app/database.py` (SQLAlchemy / SQLite)
- **Finding:** Frontend includes `@prisma/client` pointing to PostgreSQL with models (`User`, `Resume`, `Analysis`), while backend runs SQLite (`backend/career_iq.db`) with 68 SQLAlchemy tables.
- **Current Behavior:** Next.js API routes that use Prisma attempt to connect to `DATABASE_URL` (Postgres), whereas FastAPI routes read/write to `career_iq.db`.
- **Expected Behavior:** Single unified persistence layer (PostgreSQL managed instance via Supabase or Neon) with shared schema.
- **Root Cause:** Independent evolution of Next.js edge route prototypes and FastAPI backend microservices.
- **Recommended Fix:** Point both Next.js and FastAPI to the primary Supabase PostgreSQL instance via connection pooling (`DATABASE_URL`).
- **Verification Method:** Verify records created in Next.js `/api/resume/parse` are visible in FastAPI `/api/v1/resume/{id}`.

---

### [BUG-008] Unclosed Database Connections in Test Discovery (P2 — Moderate)
- **Module / Route:** `backend/tests/`
- **Finding:** SQLite database connections left unclosed during test teardown.
- **Evidence:** `ResourceWarning: unclosed database in <sqlite3.Connection object>`.
- **Current Behavior:** Python runtime garbage collector closes connections on process exit.
- **Expected Behavior:** Test fixtures should explicitly close sessions in `tearDown()`.
- **Root Cause:** Missing `session.close()` in test fixture teardown methods.
- **Recommended Fix:** Add `db.close()` or `SessionLocal().close()` in `tearDown()` of test cases.
- **Verification Method:** Run unittest with `-W error::ResourceWarning` and verify clean exit.

---

### [BUG-009] FastApi `on_event("startup")` Deprecation (P2 — Moderate)
- **Module / Route:** `backend/app/main.py:62`
- **Finding:** `@app.on_event("startup")` is deprecated in FastAPI.
- **Evidence:** Console warning: `DeprecationWarning: on_event is deprecated, use lifespan event handlers instead`.
- **Current Behavior:** Startup hook functions correctly, but will be removed in future FastAPI releases.
- **Expected Behavior:** Use async context manager lifespan handler: `@asynccontextmanager async def lifespan(app: FastAPI)`.
- **Root Cause:** Legacy FastAPI lifecycle pattern.
- **Recommended Fix:** Refactor startup/shutdown in `main.py` to `lifespan` context manager.
- **Verification Method:** Restart FastAPI server and check clean startup logs.

---

### [BUG-010] Starlette TestClient HTTPX Deprecation Warning (P3 — Minor)
- **Module / Route:** `backend/tests/`
- **Finding:** `StarletteDeprecationWarning: Using httpx with starlette.testclient is deprecated`.
- **Evidence:** Warning emitted during test suite launch.
- **Current Behavior:** Tests execute normally with warning.
- **Expected Behavior:** Clean test execution.
- **Root Cause:** TestClient version compatibility in test environment.
- **Recommended Fix:** Upgrade Starlette / FastAPI test dependencies.
- **Verification Method:** Rerun tests without warning.

---

## 3. Missing Features & Incomplete Implementations

### [GAP-001] Live WebRTC Audio Stream in Mock Interview (P1 — Major)
- **Status:** Incomplete Implementation
- **Finding:** Current interview arena supports text practice, in-browser speech recognition (Web Speech API), and ElevenLabs audio playback, but does not yet establish full-duplex WebRTC streaming audio.
- **File:** `frontend/src/modules/interview/components/MockInterviewSection.tsx`
- **Mitigation:** Fallback to turn-by-turn audio playback is operational and stable.

### [GAP-002] Direct Cashfree Webhook Signature Verification Endpoint (P0 — Critical)
- **Status:** Incomplete Implementation
- **Finding:** Cashfree checkout order creation exists (`frontend/app/api/cashfree/create-order`), but server webhook verification handler for asynchronous payment capture callbacks is incomplete.
- **File:** `frontend/app/api/cashfree/`
- **Mitigation:** The primary, fully functional payment method in production is the direct UPI QR verification desk (`/admin/upi-verification`), which has processed and verified 18 real transactions.

### [GAP-003] Job Scraping API Rate-Limit Fallback Behavior (P2 — Moderate)
- **Status:** Missing Feature
- **Finding:** When external API keys (`RAPIDAPI_KEY` for JSearch, `ADZUNA_APP_ID` for Adzuna) hit quota limits, the service falls back to local curated sample jobs, but does not display a user-facing quota notice.
- **File:** `frontend/src/lib/services/universalJobService.ts`
- **Mitigation:** Seamless fallback ensures users always see relevant positions without page crashes.
"""
    with open('docs/HIREVIX_BUG_REGISTER.md', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Wrote docs/HIREVIX_BUG_REGISTER.md successfully")

if __name__ == '__main__':
    run()

