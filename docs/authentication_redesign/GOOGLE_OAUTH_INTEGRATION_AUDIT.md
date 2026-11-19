# HIREVIX — GOOGLE OAUTH INTEGRATION & VERIFICATION AUDIT
**Document Version:** 1.0.0 (Production Architecture)  
**Target Integration:** Google OAuth 2.0 / Firebase Authentication Gateway  
**Project ID:** `careeriq-47be6`  
**Auth Domain:** `careeriq-47be6.firebaseapp.com`  
**Security Standard:** RS256 Cryptographic Signature Verification via Google Secure Token Service  

---

## 1. Executive Summary

This audit examines the existing Google OAuth 2.0 implementation powering the Hirevix platform. In accordance with strict non-negotiable project instructions:
- **No secondary Google OAuth application has been created.**
- **Existing OAuth credentials, project IDs, and auth domains are strictly preserved.**
- **No client secrets are exposed to frontend code.**
- **The established Google OAuth flow is preserved and surfaced via an elevated user experience adhering strictly to Google Official Branding Guidelines.**

---

## 2. Google OAuth Configuration Inventory

### Environment & Project Keys
| Configuration Key | Location | Configured Status | Security Profile |
| :--- | :--- | :---: | :--- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | `frontend/.env.local` | ✅ Active | Public Client Identifiers (Firebase Web SDK) |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | `frontend/.env.local` | ✅ Active (`careeriq-47be6.firebaseapp.com`) | Authorized OAuth Redirect Domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | `frontend/.env.local` | ✅ Active (`careeriq-47be6`) | Google Cloud / Firebase Project Boundary |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`| `frontend/.env.local` | ✅ Active | Cloud Storage Bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`| `frontend/.env.local` | ✅ Active | Cloud Messaging Dispatcher |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | `frontend/.env.local` | ✅ Active | Web Client App ID |
| `GOOGLE_CLIENT_ID` | `frontend/.env.local` | ✅ Active | Server-side NextAuth OAuth Profile |
| `GOOGLE_CLIENT_SECRET` | `frontend/.env.local` | ✅ Active (Server Only) | Confidential Server Credential |
| `FIREBASE_PROJECT_ID` | `backend/.env` | ✅ Active (`careeriq-47be6`) | Backend JWT Audience & Issuer Constraint |

---

## 3. End-to-End OAuth Workflow Architecture

The platform executes a secure OAuth 2.0 round-trip utilizing Google Identity Services bridged via the Firebase Web Client SDK:

```
[Candidate Browser]
       │
       ▼ (1) Click "Continue with Google"
[GoogleAuthProvider Setup]
  - Scopes: "email", "profile"
  - Prompt: "select_account"
       │
       ▼ (2) signInWithPopup(auth, provider)
[Google OAuth Accounts Dialog]
  - Origin: https://accounts.google.com/o/oauth2/v2/auth
  - Client: careeriq-47be6.firebaseapp.com
       │
       ▼ (3) User approves credentials
[Google Secure Token Service]
  - Issues RS256 ID Token signed by Google Private Key
       │
       ▼ (4) Firebase SDK receives UserCredential
[Client State & Edge Synchronizer]
  - onAuthStateChanged triggers in FirebaseAuthContext
  - Syncs cookie: hirevix_session=<id_token>
  - Resolves redirect query (/resume/analyze, /dashboard)
       │
       ▼ (5) Authenticated API Request (Header: Bearer <id_token>)
[FastAPI Backend / auth_resolver.py]
  - Extracts Bearer token
  - Verifies token header: alg="RS256", kid exists
  - Fetches cached Google Public JWKs from:
    https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com
  - Performs pure-Python RSA PKCS#1 v1.5 signature verification
  - Validates:
      aud == "careeriq-47be6"
      iss == "https://securetoken.google.com/careeriq-47be6"
      exp > time.time()
  - Reconciles / links candidate in SQL database:
      Look up by firebase_uid -> Match or
      Look up by verified email -> Link firebase_uid -> Match or
      Auto-provision new User + UserProgress
```

---

## 4. Google Branding Guidelines Compliance

The redesigned Google sign-in trigger adheres rigorously to Google's official identity and branding guidelines:

1. **Button Text**: Formatted as `"Continue with Google"`.
2. **Official Google "G" Iconography**:
   - Rendered using the precise official multi-colored SVG coordinates.
   - Exact Google Brand Colors:
     - Blue: `#4285F4`
     - Green: `#34A853`
     - Yellow: `#FBBC05`
     - Red: `#EA4335`
3. **Container Geometry**: White background, crisp neutral border (`#E9E2FF`), subtle shadow, minimum height 42px, and 12px corner radius.
4. **Interaction States**: Hover state with gentle purple glow, active press feedback, and clear progress spinner during popup negotiation (`"Connecting to Google..."`).

---

## 5. Security & Account Linking Policies

1. **Anti-Duplication Standard**: When a user registers via email/password (`user@example.com`) and subsequently signs in using Google with the same email, the backend's `resolve_or_provision_user` identifies the existing SQL record via verified email matching and attaches the `firebase_uid`. Account history, career progression, and ATS resumes remain intact.
2. **Admin Escalation Prevention**: An email authenticated via Google does NOT automatically confer administrative status. The backend checks `is_admin_email_authorized()` against explicit server whitelists before granting elevated privileges.
3. **Open Redirect Defense**: All post-login redirects are validated using `validateRedirectUrl()` ensuring redirects stay within authorized application boundaries.
4. **Resilient Error Mapping**:
   - `auth/popup-closed-by-user`: Handled gracefully without showing raw stack traces.
   - `auth/popup-blocked`: Displays an instruction advising candidates to enable popups.
   - `auth/network-request-failed`: Displays network diagnostics message.
   - `auth/account-exists-with-different-credential`: Instructs candidate to log in using their primary credential method.
