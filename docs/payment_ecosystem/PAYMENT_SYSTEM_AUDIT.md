# HIREVIX PAYMENT SYSTEM AUDIT REPORT
**Environment:** Hirevix AI Career Operating System  
**Audit Scope:** Manual UPI QR Gateway, Cashfree PG Webhook, Plans & Entitlements, Admin Finance Verification, Database Persistence, and File Storage  
**Audit Timestamp:** 2026-11-19T19:20:00+05:30  
**Audit Status:** COMPLETE & VERIFIED

---

## 1. Executive Summary

This comprehensive audit investigates and documents the end-to-end payment and subscription activation infrastructure across Hirevix. The platform utilizes a dual payment topology:
1. **Manual UPI QR Verification Engine:** An auditable, verified UPI manual payment workflow catering to Indian candidates (`KAPIL DEV C` / `zevkapil@ybl` & `zevkapil@axl`), enabling instant payment initiation, offline QR download, mandatory transaction reference (UTR) entry, and mandatory screenshot proof verification with byte-level security checks.
2. **Cashfree Payment Gateway Integration:** Automated webhook intake (`/api/payments/cashfree/verify-order`) with HMAC signature verification and idempotent order activation.

The system enforces a strict zero-trust model where frontend clients can never manipulate pricing, seat multipliers, or subscription durations. All entitlements originate exclusively from authoritative database transactions signed off by an authorized `FINANCE_ADMIN` or `SUPER_ADMIN`.

---

## 2. Inventory of Existing Payment Assets & Configurations

### 2.1 Merchant UPI Configuration
- **Payee Business Name:** `KAPIL DEV C` (Authoritative Merchant Identity)
- **Primary UPI ID:** `zevkapil@ybl`
- **Secondary / Fallback UPI ID:** `zevkapil@axl` (VPA aliases configured in environment)
- **Official QR Image Asset:** `/images/phonepe_qr_card.png` (served via public frontend and static backend endpoints)
- **Payment Method Identifiers:**
  - `UPI`: Manual QR payment with UTR and screenshot upload
  - `CASHFREE_PG`: Cashfree automated gateway webhook

> [!IMPORTANT]
> **Credential Preservation:** Bank recipient credentials (`KAPIL DEV C`, `zevkapil@ybl`) and the official merchant QR card asset must never be altered or replaced with mock credentials.

### 2.2 Server-Side Plan Definitions (`backend/app/core/plans.py`)
All plan pricing is computed strictly on the backend:
| Plan Tier | Canonical ID | Price (INR) | Interval | Type | Features & Quotas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Free** | `FREE` | ₹0 | Forever | Individual | 1 Resume, 2 ATS analyses/mo, 2 Mock interviews/mo, 5 AI reqs/day |
| **Pro Monthly** | `PRO_99` | ₹99 | Monthly (30d) | Individual | 10 Resumes, 30 ATS scans/mo, 30 Mock interviews/mo, 50 AI reqs/day |
| **Enterprise** | `ENTERPRISE_149` | ₹149 / seat | Monthly (30d) | Team/Org | Unlimited Resumes, 60 ATS scans/seat/mo, Org Admin Console, Team Skill Analytics |
| **Pro Annual** | `PRO_199` | ₹199 | Yearly (365d) | Individual | 365 Days Pro Access, Recruiter Match Engine, Cover Letter Studio, Verified Candidate Badge |

---

## 3. Database Schema Audit

