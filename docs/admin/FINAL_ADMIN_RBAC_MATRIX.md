# HIREVIX — FINAL ADMIN RBAC ARCHITECTURE MATRIX
**Document Version:** 1.0.0 (Production Release)  
**Security Standard:** Zero-Trust Enterprise Administrative RBAC  
**Active Environment:** Hirevix AI Career Operating System  

---

## 1. Executive Summary & Core Architectural Directive

The Hirevix Admin Control Center enforces a strict, two-tier Role-Based Access Control (RBAC) architecture. In accordance with zero-trust security standards and strict separation of duties, the platform supports **EXACTLY TWO administrative roles**:

1. **`SUPER_ADMIN`**: Universal administrative authority across platform configuration, telemetry, candidate accounts, product modules (Career, Resume, Interview, Jobs, Learning), AI model routing, system infrastructure, financial ledgers, and administrator governance.
2. **`FINANCE_ADMIN`**: Strictly compartmentalized authority confined exclusively to financial operations, payment reconciliation, subscription lifecycle monitoring, refund processing, and financial audit logs.

### Prohibited Administrative Roles
The platform explicitly rejects the instantiation or assignment of any other administrative role. The following roles are permanently removed and blocked:
- ❌ `Platform Admin`
- ❌ `Support Admin`
- ❌ `Content Admin`
- ❌ `Moderator`
- ❌ `Institution Admin`
- ❌ Any additional unapproved administrative role

Any payload attempting to provision or mutate an admin account to an unapproved role is rejected at the API layer with **HTTP 422 Unprocessable Entity** (Pydantic / Enum validation error).

---

## 2. Role Definitions & High-Level Scope

| Dimension | `SUPER_ADMIN` | `FINANCE_ADMIN` |
| :--- | :--- | :--- |
| **Primary Scope** | Full Platform & System Authority | Financial Operations & Accounting Only |
| **Default Landing Route** | `/admin/overview` | `/admin/finance/overview` |
| **Sidebar Navigation** | 15 Navigation Items (Universal) | 6 Navigation Items (Financial Suite) |
| **Master Permission Key** | `admin.full_access` | None (Granular Whitelist Only) |
| **User Data Access** | Full Account Oversight & Lifecycle Management | Billing Identifiers Only (Strictly Minimized) |
| **Product Modules** | Read / Write / Configure All 5 Modules | ❌ Denied Access (HTTP 403) |
| **AI & Infra Settings** | Full Telemetry & Provider Key Routing | ❌ Denied Access (HTTP 403) |
| **Manual Payment Overrides** | Allowed (`payments:override`) | ❌ Forbidden (HTTP 403) |
| **Subscription Overrides** | Allowed (`subscriptions:override`) | ❌ Forbidden (HTTP 403) |
| **Admin Governance** | Full Lifecycle (Create, Suspend, Delete) | ❌ Denied Access (HTTP 403) |
| **Last-Admin Protection** | Protected against deletion/demotion (HTTP 400) | Standard Admin Lifecycle |

---

## 3. Granular Permission Comparison Matrix

The table below details all functional permission keys and their assignment between `SUPER_ADMIN` and `FINANCE_ADMIN`.

