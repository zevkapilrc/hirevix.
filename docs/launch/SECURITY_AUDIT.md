# HIREVIX — APPLICATION SECURITY & VULNERABILITY AUDIT (PHASE 14)
**Comprehensive Vulnerability Assessment & Threat Model**
**Auditor**: Application Security Engineer & Principal Architect
**Date**: November 2026
**Target Architecture**: Next.js 14 (Frontend) + FastAPI (Backend) + Cashfree / Firebase / Supabase
**Repository**: `CareerIQ-v3`

---

## 1. Executive Summary

A comprehensive application security audit of the Hirevix codebase was conducted to identify vulnerabilities that could lead to financial fraud, unauthorized data access, privilege escalation, credential compromise, or service disruption.

While the frontend presentation layer and responsive CSS are exceptionally robust, **the application exhibits multiple Critical and High severity security vulnerabilities** across payment processing, edge authorization, secret management, and CORS policies.

### Vulnerability Summary Table
| Vulnerability ID | Title | Severity | CVSS 3.1 | Status |
| :--- | :--- | :---: | :---: | :---: |
| **SEC-01** | Hardcoded Payment Test Credentials & Mock Success Bypass | 🚨 **CRITICAL** | **9.8** | ❌ OPEN |
| **SEC-02** | Client-Controlled Order Amount & Missing Webhook Verification | 🚨 **CRITICAL** | **9.1** | ❌ OPEN |
| **SEC-03** | Missing Edge/SSR Authentication & Route Guarding | 🚨 **CRITICAL** | **8.8** | ❌ OPEN |
| **SEC-04** | Insecure Default JWT Secret Fallback | 🚨 **CRITICAL** | **8.6** | ❌ OPEN |
| **SEC-05** | Permissive Wildcard CORS with Allowed Credentials | ⚠️ **HIGH** | **7.5** | ❌ OPEN |
| **SEC-06** | Hardcoded Supabase Project URL & Publishable Key | ⚠️ **HIGH** | **7.2** | ❌ OPEN |
| **SEC-07** | Hardcoded Admin Fallback Email Addresses | ⚠️ **HIGH** | **7.1** | ❌ OPEN |
| **SEC-08** | Plaintext OTP Leakage to Standard Output | ⚠️ **HIGH** | **7.0** | ❌ OPEN |
| **SEC-09** | Missing HSTS and Content-Security-Policy (CSP) Headers | 🟡 **MEDIUM** | **5.4** | ❌ OPEN |
| **SEC-10** | Unrestricted Local File Writes in Admin QR Upload | 🟡 **MEDIUM** | **5.3** | ❌ OPEN |
| **SEC-11** | Non-Distributed In-Memory Rate Limiter | 🟡 **MEDIUM** | **5.0** | ❌ OPEN |
| **SEC-12** | TruffleHog Secret Scanner `continue-on-error: true` in CI | 🔵 **LOW** | **3.8** | ❌ OPEN |

---

## 2. In-Depth Vulnerability Analysis

---

