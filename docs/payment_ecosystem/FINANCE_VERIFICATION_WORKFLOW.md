# Hirevix Finance Verification Workflow & Admin Control Center

## 1. Administrative Roles & Scope of Access

Hirevix enforces a strict two-role administrative architecture:

| Administrative Role | Finance Verification Access | Subscription Activation | Audit & Reports | User Administration |
| :--- | :---: | :---: | :---: | :---: |
| **`SUPER_ADMIN`** | Full Access | Full Access | Full Access | Full Access |
| **`FINANCE_ADMIN`** | Full Access | Full Access | Full Access | Restricted |

No other roles (such as Platform Admin, Support Admin, or Moderator) have access to financial ledgers or payment verification.

---

## 2. Finance Operator Review Desk

Finance administrators manage manual UPI verification through two unified consoles:
- **Primary Operational Desk:** `/admin/payments`
- **Executive Finance Ledger:** `/admin/finance/payments`

### 2.1 Queue Filtering & Views
The desk provides real-time status tabs to segment transactions:
1. **Under Review (`submitted`):** Queue of candidates who have transferred funds and uploaded screenshot evidence.
2. **Action Required (`action_required`):** Transactions where the operator requested updated proof or UTR clarification from the candidate.
3. **Verified (`verified`):** Successfully approved payments with active subscriptions.
4. **Rejected (`rejected`):** Transactions that failed bank ledger reconciliation.
5. **All Records:** Comprehensive historical ledger.

### 2.2 Plan & Multi-Seat Visibility
Every transaction displays:
- Plan Tier (`Pro Monthly`, `Enterprise`, `Pro Annual`).
- **Seat Count:** Explicitly shows team member count for Enterprise plans (e.g. `6 seats`).
- **Total Amount:** Expected total calculated server-side ($\text{Seats} \times 149$).
- Candidate Name & Registered Email.
- Submission Timestamp & Expiry Horizon.

---

## 3. Step-by-Step Operator Verification Procedure

```mermaid
flowchart TD
    A[Open /admin/payments] --> B[Filter by 'Under Review']
    B --> C[Click 'Review' on Transaction]
    C --> D[Review Dialog Opens]
    D --> E{Inspect Evidence & UTR}
    E -->|Screenshot clear & UTR matches bank statement| F[Click 'Approve Payment']
    F --> G[Confirm in ConsoleConfirmDialog]
    G --> H[Atomic Activation & Pro Enabled]
    E -->|Screenshot cropped or blurred / UTR missing digits| I[Click 'Request Clarification']
    I --> J[Enter guidance note in Dialog]
    J --> K[Payment marked ACTION_REQUIRED & candidate notified]
    E -->|Fraudulent receipt or no bank credit after 48h| L[Click 'Reject Payment']
    L --> M[Enter rejection reason & confirm]
    M --> N[Payment marked REJECTED]
```

### 3.1 Verification Checklist
Before approving any transaction, the Finance Admin verifies:
1. **Bank Statement Match:** Cross-checks the candidate's 12-digit UTR against the merchant bank statement (Payee: `KAPIL DEV C`, UPI: `zevkapil@ybl`).
2. **Amount Consistency:** Confirms the credited amount equals the exact required sum (e.g. ₹99 for Pro, ₹745 for 5 Enterprise seats).
3. **Receipt Authenticity:** Inspects the authenticated screenshot proof preview in the review drawer to ensure timestamp, payee name, and transaction ID are intact.
4. **Duplicate Prevention:** The backend automatically rejects previously verified UTRs, preventing double-credit fraud.

---

## 4. Operator Actions & Modal Controls

### 4.1 Approve Payment
- **Action:** Clicking "Approve Payment" invokes the `ConsoleConfirmDialog`.
- **System Outcome:**
  - Database status transitions to `verified`.
  - Subscription is atomically activated for the target candidate.
  - Future expiration date is extended without loss of existing active days.
  - Audit log entry `PAYMENT_APPROVED` is persisted with operator ID and timestamp.
  - In-app notification dispatched to candidate.

### 4.2 Request Clarification
- **Action:** Clicking "Request Clarification" prompts the operator for a candidate message.
- **Example Note:** *"Please provide an uncropped screenshot showing the full bank transaction UTR."*
- **System Outcome:**
  - Status updates to `action_required`.
  - Note is recorded in `payments.action_required_note`.
  - Candidate billing workspace immediately displays high-priority alert banner.
  - Audit log entry `PAYMENT_ACTION_REQUIRED` is stored.

### 4.3 Reject Payment
- **Action:** Clicking "Reject Payment" prompts the operator for a mandatory rejection rationale.
- **System Outcome:**
  - Status updates to `rejected`.
  - Candidate is informed of the decision and advised to contact support.
  - Audit log entry `PAYMENT_REJECTED` is recorded.

---

## 5. Ledger Export & Financial Reconciliation
The Finance Admin desk includes a one-click CSV export:
- Fields: `Payment ID`, `Order ID`, `Candidate Email`, `Plan`, `Seats`, `Amount`, `UTR`, `Status`, `Created At`, `Verified At`.
- Enables daily batch matching against bank settlement files.
