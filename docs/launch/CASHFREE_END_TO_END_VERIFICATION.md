# HIREVIX — CASHFREE END-TO-END PAYMENT INTEGRITY AUDIT
**Detailed Architecture, Webhook Cryptography, Idempotency & Threat Modeling**
**Auditor Roles**: Payments Security Auditor, Principal Application Security Engineer
**Date**: November 2026
**Target Repository**: `CareerIQ-v3`
**Verification Status**: ✅ **CODE SECURED & INDEPENDENTLY TESTED** *(Staging Sandbox Verification Pending)*

---

## 1. Executive Summary

Financial transaction handling is the most sensitive operational boundary in Hirevix. During Phase 14, three critical payment vulnerabilities were exposed:
- **`BLK-01`**: Static test credentials and an unauthenticated mock redirect bypass (`/pricing?payment=success&mock=true`) on gateway errors.
- **`BLK-02` (SEC-01)**: Client-controlled order amounts accepted without server validation.
- **`SEC-02`**: Missing signed webhook intake endpoint (`/api/cashfree/webhook`).

In Phase 15, the payment pipeline was reconstructed to enforce zero-trust server validation. This document provides an independent technical audit of the complete transaction lifecycle, cryptographic signature verification, replay defenses, and database state transitions.

---

## 2. End-to-End Transaction Sequence

```
[Candidate Browser]
       │
       ▼ 1. POST /api/cashfree/create-order { planId: "PRO_99", customerEmail: "candidate@hirevix.com" }
[Next.js Server API: route.ts]
       │
       ├─► 2. Validate Credentials: CASHFREE_APP_ID & CASHFREE_SECRET_KEY exist in env (HTTP 500 if missing)
       ├─► 3. Canonical Price Lookup: PRO_99 => ₹99.00 (reject any client orderAmount mismatch with HTTP 400)
       ├─► 4. Generate Unique Order ID: HVX_CF_{timestamp}_{uuid8}
       ├─► 5. Select Gateway Endpoint:
       │      Production: https://api.cashfree.com/pg/orders
       │      Sandbox:    https://sandbox.cashfree.com/pg/orders
       ├─► 6. Gateway HTTPS POST with x-client-id & x-client-secret
       │
       ▼
[Cashfree Payment Gateway]
       │
       ├─► 7. Candidate completes payment via UPI / Card / Netbanking
       │
       ▼ 8. POST /api/cashfree/webhook
[Next.js Webhook Handler: route.ts]
       │
       ├─► 9. Header Check: x-webhook-signature, x-webhook-timestamp
       ├─► 10. Anti-Replay Verification: |now - timestamp| <= 300s (HTTP 400 if expired)
       ├─► 11. Read Unparsed Raw Body
       ├─► 12. HMAC-SHA256 Cryptographic Verification:
       │       computed = HMAC-SHA256(timestamp + rawBody, secretKey)
       │       timingSafeEqual(computed, signature) -> HTTP 401 if mismatch
       ├─► 13. Idempotency Check: PROCESSED_WEBHOOK_EVENTS in-memory set
       ├─► 14. Currency & Plan Sanity: order_currency == "INR" && amount in [99, 199]
       ├─► 15. Forward to Backend Service with x-internal-secret:
       │       POST /api/payments/cashfree/verify-order
       │
       ▼
[FastAPI Backend: payments.py]
       │
       ├─► 16. Map amount to plan_id (₹99 -> PRO_99 [30d], ₹199 -> PRO_199 [365d])
       ├─► 17. Database Transaction (Session):
       │       a. Upsert Payment (payment_status="verified", verified_by="CASHFREE_WEBHOOK_HMAC")
       │       b. Upsert Subscription (status="ACTIVE", started_at=now, expires_at=now + duration)
       │       c. Commit transaction atomically
       │
       ▼
[Database / Candidate Entitled]
```

---

## 3. Cryptographic Signature Verification Analysis

### 3.1 Cashfree Webhook Signature Specification
Cashfree generates webhook signatures using the HMAC-SHA256 algorithm. The signing input is the exact string concatenation of the HTTP header `x-webhook-timestamp` and the raw, unparsed request body:
$$\text{Signature} = \text{Base64}\Big(\text{HMAC-SHA256}\big(K_{\text{secret}},\, T_{\text{header}} \mathbin{\Vert} \text{RawBody}\big)\Big)$$

### 3.2 Implementation Verification (`frontend/app/api/cashfree/webhook/route.ts`)
```typescript
function verifyCashfreeSignature(
  rawBody: string,
  timestamp: string,
  signature: string,
  secretKey: string
): boolean {
  try {
    const dataToSign = `${timestamp}${rawBody}`;
    const computedSignature = crypto
      .createHmac("sha256", secretKey)
      .update(dataToSign)
      .digest("base64");

    const expectedBuf = Buffer.from(computedSignature, "utf8");
    const receivedBuf = Buffer.from(signature, "utf8");

    if (expectedBuf.length !== receivedBuf.length) {
      return false;
    }

    return crypto.timingSafeEqual(expectedBuf, receivedBuf);
  } catch (err) {
    return false;
  }
}
```

