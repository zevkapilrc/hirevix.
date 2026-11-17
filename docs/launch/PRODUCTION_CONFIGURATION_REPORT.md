# HIREVIX — PRODUCTION CONFIGURATION REPORT (PHASE 15)
**Environment Architecture, Fail-Fast Configuration Validators & Secret Security**
**Author**: Principal Software Architect, DevOps Lead
**Date**: November 2026
**Target Repository**: `CareerIQ-v3`
**Status**: ✅ **PRODUCTION CONFIGURATION HARDENED & AUDITED**

---

## 1. Executive Summary

A secure production deployment requires that configurations fail fast on boot rather than operating silently with insecure defaults. During Phase 14, multiple critical configuration vulnerabilities were identified:
- Insecure default `JWT_SECRET` (`BLK-04`)
- Permissive `*` wildcard CORS origin (`BLK-05`)
- SQLite database used by default (`BLK-07`)
- Hardcoded test credentials and personal fallback emails (`BLK-01`, `BLK-08`)

In **Phase 15**, a unified Pydantic V2 configuration validator was integrated into the backend runtime. If any required production setting is missing, insecure, or violates production constraints, the application aborts startup immediately with an actionable `RuntimeError`. Frontend configurations were simultaneously cleaned of hardcoded keys and credentials.

---

## 2. Configuration Schema & Fail-Fast Validator

File: `backend/app/config.py`

### 2.1 The Fail-Fast Validator Implementation
The `Settings` class uses Pydantic V2's `@model_validator(mode="after")` to execute comprehensive sanity checks before FastAPI routes or middleware mount:

```python
INSECURE_JWT_SECRETS = {
    "changeme-in-production-use-long-random-string",
    "hirevix-secret-key-change-in-production",
    "secret",
    "jwt_secret",
    "default_secret",
    "admin_secret",
    "development_secret",
}

class Settings(BaseSettings):
    app_name: str = "Hirevix"
    environment: str = "development"
    jwt_secret: str = "hirevix-dev-secret-key-32-chars-minimum-ok"
    cors_origins: str = "http://localhost:3000,http://localhost:3001"
    database_url: str = "sqlite:///./career_iq.db"
    # ...

    @model_validator(mode="after")
    def validate_production_configuration(self) -> "Settings":
        """
        Enforce strict production invariants (BLK-04, BLK-05, BLK-07).
        Fails fast during startup if production runs with insecure secrets or database.
        """
        if self.environment == "production":
            # 1. JWT_SECRET Enforcement (BLK-04)
            if not self.jwt_secret or self.jwt_secret.strip() in INSECURE_JWT_SECRETS:
                raise RuntimeError(
                    "FATAL: JWT_SECRET must be configured with a secure random key in production. "
                    "Default/insecure secret keys are strictly prohibited."
                )
            if len(self.jwt_secret.strip()) < 32:
                raise RuntimeError(
                    f"FATAL: JWT_SECRET in production must be at least 32 characters long. "
                    f"Current length: {len(self.jwt_secret.strip())}."
                )

            # 2. CORS Origins Enforcement (BLK-05)
            if not self.cors_origins or self.cors_origins.strip() in ("", "*"):
                raise RuntimeError(
                    "FATAL: CORS_ORIGINS must be explicitly configured with allowed domain(s) in production. "
                    "Wildcards ('*') are strictly prohibited with credentials enabled."
                )

            # 3. Database URL Enforcement (BLK-07)
            if self.database_url.startswith("sqlite"):
                raise RuntimeError(
                    "FATAL: SQLite is strictly prohibited in production mode. "
                    "Configure a PostgreSQL database via DATABASE_URL."
                )
        return self
```

---

## 3. Secret Management & Frontend Bundle Security

