# HIREVIX — REGISTRATION PAGE DESIGN & USER EXPERIENCE REPORT
**Document Version:** 1.0.0 (Production Release)  
**Routes Supported:** `/register` and `/signup`  
**Design Paradigm:** Premium Cohesive Candidate Onboarding  
**Authentication Providers:** Google OAuth 2.0 & Email/Password Registration  

---

## 1. Executive Summary

The registration experience was re-engineered to mirror the luxury split-screen design system of the login interface. Candidates can register either through one-click **Google OAuth** or via a streamlined **Email Registration Form** with real-time password strength validation and zero extraneous onboarding interrogation.

Both `/register` and `/signup` URLs are fully supported with identical routing semantics.

---

## 2. Layout & Content Architecture

```
┌───────────────────────────────────────────────┬───────────────────────────────────────────────┐
│              LEFT BRAND PANEL (45%)           │           RIGHT REGISTRATION PANEL (55%)      │
│                                               │                                               │
│  [ HIREVIX LOGO ]                             │  [ Back to home ]                             │
│                                               │                                               │
│  [ AI Career Operating System ]               │                                               │
│  Your Next Chapter Starts Here.               │  Create Your Future with Hirevix.             │
│  Build your profile, develop your skills and  │  Start building your career with a connected  │
│  move towards your career goals with one      │  set of intelligent tools.                    │
│  connected platform.                          │                                               │
│                                               │  [ Continue with Google (Official Logo) ]     │
│  ┌─────────────────────────────────────────┐  │                                               │
│  │ Connected Intelligence                  │  │  ── OR CREATE ACCOUNT WITH EMAIL ─────────── │
│  │ 5 Integrated Pillars                    │  │                                               │
│  │ 1. Resume Intelligence (ATS 89%)        │  │  Full Name:        [ Alex Rivera            ] │
│  │ 2. Career Development  (Level 4)        │  │  Email Address:    [ alex.rivera@example.com] │
│  │ 3. Interview Prep     (STAR Defense)    │  │  Password:         [ ••••••••••••       (👁)] │
│  │ 4. Job Opportunities  (92% Fit)         │  │    Strength: Good [====---]                   │
│  │ 5. Learning Progress  (14 Verified)     │  │  Confirm Password: [ ••••••••••••       (👁)] │
│  └─────────────────────────────────────────┘  │  [✓] I agree to the Terms & Privacy Policy    │
│                                               │  [ Create Account ──────────────────────────→]│
│  [🛡️ AES-256 encrypted sessions]              │  Already have an account? Sign In             │
└───────────────────────────────────────────────┴───────────────────────────────────────────────┘
```

---

## 3. Form Fields & Validation Engineering

| Input Field | Validation Criteria | Interactive Behavior | Error Feedback |
| :--- | :--- | :--- | :--- |
| **Full Name** | Required, non-empty, auto-trimmed | Auto-focused on desktop mount | `"Please enter your full name."` |
| **Email Address** | Standard RFC 5322 regex format | Lowercase transformation on submit | `"Please enter a valid email address format."` |
| **Password** | Min 6 characters (recommended 8+) | Visibility toggle (`Eye`/`EyeOff`), real-time strength meter | `"Password must be at least 6 characters."` |
| **Confirm Password**| Exact match with `Password` value | Real-time equality check | `"Passwords do not match."` |
| **Legal Consent** | Boolean acceptance checkbox | Mandatory checked status before dispatch | `"You must agree to the Terms of Service and Privacy Policy."` |

### Real-Time Password Strength Scoring
The password strength meter evaluates entropy using 4 deterministic rules:
1. Minimum length >= 6 characters (1 point)
2. Extended length >= 8 characters (1 point)
3. Mixed casing (both uppercase & lowercase letters) (1 point)
4. Numerical or special character presence (`\d` or `[^A-Za-z0-9]`) (1 point)

The indicator transitions dynamically across five visual states:
- `Score 0`: Too Short (`#E9E2FF`)
- `Score 1`: Minimum (`#DC2626`)
- `Score 2`: Fair (`#F59E0B`)
- `Score 3`: Good (`#6941F5`)
- `Score 4`: Strong (`#10B981`)

---

## 4. Account Linking & Security Enforcement

1. **Dual Route Compatibility:** Created [frontend/app/(auth)/register/page.tsx](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/app/(auth)/register/page.tsx) and updated [frontend/app/(auth)/signup/page.tsx](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/app/(auth)/signup/page.tsx), both mounting `<AuthLayout><UnifiedSignUpForm /></AuthLayout>`.
2. **Duplicate Prevention:** If an email is already registered, Firebase and FastAPI reject the duplicate with `"This email is already registered. Sign in instead."`, preventing accidental account overwrites.
3. **No Administrative Escalation:** Regular registrations are constrained strictly to `role="user"`. Administrative privileges cannot be acquired through candidate registration forms.
