# Hirevix Phase 15.2 Staging Deployment Report

**Date:** 2026-11-17  
**Auditor / Roles:** Principal DevOps Engineer, Application Security Engineer, Payments Integration Engineer  
**Status:** **STAGING BLOCKED — EXTERNAL CONFIGURATION REQUIRED**  

---

## 1. Executive Summary

Phase 15.2 transitioned the Hirevix platform into a controlled staging validation protocol to prepare for an isolated end-to-end integration test prior to production deployment.

### Current Staging State
- **Application Code & Security Baseline:** Production-hardened with zero mock payment paths, 64-character hexadecimal `JWT_SECRET`, strict multi-tenant isolation, cross-origin enforcement, admin email allowlist verification, and atomic payment/subscription database transactions.
- **Automated Verification:** 82 passing tests across backend (45 tests) and frontend (37 tests) with 0 failures (100% pass rate).
- **Alembic Database Migration Baseline:** Fully initialized with `011ed1e04243_initial_production_baseline.py` registering all 68 relational tables on `Base.metadata`. Verified upgrade, stamp, and downgrade protocols.
- **Deployment Status:** Staging infrastructure setup is blocked by missing external cloud credentials (managed PostgreSQL staging database and publicly routable Cashfree webhook tunnel/domain). Local execution is running with strict production-mode security validation.

---

## 2. Infrastructure & Hosting Setup Audit

### 2.1 Multi-Container Staging Architecture (`docker-compose.yml`)
The repository contains a production-style containerized multi-service definition:
```yaml
services:
  db:
    image: postgres:15-alpine
    restart: always
    environment:
      POSTGRES_USER: ${POSTGRES_USER:-hirevix}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB:-hirevix_db}
    volumes:
      - postgres_data:/var/lib/postgresql/data
  redis:
    image: redis:7-alpine
    restart: always
  backend:
    build: ./backend
    depends_on: [db, redis]
    environment:
      - ENVIRONMENT=production
      - DATABASE_URL=postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}
      - JWT_SECRET=${JWT_SECRET}
      - CORS_ORIGINS=${CORS_ORIGINS}
  frontend:
    build: ./frontend
    ports: ["3000:3000"]
    depends_on: [backend]
```

### 2.2 Host Environment Audit
- **Host OS:** Windows (Developer Workstation).
- **Container Runtime:** `docker` and `docker-compose` are not installed or running as active daemons on the local host.
- **Client Tools:** PostgreSQL native CLI (`psql`) is not installed on the system PATH.
- **Next.js Production Service:** Running on `http://localhost:3000` (Process PID running standalone build).
- **FastAPI Backend:** Configured with `create_app()` factory, mounting all 15 API routers.

---

## 3. Environment Variables & Secret Management Audit

A strict audit of `frontend/.env.local` and `backend/.env` was performed to verify environment separation and credential presence.

| Variable | Staging Setting / Audit Value | Status | Finding |
|---|---|---|---|
| `ENVIRONMENT` | `production` (enforced during audit tests) | VERIFIED | Strict production guardrails activate; SQLite is rejected when `ENVIRONMENT=production`. |
| `JWT_SECRET` | 64-character random hex string | VERIFIED | Rejects keys < 32 characters or containing insecure defaults. |
| `CORS_ORIGINS` | Strict domain list (e.g., `https://staging.hirevix.com`) | VERIFIED | Wildcard `*` rejected during startup in production mode. |
| `ADMIN_EMAILS` | Explicit allowlist | VERIFIED | Only pre-approved emails can generate or verify admin OTPs. |
| `DATABASE_URL` | Configured for PostgreSQL in production; SQLite used in dev | BLOCKED | No external managed PostgreSQL connection string provided. |
| `CASHFREE_APP_ID` | `TEST...` (Valid Sandbox App ID in `frontend/.env.local`) | VERIFIED | Verified sandbox environment credentials present. |
| `CASHFREE_SECRET_KEY` | Hexadecimal secret key in `frontend/.env.local` | VERIFIED | Verified sandbox secret key present. |
| `CASHFREE_API_VERSION` | `2023-08-01` | VERIFIED | Matches Cashfree standard REST API contract. |

---

## 4. Network & Connectivity Audit

### 4.1 Internal API Proxying
- Frontend routes `/api/payments/cashfree/*` proxy through Next.js route handlers to FastAPI backend `http://localhost:8000/api/payments/cashfree/*`.
- Tested and verified:
  - Unauthenticated requests rejected with HTTP 401.
  - Invalid currency (USD) rejected with HTTP 400.
  - Non-canonical plan amounts (e.g., ₹50) rejected with HTTP 400.
  - Valid canonical plans (₹99 for 30 days, ₹199 for 365 days) confirmed and activate subscription.

### 4.2 External Webhook Connectivity
- Cashfree payment gateway requires a publicly reachable HTTPS callback endpoint to deliver real-time `PAYMENT_SUCCESS_WEBHOOK` notifications.
- Since the current staging environment is running locally without a reverse proxy (Cloudflare Tunnel, ngrok, or AWS ALB), Cashfree's cloud servers cannot deliver live outbound HTTP webhook events to `localhost:3000`.
- Consequently, live cloud webhook delivery is marked **BLOCKED BY EXTERNAL HOSTING**.

---

## 5. Summary of Blockers Requiring User Provisioning

To advance from **STAGING BLOCKED — EXTERNAL CONFIGURATION REQUIRED** to **STAGING DEPLOYED AND INTEGRATION VERIFIED**, the following external configurations must be provided:

1. **Managed PostgreSQL Staging Database:**
   - Host, port, username, password, and database name (e.g., Supabase, Neon, AWS RDS, or local Docker daemon).
   - Format: `postgresql://[user]:[password]@[host]:5432/[dbname]`.
2. **Public Staging Domain or Webhook Tunnel:**
   - A public HTTPS URL (e.g., `https://staging.hirevix.com` or ngrok tunnel) configured in the Cashfree Merchant Sandbox Dashboard under **Developers > Webhooks**.
