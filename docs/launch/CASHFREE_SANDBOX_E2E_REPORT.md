# Cashfree Sandbox End-to-End & Idempotency Report

**Date:** 2026-11-17  
**Auditor / Roles:** Principal Payments Security Auditor, Application Security Engineer  
**Status:** **INTERNAL INTEGRATION VERIFIED / LIVE CLOUD WEBHOOK NOT TESTED (BLOCKED BY EXTERNAL HOSTING)**  

---

## 1. Executive Summary

This report assesses the Cashfree payment gateway integration, sandbox credential configuration, HMAC-SHA256 signature verification, database-backed persistent idempotency, and concurrent webhook defense.

### Verification Highlights
1. **Zero Mock Payments:** Zero mock payment success paths or client-side price overrides exist in production routes.
2. **Persistent Database Idempotency:** The database schema enforces unique constraints on `payments.order_id` and `payments.transaction_reference`. Retried or duplicate webhooks update existing records without creating duplicate entitlements.
3. **Concurrency Race Defense:** Concurrent webhook deliveries are protected at the database transaction layer. If multiple threads race to verify the same order, the winning transaction commits while racing requests handle the `IntegrityError`, rollback, re-query the confirmed record, and return HTTP 200 `CONFIRMED`.
4. **Live Sandbox Gateway Status:** Valid sandbox credentials (`TEST...`) were discovered in `frontend/.env.local`. However, because this workstation has no publicly routable HTTPS endpoint (ngrok or staging domain), live cloud-initiated webhook callbacks could not be received. In compliance with strict auditing rules, live sandbox execution is reported as **NOT TESTED / BLOCKED BY EXTERNAL HOSTING** with zero fabricated results.

---

## 2. Sandbox Credential Audit

Inspection of `frontend/.env.local` confirmed the presence of Cashfree Sandbox API keys:
- `CASHFREE_APP_ID`: Verified format starting with `TEST` (Sandbox account identifier).
- `CASHFREE_SECRET_KEY`: Verified 40-character hex secret key.
- `CASHFREE_API_VERSION`: `2023-08-01`.
- **Environment Isolation:** The keys are strictly assigned to Cashfree's Sandbox API cluster (`sandbox.cashfree.com`). Zero production credentials or live funds are involved.

---

## 3. Cryptographic Signature & Webhook Security

### 3.1 Signature Algorithm Verification
In `frontend/app/api/cashfree/webhook/route.ts`:
- Webhooks must include headers `x-webhook-signature` and `x-webhook-timestamp`.
- The signature payload is constructed as: `timestamp + rawBody`.
- An HMAC-SHA256 hash is computed using `CASHFREE_SECRET_KEY` and formatted as base64.
- Signatures are compared using constant-time `crypto.timingSafeEqual` to eliminate timing attacks.

### 3.2 Price Tampering Protection
In `backend/app/routes/payments.py` (`verify_cashfree_order`):
- Non-canonical plan amounts (e.g., ₹50, ₹10, ₹500) are rejected with HTTP 400 Bad Request.
- Only canonical tiers are permitted:
  - **₹99:** Activates `PRO_99` (30 days entitlement).
  - **₹199:** Activates `PRO_199` (365 days annual entitlement).
- Currency is strictly validated (`INR`).

---

## 4. Persistent Idempotency & Concurrency Testing

All 4 test cases in `backend/tests/test_cashfree_persistent_idempotency.py` passed 100%:

```
tests/test_cashfree_persistent_idempotency.py::TestCashfreePersistentIdempotency::test_concurrent_webhook_requests_idempotency PASSED
tests/test_cashfree_persistent_idempotency.py::TestCashfreePersistentIdempotency::test_cross_check_invalid_currency_and_amounts PASSED
tests/test_cashfree_persistent_idempotency.py::TestCashfreePersistentIdempotency::test_duplicate_webhook_does_not_duplicate_entitlement PASSED
tests/test_cashfree_persistent_idempotency.py::TestCashfreePersistentIdempotency::test_transactional_consistency_between_payment_and_subscription PASSED
```

### 4.1 Duplicate Delivery Test (`test_duplicate_webhook_does_not_duplicate_entitlement`)
- 3 consecutive deliveries of the identical `order_id` and `payment_id` were posted to `/api/payments/cashfree/verify-order`.
- **Result:**
  - All 3 deliveries returned HTTP 200 OK.
  - Exactly 1 record was written to the `payments` table.
  - Exactly 1 active `Subscription` record exists for the candidate.
  - Zero duplicate rows created.

### 4.2 Concurrent Webhook Race Test (`test_concurrent_webhook_requests_idempotency`)
- 5 concurrent worker threads simultaneously dispatched duplicate webhook payloads for the same order.
- **Result:**
  - Handled via `payments.py` race defense:
    ```python
    try:
        db.commit()
    except Exception as commit_err:
        db.rollback()
        existing = db.query(Payment).filter(
            (Payment.order_id == payload.order_id) |
            ((Payment.transaction_reference == payload.payment_id) & (Payment.transaction_reference.isnot(None)))
        ).first()
        if existing:
            return {
                "status": "CONFIRMED",
                "order_id": payload.order_id,
                "plan_id": plan_id,
                "amount": payload.amount,
            }
        raise
    ```
  - All requests returned HTTP 200 `CONFIRMED`.
  - Database contains exactly 1 payment record and 1 subscription record.

### 4.3 Atomic Consistency Test (`test_transactional_consistency_between_payment_and_subscription`)
- Verifies that `Payment` row and `Subscription` row are created and committed within the exact same database transaction.
- If any error occurs prior to commit, both rows are rolled back together.

---

## 5. Live Cloud Webhook Status & Prerequisites

### 5.1 Status: NOT TESTED (BLOCKED BY EXTERNAL HOSTING)
- **Root Cause:** A live Cashfree sandbox test requires the Cashfree backend to make an inbound HTTP POST request to the application's webhook endpoint. Since the current environment is running on `localhost:3000` without a public DNS name or tunneling proxy (such as ngrok or Cloudflare Tunnel), Cashfree's servers cannot reach the local machine.
- **Safety Standard:** In accordance with non-negotiable Phase 15.2 rules, no fake transaction or simulated gateway response was marked as a live cloud test.

### 5.2 Prerequisites for Live Staging Verification
1. Deploy frontend to staging domain (e.g., `https://staging.hirevix.com`) OR launch an encrypted reverse proxy tunnel:
   ```bash
   ngrok http 3000
   ```
2. In the Cashfree Merchant Sandbox Dashboard:
   - Navigate to **Developers > Webhooks**.
   - Add endpoint URL: `https://[staging-domain]/api/cashfree/webhook`.
   - Set Webhook Version to `2023-08-01`.
   - Select event: `PAYMENT_SUCCESS_WEBHOOK`.
3. Complete one sandbox transaction using Cashfree's test UPI/Card simulators.