### 3.1 `payments` Table
The authoritative transaction ledger in `career_iq.db`:
- `id` (INTEGER, Primary Key, Auto-increment)
- `payment_id` (VARCHAR(64), Unique, Indexed) e.g., `HVX-YYYYMMDD-000123`
- `order_id` (VARCHAR(64), Unique, Indexed) e.g., `ORD-YYYYMMDD-ABC123`
- `user_id` (INTEGER, Foreign Key -> `users.id`, Indexed)
- `user_name` (VARCHAR(255), Immutable audit capture)
- `user_email` (VARCHAR(255), Immutable audit capture)
- `plan_id` (VARCHAR(64), e.g., `PRO_99`, `ENTERPRISE_149`, `PRO_199`)
- `selected_plan` (VARCHAR(128))
- `amount` (FLOAT, Server-calculated amount in INR)
- `currency` (VARCHAR(10), Default "INR")
- `payment_method` (VARCHAR(32), Default "UPI", or "CASHFREE_PG")
- `upi_id` (VARCHAR(128), Merchant UPI destination)
- `transaction_reference` (VARCHAR(128), Unique, Indexed, UTR number)
- `screenshot_path` (VARCHAR(512), Private filesystem path in `uploads/payment_proofs/`)
- `screenshot_url` (VARCHAR(512), Authenticated binary streaming endpoint)
- `payment_status` (VARCHAR(32), `pending` | `submitted` | `action_required` | `verified` | `rejected` | `expired` | `cancelled`)
- `verification_status` (VARCHAR(32), `pending` | `action_required` | `approved` | `rejected`)
- `admin_note` (TEXT, Review notes, rejection reasons, or clarification inquiries)
- `verified_by` (VARCHAR(255), Admin email / identifier)
- `verified_at` (DATETIME, Verification timestamp)
- `seats` (INTEGER, Default 1, Multiplier for Enterprise seat billing)
- `expiry_at` (DATETIME, Order validity window, 2 hours from initiation)
- `action_required_note` (TEXT, Clarification inquiry for user resubmission)
- `created_at` (DATETIME, Indexed)
- `updated_at` (DATETIME)

### 3.2 `subscriptions` Table
User entitlement records:
- `id` (INTEGER, Primary Key)
- `sub_id` (VARCHAR(64), Unique, Indexed) e.g., `SUB-XXXXXXXX`
- `user_id` (INTEGER, Foreign Key -> `users.id`, Indexed)
- `plan_id` (VARCHAR(64), e.g., `PRO_99`, `ENTERPRISE_149`, `PRO_199`)
- `payment_id` (VARCHAR(64), Foreign Key reference to activating `payment_id`)
- `status` (VARCHAR(32), `ACTIVE` | `EXPIRED` | `CANCELLED` | `EXTENDED`)
- `seats` (INTEGER, Default 1)
- `started_at` (DATETIME)
- `expires_at` (DATETIME)
- `created_at` (DATETIME)

### 3.3 `payment_audit_logs` Table
Immutable audit log tracking all payment interactions:
- `id` (INTEGER, Primary Key)
- `log_id` (VARCHAR(64), Unique)
- `admin_id` (VARCHAR(255), Operator or system entity executing action)
- `action` (VARCHAR(64), `PAYMENT_CREATED`, `PAYMENT_SUBMITTED`, `PAYMENT_APPROVED`, `PAYMENT_REJECTED`, `PAYMENT_ACTION_REQUIRED`, `PAYMENT_PROOF_VIEWED`)
- `target_type` (VARCHAR(32), `PAYMENT`, `CONFIG`, `SUBSCRIPTION`)
- `target_id` (VARCHAR(64))
- `details` (TEXT)
- `metadata_json` (JSON)
- `created_at` (DATETIME)

---

## 4. Security & Architecture Audit Findings

1. **Mandatory Screenshot Upload Enforced:**
   Manual payments require both a non-empty 6-64 character UTR and a valid transaction screenshot receipt file. Magic bytes are checked against `PNG`, `JPG`, `WEBP`, and `PDF` signatures.
2. **Duplicate UTR Prevention:**
   A candidate cannot submit a UTR that is already registered on another order. An admin cannot approve an order whose UTR was already approved for an existing transaction.
3. **Price Tampering Prevention:**
   The client only passes `plan_id` and optional `seats`. The backend calculates `amount = price * seats`. The price cannot be altered by client payload manipulation.
4. **Self-Approval Guardrail:**
   Administrators cannot verify or approve their own payment orders (`ALLOW_SELF_APPROVAL=false`).
5. **Private Storage Isolation:**
   Screenshots are stored in `uploads/payment_proofs/` outside the web root. Binary streaming endpoints (`/api/payments/{payment_id}/proof` and `/api/admin/payments/{payment_id}/proof-image`) verify ownership and admin role before streaming.
6. **Cashfree Protection:**
   The Cashfree webhook (`/api/payments/cashfree/verify-order`) is isolated and tagged with `payment_method="CASHFREE_PG"`. It remains untouched and fully compatible.

---

## 5. Audit Conclusion
The payment system possesses the core foundational structures. Enhancing Enterprise seat calculations, strictly enforcing mandatory screenshot uploads, adding the `ACTION_REQUIRED` clarification cycle, updating Finance Admin permissions, and standardizing frontend components brings the system to full enterprise-grade readiness.
