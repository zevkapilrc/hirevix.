# HIREVIX PRICING PLAN CONFIGURATION
**Technical Specification & Authoritative Server Reference**  
**Version:** 3.0.0  
**Updated:** 2026-11-19

---

## 1. Single Source of Truth Architecture

To prevent client-side price tampering or spoofing, all billing amounts, currencies, and plan intervals are governed strictly by the backend configuration in `backend/app/core/plans.py` and synchronized with client constants in `frontend/src/lib/constants/plans.ts`.

Client applications are never permitted to declare payment amounts; payments must be instantiated against canonical `plan_id` tokens.

```
                    ┌────────────────────────┐
                    │ Client (Pricing Page)  │
                    │ Plan Selected: PRO_99  │
                    └───────────┬────────────┘
                                │
                                ▼ POST /api/v1/payments/create-order
                    ┌────────────────────────┐
                    │ Backend Payment Service│
                    │ Core Plans Lookup      │
                    └───────────┬────────────┘
                                │
                                ▼ Authoritative Price: ₹99.00
                    ┌────────────────────────┐
                    │ UPI Intent / QR Engine │
                    │ am=99.00&cu=INR        │
                    └────────────────────────┘
```

---

## 2. Canonical Plan Tiers

### 2.1. FREE (Community)
- **ID:** `FREE`
- **Price:** ₹0.00 (INR)
- **Billing Interval:** `forever`
- **Target:** Students, fresh learners, self-explorers
- **Entitlements:**
  - 1 Master Active Resume
  - 2 Deterministic ATS Analyses every month
  - 2 Mock Interview Practice Sessions every month
  - Basic Career Roadmap & Aptitude Assessment
  - Public Job Search & Verified Course Listings
  - 5 Daily AI Career Assistance Requests

### 2.2. PRO (Most Popular)
- **ID:** `PRO_99`
- **Aliases:** `pro`, `pro_99`, `pro99`, `monthly`, `pro_monthly`
- **Price:** ₹99.00 (INR)
- **Billing Interval:** `monthly` (30 calendar days)
- **Target:** Active job seekers, engineering graduates, career switchers
- **Entitlements:**
  - 10 Active Resume Drafts
  - 30 Deterministic 28-point ATS Analyses every month
  - 30 Job Description Keyword Tailoring sessions every month
  - Full Access to All 15+ Premium Resume Templates
  - Dynamic Career Twin Digital Modeling & Skill Passport
  - 30 AI Mock Interviews (Speech & Text) every month
  - Unlimited Saved Jobs and Kanban Application Tracker
  - 50 Daily AI Career Assistance Requests

### 2.3. ENTERPRISE (Institutions & Colleges)
- **ID:** `ENTERPRISE_149`
- **Aliases:** `enterprise`, `enterprise_149`, `org`, `organization`, `team`, `college`
- **Price:** ₹149.00 (INR) per member / month
- **Billing Interval:** `monthly` (30 calendar days per seat)
- **Target:** Universities, engineering placement cells, corporate talent teams
- **Entitlements:**
  - Everything in Pro for all assigned members
  - 60 ATS Analyses per member / month
  - 60 Mock Interviews per member / month
  - Dedicated Institutional Team Workspace
  - Centralized Member Management Console & Roster Import
  - Organization Admin Dashboard & Analytics
  - Cohort-wide Skill Gap Telemetry
  - University Placement Readiness Reports
  - Centralized Consolidated Invoicing & Payment Terms

### 2.4. PRO ANNUAL (Legacy / VIP)
- **ID:** `PRO_199`
- **Price:** ₹199.00 (INR) for 365 calendar days
- **Target:** Long-term candidates wanting uninterrupted access

---

## 3. Server-Side Alias Resolution Function

Implemented in `backend/app/core/plans.py`:

```python
PLAN_ALIASES: Dict[str, str] = {
    "free": PlanTier.FREE.value,
    "pro": PlanTier.PRO_99.value,
    "pro_99": PlanTier.PRO_99.value,
    "pro99": PlanTier.PRO_99.value,
    "monthly": PlanTier.PRO_99.value,
    "pro_monthly": PlanTier.PRO_99.value,
    "enterprise": PlanTier.ENTERPRISE_149.value,
    "enterprise_149": PlanTier.ENTERPRISE_149.value,
    "enterprise149": PlanTier.ENTERPRISE_149.value,
    "org": PlanTier.ENTERPRISE_149.value,
    "organization": PlanTier.ENTERPRISE_149.value,
    "college": PlanTier.ENTERPRISE_149.value,
    "team": PlanTier.ENTERPRISE_149.value,
    "pro_plus": PlanTier.PRO_199.value,
    "pro_199": PlanTier.PRO_199.value,
    "annual": PlanTier.PRO_199.value,
    "yearly": PlanTier.PRO_199.value,
}

def normalize_plan_id(plan_id: str) -> str:
    clean = str(plan_id).strip().lower()
    canonical = PLAN_ALIASES.get(clean)
    if canonical:
        return canonical
    upper_clean = str(plan_id).strip().upper()
    if upper_clean in PLANS:
        return upper_clean
    raise ValueError(f"Unknown or unsupported plan: '{plan_id}'.")
```

---

## 4. API Endpoints

1. `GET /api/v1/payments/config`
   - Returns public payee details, merchant UPI ID, active gateway status, and authoritative `PLANS` dictionary.
2. `POST /api/v1/payments/create-order`
   - Accepts `{ "plan_id": "PRO_99" }`.
   - Returns initialized order with server-verified amount (₹99.00) and signed UPI payment string.
3. `POST /api/v1/payments/submit-utr`
   - Accepts 12-digit bank reference number (UTR) and payment screenshot proof.
4. `GET /api/v1/payments/subscription-status`
   - Returns user's active tier, validity expiry timestamp, and remaining daily allowances.
