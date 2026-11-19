# HIREVIX — ACCOUNT SETTINGS REPORT
## Account Center, Profile Management, Security Controls & Billing Integration

**Module:** Personal Career Dashboard & User Account Center  
**Routes Covered:** `/settings`, `/profile`, `/pricing`, `/billing`  
**Components:**
- `frontend/src/components/settings/HirevixSettingsView.tsx`
- `frontend/src/components/account/UserProfileWorkspace.tsx`
- `frontend/src/components/account/AccountHubNav.tsx`
- `frontend/src/components/navigation/UserAccountDropdown.tsx`

---

## 1. SETTINGS ARCHITECTURE & TABS

The Account Settings experience (`/settings`) is organized into five structured management sections:

```
┌────────────────────────────────────────────────────────┐
│  HIREVIX ACCOUNT SETTINGS & PREFERENCES                │
├────────────────────────────────────────────────────────┤
│ TAB 1: GENERAL & PROFILE INFORMATION                   │
│ - Full Name, Preferred Display Name                    │
│ - Email Address (Read-only / verified status indicator)│
│ - Phone Number, Primary Location / Timezone            │
│ - Bio & Professional Headline                          │
├────────────────────────────────────────────────────────┤
│ TAB 2: PRIVACY & SECURITY CONTROLS                     │
│ - Password Update (Current password, New, Confirm)     │
│ - Two-Factor Authentication (2FA status & setup)       │
│ - Active Login Sessions (IP, device, last active time) │
│ - Data Export (Download candidate data JSON)           │
│ - Account Deletion / Deactivation Request Protocol     │
├────────────────────────────────────────────────────────┤
│ TAB 3: NOTIFICATIONS & COMMUNICATIONS                  │
│ - Email Alerts: Application status changes             │
│ - Email Alerts: Weekly momentum & learning digests     │
│ - In-App Alerts: Mock interview feedback ready         │
│ - Product announcements & feature releases             │
├────────────────────────────────────────────────────────┤
│ TAB 4: PLANS & BILLING MANAGEMENT                      │
│ - Current Plan: Free / Pro / Enterprise                │
│ - Payment History & Transaction Receipts (INR/UPI)     │
│ - Daily Quota Entitlements (Scans, Interviews, Depth)  │
│ - One-click Upgrade to Pro (₹99/mo) / Enterprise (₹149)│
├────────────────────────────────────────────────────────┤
│ TAB 5: CONNECTED ACCOUNTS & INTEGRATIONS               │
│ - GitHub Profile & Repository Sync                     │
│ - LinkedIn Profile & Export Integration                │
│ - Google Account Authentication Status                 │
└────────────────────────────────────────────────────────┘
```

---

## 2. USER PROFILE WORKSPACE (`/profile`)

The User Profile Workspace allows candidates to configure their full career profile:
- **Personal Information:** Name, Location, Email, Phone, Portfolio, GitHub, LinkedIn.
- **Career Preferences:** Target Role, Target Salary Range, Preferred Locations, Work Modes (Remote, Hybrid, Onsite).
- **Technical Skills Inventory:** Add/remove technical skills with proficiency tags (Beginner, Intermediate, Advanced, Expert).
- **Experience & Education:** Chronological work history and academic qualifications.
- **Profile Completeness Calculator:** Evaluates field completeness and feeds directly into the Dashboard profile readiness widget.

---

## 3. BILLING & SUBSCRIPTION INTEGRATION

- **Transparent Pricing Verification:**
  - **Free Plan:** ₹0 (5 ATS Scans/day, 1 Mock Interview, Community Job Matches).
  - **Pro Plan:** ₹99/month (Unlimited ATS Scans, Voice/Video Mocks, Priority Matches).
  - **Enterprise Plan:** ₹149/member/month (Team analytics, custom rubrics, API access).
- **Payment Gateway:** Cashfree / UPI merchant integration with verified payment verification webhook flow.
- **Zero Paywalls Rule:** Active development enforces no artificial blocks or paywalls.
