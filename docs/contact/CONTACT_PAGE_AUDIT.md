# HIREVIX CONTACT US PAGE — PHASE 1 AUDIT REPORT
## Audit of Existing Marketing Pages, Backend Routing, Email Services & Database State

**Author:** Antigravity Autonomous Systems Engineer  
**Date:** November 19, 2026  
**Status:** AUDIT COMPLETE  
**Repository:** CareerIQ-v3 (Hirevix AI Career OS)  

---

## 1. Executive Summary

A comprehensive repository audit was conducted across the frontend and backend architectures to establish the baseline for the Hirevix Contact Us system (`/contact`).

### Key Audit Findings
1. **Frontend Route & Previous Prototype (`frontend/app/contact/page.tsx`):**
   - A basic frontend page existed that called an unpersisted Next.js API route (`frontend/app/api/contact/route.ts`).
   - The previous page used 6 informal categories, arbitrary priority tiers ("Standard ~12h", "Critical <1h"), and unverified SLA promises that violate the zero-slop factual rules.
   - It did not prefill logged-in user profile data and did not connect to the backend database.
2. **Database State (SQLite `career_iq.db`):**
   - 75 SQLite tables exist covering users, resumes, payments, subscriptions, and interview arena data.
   - **Zero contact tables** exist (`contact_requests` is completely absent). Contact submissions were never persisted or queryable by administrators.
3. **Backend API & Admin Architecture (`backend/app/`):**
   - FastAPI backend has robust JWT authentication, rate limiting, and an immutable audit log (`AdminAuditLog`).
   - Exactly two administrative roles are enforced: `SUPER_ADMIN` and `FINANCE_ADMIN`.
   - No contact endpoints existed in `backend/app/routes/` or `backend/app/routes/admin.py`.
4. **Email Services:**
   - Resend API is configured in `frontend/.env.local`:
     - Key: `RESEND_API_KEY=re_eh9jV7vi_DFffcz8VXT7UGMnR7Qpettrc`
     - Support address: `SUPPORT_EMAIL=hirevix@proton.me`
   - In the backend, `aiosmtplib` and development console-printing fallbacks exist in `backend/app/services/otp_service.py`.
5. **Navigation & Footer Integration:**
   - Global footer (`frontend/src/components/layout/HirevixFooter.tsx`) contains a "Help Center & Support" link pointing to `/contact`, but lacks an explicit, prominent "Contact Us" navigation item under Company.

---

## 2. Gap Analysis Matrix

| Requirement | Current System State | Target State (Phase 2 & 3) |
|---|---|---|
| **Route** | Unconnected client component at `/contact` | Premium, responsive, fully integrated page at `/contact` |
| **Categories** | 6 inconsistent options with priority tiers | Exactly 4 verified categories: General Enquiries, Technical Support, Billing & Payments, Business & Enterprise |
| **Data Persistence** | None (ephemeral email only) | Permanent SQLite storage in `contact_requests` table |
| **Reference ID** | Random `HVX-2026-XXXXXX` | Structured, collision-resistant `HVX-CT-YYYYMMDD-XXXX` |
| **Auth Prefill** | None (always empty form) | Automatic prefill of Full Name & Email for authenticated candidates |
| **Visitor Support** | Partial | Complete support for unauthenticated visitors without account requirements |
| **Admin Control** | Zero admin visibility | Complete `SUPER_ADMIN` portal for search, filtering, and ticket status progression |
| **Admin RBAC** | N/A | Strict enforcement: `SUPER_ADMIN` permitted; `FINANCE_ADMIN` restricted (HTTP 403 Forbidden) |
| **Spam Protection** | Basic regex | Honeypot trap + IP/Email sliding-window rate limiting |
| **Verified Info** | None | Only verified info: `hirevix@proton.me`, `hirevix.ai`, online 24/7 (no fake phone/address) |
| **FAQ System** | 4 generic questions | 7 verified product questions linking to real platform routes (`/resume/builder`, `/pricing`, `/billing`, etc.) |

---

## 3. Infrastructure Reuse Plan

To comply with the strict non-duplication rule:
- **Email:** Reuse the configured `SUPPORT_EMAIL` (`hirevix@proton.me`) and Resend dispatch pipeline with a safe local fallback.
- **Database:** Extend `Base` in `backend/app/models/contact.py` and register in `backend/app/models/__init__.py`.
- **Admin RBAC:** Reuse `require_admin_role([AdminRole.SUPER_ADMIN])` from `backend/app/core/admin_auth.py` and log administrative state modifications to `AdminAuditLog`.
- **UI Components:** Reuse Hirevix design system typography (Satoshi, General Sans), button hierarchy, and navbar/footer layouts.