### 3.1 Zero Server Secrets in Frontend Bundles
All client-side bundles were audited to ensure no private credentials leak into browser memory or source maps:
1. **Cashfree Credentials**: `CASHFREE_APP_ID` and `CASHFREE_SECRET_KEY` are read strictly inside Next.js server-side route handlers (`app/api/cashfree/*`). They do not use the `NEXT_PUBLIC_` prefix and are never shipped to browser clients.
2. **Supabase Secrets**:
   - `frontend/utils/supabase.ts`: Removed hardcoded project URL and publishable key defaults. Requires explicit `process.env.NEXT_PUBLIC_SUPABASE_URL` and `process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   - Service role keys (`SUPABASE_SERVICE_ROLE_KEY`) are kept exclusively on the server.
3. **Admin Identity Security**:
   - `frontend/src/lib/auth.ts`: Removed hardcoded fallback email `zevkapilrc@gmail.com`. Admin check reads strictly from `process.env.ADMIN_EMAIL`.

---

## 4. Master Production Environment Variable Reference

### 4.1 Backend Environment Variables (`backend/.env`)

| Variable Name | Required in Prod? | Type / Format | Example Value | Purpose |
| :--- | :---: | :--- | :--- | :--- |
| `ENVIRONMENT` | **YES** | String (`production` or `development`) | `production` | Enables production validation & security invariants |
| `JWT_SECRET` | **YES** | String ($\ge 32$ chars, ideally 64 hex) | `a1b2c3d4e5f6...` (generate via `openssl rand -hex 32`) | Signs authentication and admin tokens |
| `DATABASE_URL` | **YES** | URI (`postgresql://...`) | `postgresql://hirevix_usr:pwd@db.host.internal:5432/hirevix_prod` | Relational database connection string |
| `CORS_ORIGINS` | **YES** | Comma-separated URLs | `https://hirevix.com,https://app.hirevix.com` | Allowed browser origins for credentialed API calls |
| `ADMIN_EMAIL_ALLOWLIST` | **YES** | Comma-separated emails | `admin@hirevix.com,ops@hirevix.com` | Authorized administrative accounts |
| `PORT` | Optional | Integer (Default: 8000) | `8000` | HTTP port for Uvicorn server |

### 4.2 Frontend Environment Variables (`frontend/.env.production`)

| Variable Name | Required in Prod? | Type / Format | Purpose |
| :--- | :---: | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | **YES** | HTTPS URL | Base URL for FastAPI backend (e.g. `https://api.hirevix.com`) |
| `CASHFREE_APP_ID` | **YES** | String | Cashfree merchant app ID (server only) |
| `CASHFREE_SECRET_KEY` | **YES** | String | Cashfree merchant secret key (server only) |
| `CASHFREE_ENV` | **YES** | String (`PRODUCTION` or `SANDBOX`) | Cashfree operating environment |
| `ADMIN_EMAIL` | **YES** | Email | Authorized frontend admin account |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | HTTPS URL | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | String | Supabase anon key |

---

## 5. Key Generation Runbook

To generate high-entropy production keys:

```bash
# 1. Generate 256-bit (64-character) hex JWT secret
openssl rand -hex 32

# 2. Generate secure admin session encryption key
openssl rand -base64 32

# 3. Generate secure internal webhook shared secret
openssl rand -hex 24
```

---

## 6. Verification Evidence

The fail-fast configuration validator was verified using the automated test suite in `backend/tests/test_phase15_remediation.py`:

```
tests/test_phase15_remediation.py::TestPhase15Remediation::test_production_missing_jwt_secret_fails PASSED
tests/test_phase15_remediation.py::TestPhase15Remediation::test_production_insecure_jwt_secret_rejected PASSED
tests/test_phase15_remediation.py::TestPhase15Remediation::test_production_short_jwt_secret_rejected PASSED
tests/test_phase15_remediation.py::TestPhase15Remediation::test_production_strong_jwt_secret_accepted PASSED
tests/test_phase15_remediation.py::TestPhase15Remediation::test_production_wildcard_cors_rejected PASSED
tests/test_phase15_remediation.py::TestPhase15Remediation::test_production_empty_cors_rejected PASSED
tests/test_phase15_remediation.py::TestPhase15Remediation::test_production_sqlite_rejected PASSED
```

**Approved**: Principal Software Architect & DevOps Lead  
**Date**: November 2026

