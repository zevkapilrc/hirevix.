# HIREVIX RESUME STUDIO 2.0 — SERVER-AUTHORITATIVE WATERMARK SECURITY REPORT
## Cryptographic Watermark Entitlement Architecture

**Author:** Antigravity Autonomous Systems Engineer  
**Date:** November 19, 2026  
**Status:** AUDITED & SECURE  

---

## 1. Security Architecture Principles

In consumer SaaS products, watermark removal is frequently vulnerable to client-side DOM manipulation, localStorage modification, or URL query spoofing. 

Hirevix implements a **zero-trust server-authoritative entitlement model**:

1. **No Client Trust:** Neither `isPro`, URL query parameters (`?pro=true`), nor local boolean flags can bypass watermark injection.
2. **Database Subscription Proof:** The backend strictly queries the `subscriptions` and `users` SQLite tables on every watermark check request.
3. **Cryptographically Signed Token:** An HMAC-SHA256 JWT token (`export_auth_token`) signed with the server's private secret proves entitlement and expires in 1 hour.

---

## 2. Watermark Entitlement Flow

```
┌──────────────┐                 ┌──────────────────────┐                 ┌────────────────────┐
│ CLIENT (APP) │                 │ FASTAPI BACKEND      │                 │ SQLITE DATABASE    │
└──────┬───────┘                 └──────────┬───────────┘                 └─────────┬──────────┘
       │                                    │                                       │
       │ GET /api/v1/resume/watermark-entitlement                                   │
       │ Authorization: Bearer <JWT>        │                                       │
       ├───────────────────────────────────>│                                       │
       │                                    │ Query User & Active Subscription      │
       │                                    ├──────────────────────────────────────>│
       │                                    │<──────────────────────────────────────┤
       │                                    │                                       │
       │                                    │ Verify: plan_id IN ('PRO', 'PRO_PLUS')│
       │                                    │         state === 'PRO_ACTIVE'        │
       │                                    │                                       │
       │                                    │ Generate signed export_auth_token     │
       │                                    │                                       │
       │ { eligible: boolean, token, ... }  │                                       │
       │<───────────────────────────────────┤                                       │
       │                                    │                                       │
       │ IF eligible: Clean Export          │                                       │
       │ ELSE: Inject 'Created with Hirevix'│                                       │
```

---

## 3. Real-World User Verification Test Matrix

Tested against live test database users:

| Test Account | Role / Plan Status | API Response `eligible_for_watermark_removal` | Subscription State | Watermark Rendered |
|---|---|:---:|:---:|:---:|
| Anonymous Visitor | None (Unauthenticated) | `false` | `FREE` | **YES** (`Created with Hirevix`) |
| User 1 (`test_candidate@hirevix.ai`) | Pro Expired (Past due) | `false` | `PRO_EXPIRED` | **YES** (`Created with Hirevix`) |
| User 2 (`candidate_test@hirevix.ai`) | Payment Pending (Unverified) | `false` | `FREE` | **YES** (`Created with Hirevix`) |
| User 3 (`proof_tester@hirevix.ai`) | Active Pro Subscriber | **`true`** | `PRO_ACTIVE` | **NO** (Clean watermark-free document) |

### Playwright Automated Proof
- In Scenario 6, anonymous candidate preview displayed `[data-testid="watermark-free-badge"]` and watermark footer containing text `CREATED WITH HIREVIX`.
- In Scenario 7, User 3 active Pro token was injected into localStorage. Live document preview reloaded, displayed `[data-testid="watermark-pro-badge"]`, and verified that `locator("[data-testid='resume-preview-watermark']").count()` was **exactly 0**.
