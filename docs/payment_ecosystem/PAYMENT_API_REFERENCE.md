# Hirevix Payment & Subscription Ecosystem — API Reference

## 1. Overview & Authentication Architecture

The Hirevix Payment & Verification Engine exposes RESTful APIs for candidate payment initialization, proof submission, ledger queries, and administrative verification.

All protected candidate routes require an authenticated HTTP Bearer token:
- **Internal Candidate JWT:** Signed with HMAC-SHA256 (`JWT_SECRET`).
- **Firebase ID Token:** RS256 cryptographically verified against official Google JWKs with audience validation.
- **Admin Endpoints:** Require `hv_admin_jwt` cookies or Bearer headers with administrative role verification (`SUPER_ADMIN` or `FINANCE_ADMIN`).

---

## 2. Public Endpoints

### 2.1 Get Public Payment Configuration
Retrieves official merchant receiving details, active UPI configuration, support contact, and server-side pricing definitions.

- **Method:** `GET`
- **Route:** `/api/payments/config`
- **Auth:** Public / Anonymous
- **Response `200 OK`:**
```json
{
  "payee_name": "KAPIL DEV C",
  "upi_id": "zevkapil@ybl",
  "is_active": true,
  "currency": "INR",
  "instructions": null,
  "support_email": "support@hirevix.ai",
  "qr_image_url": "/images/phonepe_qr_card.png",
  "plans": {
    "FREE": {
      "id": "FREE",
      "name": "Free",
      "display_name": "Free (₹0)",
      "price": 0,
      "billing_interval": "forever",
      "is_paid": false
    },
    "PRO_99": {
      "id": "PRO_99",
      "name": "Pro Monthly",
      "display_name": "Pro Monthly (₹99)",
      "price": 99,
      "billing_interval": "monthly",
      "duration_days": 30,
      "is_paid": true
    },
    "ENTERPRISE_149": {
      "id": "ENTERPRISE_149",
      "name": "Enterprise",
      "display_name": "Enterprise (₹149 / member / month)",
      "price": 149,
      "billing_interval": "monthly",
      "duration_days": 30,
      "is_paid": true,
      "is_per_seat": true
    },
    "PRO_199": {
      "id": "PRO_199",
      "name": "Pro Annual",
      "display_name": "Pro Annual (₹199)",
      "price": 199,
      "billing_interval": "yearly",
      "duration_days": 365,
      "is_paid": true
    }
  }
}
```

### 2.2 Get Active Merchant QR Image
Serves the authoritative merchant payment QR card.

- **Method:** `GET`
- **Route:** `/api/payments/qr-image`
- **Auth:** Public
- **Response:** Raw binary image stream (`image/png` or `image/jpeg`).

---

## 3. Candidate Payment Endpoints

### 3.1 Initialize Payment Order
Initializes a new manual UPI QR payment intent. Calculates authoritative total price and assigns a 2-hour order expiration window.

- **Method:** `POST`
- **Route:** `/api/payments/create`
- **Auth:** Candidate Bearer Token
- **Request Body (`application/json`):**
```json
{
  "plan_id": "ENTERPRISE_149",
  "seats": 6
}
```
- **Validation Rules:**
  - `plan_id` must match `PRO_99`, `ENTERPRISE_149`, or `PRO_199`.
  - Free plan (`FREE`) is rejected with HTTP `400 Bad Request` ("Selected plan is free and does not require a payment transaction").
  - `seats` must be $\ge 1$. For non-seat plans (`PRO_99`, `PRO_199`), `seats` is normalized to `1`.
- **Response `200 OK`:**
```json
{
  "payment_id": "HVX-20261119-000003",
  "order_id": "ORD-20261119-F9944F",
  "plan_id": "ENTERPRISE_149",
  "plan_name": "Enterprise",
  "billing_interval": "monthly",
  "duration_days": 30,
  "amount": 894,
  "seats": 6,
  "currency": "INR",
  "upi_id": "zevkapil@ybl",
  "business_name": "KAPIL DEV C",
  "upi_uri": "upi://pay?pa=zevkapil@ybl&pn=KAPIL%20DEV%20C&mc=0000&mode=02&purpose=00&am=894&cu=INR&tn=ORD-20261119-F9944F",
  "qr_image_url": "/images/phonepe_qr_card.png",
  "payment_status": "pending",
  "verification_status": "pending",
  "expiry_at": "2026-11-19T18:03:42.563338",
  "created_at": "2026-11-19T16:03:42.716168"
}
```

### 3.2 Submit Payment Evidence & UTR
Uploads mandatory screenshot evidence and 12-digit UTR reference. Transitions order to `UNDER_REVIEW`.

