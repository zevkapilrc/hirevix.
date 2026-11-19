# HIREVIX PAYMENT ARCHITECTURE SPECIFICATION
**Project:** Hirevix AI Career Operating System  
**Document:** System Architecture & Topology  
**Version:** 3.0 Enterprise

---

## 1. Architectural Topology Overview

The Hirevix Payment Ecosystem connects candidate billing, QR code generation, evidence handling, finance desk verification, and subscription entitlement provisioning.

```mermaid
flowchart TD
    subgraph Client ["Frontend (Next.js 14)"]
        Pricing["Pricing Page / Billing Workspace"]
        QRModal["QR Payment Modal"]
        BankChecklist["Payment Instructions & UPI Intent"]
        UploadProof["UTR & Screenshot Form"]
        CandidateStatus["Subscription / Payment Tracking"]
    end

    subgraph Backend ["FastAPI Payment Core"]
        PlansConfig["Plans Engine (Single Source of Truth)"]
        CreateRoute["POST /api/payments/create"]
        SubmitRoute["POST /api/payments/submit"]
        AuthStream["GET /api/payments/{id}/proof"]
        CashfreeHook["POST /api/payments/cashfree/verify-order"]
    end

    subgraph AdminDesk ["Finance Admin Console"]
        AdminAuth["Admin RBAC (SUPER_ADMIN / FINANCE_ADMIN)"]
        PendingQueue["Verification Queue (/admin/payments)"]
        ApproveAction["POST /api/admin/payments/{id}/approve"]
        RejectAction["POST /api/admin/payments/{id}/reject"]
        ReqInfoAction["POST /api/admin/payments/{id}/request-info"]
    end

    subgraph Persistence ["Persistence Layer"]
        DB[("SQLite / PostgreSQL career_iq.db")]
        SecureStorage[("Secure File Storage: uploads/payment_proofs/")]
        AuditStream[("Immutable Audit Stream")]
    end

    Pricing -->|Selects Plan & Seats| CreateRoute
    CreateRoute -->|Validates & Price Calculation| PlansConfig
    CreateRoute -->|Initializes Order| DB
    CreateRoute -->|Dynamic URI & QR Info| QRModal
    QRModal --> BankChecklist
    BankChecklist --> UploadProof
    UploadProof -->|Submits UTR + Screenshot File| SubmitRoute
    SubmitRoute -->|Magic Bytes & File Storage| SecureStorage
    SubmitRoute -->|Transitions to UNDER_REVIEW| DB
    SubmitRoute -->|Logs Action| AuditStream

    PendingQueue -->|Loads Unverified Orders| DB
    PendingQueue -->|Streams Proof Image| AuthStream
    AdminDesk -->|Approve Transaction| ApproveAction
    AdminDesk -->|Reject Transaction| RejectAction
    AdminDesk -->|Request More Info| ReqInfoAction

    ApproveAction -->|Atomic Transaction: Activate Subscription| DB
    ApproveAction -->|Write Audit Log| AuditStream
    DB --> CandidateStatus
    CashfreeHook -->|HMAC Verified Order| DB
```

---

## 2. Component Breakdown

### 2.1 Pricing & Plans Configuration (`backend/app/core/plans.py`)
- Single source of truth for pricing:
  - **Free:** ₹0 (non-payable)
  - **Pro Monthly:** ₹99 / month (30 days)
  - **Enterprise:** ₹149 / member / month (seat-based multiplier calculated as `seats * 149.0`)
  - **Pro Annual:** ₹199 / year (365 days)
- Clients can request a `plan_id` and optional `seats`. The server strictly looks up the unit price, multiplies by validated seat count, and creates the immutable order snapshot.

### 2.2 Payment State Machine
Every payment transitions through strict lifecycle states:

```mermaid
stateDiagram-v2
    [*] --> PENDING_PAYMENT: User selects plan
    PENDING_PAYMENT --> UNDER_REVIEW: User submits UTR & screenshot
    PENDING_PAYMENT --> EXPIRED: Window passes (2 hrs)
    UNDER_REVIEW --> APPROVED: Finance Admin validates against bank
    UNDER_REVIEW --> REJECTED: Invalid reference or fraud
    UNDER_REVIEW --> ACTION_REQUIRED: Clarification needed
    ACTION_REQUIRED --> UNDER_REVIEW: User re-uploads proof
    ACTION_REQUIRED --> REJECTED: User fails to verify
    APPROVED --> [*]: Subscription Activated
    REJECTED --> [*]: User can initiate new order
```

### 2.3 Proof Ingestion & File Storage Subsystem
- **Storage Location:** `uploads/payment_proofs/`
- **Security Boundaries:**
  - Files are stored outside the public document root (`frontend/public/` is bypassed for proofs).
  - Filenames are generated using cryptographic UUIDs: `{payment_id}_{uuid4}{ext}`.
  - Allowed file formats: `.png`, `.jpg`, `.jpeg`, `.webp`, `.pdf`.
  - Max upload size: 5 MB.
  - Magic byte validation: Every file's raw initial byte headers are verified before saving to disk.

### 2.4 Administrative RBAC & Operations
- Strictly two roles:
  1. `SUPER_ADMIN`: Master system access, user oversight, configuration management.
  2. `FINANCE_ADMIN`: Verification desk operations, UTR verification, screenshot inspection, approval, rejection, reconciliation, financial reports.
- Self-approval defense: Admins cannot approve their own payments.
- Atomic execution: An approval transaction atomically updates payment state, inserts/extends the user's subscription, and records the immutable audit log.

---

## 3. Resilience & Failure Modes

| Risk / Failure Mode | Architectural Defense |
| :--- | :--- |
| **Client attempts price manipulation** | Server calculates `amount = price * seats`. Payload amount fields are ignored. |
| **Duplicate UTR submission** | Unique database index on `transaction_reference` + case-insensitive pre-check on submit and approve. |
| **Malicious file upload (e.g. PHP/EXE disguised as PNG)** | Magic bytes verification ensures header matches genuine PNG/JPEG/WEBP/PDF byte patterns. |
| **Unauthenticated access to receipts** | Proof streaming endpoint verifies active session and confirms caller is either the paying candidate or an authorized admin. |
| **Concurrent approval race condition** | Row locking / status verification ensures double approvals are rejected with HTTP 400. |
| **Network disruption during checkout** | Order persists in `pending` state; user can resume submission from their billing workspace. |