| Functional Domain | Permission Key | Description | `SUPER_ADMIN` | `FINANCE_ADMIN` |
| :--- | :--- | :--- | :---: | :---: |
| **Master** | `admin.full_access` | Universal wildcard bypass for platform governance | ✅ Granted | ❌ Denied |
| **Platform Governance** | `platform.overview.read` | View platform-level telemetry, uptime, and high-level health | ✅ Granted | ❌ Denied |
| | `platform.config.manage` | Update runtime system configurations and environment parameters | ✅ Granted | ❌ Denied |
| | `platform.feature_flags.manage` | Toggle application feature flags across all candidate domains | ✅ Granted | ❌ Denied |
| | `platform.analytics.read` | Platform-wide candidate retention and funnel analytics | ✅ Granted | ❌ Denied |
| | `platform.announcements.manage` | Publish broadcast alerts, banners, and scheduled maintenance notices | ✅ Granted | ❌ Denied |
| **Candidate Governance** | `users.read` / `users:read` | Search, view, and inspect registered candidate accounts | ✅ Granted | ❌ Denied |
| | `users.manage` / `users:write` | Modify candidate profiles, update status, and reset passwords | ✅ Granted | ❌ Denied |
| | `users.suspend` | Revoke candidate sessions and suspend fraudulent accounts | ✅ Granted | ❌ Denied |
| | `users.activity.read` | Inspect candidate login history and activity streams | ✅ Granted | ❌ Denied |
| **Career Intelligence** | `modules.career.manage` | Inspect career paths, calibrate role benchmarks, and manage roadmaps | ✅ Granted | ❌ Denied |
| **Resume Intelligence** | `modules.resume.manage` | Manage ATS templates, audit resume parsing engines, inspect templates | ✅ Granted | ❌ Denied |
| | `resumes:read` / `resumes:view_content` | Inspect candidate resumes and parsing results | ✅ Granted | ❌ Denied |
| **Interview Intelligence** | `modules.interview.manage` | Question bank curation, mock interview scoring rubric calibration | ✅ Granted | ❌ Denied |
| **Job Intelligence** | `modules.jobs.manage` | Provider sync telemetry, Apify/Adzuna scraping scrapers, job curation | ✅ Granted | ❌ Denied |
| **Learning Intelligence** | `modules.learning.manage` | Course catalog administration, assessment rubrics, skill tree nodes | ✅ Granted | ❌ Denied |
| **AI Infrastructure** | `ai.usage.read` / `ai:read` | Token telemetry, cost per module, latency distribution | ✅ Granted | ❌ Denied |
| | `ai.routing.manage` / `ai:write` | Configure provider priority (Gemini, Claude, DeepSeek, OpenAI) | ✅ Granted | ❌ Denied |
| **System Infrastructure** | `infra.health.read` | Background worker queue telemetry, database latency, socket connections | ✅ Granted | ❌ Denied |
| **Finance: Overview** | `finance.overview.read` | Access real-time revenue KPIs, MRR, ARR, success rates, active subscribers | ✅ Granted | ✅ Granted |
| **Finance: Payments** | `finance.payments.read` / `payments:read` | Search and filter minimized customer transaction ledgers | ✅ Granted | ✅ Granted |
| | `payments:override` | Manually mark unverified payments as verified or reject disputes | ✅ Granted | ❌ Denied |
| **Finance: Subscriptions** | `finance.subscriptions.read` / `subscriptions:read` | View subscription lifecycles, renewal dates, and plan distribution | ✅ Granted | ✅ Granted |
| | `subscriptions:override` | Manually grant, extend, or revoke subscription entitlements | ✅ Granted | ❌ Denied |
| **Finance: Refunds** | `finance.refunds.read` | View settlement history, processed refunds, and dispute charges | ✅ Granted | ✅ Granted |
| | `finance.refunds.initiate` | Initiate customer refunds and trigger gateway reversal workflows | ✅ Granted | ✅ Granted |
| **Finance: Reconciliation** | `finance.reconciliation.read` | Verify gateway settlement records vs internal DB transaction logs | ✅ Granted | ✅ Granted |
| **Finance: Reporting** | `finance.reports.read` / `analytics:read` | View revenue breakdown by plan tier, average order value, growth charts | ✅ Granted | ✅ Granted |
| | `finance.reports.export` | Stream and download immutable CSV audit ledgers | ✅ Granted | ✅ Granted |
| **Finance: Audit** | `finance.audit.read` | View strictly financial audit log entries (refunds, settlements) | ✅ Granted | ✅ Granted |
| **Platform Security** | `security.audit.read` / `audit_logs:read` | Inspect global system audit trails across all administrative actions | ✅ Granted | ❌ Denied |
| | `security.admins.manage` / `admins:manage` | Invite, provision, modify roles, or deactivate administrator accounts | ✅ Granted | ❌ Denied |
| | `security.policies.manage` / `security:write` | Configure 2FA policies, IP whitelists, and session timeout thresholds | ✅ Granted | ❌ Denied |

---

## 4. REST API Endpoint Authorization Matrix

Every admin endpoint enforces server-side role validation using FastAPI's dependency injection (`require_permission` / `require_admin_role`). 

