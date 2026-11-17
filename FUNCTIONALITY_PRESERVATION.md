# HIREVIX — FUNCTIONALITY & BACKEND INTEGRATION PRESERVATION
**Product:** HIREVIX — Your AI Career Operating System  
**Standard:** Strict Preservation Contract for FastAPI, ATS Engine, Auth & Payments  
**Status:** Architecture Blueprint (Step 4)  
**Date:** November 2026  

---

## 1. Absolute Preservation Invariant

> [!IMPORTANT]
> The platform redesign operates strictly at the **UI/UX, Information Architecture, and Frontend Presentation layer**. No backend services, Python deterministic engines, or PostgreSQL database schemas may be rewritten, bypassed, or replaced with hardcoded mock stubs.

All existing API contracts, authentication boundaries, and state machines documented below must be preserved with 100% integrity.

---

## 2. Preserved Backend Engines & API Contracts

### 2.1 ATS 28-Point Deterministic Engine & Parser
- **Core Technology:** Python-based document parser (`backend/app/routes/ats.py` and `resume.py`) using `pdfminer.six`, `python-docx`, and regex structural validators.
- **28-Point Deterministic Rubric:**
  1. File Parseability (extractable text vs. scanned image)
  2. Contact Information Presence (Email, Phone, Location, LinkedIn)
  3. Professional Summary Quality (Length, clarity, lack of first-person pronouns)
  4. Section Header Standardization (Work Experience, Education, Skills)
  5. Chronological Flow & Date Consistency
  6. Action Verb Frequency & Initial Capitalization
  7. Quantifiable Metric Density (% increases, revenue, scale)
  8. STAR Framework Alignment (Situation, Task, Action, Result)
  9. Tech Stack & Hard Skill Extraction
  10. Soft Skill Over-saturation Check
  11. Education Credential Formatting (Degree, Institution, Graduation Year)
  12. Typography & Margin Compliance
  13. Bullet Point Density & Line Wrap Checks
  14-28. Additional layout, keyword density, and ATS reader parsing rules.
- **Contract Endpoints:**
  - `POST /api/v1/resume/parse-ats`: Accepts multipart form file (PDF, DOCX) and returns structured JSON text blocks.
  - `POST /api/v1/resume/score-deterministic`: Computes 0-100 deterministic score and issue lists (`critical`, `warning`, `passed`).
  - *Rule:* The frontend must never generate random or fake scores. All score readouts must be bound directly to engine output.

---

### 2.2 User Authentication & Isolation Contract
- **Session Layer:** Supabase / Firebase authentication issuing secure JWT bearer tokens.
- **Tenant Isolation:** Every document, resume, and application record in the database is partitioned by `auth.uid()`.
- *Rule:* Never use shared global UI state that could leak one user's resume data or application history to another user session.

---

### 2.3 Subscription State Machine & Pro Gating
The subscription status is governed strictly by the backend server. The frontend must never optimistically unlock Pro features without server validation.

```mermaid
stateDiagram-v2
  [*] --> FREE
  FREE --> PAYMENT_PENDING: User submits UPI UTR Proof or initiates checkout
  PAYMENT_PENDING --> PRO_ACTIVE: Admin verifies UTR or gateway webhook confirms
  PAYMENT_PENDING --> PAYMENT_FAILED: Admin rejects invalid UTR proof
  PRO_ACTIVE --> PRO_EXPIRED: Billing cycle concludes without renewal
  PAYMENT_FAILED --> FREE: Grace period closes
  PRO_EXPIRED --> FREE: Downgrades to free limits
```

### Supported Server Tier States:
1. `FREE`: Default tier (1 active resume, standard templates, basic ATS checks).
2. `PAYMENT_PENDING`: Proof submitted, awaiting admin verification desk review. Displays informative status banner to user.
3. `PRO_ACTIVE`: Full access to all 15 templates, unlimited 28-point scans, and AI assistant.
4. `PAYMENT_FAILED`: UTR rejected by admin or card charge declined. User is prompted to re-enter valid proof.
5. `PRO_EXPIRED`: Subscription ended; user documents remain safe in read-only/free edit mode.

---

### 2.4 UPI QR Payment & Manual Verification Desk
- **Workflow Integrity:**
  1. User selects Pro plan and views merchant UPI QR code.
  2. User makes payment via PhonePe / GPay / Paytm and receives a 12-digit UTR (Unique Transaction Reference).
  3. User enters UTR and uploads screenshot proof via `POST /api/v1/payments/upi-proof`.
  4. Backend assigns order status `PAYMENT_PENDING`.
  5. Admin views submission in `/admin/upi-verification` with screenshot preview.
  6. Admin clicks `[Approve]` (`POST /api/v1/admin/upi/verify`), triggering atomic state transition to `PRO_ACTIVE` and sending confirmation email.
- *Rule:* Do not replace this workflow with automated fake confirmations.

---

### 2.5 AI Writing Assistance & Grounding Bounds
- **Engine:** Google Gemini API (`@google/generative-ai`) integrated via server-side endpoints.
- **Anti-Hallucination Guardrail:** AI prompts for resume tailoring and STAR bullet point optimization must strictly receive the user's existing work experience as context.
- *Rule:* AI is prohibited from inventing fake employment dates, fake company names, or fabricated technical degrees. Every suggestion must be presented with an explicit "Accept / Reject" toggle for user review.

---

### 2.6 Application Tracker & Job Aggregation
- **Endpoints:**
  - `GET /api/v1/jobs/applications`: Fetches user's active application records.
  - `POST /api/v1/jobs/applications/update-status`: Persists Kanban column transitions.
- *Rule:* Column reordering and status updates must persist to PostgreSQL and handle rollback on network failure.