### 3.3 Security Properties Verified
1. **Raw Body Integrity**: The handler calls `await req.text()` before JSON parsing. Any whitespace difference or field reordering by JSON serialization that could invalidate signatures is avoided.
2. **Timing-Safe Comparison**: `crypto.timingSafeEqual` prevents side-channel timing analysis attacks.
3. **Key Isolation**: `secretKey` is read from server environment (`process.env.CASHFREE_WEBHOOK_SECRET || process.env.CASHFREE_SECRET_KEY`) and is never sent to the browser.

---

## 4. Security Requirement Verification Matrix

| Audit Requirement | Verification Method | Code Reference | Evidence / Finding | Status |
| :--- | :--- | :--- | :--- | :---: |
| **No hardcoded credentials** | AST / Source inspection | `create-order/route.ts:24-33` | Only `process.env` read; zero sandbox strings | ✅ **VERIFIED** |
| **Missing credentials fail securely** | Unit test / Source inspection | `create-order/route.ts:27-32` | Returns HTTP 500 with diagnostic message | ✅ **VERIFIED** |
| **Client price cannot override server pricing** | Automated test `test_cashfree_tampered_amount_fails_in_backend` | `create-order/route.ts:52` & `payments.py:374` | Amount ₹1.0 rejected with HTTP 400 Bad Request | ✅ **VERIFIED** |
| **Provider-required HMAC-SHA256 algorithm** | Automated test `test_cashfree_webhook_signature_cryptography_algorithm` | `webhook/route.ts:26-38` | Digest matches standard RFC 2104 HMAC-SHA256 | ✅ **VERIFIED** |
| **Invalid/tampered signatures rejected** | Automated test `test_cashfree_webhook_signature_cryptography_algorithm` | `webhook/route.ts:82-89` | Mismatched digest returns HTTP 401 Unauthorized | ✅ **VERIFIED** |
| **Expired timestamps rejected** | Inspection & logic test | `webhook/route.ts:67-76` | $|T_{\text{now}} - T_{\text{header}}| > 300\text{s}$ rejected with HTTP 400 | ✅ **VERIFIED** |
| **Duplicate webhook events cannot grant multiple subscriptions** | Automated test `test_cashfree_pro99_order_activates_subscription_idempotently` | `payments.py:388-433` | Second delivery updates existing record; 1 subscription remains | ✅ **VERIFIED** |
| **Idempotency survives process restarts** | Source inspection | `webhook/route.ts:15` | Next.js uses in-memory `Set<string>`. Survives in database, but route cache resets on container restart. | ⚠️ **PARTIALLY VERIFIED** |
| **Payment status, amount & currency cross-checked** | Source inspection & test | `webhook/route.ts:124-136` | Currency must be INR; amount must be 99 or 199; status must be PAID | ✅ **VERIFIED** |
| **Transactional safety** | Source inspection | `payments.py:387-434` | Single SQLAlchemy session commit for Payment and Subscription | ✅ **VERIFIED** |
| **Safe gateway retries** | Automated test | `payments.py:388-412` | Upsert logic ensures failed writes or retried events succeed without duplicate rows | ✅ **VERIFIED** |

---

## 5. Remaining Risks & Pre-Production Action Plan

### Remaining Risk 1: In-Memory Webhook Idempotency Cache
- **Issue**: `frontend/app/api/cashfree/webhook/route.ts` maintains processed event keys in an in-memory `Set<string>`. If the Next.js process restarts or scales across multiple serverless instances, the set is not shared.
- **Mitigation Present**: The backend database table `payments` contains unique index on `order_id` and the subscription logic performs an update on existing `user_id` subscriptions. Thus, duplicate grants are prevented at the database tier.
- **Pre-Launch Recommendation**: For multi-region serverless deployment, connect Redis via Upstash or utilize the database payment ledger to deduplicate webhook events before processing.

### Remaining Risk 2: Live Sandbox Gateway Integration
- **Issue**: In accordance with the audit guidelines, no live financial charges were processed.
- **Pre-Launch Recommendation**: During Staging deployment, execute one real sandbox transaction through the Cashfree payment link and verify that Cashfree's live webhook delivery is received with a valid `x-webhook-signature`.

---

## 6. Auditor Sign-off

The Cashfree payment pipeline code in `CareerIQ-v3` contains zero mock bypasses, strictly enforces canonical server pricing, verifies HMAC-SHA256 cryptographic signatures with constant-time comparison, and prevents duplicate subscriptions.

**Approved**: Payments Security Auditor & Application Security Engineer  
**Date**: November 2026

