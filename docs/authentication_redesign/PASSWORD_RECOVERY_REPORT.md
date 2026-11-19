# HIREVIX — PASSWORD RECOVERY & EMAIL VERIFICATION REPORT
**Document Version:** 1.0.0 (Production Release)  
**Target Routes:** `/forgot-password`, `/reset-password`, and `/verify`  
**Security Principles:** Anti-Enumeration Protection, OOB Token Cryptography, Rate-Limiting Cooldowns  

---

## 1. Executive Summary

This report documents the architectural implementation of the Hirevix password recovery and email verification subsystems. The implementation protects candidate privacy by neutralizing email enumeration attacks, validates cryptographic out-of-band (OOB) tokens, and provides clear user feedback across all verification states.

---

## 2. Forgot Password Architecture (`/forgot-password`)

### Anti-Enumeration Privacy Protection
A common security vulnerability in SaaS products is revealing whether an email exists in the database by returning different responses (e.g. `"No account found with this email"` vs `"Email sent"`). 

Hirevix enforces strict **Uniform Anti-Enumeration UX**:
- Regardless of whether an email exists in the candidate database, the interface presents an identical, uniform confirmation message:
  > *"If an account is associated with this email, you will receive instructions to reset your password shortly. Please inspect your spam or junk folder if it does not appear within 2 minutes."*
- This prevents malicious actors from probing the platform to identify registered candidate email addresses.

### Resend Cooldown Rate-Limiter
- A 60-second reactive countdown timer (`resendCooldown`) is activated immediately upon submission.
- The resend button is disabled until the cooldown elapses, mitigating SMTP queue flooding and API abuse.

---

## 3. Reset Password Architecture (`/reset-password`)

The Reset Password interface operates on cryptographic Action Codes dispatched by the Firebase Identity Gateway:

### Out-of-Band (OOB) Code State Machine
```
[User clicks email link: /reset-password?mode=resetPassword&oobCode=XXXX]
                               │
                               ▼
                   verifyPasswordResetCode(auth, oobCode)
                               │
            ┌──────────────────┴──────────────────┐
            │                                     │
       Token Valid                           Token Invalid
            │                                     │
            ▼                                     ▼
[Render Password Reset Form]             [Inspect Error Code]
  - New Password                           ├── "auth/expired-action-code"
  - Confirm Password                       │   └── "This password reset link has expired."
  - Strength Meter                         └── "auth/invalid-action-code"
            │                                  └── "This reset link is invalid or already used."
            ▼
confirmPasswordReset(auth, oobCode, pwd)
            │
            ▼
[Success Confirmation Screen]
  - "Security Credentials Synchronized"
  - CTA: "Proceed to Sign In" (/login)
```

### Password Strength & Validation Rules
- Minimum length: 6 characters (enforced by Firebase) / Recommended: 8+ characters.
- Real-time matching validation between `password` and `confirmPassword`.
- Password visibility toggles for both inputs.

---

## 4. Email Verification Architecture (`/verify`)

The email verification flow supports five dedicated operational states:

| Verification State | Trigger / Condition | UI Component & Action |
| :--- | :--- | :--- |
| **1. Verification Required** | User signed in with `emailVerified === false` | Prominent notification card highlighting user email, instructing user to check inbox. |
| **2. Verification Dispatched** | Initial signup or clicking "Resend Verification" | Success banner confirming fresh link delivery + 60s cooldown countdown. |
| **3. Verification Confirmed** | User verified (`emailVerified === true`) | Green checkmark card: *"Identity Verified. Your profile is authorized to access all Hirevix intelligence tools"* + CTA to `/dashboard`. |
| **4. Refresh Verification** | User clicks "Refresh Status" button | Reactive re-fetch calling `auth.currentUser.reload()`, updating state without full page reload. |
| **5. Account Switching** | User entered incorrect email on registration | Dedicated action: *"Sign out and switch account"*, triggering clean session purge. |