### SEC-01: Hardcoded Payment Test Credentials & Mock Success Bypass
- **Severity**: 🚨 **CRITICAL** (CVSS: 9.8 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`)
- **Location**: `frontend/app/api/cashfree/create-order/route.ts` (lines 14–17 and lines 112–119)
- **Description**:
  The Cashfree order creation route contains hardcoded sandbox API keys as fallback values when environment variables are unset:
  ```typescript
  const appId = process.env.CASHFREE_APP_ID || "TEST111393491d14bebe2411d247c9c394393111";
  const secretKey = process.env.CASHFREE_SECRET_KEY || "cfsk_ma_test_d39d2ceb354e3702a6d41695d17da2fd_211dc1ad";
  ```
  Furthermore, the `catch` block catches any Cashfree API error and returns a simulated successful checkout session:
  ```typescript
  catch (error: any) {
    console.error("Cashfree order creation failed, falling back to mock payment:", error);
    return NextResponse.json({
      paymentSessionId: `mock_session_${Date.now()}`,
      orderId,
      paymentUrl: `/pricing?payment=success&order_id=${orderId}&mock=true`,
    });
  }
  ```
- **Exploitation / Proof-of-Concept**:
  An attacker can trigger an invalid Cashfree request or block outgoing traffic to `sandbox.cashfree.com`. The API immediately returns a URL that redirects the user's browser to `/pricing?payment=success&order_id=...&mock=true`, enabling malicious users to claim paid Pro entitlements for free.
- **Remediation**:
  1. Remove all hardcoded credentials immediately. Throw a strict `500 Internal Server Error` if `CASHFREE_APP_ID` or `CASHFREE_SECRET_KEY` is not configured.
  2. Completely remove the mock fallback redirect in production builds. If payment initialization fails, return an unambiguous error response (`{ error: "Payment gateway unavailable" }`).

---

### SEC-02: Client-Controlled Order Amount & Missing Webhook Verification
- **Severity**: 🚨 **CRITICAL** (CVSS: 9.1 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:H`)
- **Location**: `frontend/app/api/cashfree/create-order/route.ts` (lines 45–75)
- **Description**:
  1. The API extracts `orderAmount` directly from the untrusted incoming client request payload:
     ```typescript
     const { orderAmount, customerId, customerPhone, customerEmail, planName } = await req.json();
     ```
     No server-side verification ensures that `orderAmount` matches the canonical price of the requested plan (₹99 for 30-day Pro or ₹199 for Semester Pro).
  2. The endpoint registers `customer_notify_url: "https://hirevix.com/api/cashfree/webhook"`, but the webhook handler file `frontend/app/api/cashfree/webhook/route.ts` does not exist on disk.
- **Exploitation / Proof-of-Concept**:
  An attacker sends an HTTP POST:
  ```json
  POST /api/cashfree/create-order
  {
    "orderAmount": 1.00,
    "planName": "PRO_199",
    "customerId": "attacker_123"
  }
  ```
  The endpoint creates a valid Cashfree order for ₹1.00 instead of ₹199.00.
- **Remediation**:
  1. Discard client-submitted amounts. Accept only a validated `planId` (`PRO_99` | `PRO_199`) and look up the authoritative price from `backend/app/core/plans.py` / database.
  2. Implement a dedicated webhook endpoint `frontend/app/api/cashfree/webhook/route.ts` that validates Cashfree cryptographic signatures (`x-webhook-signature`) using HMAC-SHA256 before upgrading any subscription.

---