- **Method:** `POST`
- **Route:** `/api/payments/submit` or `/api/payments/requests/{payment_id}/evidence`
- **Auth:** Candidate Bearer Token
- **Request Content-Type:** `multipart/form-data`
- **Form Fields:**
  - `payment_id` (string, required): Internal payment reference (e.g. `HVX-20261119-000003`).
  - `transaction_reference` (string, required): 12-digit alphanumeric Bank UTR / UPI reference.
  - `proof` (binary file, required): Transaction receipt screenshot (`.png`, `.jpg`, `.jpeg`, `.webp`, `.pdf`). Max 10MB.
- **Validation Rules:**
  - File presence is strictly required. Omitting file returns HTTP `400 Bad Request` ("Payment screenshot proof is mandatory for manual QR payment verification").
  - Magic byte verification is executed to prevent executable disguised payloads.
  - Duplicate UTR check across verified/submitted records. Duplicate returns HTTP `400 Bad Request`.
  - Order expiration check ($T > T_{\text{expiry}}$ returns HTTP `400 Bad Request`).
- **Response `200 OK`:**
```json
{
  "message": "Payment details submitted successfully and queued for verification.",
  "status": "submitted",
  "payment": {
    "id": "HVX-20261119-000003",
    "payment_id": "HVX-20261119-000003",
    "order_id": "ORD-20261119-F9944F",
    "selected_plan": "Enterprise",
    "amount": 894,
    "seats": 6,
    "transaction_reference": "E2ETEST882194",
    "payment_status": "submitted",
    "verification_status": "under_review"
  }
}
```

### 3.3 Candidate Subscription & Quota Status
- **Method:** `GET`
- **Route:** `/api/payments/subscription-status`
- **Auth:** Candidate Bearer Token
- **Response `200 OK`:**
```json
{
  "status": "PRO_ACTIVE",
  "state": "PRO_ACTIVE",
  "is_pro": true,
  "plan_id": "ENTERPRISE_149",
  "subscription": {
    "state": "PRO_ACTIVE",
    "is_pro": true,
    "plan_id": "ENTERPRISE_149",
    "plan_name": "Enterprise",
    "seats": 6,
    "current_period_end": "2026-12-19T16:03:42.716168"
  },
  "quotas": {
    "resume_scans": { "used": 4, "limit": 60, "remaining": 56 },
    "interview_attempts": { "used": 2, "limit": 60, "remaining": 58 }
  }
}
```

### 3.4 Candidate Payment History
- **Method:** `GET`
- **Route:** `/api/payments/my`
- **Auth:** Candidate Bearer Token
- **Response `200 OK`:** Array of candidate's historical payment records including seats, status, UTR, and action required notes.

---

## 4. Finance Admin Control Center Endpoints

**Access Policy:** Enforces RBAC permissions. Allowed roles: `SUPER_ADMIN`, `FINANCE_ADMIN`.

### 4.1 List Financial Transactions
- **Method:** `GET`
- **Route:** `/api/admin/payments`
- **Query Parameters:**
  - `status` (optional): `pending`, `submitted`, `action_required`, `verified`, `rejected`, `all`.
  - `plan` (optional): `PRO_99`, `ENTERPRISE_149`, `PRO_199`.
  - `search` (optional): UTR, email, payment ID, or candidate name.
  - `limit` (default: 50), `offset` (default: 0).
- **Response `200 OK`:** Paginated payment records with summary counts.

### 4.2 Request Payment Clarification
Flags transaction as `action_required` and posts in-app guidance for candidate.

- **Method:** `POST`
- **Route:** `/api/admin/payments/{payment_id}/request-info`
- **Request Body (`application/json`):**
```json
{
  "note": "Please provide an uncropped screenshot showing the full bank transaction UTR."
}
```
- **Response `200 OK`:** Updated payment record with status `"action_required"` and stored audit log entry.

### 4.3 Approve & Verify Payment
Executes atomic subscription activation and audit log generation.

- **Method:** `POST`
- **Route:** `/api/admin/payments/{payment_id}/verify`
- **Request Body (`application/json`):**
```json
{
  "note": "Bank statement reconciled against account reference."
}
```
- **Response `200 OK`:**
```json
{
  "message": "Payment verified and Enterprise subscription activated successfully.",
  "payment_id": "HVX-20261119-000003",
  "status": "verified",
  "subscription": {
    "plan_id": "ENTERPRISE_149",
    "seats": 6,
    "status": "active",
    "current_period_end": "2026-12-19T16:03:42.716168"
  }
}
```

### 4.4 Reject Payment
- **Method:** `POST`
- **Route:** `/api/admin/payments/{payment_id}/reject`
- **Request Body (`application/json`):**
```json
{
  "reason": "Transaction reference not found on bank receiving statement after 48h."
}
```
- **Response `200 OK`:** Updated payment record with status `"rejected"`.

### 4.5 Retrieve Authenticated Payment Screenshot Evidence
Serves receipt image strictly to authorized operators or the transaction owner.

- **Method:** `GET`
- **Route:** `/api/admin/payments/{payment_id}/proof` or `/api/payments/{payment_id}/proof`
- **Response:** Raw binary file stream with appropriate MIME type.
