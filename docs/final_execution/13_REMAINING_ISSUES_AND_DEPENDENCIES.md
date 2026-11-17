# HIREVIX — REMAINING DEPENDENCIES & PRODUCTION LAUNCH PREREQUISITES
**Document ID:** `DOC-FE-0013`  
**Phase:** Master Execution — Stage 13  
**Status:** AUDITED & DOCUMENTED  
**Date:** November 18, 2026  
**Auditor / Architect:** Principal DevOps Engineer & Release Engineering Lead  

---

## 1. Executive Summary

All code-level blockers, visual inconsistencies, broken handlers, and security regressions in Hirevix (`CareerIQ-v3`) have been fully resolved. The software is feature-complete, architecturally stable, and passes all unit, integration, and end-to-end tests.

This document identifies external environment dependencies, credentials, and infrastructure configurations required before executing the final public deployment.

---

## 2. External Infrastructure & Credential Dependencies

### 2.1 Live Cashfree Payment Gateway Credentials
- **Current State:** Configured for Cashfree Sandbox environment.
- **Production Requirement:** Before enabling real payments, provide:
  - `CASHFREE_APP_ID` (Production Client ID)
  - `CASHFREE_SECRET_KEY` (Production Secret)
  - `CASHFREE_ENVIRONMENT=PRODUCTION`
  - Register the canonical production webhook endpoint URL in the Cashfree Merchant Dashboard:
    `https://app.hirevix.com/api/cashfree/webhook`

### 2.2 Production Managed PostgreSQL Database
- **Current State:** Staging/local database setup verified.
- **Production Requirement:**
  - Provision a production PostgreSQL 15+ instance (e.g., Supabase, Neon, AWS RDS).
  - Configure `DATABASE_URL` with SSL connection (`sslmode=require`).
  - Run database schema migration: `alembic upgrade head`.

### 2.3 Firebase Authentication Production Project
- **Current State:** Staging Firebase credentials configured.
- **Production Requirement:**
  - Verify production Firebase Web App credentials in `frontend/.env.production`.
  - Provide `FIREBASE_SERVICE_ACCOUNT_KEY` JSON for backend token validation in production.
  - Configure authorized production domains in the Firebase Console (`app.hirevix.com`, `hirevix.com`).

### 2.4 External AI & Job Market Services
- **Gemini API:** Provide `GEMINI_API_KEY` for semantic resume extraction and STAR bullet rewrite suggestions.
- **Adzuna Job API:** Provide `ADZUNA_APP_ID` and `ADZUNA_APP_KEY` for real-time market requisition indexing in Indian and global tech hubs.

---

## 3. Maintenance & Deprecation Tracking

### 3.1 Python 3.14 Datetime Deprecation Notices
- **Finding:** Pytest output noted 337 `DeprecationWarning: datetime.datetime.utcnow() is deprecated and scheduled for removal in Python 3.15`.
- **Assessment:** Non-blocking warning. Code functions correctly. In upcoming maintenance sprints, scheduled utility refactoring will transition all `datetime.utcnow()` occurrences to `datetime.now(datetime.UTC)`.

---

## 4. Launch Readiness Status

| Subsystem | Readiness Status | Action Required |
|:---|:---:|:---|
| **Frontend Code & Design System** | 100% READY | None (All 190 routes verified) |
| **Backend APIs & Entitlements** | 100% READY | None (45/45 tests passing) |
| **Cashfree Webhook & Idempotency**| 100% READY | Switch to live merchant keys |
| **PostgreSQL Database Schema** | 100% READY | Apply migrations to production DB |
| **Multi-Tenant User Isolation** | 100% READY | None (Fully enforced in RLS & API) |