| HTTP Method | Route Endpoint | Required Permission | `SUPER_ADMIN` | `FINANCE_ADMIN` |
| :--- | :--- | :--- | :---: | :---: |
| **POST** | `/api/admin/auth/login` | Public (Requires Admin Credentials) | 200 OK | 200 OK |
| **POST** | `/api/admin/auth/verify-2fa` | Public (Requires Valid Temp Token + OTP) | 200 OK | 200 OK |
| **GET** | `/api/admin/auth/verify` | Authenticated Admin Session | 200 OK | 200 OK |
| **GET** | `/api/admin/overview` | `platform.overview.read` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/users` | `users.read` | 200 OK | 403 Forbidden |
| **POST** | `/api/admin/users/{user_id}/status` | `users.manage` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/resumes` | `modules.resume.manage` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/resumes/{resume_id}` | `resumes:view_content` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/interviews` | `modules.interview.manage` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/jobs/telemetry` | `modules.jobs.manage` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/learning/catalog` | `modules.learning.manage` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/ai/usage` | `ai.usage.read` | 200 OK | 403 Forbidden |
| **POST** | `/api/admin/ai/providers` | `ai.routing.manage` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/infra/health` | `infra.health.read` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/settings` | `platform.config.manage` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/security/admins` | `security.admins.manage` | 200 OK | 403 Forbidden |
| **POST** | `/api/admin/security/admins` | `security.admins.manage` | 200 OK | 403 Forbidden |
| **POST** | `/api/admin/security/admins/{id}/role` | `security.admins.manage` | 200 OK | 403 Forbidden |
| **DELETE** | `/api/admin/security/admins/{id}` | `security.admins.manage` | 200 OK | 403 Forbidden |
| **POST** | `/api/admin/payments/{id}/approve` | `payments:override` | 200 OK | 403 Forbidden |
| **POST** | `/api/admin/payments/{id}/reject` | `payments:override` | 200 OK | 403 Forbidden |
| **POST** | `/api/admin/subscriptions/{id}/extend` | `subscriptions:override` | 200 OK | 403 Forbidden |
| **GET** | `/api/admin/finance/overview` | `finance.overview.read` | 200 OK | 200 OK |
| **GET** | `/api/admin/finance/payments` | `finance.payments.read` | 200 OK | 200 OK |
| **GET** | `/api/admin/finance/subscriptions` | `finance.subscriptions.read` | 200 OK | 200 OK |
| **GET** | `/api/admin/finance/refunds` | `finance.refunds.read` | 200 OK | 200 OK |
| **POST** | `/api/admin/finance/refunds/initiate` | `finance.refunds.initiate` | 200 OK | 200 OK |
| **GET** | `/api/admin/finance/reconciliation` | `finance.reconciliation.read` | 200 OK | 200 OK |
| **GET** | `/api/admin/finance/reports` | `finance.reports.read` | 200 OK | 200 OK |
| **GET** | `/api/admin/finance/reports/export` | `finance.reports.export` | 200 OK | 200 OK |
| **GET** | `/api/admin/finance/audit` | `finance.audit.read` | 200 OK | 200 OK |

---

## 5. Data Protection, Privacy & Minimization Boundaries

In strict compliance with privacy standards (GDPR / Indian DPDP Act):
1. **Candidate Profile Minimization**: Finance Admin users are strictly barred from querying user profile bodies, resume text, uploaded PDF assets, career roadmaps, skills inventories, mock interview audio/video sessions, candidate responses, and saved jobs.
2. **Financial Data Minimization**: Endpoints under `/api/admin/finance/*` return strictly the metadata required for financial auditing, tax records, and reconciliation:
   - `payment_id` / `order_id`
   - `amount` / `currency`
   - `user_id` / `user_email` / `user_name`
   - `plan_id` / `billing_period`
   - `transaction_reference` / `utr`
   - `payment_date` / `status`
3. **Audit Log Scoping**: The `/api/admin/finance/audit` endpoint exclusively filters events where `target_type IN ("payment", "subscription", "refund", "reconciliation")`. Platform security events, user status changes, and prompt configuration modifications are invisible to Finance Admins.

---

## 6. Financial Integrity & Gateway Override Controls

To maintain compliance with payment processors (Cashfree, Razorpay, Stripe):
1. **No Manual Payment Verification by Finance Admin**: The Finance Admin role **cannot** manually approve or force-verify an unconfirmed payment transaction. Calling `/api/admin/payments/{id}/approve` returns **HTTP 403 Forbidden**.
2. **Cashfree-Aligned Refund Lifecycle**: Refunds initiated via `/api/admin/finance/refunds/initiate` require a valid transaction ID, reason, and amount. The API transitions the payment status to `"refunded"`, immediately terminates the associated subscription entitlement, and creates an immutable audit trail entry.
3. **No Frontend-Only Entitlement Granting**: Subscription upgrades cannot be triggered via client-side state manipulation. Entitlements are verified cryptographically via database-backed subscriptions and gateway webhooks.

---

## 7. Last-Super-Admin Protection Standard

To prevent accidental platform decapitation or lockout:
- If an admin operation attempts to **deactivate**, **downgrade**, or **delete** a `SUPER_ADMIN` account, the backend queries the database for all currently active administrators with role `SUPER_ADMIN`.
- If the target admin is the sole remaining active Super Admin (`active_super_admins_count <= 1`), the operation is immediately aborted with **HTTP 400 Bad Request**:
  > *"Cannot deactivate, downgrade, or delete the last active Super Admin. At least one Super Admin must remain active at all times."*
