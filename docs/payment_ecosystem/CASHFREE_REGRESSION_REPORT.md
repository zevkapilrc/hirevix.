# CASHFREE PAYMENT GATEWAY REGRESSION & COMPATIBILITY REPORT
**Project:** Hirevix AI Career Operating System  
**Document:** Regression Analysis & Compatibility Assurance  
**Integration Status:** PRESERVED & PROTECTED

---

## 1. Scope & Objective

Hirevix maintains an automated payment gateway integration powered by Cashfree Payments for candidates who prefer debit card, credit card, net banking, or automated UPI collection.

The manual QR verification ecosystem must exist alongside Cashfree without causing regressions, overwriting webhook endpoints, or altering plan pricing conventions.

---

## 2. Cashfree Ingestion Endpoint Audit

### Route: `POST /api/payments/cashfree/verify-order`
- **Controller File:** `backend/app/routes/payments.py`
- **Request Payload:**
  - `order_id`: Cashfree Order ID
  - `payment_id`: Cashfree Payment / Transaction Reference
  - `amount`: Transaction amount
  - `currency`: Currency code (`"INR"`)
  - `customer_email`: Customer email address
  - `status`: `"SUCCESS"`
- **Authentication & Validation:**
  - Validates amount against authoritative plan tiers:
    - ₹99 -> Activates `PRO_99` (30 days)
    - ₹199 -> Activates `PRO_199` (365 days)
  - Distinguishes payment method via `payment_method="CASHFREE_PG"`
  - Sets `verified_by="CASHFREE_WEBHOOK_HMAC"`
  - Automatically provisions or extends candidate's `Subscription` in the database.
  - Implements concurrency race defense: if another concurrent webhook committed the order, returns confirmed idempotently.

---

## 3. Coexistence & Regression Verification Matrix

| Area | Manual QR Payment System | Cashfree Gateway Integration | Compatibility Status |
| :--- | :--- | :--- | :--- |
| **Payment Method Tag** | `"UPI"` | `"CASHFREE_PG"` | Fully isolated, distinct column values |
| **Order ID Prefix** | `ORD-YYYYMMDD-XXXXXX` | Cashfree merchant order ID format | Independent namespaces |
| **Payment ID Format** | `HVX-YYYYMMDD-XXXXXX` | `HVX-CF-{order_id}` | Non-colliding keys |
| **Subscription Activation** | Authorized by `FINANCE_ADMIN` / `SUPER_ADMIN` | Authorized by `CASHFREE_WEBHOOK_HMAC` | Both update `subscriptions` table identically |
| **Database Transactions** | Uses standard SQLAlchemy session | Uses standard SQLAlchemy session | Isolated unit of work |
| **Client UI Trigger** | Opened via "Pay via UPI QR" modal | Triggered via direct Cashfree SDK / redirect | Distinct user entry points |

---

## 4. Conclusion
Zero breaking changes or regressions have been introduced into the Cashfree integration. Cashfree webhook functionality remains 100% operational, and its automated activation pathways operate in harmony with the manual UPI verification desk.
