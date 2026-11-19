# Hirevix Subscription Activation & Entitlement Specification

## 1. Principles of Subscription Management

Subscription activation in Hirevix is strictly governed by server-side business logic and transactional integrity:
1. **Single Source of Truth:** Entitlements and quotas are never determined or mutated by client-side requests.
2. **Atomic Ingestion:** Payment status updates, subscription creation/extension, and audit logging execute within a single atomic database transaction.
3. **No Loss of Paid Time:** If a candidate upgrades or renews an existing active subscription, the new duration is stacked onto their current expiration date.
4. **Multi-Seat Quota Sizing:** Enterprise plans store seat counts on both the payment record and subscription entity, scaling quotas and permissions accordingly.

---

## 2. Plan Entitlements & Pricing Baseline

| Plan Parameter | Free Tier | Pro Monthly | Enterprise Tier | Pro Annual |
| :--- | :---: | :---: | :---: | :---: |
| **Plan Identifier** | `FREE` | `PRO_99` | `ENTERPRISE_149` | `PRO_199` |
| **Price** | ₹0 | ₹99 | ₹149 / member / month | ₹199 |
| **Billing Interval** | Forever | Monthly (30 days) | Monthly (30 days) | Annual (365 days) |
| **Per-Seat Sizing** | No (1 user) | No (1 user) | **Yes (Multi-seat)** | No (1 user) |
| **Active Resumes** | 1 | 10 | Unlimited / Org | 10 |
| **ATS Analyses** | 2 / month | 30 / month | 60 / seat / month | 30 / month |
| **Mock Interviews** | 2 / month | 30 / month | 60 / seat / month | 30 / month |
| **AI Copilot Quota**| 5 / day | 50 / day | 150 / seat / day | 50 / day |
| **Team Workspace** | No | No | **Included** | No |
| **Recruiter Matching**| No | Standard | Priority Cohort | Priority Verified |

---

## 3. Subscription Extension Calculation

When a Finance Admin approves a transaction:

### 3.1 Scenario A: New or Expired Subscription
If the candidate has no prior subscription, or if their previous subscription has expired ($T_{\text{current\_end}} \le T_{\text{now}}$):
$$\text{New End Date} = T_{\text{now}} + \Delta t_{\text{plan}}$$
Where $\Delta t_{\text{plan}} = 30\text{ days}$ for monthly tiers or $365\text{ days}$ for annual tiers.

### 3.2 Scenario B: Active Subscription Extension (Zero-Loss Stacking)
If the candidate holds an active paid plan expiring in the future ($T_{\text{current\_end}} > T_{\text{now}}$):
$$\text{New End Date} = T_{\text{current\_end}} + \Delta t_{\text{plan}}$$
The candidate receives the full benefit of every day previously purchased plus the complete duration of the new order.

---

## 4. Multi-Seat Enterprise Logic
For `ENTERPRISE_149`:
1. **Seat Storage:** Both `payments.seats` and `subscriptions.seats` record the purchased count.
2. **Server-Side Price Validation:**
   $$\text{Expected Total} = 149 \times \text{seats}$$
   Any order submitted with mismatched totals is rejected with HTTP `400 Bad Request`.
3. **Team Roster Quota:** The organization owner's quota pool scales linearly with the confirmed seat count.

---

## 5. Subscription Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> FREE: Account Creation
    FREE --> UNDER_REVIEW: QR Payment Submitted
    UNDER_REVIEW --> ACTION_REQUIRED: Operator Clarification Needed
    ACTION_REQUIRED --> UNDER_REVIEW: Candidate Re-uploads Evidence
    UNDER_REVIEW --> REJECTED: Operator Rejects Payment
    REJECTED --> FREE: Fallback
    UNDER_REVIEW --> PRO_ACTIVE: Operator Approves Payment
    PRO_ACTIVE --> PRO_ACTIVE: Stacking Renewal
    PRO_ACTIVE --> PRO_EXPIRED: Expiration Date Passed
    PRO_EXPIRED --> UNDER_REVIEW: New Renewal Submitted
```

---

## 6. Audit Logging & Candidate Notifications
Upon successful activation:
1. **Audit Event:** Persists `PAYMENT_APPROVED` in `audit_logs` containing:
   - Admin Actor ID & Email
   - Candidate Target ID
   - Payment ID & Order ID
   - Approved Amount, Plan ID, and Seats
2. **In-App Notification:** Generates high-priority notification:
   *"Your Pro subscription has been verified and activated! Enjoy full premium access."*
