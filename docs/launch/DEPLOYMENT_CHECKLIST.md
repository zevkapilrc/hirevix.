# HIREVIX — PRODUCTION DEPLOYMENT & GO-LIVE RUNBOOK (PHASE 14)
**Comprehensive Multi-Cloud Deployment Guide & Pre-Flight Checklist**
**Target Architecture**: Next.js 14 App Router + FastAPI (Python 3.11) + PostgreSQL + Redis
**Repository**: `CareerIQ-v3`

---

## 1. Overview & Pre-Conditions

This runbook specifies the step-by-step procedures required to safely take Hirevix from local development to a secure, resilient, high-availability production deployment.

> [!CAUTION]
> **GATE REQUIREMENT**: Under no circumstances should live traffic or payment gateways be connected until all **Critical Blockers (SEC-01 through SEC-04)** documented in `docs/launch/LAUNCH_BLOCKERS.md` have been resolved and merged.

---

## 2. Infrastructure Topology

```
                     ┌───────────────────────────────────┐
                     │          Cloudflare CDN /         │
                     │          WAF & DNS (hirevix.com)  │
                     └─────────────────┬─────────────────┘
                                       │
                ┌──────────────────────┴──────────────────────┐
                ▼                                             ▼
  ┌───────────────────────────┐                 ┌───────────────────────────┐
  │   Frontend Application    │                 │    Backend API Cluster    │
  │   (Vercel / Cloudflare)   │                 │    (AWS ECS / Railway)    │
  │   Next.js 14 App Router   │                 │    FastAPI + Uvicorn      │
  └─────────────┬─────────────┘                 └─────────────┬─────────────┘
                │                                             │
                │        ┌────────────────────────────┐       │
                ├───────►│  Firebase Auth / Supabase  │◄──────┤
                │        └────────────────────────────┘       │
                │                                             │
                │        ┌────────────────────────────┐       │
                └───────►│  PostgreSQL Database (RDS) │◄──────┘
                         └─────────────┬──────────────┘
                                       │
                         ┌─────────────┴──────────────┐
                         │    Redis (Upstash / Elasti)│
                         │    Distributed Rate Limits │
                         └────────────────────────────┘
```

---

## 3. Environment Variable Specification

### 3.1 Frontend (`frontend/.env.production`)

```bash
# ── APPLICATION & BASE URLS ──
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://hirevix.com
NEXT_PUBLIC_API_URL=https://api.hirevix.com

# ── FIREBASE PRODUCTION CREDENTIALS ──
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=hirevix-prod.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=hirevix-prod
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=hirevix-prod.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456

# ── SUPABASE CREDENTIALS (IF SSR AUTH ENABLED) ──
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...

# ── CASHFREE PAYMENT GATEWAY (SERVER-SIDE) ──
CASHFREE_APP_ID=<your-production-app-id>
CASHFREE_SECRET_KEY=<your-production-secret-key>
CASHFREE_ENV=PRODUCTION
CASHFREE_WEBHOOK_SECRET=<your-webhook-verification-secret>

# ── AI ENGINE API KEYS (SERVER-SIDE NEXT.JS ROUTE HANDLERS) ──
GEMINI_API_KEY=<your-production-gemini-key>
GEMINI_MODEL=gemini-1.5-flash
GROQ_API_KEY=<your-production-groq-key>
RESEND_API_KEY=<your-production-resend-key>
```

### 3.2 Backend (`backend/.env.production`)

```bash
# ── APPLICATION ──
ENVIRONMENT=production
APP_NAME=Hirevix AI Career OS
APP_VERSION=3.0.0

# ── SECURITY SECRETS ──
# Generate with: openssl rand -hex 32
JWT_SECRET=<64-character-hex-random-string>
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# ── DATABASE (POSTGRESQL ONLY) ──
DATABASE_URL=postgresql://hirevix_admin:<secure_password>@db.hirevix.com:5432/hirevix_prod

# ── CORS ORIGINS (STRICT PRODUCTION WHITELIST) ──
CORS_ORIGINS=https://hirevix.com,https://app.hirevix.com,https://admin.hirevix.com

# ── REDIS DISTRIBUTED CACHE & RATE LIMITS ──
REDIS_URL=rediss://default:<password>@<cluster>.upstash.io:6379

# ── MULTI-AI RESUME INTELLIGENCE ENGINE ──
GEMINI_API_KEY=<production_gemini_key>
GEMINI_MODEL=gemini-1.5-flash
GROQ_API_KEY=<production_groq_key>
AI_PRIMARY_PROVIDER=gemini
AI_FALLBACK_ENABLED=true
MAX_RESUME_SIZE_MB=15

# ── EMAIL (TRANSACTIONAL EMAILS & OTP) ──
SMTP_HOST=smtp.resend.com
SMTP_PORT=587
SMTP_USER=resend
SMTP_PASSWORD=<resend_api_key>
SMTP_FROM=security@hirevix.com

# ── CASHFREE BACKEND VERIFICATION ──
CASHFREE_APP_ID=<production_app_id>
CASHFREE_SECRET_KEY=<production_secret_key>
CASHFREE_ENV=production

# ── ADMIN AUTHORIZATION ──
ADMIN_EMAIL_ALLOWLIST=admin@hirevix.com,founder@hirevix.com
```