### SEC-03: Missing Edge/SSR Authentication & Route Guarding
- **Severity**: 🚨 **CRITICAL** (CVSS: 8.8 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N`)
- **Location**: `frontend/src/middleware.ts`
- **Description**:
  Next.js middleware currently acts as a no-op pass-through:
  ```typescript
  export function middleware(request: NextRequest) {
    return NextResponse.next();
  }
  ```
  There is zero edge or server-side authorization enforcement. Routes such as `/admin/*`, `/dashboard`, `/profile`, `/settings`, and `/billing` are served as valid HTTP 200 responses to unauthenticated visitors. Protection is delegated entirely to client-side React hooks (`useAuth()` in `useEffect`), causing:
  - Information leakage if any server-rendered components render candidate data.
  - Flash of unauthenticated content (FOUC).
  - Search engine crawlers indexing private routes.
- **Remediation**:
  Implement authoritative token/cookie verification in `frontend/src/middleware.ts`:
  - Intercept requests matching `/admin/:path*`, `/dashboard/:path*`, `/settings/:path*`, `/billing/:path*`.
  - Check for a valid `hirevix_session` or `firebase_token` cookie.
  - Redirect unauthenticated requests to `/login?returnUrl=...`.

---

### SEC-04: Insecure Default JWT Secret Fallback
- **Severity**: 🚨 **CRITICAL** (CVSS: 8.6 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N`)
- **Location**: `backend/app/config.py` (lines 35–45)
- **Description**:
  The backend settings class provides a static fallback for `jwt_secret`:
  ```python
  jwt_secret: str = "changeme-in-production-use-long-random-string"
  ```
  If an operator launches the backend container without explicitly supplying `JWT_SECRET` via environment variables, the system silently boots using this publicly known passphrase.
- **Exploitation / Proof-of-Concept**:
  An attacker can sign arbitrary JWT tokens with payload `{"sub": "admin@hirevix.com", "role": "super_admin"}` using HMAC-SHA256 and key `"changeme-in-production-use-long-random-string"`. The backend will accept the forged token as valid.
- **Remediation**:
  In `backend/app/config.py`, raise a fatal configuration exception on startup if `ENVIRONMENT == "production"` and `jwt_secret` is either unset, empty, or equals `"changeme-in-production-use-long-random-string"`.

---

### SEC-05: Permissive Wildcard CORS with Allowed Credentials
- **Severity**: ⚠️ **HIGH** (CVSS: 7.5 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N`)
- **Location**: `backend/app/main.py` (lines 50–65)
- **Description**:
  The FastAPI backend configures CORS as:
  ```python
  origins = ["*"] if not settings.cors_origins else [o.strip() for o in settings.cors_origins.split(",") if o.strip()]
  app.add_middleware(
      CORSMiddleware,
      allow_origins=origins,
      allow_credentials=True,
      allow_methods=["*"],
      allow_headers=["*"],
  )
  ```
  When `CORS_ORIGINS` is unset, `origins` defaults to `["*"]`.
- **Exploitation / Proof-of-Concept**:
  A malicious third-party website visited by an authenticated candidate can make cross-origin requests with credentials to the Hirevix API to steal resumes or career profile data.
- **Remediation**:
  Remove `["*"]` default. Require an explicit whitelist of origins in production (e.g. `https://hirevix.com`, `https://app.hirevix.com`).

---

### SEC-06: Hardcoded Supabase Project URL & Key in Orphaned Utility
- **Severity**: ⚠️ **HIGH** (CVSS: 7.2 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N`)
- **Location**: `frontend/utils/supabase.ts` (lines 3–13)
- **Description**:
  The file `frontend/utils/supabase.ts` contains hardcoded production Supabase project details:
  ```typescript
  const supabaseUrl = ... || 'https://sdpmjavvyjzgepzdkdbp.supabase.co';
  const supabaseKey = ... || 'sb_publishable_H72tjwjrXrOH4UOzKndalQ_SAA069Q4';
  ```
  Although not imported in the current App Router pages, this file is committed in the repository and exposed to any build tooling or future imports.
- **Remediation**:
  Delete `frontend/utils/supabase.ts` or replace hardcoded fallbacks with strict environment variable reads (`process.env.NEXT_PUBLIC_SUPABASE_URL`).

---

### SEC-07: Hardcoded Fallback Admin Email Addresses
- **Severity**: ⚠️ **HIGH** (CVSS: 7.1 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N`)
- **Location**: `backend/app/core/admin_auth.py` (lines 20–25)
- **Description**:
  ```python
  FALLBACK_ADMIN_EMAILS = [
      "zevkapilrc@gmail.com",
      "admin@hirevix.com",
      "admin@hirevix.ai",
      "zevkapil@gmail.com",
  ]
  ```
  If `ADMIN_EMAILS` is not supplied in the environment, the system grants administrative access to these hardcoded personal email addresses.
- **Remediation**:
  Store admin email allowlists solely in the environment (`ADMIN_EMAIL_ALLOWLIST`) or in an authoritative database table with MFA.

---

### SEC-08: Plaintext OTP Leakage to Standard Output
- **Severity**: ⚠️ **HIGH** (CVSS: 7.0 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N`)
- **Location**: `backend/app/routes/auth.py` / `backend/app/config.py`
- **Description**:
  When SMTP or Twilio SMS credentials are not configured, the backend logs generated candidate OTP codes directly to standard output / console logs:
  ```python
  print(f"[OTP DEV FALLBACK] OTP for {destination}: {otp_code}")
  ```
  In shared container environments or log aggregator pipelines (Datadog, CloudWatch, Papertrail), unencrypted OTP codes will be indexed and viewable by unauthorized personnel.
- **Remediation**:
  Disable OTP console logging entirely in production mode (`ENVIRONMENT == "production"`). Fail gracefully with an error if email/SMS delivery channels are unavailable.

---

### SEC-09: Missing HSTS and Content-Security-Policy (CSP) Headers
- **Severity**: 🟡 **MEDIUM** (CVSS: 5.4 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:N`)
- **Location**: `backend/app/core/middleware.py` (lines 35–60)
- **Description**:
  The `SecurityHeadersMiddleware` injects `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`, but lacks:
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (HSTS)
  - `Content-Security-Policy` (CSP)
- **Remediation**:
  Inject HSTS and CSP headers in both Next.js `next.config.js` and FastAPI `SecurityHeadersMiddleware`.

---

### SEC-10: Unrestricted Local File Writes in Admin QR Upload
- **Severity**: 🟡 **MEDIUM** (CVSS: 5.3 - `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:N/I:H/A:N`)
- **Location**: `backend/app/routes/admin.py` (line 544)
- **Description**:
  The QR upload endpoint verifies the file extension via `os.path.splitext(filename)[1].lower()`, but does not inspect file magic bytes (MIME sniffing) or re-encode images via Pillow. It also writes files directly to the local filesystem (`frontend/public/images`).
- **Remediation**:
  1. Verify image magic bytes (PNG `\x89PNG\r\n\x1a\n`, JPEG `\xff\xd8\xff`).
  2. Upload assets to S3/Cloudinary object storage instead of writing to local disk.

---

### SEC-11: Non-Distributed In-Memory Rate Limiter
- **Severity**: 🟡 **MEDIUM** (CVSS: 5.0 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L`)
- **Location**: `backend/app/core/middleware.py` (RateLimiter)
- **Description**:
  Rate limiting uses an in-memory dictionary. In a multi-worker ASGI setup (e.g. `uvicorn --workers 4`) or multi-instance container cluster, rate limits are not shared across processes. An attacker can distribute requests across workers to bypass rate limits.
- **Remediation**:
  Adopt Redis-backed rate limiting using `redis-py` or an API gateway / Cloudflare Rate Limiting rule.

---

### SEC-12: TruffleHog Secret Scanner `continue-on-error: true` in CI
- **Severity**: 🔵 **LOW** (CVSS: 3.8 - `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N`)
- **Location**: `.github/workflows/ci.yml` (line 95)
- **Description**:
  The TruffleHog secret scanning step in the GitHub Actions workflow includes `continue-on-error: true`. If a developer commits an active API key or secret in a pull request, the CI pipeline will continue to pass.
- **Remediation**:
  Remove `continue-on-error: true` to make secret detection a hard build blocker.

---

## 3. Threat Model Summary (STRIDE Matrix)

| STRIDE Category | Threat Scenario | Current Defense | Risk Level |
| :--- | :--- | :--- | :---: |
| **Spoofing** | Attacker forges JWT using default secret | Default secret enabled | 🚨 **CRITICAL** |
| **Tampering** | Attacker alters Cashfree `orderAmount` | No server verification | 🚨 **CRITICAL** |
| **Repudiation** | Failed payment claimed as paid via mock URL | Mock success redirect exists | 🚨 **CRITICAL** |
| **Information Disclosure** | Crawlers index admin/dashboard routes | Missing robots.txt/middleware | ⚠️ **HIGH** |
| **Denial of Service** | Concurrent SQLite writes lock DB file | SQLite file locking | ⚠️ **HIGH** |
| **Elevation of Privilege** | Unauthenticated user opens `/admin/*` directly | Empty middleware pass-through | 🚨 **CRITICAL** |

---

## 4. Verification & Remediation Sign-Off
No production traffic or live payment webhooks should be connected until **SEC-01, SEC-02, SEC-03, and SEC-04** have been remediated and verified through automated security regression tests.

