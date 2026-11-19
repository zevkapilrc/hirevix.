# Hirevix Payment Recovery & Financial Reconciliation Protocol

## 1. Overview & Operational Resilience

In manual QR payment systems, edge cases such as bank delays, partial transfers, expired orders, and cropped receipts can occur. This document defines the standard operating procedures (SOPs) and technical recovery mechanisms to handle all exceptions without losing transaction integrity or candidate trust.

---

## 2. Order Expiration & Late Transfer Recovery

### 2.1 The 2-Hour Order Expiration Rule
When a candidate generates an order, the system assigns a 2-hour validity window (`expiry_at = now + 2 hours`). This prevents stale orders from lingering in the system.

### 2.2 Late Transfer Handling
**Scenario:** A candidate transfers funds via UPI, but submits their UTR and screenshot 3 hours later, after the order has expired.
- **Client Behavior:** The frontend alerts the candidate that the order has expired.
- **Recovery Procedure:**
  1. Candidate initiates a fresh payment intent for the same plan.
  2. Candidate submits the original UTR and transaction screenshot on the new order.
  3. If the UTR was not previously verified, the system accepts the evidence.
  4. If an order remains expired but funds are confirmed in the bank ledger, a `FINANCE_ADMIN` can execute an administrative override via `/api/admin/payments/{payment_id}/verify` with an audit note: *"Late transfer reconciled against bank credit statement"*.

---

## 3. Discrepancy & Underpayment Resolution

### 3.1 Partial / Underpayment (e.g. Paid ₹99 instead of ₹745 for Enterprise)
1. **Detection:** Finance Admin identifies amount mismatch between bank statement and required plan total.
2. **Action:** Operator clicks **Request Clarification** in the review desk.
3. **Message to Candidate:**
   *"We received ₹99 for your order of ₹745 (5 seats). Please transfer the balance amount of ₹646 to complete activation, or contact support to downgrade to Pro Monthly."*
4. **Resolution:**
   - **Option A (Balance Paid):** Candidate uploads proof of second transfer; operator verifies both UTRs and activates Enterprise.
   - **Option B (Downgrade):** Operator modifies order to `PRO_99` (1 seat) and activates 30 days of Pro.

### 3.2 Overpayment
If a candidate accidentally transfers more than the plan price:
1. Operator approves the subscription for the intended tier.
2. Operator logs an audit note with overpayment amount.
3. Finance initiates a direct refund of the excess sum via reverse UPI to the originating VPA.

---

## 4. Duplicate UTR & Fraud Prevention

### 4.1 System Defense Layers
1. **Database Constraint:** `payments.transaction_reference` is checked for collisions across active/submitted/verified records.
2. **Rejection:** Submitting a duplicate UTR immediately throws HTTP `400 Bad Request`:
   *"Transaction reference (UTR) has already been submitted."*
3. **Audit Flagging:** Attempted duplicate submissions are flagged in the admin console for operator review.

---

## 5. Daily Bank Reconciliation Procedure

Every 24 hours, the Finance Administration team executes the following reconciliation checklist:

```mermaid
flowchart LR
    A[Download Daily Bank Statement] --> B[Export Hirevix Verified Ledger CSV]
    B --> C[Match by 12-Digit UTR]
    C --> D{Discrepancies Found?}
    D -->|All Match| E[Mark Daily Batch Reconciled]
    D -->|Bank Credit without Order| F[Log Unallocated Credit]
    D -->|Order Verified without Bank Credit| G[Flag for Fraud Audit]
```

1. **Statement Export:** Download settlement report from the merchant receiving account (`zevkapil@ybl`).
2. **System Export:** Export verified transactions from `/admin/payments` (CSV Export).
3. **Match Rate:** Ensure 100% 1-to-1 matching between bank credit lines and Hirevix `verified` records.
4. **Unallocated Credits:** If money is received without a matching submitted order, the payment is logged in the `unallocated_receipts` ledger. When the candidate contacts support, support matches the VPA and activates the subscription.
