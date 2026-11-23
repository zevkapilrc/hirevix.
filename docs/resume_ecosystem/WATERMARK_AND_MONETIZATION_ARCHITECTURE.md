# WATERMARK AND MONETIZATION ARCHITECTURE
## Server-Authoritative Entitlement Verification

---

## 1. Monetization Principles

- **Full Intelligence is Always Free**: Every candidate receives the full 28-point ATS audit, full manuscript line annotations, and 1-click fixes without payment blocks.
- **Subtle Free Branding**: Free tier exports include a discreet, elegant footer watermark:
  `Created with Hirevix Resume Studio · hirevix.ai`
- **Pro Tier Entitlement**: Pro subscribers (₹99/mo or $12/mo) can toggle off the watermark and download clean unbranded executive resumes.

---

## 2. Server-Authoritative Verification

Watermark removal cannot be bypassed via local DOM manipulation. The backend endpoint `/api/v1/resume/watermark-entitlement`:
1. Validates the user's JWT bearer token.
2. Checks active subscription status against Stripe/Razorpay records.
3. Returns a signed `export_auth_token` and `eligible_for_watermark_removal` boolean.
4. Server-side PDF export fallback verifies this signature before removing watermarks.