---

## 4. Database Setup & Migration Runbook

1. **Provision PostgreSQL Database**:
   - Provision a PostgreSQL 15+ database instance (Supabase, AWS RDS Aurora, or Neon).
   - Ensure SSL mode is enforced: `sslmode=require`.
2. **Execute Initial Schema Creation**:
   - Run the table creation script or Alembic migration against the target database:
     ```bash
     cd backend
     python -c "from app.database import init_db; init_db()"
     ```
3. **Verify Seed Rows**:
   - Verify that default plan definitions (`PRO_99` and `PRO_199`) and initial `payment_config` rows are successfully inserted:
     ```sql
     SELECT plan_id, name, amount_inr FROM payment_config;
     ```
4. **Automated Backup Strategy**:
   - Enable automated point-in-time recovery (PITR) with a minimum 7-day retention window.
   - Schedule daily offsite snapshot dumps to S3 / Google Cloud Storage.

---

## 5. Third-Party Integrations Setup

### 5.1 Cashfree Production Gateway
1. Complete business KYC verification on [Cashfree Merchant Dashboard](https://merchant.cashfree.com).
2. Generate Production API Keys (`appId` and `secretKey`).
3. Set Webhook Endpoint URL to:
   `https://hirevix.com/api/cashfree/webhook`
4. Subscribe to the following events:
   - `ORDER.PAID`
   - `PAYMENT.FAILED`
   - `REFUND.PROCESSED`
5. Copy the Webhook Verification Secret into `CASHFREE_WEBHOOK_SECRET`.

### 5.2 Firebase Authentication
1. On Google Firebase Console, add the production domain to **Authorized Domains**:
   - `hirevix.com`
   - `app.hirevix.com`
2. Enable email/password and Google OAuth providers.
3. Configure Google OAuth Consent Screen with production branding and privacy policy links (`https://hirevix.com/privacy`).

### 5.3 Domain DNS & SSL / Security Headers
1. Point `hirevix.com` nameservers to Cloudflare.
2. Enable **Strict (SSL-Only)** encryption mode.
3. Enable DNSSEC.
4. Configure SPF, DKIM, and DMARC DNS records for transactional email delivery:
   - `v=spf1 include:amazonses.com include:resend.com ~all`
   - `_dmarc.hirevix.com` -> `v=DMARC1; p=reject; rua=mailto:dmarc@hirevix.com`

---

## 6. Post-Deployment Verification (Smoke Test Checklist)

Execute these checks immediately following deployment to verify cluster health:

- [ ] **DNS & SSL**: `https://hirevix.com` loads over HTTPS with a valid certificate.
- [ ] **Robots & Sitemap**: `https://hirevix.com/robots.txt` and `/sitemap.xml` return valid HTTP 200 with appropriate crawl rules.
- [ ] **Health Endpoint**: `https://api.hirevix.com/health` returns `{"status": "healthy", "database": "connected"}`.
- [ ] **Edge Route Guarding**: Direct navigation to `https://hirevix.com/admin` without cookies redirects immediately to `/login`.
- [ ] **Resume Parsing**: Upload a sample PDF resume on `/resume/analyzer`; verify that the deterministic ATS score and bullet recommendations return in < 5 seconds.
- [ ] **Payment Order Generation**: Click "Upgrade to Pro (₹99)" on `/pricing`; verify that a live Cashfree checkout modal loads with exact amount ₹99.00.
- [ ] **Error Boundaries**: Request an invalid URL `https://hirevix.com/this-route-does-not-exist`; verify that the custom 404 page renders.

---

## 7. Rollback & Disaster Recovery Runbook

1. **Frontend Instant Rollback**:
   - On Vercel / Cloudflare Pages dashboard, select the previous stable deployment and click **Promote to Production** (takes < 15 seconds).
2. **Backend Rollback**:
   - Deploy the previous container image tag via AWS ECS or Railway CLI:
     ```bash
     railway rollback
     ```
3. **Database Restore**:
   - If a migration caused data corruption, initiate PITR restore from the latest snapshot before the deployment timestamp.
4. **Maintenance Mode Notice**:
   - In the event of an extended outage, enable the Cloudflare Edge Worker maintenance page to display a user-friendly notice without dropping traffic.

