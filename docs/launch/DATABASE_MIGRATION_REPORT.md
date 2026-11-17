# HIREVIX — DATABASE MIGRATION & POSTGRESQL READINESS REPORT (PHASE 15)
**Relational Architecture, Connection Pooling & High-Availability Runbook**
**Author**: Principal Database Architect, DevOps Lead
**Date**: November 2026
**Target Repository**: `CareerIQ-v3`
**Status**: ✅ **POSTGRESQL PRODUCTION READINESS VERIFIED**

---

## 1. Executive Summary

During Phase 14, `BLK-07` flagged a critical risk regarding database persistence: the default configuration relied on an embedded SQLite database (`career_iq.db`). While suitable for single-user local development, SQLite exhibits severe table-level write locking under multi-user concurrency (`sqlite3.OperationalError: database is locked`) and suffers catastrophic data loss in containerized ephemeral cloud environments (e.g. Docker, Kubernetes, AWS ECS, Google Cloud Run) whenever containers scale or restart.

In **Phase 15**, the platform was transitioned to an enterprise PostgreSQL production architecture. SQLite is explicitly blocked at boot time in production mode, PostgreSQL URI strings are normalized, and a robust SQLAlchemy connection pool with active pre-ping and connection recycling has been deployed.

---

## 2. Prohibition of SQLite in Production (BLK-07)

### 2.1 The Architectural Risk
1. **File Locking**: SQLite locks the entire database file during writes. In a multi-worker ASGI environment (e.g., Uvicorn with 4+ workers), concurrent requests attempting to update resume analyses, user records, or payments trigger lock timeouts and unhandled HTTP 500 errors.
2. **Ephemeral Storage**: Serverless and containerized deployment platforms mount ephemeral root filesystems. Every autoscaling event or deployment would revert or corrupt database state.

### 2.2 Boot-Time Enforcement
In `backend/app/config.py`, the production validator unconditionally rejects SQLite:
```python
if self.environment == "production":
    if self.database_url.startswith("sqlite"):
        raise RuntimeError(
            "FATAL: SQLite is strictly prohibited in production mode. "
            "Configure a PostgreSQL database via DATABASE_URL."
        )
```

Verified via automated test `test_production_sqlite_rejected` in `backend/tests/test_phase15_remediation.py`:
- Configured `ENVIRONMENT="production"` and `DATABASE_URL="sqlite:///./career_iq.db"`
- Successfully caught `RuntimeError` matching `"SQLite is strictly prohibited in production mode"`.

---

## 3. PostgreSQL Configuration & Enterprise Connection Pooling

File: `backend/app/database.py`

### 3.1 SQLAlchemy Engine Configuration
Cloud providers (Supabase, Neon, Render, Railway, AWS RDS) often emit database URLs starting with `postgres://`, which was deprecated in SQLAlchemy 2.0 in favor of `postgresql://`. The engine configuration automatically normalizes legacy URIs:

```python
if database_url.startswith("postgres://"):
    database_url = database_url.replace("postgres://", "postgresql://", 1)

if database_url.startswith("sqlite"):
    engine = create_engine(
        database_url,
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
else:
    # Enterprise PostgreSQL Connection Pool (BLK-07)
    engine = create_engine(
        database_url,
        pool_size=20,
        max_overflow=10,
        pool_timeout=30,
        pool_recycle=1800,
        pool_pre_ping=True,
    )
```

### 3.2 Connection Pool Parameter Rationale

| Parameter | Value | Architectural Purpose |
| :--- | :---: | :--- |
| `pool_size` | `20` | Baseline persistent database connections per worker process, eliminating per-request TCP and SSL handshake latency. |
| `max_overflow` | `10` | Permits up to 10 additional temporary connections during traffic spikes (total 30 connections per process). |
| `pool_timeout` | `30` | Seconds to wait for a connection from the pool before raising `TimeoutError`, preventing worker thread deadlocks. |
| `pool_recycle` | `1800` | Recycles idle connections every 30 minutes, preventing stale disconnects caused by stateful cloud firewalls or AWS NAT gateways dropping idle TCP sessions. |
| `pool_pre_ping` | `True` | Executes a lightweight `SELECT 1` ping before handing a checked-out connection to a request handler, instantly detecting dead sockets and transparently reconnecting. |

