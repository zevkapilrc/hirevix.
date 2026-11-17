# HIREVIX — FUNCTIONAL QA & LOGIC PRESERVATION REPORT
## Deterministic Engines • 28-Point ATS Parser • STAR Evidence • Payment Lifecycle

**Product:** HIREVIX — "Your AI Career Operating System"  
**Audit Scope:** Deterministic backend engines, Next.js API routes, FastAPI services, and client state machines  
**Status:** **100% PRESERVED & FUNCTIONAL**  

---

## 1. Deterministic Logic Invariants Preserved

The platform redesign strictly operated as a UI/UX, typography, layout, and copywriting overhaul. All deterministic analytical engines were preserved with 100% logic integrity:

1. **28-Point ATS Compliance Parser:**
   - 5 weighted pillars strictly preserved:
     $$\text{ATS Score} = (\text{Formatting} \times 0.25) + (\text{Keywords} \times 0.25) + (\text{Impact} \times 0.20) + (\text{Sections} \times 0.15) + (\text{Hygiene} \times 0.15)$$
   - Deterministic checklist checks font encoding, single-column vs multi-column parsing, margins, zero table layouts, and section headers.
   - Grade tier thresholds map deterministically: `90-100` (Excellent), `75-89` (Good), `60-74` (Needs Work), `<60` (Critical Fixes).

2. **STAR Bullet Point Validation Rubric:**
   - Validates Situation, Task, Action, and Result structure.
   - Enforces action verb density, measurable numbers/percentages, and scope validation.
   - Strictly prohibits hallucinating credentials or fake numbers.

3. **Career Twin Readiness Formula:**
   - Mathematical formula:
     $$\text{Readiness} = (\text{Core Skills} \times 0.40) + (\text{Experience Align} \times 0.30) + (\text{Verified Artifacts} \times 0.20) + (\text{Interview Practice} \times 0.10)$$
   - Candidate with zero evidence receives honest `0%` readiness with an honest "Foundation" badge rather than fake progress.

4. **Job Tailoring Alignment Scoring:**
   - Mathematical keyword match calculation without keyword stuffing penalties:
     $$\text{Tailoring Score} = (\text{Must-Have Skills} \times 0.35) + (\text{Preferred Skills} \times 0.20) + (\text{Experience Alignment} \times 0.20) + (\text{Evidence} \times 0.15) + (\text{Readability} \times 0.10)$$

---

## 2. Server-Authoritative Subscription & Payment State Machine

The client interface does not maintain authority over license tiers. License states are strictly driven by the database state machine:

```
[FREE] ──(Submit Proof)──> [PAYMENT_PENDING] ──(Admin Verify)──> [PRO_ACTIVE]
                                    │
                              (Admin Reject)
                                    ▼
                             [PAYMENT_FAILED]
```

- **Canonical Pricing:**
  - Free: ₹0
  - Pro Monthly: ₹99 (30 Days)
  - Pro Annual: ₹199 (365 Days)
- **UPI QR URI Builder:** Deterministically generates UPI deep-links containing payee VPA, merchant name, canonical amount, and order reference.
- **UTR Validation:** Rejects inputs shorter than 6 characters or containing invalid formatting.
- **File Proof Guardrails:** Enforces maximum 5MB file upload limit with strict MIME-type validation (`image/png`, `image/jpeg`, `application/pdf`).

---

## 3. Security & Data Isolation Invariants

- **Row-Level Security:** Documents and analyses are strictly isolated by `user_id` authenticated via Supabase / Firebase JWTs.
- **Client Security:** API checkout request bodies do not trust client-supplied `user_id`; user identity is derived server-side from validated Authorization headers.
- **PII Masking:** Public Proof of Skill Passport (`/passport/[slug]`) strips candidate email, phone number, and physical address before public rendering.

