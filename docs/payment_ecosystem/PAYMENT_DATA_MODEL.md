# HIREVIX PAYMENT DATA MODEL & SCHEMA SPECIFICATION
**Version:** 3.0 Enterprise  
**Target RDBMS:** SQLite (Local/Dev) / PostgreSQL (Staging/Production)  
**ORM:** SQLAlchemy 2.x Declarative Base

---

## 1. Entity-Relationship Overview

```mermaid
erDiagram
    USERS ||--o{ PAYMENTS : "places"
    USERS ||--o{ SUBSCRIPTIONS : "holds"
    PAYMENTS ||--o| SUBSCRIPTIONS : "activates"
    PAYMENTS ||--o{ PAYMENT_AUDIT_LOGS : "audited_by"
    ADMIN_USERS ||--o{ PAYMENT_AUDIT_LOGS : "performs"

    PAYMENTS {
        int id PK
        string payment_id UK "HVX-YYYYMMDD-XXXXXX"
        string order_id UK "ORD-YYYYMMDD-XXXXXX"
        int user_id FK
        string user_name
        string user_email
        string plan_id "PRO_99 | ENTERPRISE_149 | PRO_199"
        string selected_plan
        float amount "Calculated server-side"
        string currency "INR"
        string payment_method "UPI | CASHFREE_PG"
        string upi_id "zevkapil@ybl"
        string transaction_reference UK "UTR Number"
        string screenshot_path
        string screenshot_url
        string payment_status "pending | submitted | action_required | verified | rejected"
        string verification_status "pending | action_required | approved | rejected"
        string admin_note
        string verified_by
        datetime verified_at
        int seats "Default 1"
        datetime expiry_at "2 hours validity"
        text action_required_note
        datetime created_at
        datetime updated_at
    }

    SUBSCRIPTIONS {
        int id PK
        string sub_id UK "SUB-XXXXXXXX"
        int user_id FK
        string plan_id
        string payment_id FK
        string status "ACTIVE | EXPIRED | CANCELLED | EXTENDED"
        int seats "Default 1"
        datetime started_at
        datetime expires_at
        datetime created_at
    }

    PAYMENT_AUDIT_LOGS {
        int id PK
        string log_id UK
        string admin_id "Admin email or user identifier"
        string action "PAYMENT_CREATED | PAYMENT_SUBMITTED | PAYMENT_APPROVED | etc."
        string target_type "PAYMENT | CONFIG | SUBSCRIPTION"
        string target_id
        text details
        json metadata_json
        datetime created_at
    }

    PAYMENT_CONFIG {
        int id PK
        string key UK "default"
        string payee_name "KAPIL DEV C"
        string upi_id "zevkapil@ybl"
        string currency "INR"
        boolean is_active
        string qr_image_url "/images/phonepe_qr_card.png"
        text instructions
        string support_email "support@hirevix.ai"
        datetime updated_at
        string updated_by
    }
```

---

## 2. Table Schemas & Column Dictionaries

### 2.1 `payments`
Stores every initiated, submitted, verified, and rejected payment order.
| Column | Type | Nullable | Description |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | NO | Auto-increment primary key |
| `payment_id` | VARCHAR(64) | NO | Unique external ID (`HVX-YYYYMMDD-000123`) |
| `order_id` | VARCHAR(64) | NO | Unique order reference (`ORD-YYYYMMDD-ABC123`) |
| `user_id` | INTEGER | NO | FK to `users.id` |
| `user_name` | VARCHAR(255) | NO | Immutable snapshot of candidate's name |
| `user_email` | VARCHAR(255) | NO | Immutable snapshot of candidate's email |
| `plan_id` | VARCHAR(64) | NO | Canonical plan code (`PRO_99`, `ENTERPRISE_149`, `PRO_199`) |
| `selected_plan` | VARCHAR(128) | NO | Human-readable plan name |
| `amount` | FLOAT | NO | Total price charged in INR (server computed) |
| `currency` | VARCHAR(10) | NO | Default `"INR"` |
| `payment_method` | VARCHAR(32) | NO | `"UPI"` (manual QR) or `"CASHFREE_PG"` (gateway) |
| `upi_id` | VARCHAR(128) | YES | Merchant UPI ID used (`zevkapil@ybl`) |
| `transaction_reference`| VARCHAR(128) | YES | Bank 12-digit UTR or gateway payment ID (Unique) |
| `screenshot_path` | VARCHAR(512) | YES | Secure server filesystem path |
| `screenshot_url` | VARCHAR(512) | YES | Authenticated API stream route |
| `payment_status` | VARCHAR(32) | NO | `pending`, `submitted`, `action_required`, `verified`, `rejected`, `expired` |
| `verification_status` | VARCHAR(32) | NO | `pending`, `action_required`, `approved`, `rejected` |
| `admin_note` | TEXT | YES | Reviewer note or rejection reason |
| `verified_by` | VARCHAR(255) | YES | Admin email who processed review |
| `verified_at` | DATETIME | YES | Approval/rejection timestamp |
| `seats` | INTEGER | NO | Number of team members (Enterprise tier, default 1) |
| `expiry_at` | DATETIME | YES | Order timeout timestamp (creation + 2 hours) |
| `action_required_note`| TEXT | YES | Clarification message sent to candidate |
| `created_at` | DATETIME | NO | UTC creation timestamp |
| `updated_at` | DATETIME | NO | UTC update timestamp |

### 2.2 `subscriptions`
Stores active, historical, and extended subscription access for candidates and organizations.
| Column | Type | Nullable | Description |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | NO | Primary key |
| `sub_id` | VARCHAR(64) | NO | Unique identifier (`SUB-XXXXXXXX`) |
| `user_id` | INTEGER | NO | FK to `users.id` |
| `plan_id` | VARCHAR(64) | NO | Active plan tier |
| `payment_id` | VARCHAR(64) | YES | Payment that funded this entitlement |
| `status` | VARCHAR(32) | NO | `ACTIVE`, `EXPIRED`, `CANCELLED`, `EXTENDED` |
| `seats` | INTEGER | NO | Allocated seats |
| `started_at` | DATETIME | NO | Period start |
| `expires_at` | DATETIME | YES | Period expiration |
| `created_at` | DATETIME | NO | Activation timestamp |

### 2.3 `payment_audit_logs`
Append-only tamper-proof audit trail for regulatory and compliance requirements.
| Column | Type | Nullable | Description |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | NO | Primary key |
| `log_id` | VARCHAR(64) | NO | Unique audit identifier (`log_XXXXXXXX`) |
| `admin_id` | VARCHAR(255) | NO | Initiating user or administrator email |
| `action` | VARCHAR(64) | NO | Event action code |
| `target_type` | VARCHAR(32) | NO | Target entity class (`PAYMENT`, `CONFIG`) |
| `target_id` | VARCHAR(64) | NO | Target entity primary key |
| `details` | TEXT | YES | Human-readable audit narrative |
| `metadata_json` | JSON | YES | Diff snapshot before and after change |
| `created_at` | DATETIME | NO | Tamper-proof UTC timestamp |
