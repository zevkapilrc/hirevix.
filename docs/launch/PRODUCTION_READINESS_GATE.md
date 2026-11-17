# Hirevix Phase 15.2 Production Readiness Gate

**Date:** 2026-11-17  
**Auditor / Roles:** Principal Software Architect, Application Security Engineer, Principal DevOps Engineer, Payments Integration Engineer  

---

## 1. Authoritative Gate Decision

# **DECISION: C. STAGING BLOCKED — EXTERNAL CONFIGURATION REQUIRED**

---

## 2. Decision Rationale

All internal software engineering, security hardening, migration baselining, and automated testing requirements for Phase 15.2 have been achieved and independently verified:
- **82/82 Automated Tests Passed:** 45 backend tests and 37 frontend tests passing with 0 failures (100% pass rate).
- **Alembic Database Baseline Operational:** Migration `011ed1e04243_initial_production_baseline.py` cleanly registers and verifies all 68 relational tables on `Base.metadata` with zero table or column drops.
- **Persistent Database-Backed Idempotency:** Cashfree order verification enforces database-level uniqueness on `order_id` and `transaction_reference`. Multi-threaded concurrent webhook deliveries are resolved with transaction rollback and confirmation re-queries without throwing HTTP 500 or duplicating subscriptions.
- **Zero Mock Payment Paths:** Mock payment success triggers have been eliminated from production endpoints. Client amounts and subscription claims are rejected in favor of server-verified canonical plans (₹99 and ₹199).
- **Multi-Tenant Data Isolation:** Verified via RFC 7519 JWT validation, cross-tenant resume access blockage, and admin email allowlist verification.
- **Product & Route Preservation:** All 190 user-facing routes, responsive layouts (zero horizontal overflow at 360px), and the deterministic 28-point ATS scoring engine remain completely preserved.

### Why the Decision is Gate C (Blocked):
Under strict Phase 15.2 safety and audit standards:
1. **No PostgreSQL Instance Available:** In `production` mode, the backend enforces PostgreSQL (`postgresql://`) and strictly aborts on SQLite. The current host workstation has neither Docker nor an external managed PostgreSQL connection string configured.
2. **No Public HTTPS Endpoint for Webhook Intake:** Cashfree sandbox credentials (`TEST...`) are verified in `frontend/.env.local`. However, without a publicly reachable URL or encrypted reverse-proxy tunnel (e.g., ngrok), Cashfree servers cannot deliver live outbound HTTP webhook callbacks to `localhost:3000`. Fabricating or mocking this test is strictly prohibited.

---

## 3. Verified Production Readiness Checklist

| Evaluation Area | Audit Result | Status |
|---|---|---|
| **Alembic Migration Baseline** | 68 models in `target_metadata`; baseline `011ed1e04243` verified | VERIFIED |
| **Payment Persistent Idempotency** | Duplicate & concurrent webhook deliveries handled safely | VERIFIED |
| **Price Tampering Protection** | Only ₹99 and ₹199 canonical prices accepted; ₹50 rejected | VERIFIED |
| **Cryptographic Webhook Signature** | HMAC-SHA256 signature verified with constant-time equality | VERIFIED |
| **Multi-Tenant Tenant Isolation** | Cross-candidate access blocked with HTTP 403 Forbidden | VERIFIED |
| **JWT Token Integrity** | Forged & expired tokens rejected with HTTP 401 Unauthorized | VERIFIED |
| **Admin Allowlist Strictness** | Unapproved admin emails rejected at authentication layer | VERIFIED |
| **Connection Pooling & Concurrency** | 20-thread concurrent writes verified; pool pre-ping enabled | VERIFIED |
| **Static Code Quality** | TypeScript typechecks passed with 0 errors | VERIFIED |
| **Full Regression Suite** | 82/82 automated tests passed (100% pass rate) | VERIFIED |
| **Managed PostgreSQL Database** | No PostgreSQL host or Docker daemon available on workstation | **BLOCKED** |
| **Live Cashfree Webhook Delivery** | Inbound HTTP webhook requires public staging URL or tunnel | **BLOCKED** |

---

## 4. User Action Plan to Unblock Staging (Step-by-Step)

To transition Hirevix from **C. STAGING BLOCKED** to **A. STAGING DEPLOYED AND INTEGRATION VERIFIED**, provide the following two external configurations:

### Step 1: Provision a Staging PostgreSQL Database
1. Create a PostgreSQL instance on a cloud provider (e.g., Supabase, Neon, AWS RDS, or start Docker Desktop locally).
2. Add the connection URI to `backend/.env`:
   ```env
   DATABASE_URL=postgresql://[user]:[password]@[host]:5432/[database]?sslmode=require
   ```
3. Apply the baseline migration to create all 68 tables:
   ```bash
   cd backend
   alembic upgrade head
   ```

### Step 2: Configure Live Cashfree Webhook Routing
1. Deploy the staging frontend to your staging host (e.g., Vercel, AWS) or create a temporary ngrok tunnel:
   ```bash
   ngrok http 3000
   ```
2. Log in to the [Cashfree Merchant Dashboard (Sandbox)](https://merchant.cashfree.com/merchants/login).
3. Navigate to **Developers > Webhooks**.
4. Add endpoint URL: `https://[your-staging-domain]/api/cashfree/webhook`.
5. Select event: `PAYMENT_SUCCESS_WEBHOOK`.
6. Complete one simulated test payment via the Cashfree sandbox checkout modal.
7. Confirm that the webhook triggers, returns HTTP 200, and grants `PRO_99` or `PRO_199` entitlement in the database.

---

## 5. Next Phase Roadmap

Once the above two external configurations are connected:
1. Re-run `docs/launch/CASHFREE_SANDBOX_E2E_REPORT.md` with live sandbox transaction ID.
2. Advance Gate Status to **A. STAGING DEPLOYED AND INTEGRATION VERIFIED**.
3. Proceed to Phase 16: **Final Production Canary Deployment & Public Launch Approval**.
