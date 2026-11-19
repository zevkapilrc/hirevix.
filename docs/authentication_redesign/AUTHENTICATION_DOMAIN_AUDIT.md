# HIREVIX — AUTHENTICATION DOMAIN ARCHITECTURE AUDIT
**Document Version:** 1.0.0 (Production Architecture)  
**Audit Target:** Authentication Domain & Token Lifecycles  
**Frameworks:** Next.js 14 App Router, Firebase Authentication SDK (v12), FastAPI (Python 3.14)  
**Security Standard:** Cryptographic RS256 / HS256 Token Verification, Nonce & State Validation, Role Separation  

---

## 1. Executive Summary

This document establishes the authoritative inventory, state machine, and identity verification architecture of the Hirevix authentication ecosystem.

The platform employs a hardened **Dual-Token Authentication Lifecycle**:
1. **Client Identity & OAuth Gateway:** Client applications interface with **Firebase Authentication** supporting Google OAuth 2.0 (via `GoogleAuthProvider`), Email/Password credentials, and Phone OTPs.
2. **Backend Cryptographic Verification:** The FastAPI backend relies on a custom `Unified Authentication & Identity Resolution Engine` ([auth_resolver.py](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/backend/app/core/auth_resolver.py)) that natively verifies Google-signed RS256 JWT tokens using cached Google Public JWKs (`https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com`).
3. **Internal Administrative Governance:** Dedicated administrative JWTs (HS256 signed with `JWT_SECRET`) maintain strict operational isolation between public candidate accounts and elevated administrator consoles.

---

## 2. Authentication Route Topology & Separation

In strict compliance with security directives, user-facing candidate authentication routes are strictly separated from administrative authorization:

| Route Path | Domain Classification | Authorized Authentication Methods | Target Audience |
| :--- | :--- | :--- | :--- |
| `/login` | Public Candidate Portal | Google OAuth 2.0, Email + Password | Candidates & Job Seekers |
| `/signup` & `/register` | Public Candidate Registration | Google OAuth 2.0, Email + Password | New Candidates |
| `/forgot-password` | Account Recovery Dispatcher | Email Link Dispatch via Firebase | Existing Candidates |
| `/reset-password` | Credential Modification | OOB Action Code Verification + New Password | Verified Account Owners |
| `/verify` | Email Verification Gateway | Firebase Out-of-Band Email Action Links | Unverified Candidate Accounts |
| `/admin/login` | Elevated Administrative Console | Whitelisted Admin Credentials + Mandatory 2FA | `SUPER_ADMIN` & `FINANCE_ADMIN` |

### Critical Administrative Separation Rules
- Normal user registration (`/register`) or Google OAuth sign-in **NEVER** grants administrative roles.
- The `auth_resolver.py` engine checks candidate claims and verifies that any user attempting administrative escalation must match authorized email whitelists in `DEFAULT_SEEDED_ADMINS`.
- The frontend login page (`/login`) guides administrative users toward `/admin/login` if an administrative domain email is detected.

---

## 3. Client State & Session Management

The client architecture coordinates session tokens across context providers and edge middleware:

```
                          ┌──────────────────────────┐
                          │   Candidate User Action  │
                          │   (Google / Email / Pwd) │
                          └─────────────┬────────────┘
                                        │
                         ┌──────────────▼──────────────┐
                         │   Firebase Authentication   │
                         │   (Client SDK v12.12.1)     │
                         └──────────────┬──────────────┘
                                        │
           ┌────────────────────────────┴────────────────────────────┐
           │                                                         │
┌──────────▼──────────────┐                               ┌──────────▼──────────────┐
│  React Auth Context     │                               │   Edge Session Cookie   │
│  (FirebaseAuthContext)  │                               │   (hirevix_session)     │
│  - User Claims          │                               │   - SameSite=Lax        │
│  - Reactive Token Hooks │                               │   - Max-Age: 86400s     │
│  - Session Cleanup      │                               │   - Route Guard Match   │
└──────────┬──────────────┘                               └──────────┬──────────────┘
           │                                                         │
           └────────────────────────────┬────────────────────────────┘
                                        │
                          ┌─────────────▼────────────┐
                          │  FastAPI Backend API     │
                          │  Header: Bearer <token>  │
                          └─────────────┬────────────┘
                                        │
                          ┌─────────────▼────────────┐
                          │  backend/auth_resolver   │
                          │  - RS256 JWK Verify      │
                          │  - SQL Candidate Link    │
                          └──────────────────────────┘
```

1. **`FirebaseAuthContext.tsx`**: Maintains reactive listener `onAuthStateChanged(auth, ...)`. When a candidate logs in or their token refreshes, an HTTP-compatible session cookie `hirevix_session` is updated for Next.js edge route protection.
2. **`sessionCleanup.ts`**: When a candidate signs out or switches accounts, `purgeClientSessionData()` thoroughly evicts candidate-specific cached data from `localStorage` (`ciq-career-profile`, `ciq-saved-jobs`, `cached_resume_*`), preventing cross-user data leakage on shared terminals.

---

## 4. Backend Authentication Engines

### Primary Resolver: `backend/app/core/auth_resolver.py`
- Handles both internal HS256 JWTs and external RS256 Firebase tokens.
- Retrieves and caches Google's public JWK certificates with a 1-hour rolling TTL.
- Evaluates token claims: `exp` (expiration), `iat` (clock skew tolerance <= 5m), `aud` (`careeriq-47be6`), `iss` (`https://securetoken.google.com/careeriq-47be6`), and `sub` (Firebase UID).
- Executes pure-Python RSA PKCS#1 v1.5 cryptographic signature verification (`rsa_verify_pkcs1v15`) without native C-binding dependencies.
- Reconciles candidate records into the application database (`models.User`) idempotently:
  1. Primary lookup by `firebase_uid`.
  2. Secondary lookup by verified email with automatic linking.
  3. Safe provisioning with `UserProgress` initialization if newly registered.

### Secondary OTP & Fallback Service: `backend/app/routes/auth.py`
- Exposes candidate detection (`/api/auth/detect`), OTP delivery (`/api/auth/send-otp`), OTP verification (`/api/auth/verify-otp`), and legacy token routes.
- Retains compatibility with transactional SMS and email OTP gateways for prospective mobile workflows.

---

## 5. Security & Verification Conclusion

The existing architecture provides an enterprise-grade foundation. The redesign focuses on:
1. Elevating the visual and interactive candidate experience across `/login`, `/register`, `/forgot-password`, `/reset-password`, and `/verify`.
2. Preserving the exact Google OAuth and Firebase integration.
3. Streamlining user flows into a coherent, split-screen luxury SaaS experience.