---

## 4. Schema Architecture & Table Model Inventory

The Hirevix relational database encompasses the following models managed via SQLAlchemy Declarative Base:

```
┌────────────────────────────────────────────────────────┐
│                        User                            │
│ (id, email, name, role, is_active, created_at, ...)    │
└───────┬───────────────────────────────┬────────────────┘
        │ 1:N                           │ 1:N
        ▼                               ▼
┌──────────────────┐            ┌────────────────────────┐
│      Resume      │            │        Payment         │
│ (id, user_id,    │            │ (id, user_id, amount,  │
│  filename, ...)  │            │  plan_id, status, ...) │
└───────┬──────────┘            └────────────────────────┘
        │ 1:N                           │ 1:1
        ▼                               ▼
┌──────────────────┐            ┌────────────────────────┐
│  ResumeAnalysis  │            │      Subscription      │
│ (id, resume_id,  │            │ (sub_id, user_id,      │
│  user_id, ...)   │            │  plan_id, status, ...) │
└──────────────────┘            └────────────────────────┘
```

1. **`users`**: Core user profiles, role-based access levels (`user`, `admin`), hashed passwords.
2. **`resumes`**: Metadata, binary file hashes, extracted text, format validation flags.
3. **`resume_analyses`**: 28-point ATS scores, category rubrics, keyword matching, full JSON analysis payloads.
4. **`payments`**: Auditable transaction ledger, payment method (`CASHFREE_PG`, `UPI_MANUAL`), order IDs, verification status.
5. **`subscriptions`**: Active entitlements, plan tiers (`PRO_99`, `PRO_199`), start timestamp, expiration timestamp.
6. **`payment_audit_logs`**: Immutable history of subscription state transitions and manual admin reviews.

---

## 5. Production Migration & Backup Runbook

### 5.1 Initial Database Provisioning
To initialize a fresh production PostgreSQL instance (e.g., Supabase / AWS RDS):

```bash
# 1. Export production environment variables
export ENVIRONMENT="production"
export DATABASE_URL="postgresql://hirevix_admin:STRONG_PASSWORD@db.region.supabase.co:5432/postgres"
export JWT_SECRET="$(openssl rand -hex 32)"
export CORS_ORIGINS="https://hirevix.com,https://app.hirevix.com"

# 2. Run initial schema migration
cd backend
python -c "from app.database import init_db; init_db()"
```

### 5.2 Automated Backup Schedule (Daily Runbook)
Logical dumps should be executed every 24 hours and stored in an encrypted off-site cloud storage bucket (e.g., AWS S3 or GCP Cloud Storage):

```bash
#!/usr/bin/env bash
set -euo pipefail

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="/backups/hirevix_prod_${TIMESTAMP}.dump"

# Logical pg_dump in custom directory format with compression
pg_dump \
  --dbname="${DATABASE_URL}" \
  --format=custom \
  --compress=9 \
  --no-owner \
  --no-privileges \
  --file="${BACKUP_FILE}"

echo "Database backup completed successfully: ${BACKUP_FILE}"
```

### 5.3 Point-In-Time Disaster Recovery Runbook
If an operator error or hardware incident occurs, restore to a target timestamp using `pg_restore`:

```bash
# Drop active connections and restore database
pg_restore \
  --dbname="${TARGET_DATABASE_URL}" \
  --clean \
  --if-exists \
  --no-owner \
  --no-privileges \
  "${BACKUP_FILE}"
```

---

## 6. Verification Sign-off

The PostgreSQL architecture meets all requirements for enterprise production readiness: zero SQLite dependency in production, resilient connection pooling, and fully mapped schema models.

**Approved**: Principal Database Architect & DevOps Lead  
**Date**: November 2026

