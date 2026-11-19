# Hirevix Career Intelligence Platform — Security, Privacy & Compliance Review

**Date:** November 2024 / Q4 2024  
**Product:** Hirevix AI Career Operating System  
**Document:** `CAREER_SECURITY_REVIEW.md`  
**Status:** Audit Passed & Verified  

---

## 1. Security & Privacy Tenets

The Hirevix Career Intelligence Platform enforces strict data governance across authenticated candidate sessions and public shareable links.

### 1.1 Non-Negotiable Preservation of Privacy Rules
- **No IDOR (Insecure Direct Object Reference)**: Every mutation endpoint (`/passport/evidence/{id}`, `/missions/{id}/status`, `/path/adapt`) verifies that the underlying resource's `user_id` strictly matches `current_user.id`.
- **Zero Client-Side User Spoofing**: Endpoints never trust client-provided user IDs in JSON request bodies. User identity is resolved solely through cryptographically signed session tokens or Bearer headers.
- **Revocable Share Links**: Public Proof-of-Skill Passport links are governed by an unguessable cryptographic slug (`secrets.token_urlsafe(16)`). Disabling `is_public` immediately revokes access with `404 Not Found`.
- **Public Data Sanitization**: Public passport endpoints (`/passport/public/{slug}`) strip internal database IDs, email addresses, phone numbers, and hidden private files.

---

## 2. Zero-Hallucination & AI Boundaries

To protect candidates from fabricated claims or misleading career advice:
1. **Deterministic Business Calculations**:
   - Skill gap identification uses exact set operations between verified candidate skills and canonical role syllabi.
   - 6-Dimensional readiness scoring uses hard mathematical weights ($\sum w_i = 1.0$), eliminating arbitrary numbers.
   - Stage duration is calculated by integer division of milestone hours by weekly hours.
2. **Untrusted LLM Output Sanitization**:
   - Any LLM suggestion (such as career copilot explanations) is validated against typed Pydantic models.
   - If an LLM call fails or times out, the platform falls back to grounded domain blueprints without crashing.

---

## 3. Automated Test Verification Results

All automated security checks were verified in `backend/tests/test_career_intelligence_system.py`:
- `test_passport_idor_protection`: Confirmed that User B cannot delete or modify User A's evidence records (returned `404 Not Found`).
- `test_public_passport_sanitization_and_privacy`: Confirmed that toggling `is_public = False` revokes public access, and verified that internal IDs and emails are never leaked in public payloads.
- `test_career_twin_fresh_user_honest_evaluation`: Confirmed that new users with zero evidence receive an honest, uninflated evaluation (no fake 95% scores).
