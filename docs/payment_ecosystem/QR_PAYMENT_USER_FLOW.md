# Hirevix QR Payment — Candidate User Flow & Experience

## 1. End-to-End User Experience Overview

The Hirevix manual QR payment flow is engineered to provide an instant, reliable, and guided payment experience for candidates upgrading to paid tiers. It eliminates confusion, enforces mandatory proof collection upfront, and keeps the candidate informed at every step of the verification process.

```mermaid
sequenceDiagram
    autonumber
    actor Candidate
    participant UI as Pricing Page / Billing Desk
    participant Modal as QRPaymentModal
    participant Backend as FastAPI Payment Service
    participant Admin as Finance Admin Desk

    Candidate->>UI: Selects Plan (e.g. Pro ₹99 or Enterprise ₹149)
    UI->>Modal: Opens QRPaymentModal
    Modal->>Modal: Fast Optimistic QR Render (<5ms)
    Modal->>Backend: POST /api/payments/create (plan_id, seats)
    Backend-->>Modal: Official order_id, upi_uri, expiry_at (2h window)
    Candidate->>Candidate: Scans QR code using UPI app (PhonePe / GPay / Paytm)
    Candidate->>Candidate: Completes transfer & notes 12-digit UTR
    Candidate->>Modal: Uploads transaction screenshot + enters UTR
    Modal->>Backend: POST /api/payments/submit (multipart form data)
    Backend->>Backend: Validates magic bytes, duplicate UTR & expiry
    Backend-->>Modal: Returns HTTP 200 (Status: UNDER_REVIEW)
    Modal-->>Candidate: Displays Confirmation Receipt Card
    Candidate->>UI: Navigates to Billing Workspace (shows "Under Review")
    Admin->>Backend: Finance Admin reviews & approves transaction
    Backend-->>UI: Real-time status updates to "Active" Pro access
```

---

## 2. Key User Flow States & Behaviors

### 2.1 Plan Selection & Seat Sizing
- **Free Plan (₹0):** Never triggers payment modal. Seamlessly registers or continues candidate on base free tier.
- **Pro Monthly (₹99):** Single user entitlement. Sets default amount to ₹99.
- **Enterprise (₹149 / member / month):** Displays interactive seat counter:
  - Default: 5 seats ($\text{Total} = ₹745$).
  - Stepper controls (`+` / `-`) or manual input up to 100 seats.
  - Subtotal dynamically calculated on client and enforced on server ($149 \times \text{seats}$).
- **Pro Annual (₹199):** 365 days of full Pro access.

### 2.2 Instant QR Rendering & Order Synchronization
To provide zero latency, the modal generates a client-side QR code immediately using official UPI standard URI format:
`upi://pay?pa=zevkapil@ybl&pn=KAPIL%20DEV%20C&mc=0000&mode=02&purpose=00&am={amount}&cu=INR&tn={order_id}`

Concurrently, a backend order is registered via `POST /api/payments/create`. Once the server responds, authoritative parameters and a 2-hour countdown timer are bound to the session.

### 2.3 Strict Mandatory Screenshot Upload
The modal enforces mandatory evidence upload before submission:
1. **File Type Filter:** Accepts image types (`image/png`, `image/jpeg`, `image/webp`) and `.pdf`.
2. **Interactive Preview:** Displays thumbnail, file name, and file size in megabytes with a remove action button.
3. **Client-side Interception:** Clicking "Submit Payment Proof" without attaching a receipt triggers a prominent notification: *"Payment screenshot receipt is strictly required for manual UPI verification."*

### 2.4 UTR Entry & Formatting
- Accepts 12-character alphanumeric reference codes issued by NPCI banks.
- Automatically strips extraneous spaces, dashes, or formatting characters.
- Requires candidate acknowledgment of verification policy.

### 2.5 Post-Submission Receipt Confirmation
Upon successful proof ingestion:
- Modal transitions to an amber/indigo verification receipt screen.
- Displays:
  - Payment Reference (e.g. `HVX-20261119-000003`)
  - Order ID (e.g. `ORD-20261119-F9944F`)
  - Plan Tier and Amount Paid
  - Candidate UTR
- Provides direct navigation button to the **Billing Workspace** (`/billing`).

### 2.6 Candidate Billing Workspace & Action Required Flow
When candidates visit `/billing` or `/account`:
1. **Under Review State:** Order appears in the transaction history table with a pulsing amber `Under Review` badge.
2. **Action Required Alert Banner:** If a Finance Admin requests clarification, a high-visibility alert banner appears at the top:
   - Displays the exact note from the finance operator (e.g. *"Please provide an uncropped screenshot showing the full bank transaction UTR"*).
   - "Upload Clarification" button opens the payment modal with existing transaction data preloaded.
   - Resubmission immediately moves the transaction back to `Under Review` and notifies the finance team.
