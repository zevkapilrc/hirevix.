# HIREVIX — COMPLETE API & ENDPOINT INVENTORY

**Total Next.js Edge / Node API Routes:** 22

**Total FastAPI Enterprise Endpoints:** 503

**Audit Date:** November 6, 2026

---

## 1. Next.js API Routes (BFF / Edge Proxies)

| Index | HTTP Endpoint | File Path | Scope & Functionality |
|---|---|---|---|
| 01 | `/api/admin/notifications` | `frontend/app/api/admin/notifications/route.ts` | Admin Webhook / Management |
| 02 | `/api/ai/analyze` | `frontend/app/api/ai/analyze/route.ts` | AI Generation / LLM Proxy |
| 03 | `/api/ai/generate-summary-objective` | `frontend/app/api/ai/generate-summary-objective/route.ts` | AI Generation / LLM Proxy |
| 04 | `/api/ai/predict` | `frontend/app/api/ai/predict/route.ts` | AI Generation / LLM Proxy |
| 05 | `/api/analyze-resume` | `frontend/app/api/analyze-resume/route.ts` | Document Extraction & Analysis |
| 06 | `/api/cashfree/create-order` | `frontend/app/api/cashfree/create-order/route.ts` | Payment Gateway Order Creation |
| 07 | `/api/contact` | `frontend/app/api/contact/route.ts` | Edge / Service Function |
| 08 | `/api/groq` | `frontend/app/api/groq/route.ts` | Edge / Service Function |
| 09 | `/api/interview/elevenlabs/signed-url` | `frontend/app/api/interview/elevenlabs/signed-url/route.ts` | Interview Audio / TTS Proxy |
| 10 | `/api/interview/tts` | `frontend/app/api/interview/tts/route.ts` | Interview Audio / TTS Proxy |
| 11 | `/api/jobs` | `frontend/app/api/jobs/route.ts` | Edge / Service Function |
| 12 | `/api/learning` | `frontend/app/api/learning/route.ts` | Edge / Service Function |
| 13 | `/api/notifications` | `frontend/app/api/notifications/route.ts` | WebPush & VAPID Delivery |
| 14 | `/api/notifications/cron/re-engagement` | `frontend/app/api/notifications/cron/re-engagement/route.ts` | WebPush & VAPID Delivery |
| 15 | `/api/notifications/preferences` | `frontend/app/api/notifications/preferences/route.ts` | WebPush & VAPID Delivery |
| 16 | `/api/notifications/subscriptions` | `frontend/app/api/notifications/subscriptions/route.ts` | WebPush & VAPID Delivery |
| 17 | `/api/notifications/track` | `frontend/app/api/notifications/track/route.ts` | WebPush & VAPID Delivery |
| 18 | `/api/notifications/vapid-public-key` | `frontend/app/api/notifications/vapid-public-key/route.ts` | WebPush & VAPID Delivery |
| 19 | `/api/parse-resume` | `frontend/app/api/parse-resume/route.ts` | Document Extraction & Analysis |
| 20 | `/api/resume/analysis/[id]` | `frontend/app/api/resume/analysis/[id]/route.ts` | Document Extraction & Analysis |
| 21 | `/api/resume/my-analyses` | `frontend/app/api/resume/my-analyses/route.ts` | Document Extraction & Analysis |
| 22 | `/api/resume/parse` | `frontend/app/api/resume/parse/route.ts` | Document Extraction & Analysis |

---

## 2. FastAPI Enterprise Endpoints by Tag / Service Domain

### Tag: `admin` (54 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/admin/ai/retry/{failure_id}` | Retry Ai Failure | `failure_id, token, authorization` | `200, 422` |
| `GET` | `/api/v1/admin/ai/telemetry` | Get Ai Telemetry | `token, authorization` | `200, 422` |
| `GET` | `/api/v1/admin/audit-logs` | Get Audit Logs | `limit, action, token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/auth/login` | Admin Login Step1 | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/admin/auth/logout` | Admin Logout | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/auth/refresh` | Admin Refresh Token | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/auth/verify` | Verify Admin Session | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/auth/verify-2fa` | Admin Verify Step2 2Fa | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/dashboard` | Get Admin Dashboard | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/jobs/disable-listing` | Disable Job Listing | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/jobs/providers` | Get Job Providers | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/jobs/providers/{provider_id}/toggle` | Toggle Job Provider | `provider_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/jobs/telemetry` | Get Jobs Telemetry | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/notifications/broadcast` | Send Broadcast | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/notifications/broadcasts` | List Broadcasts | `token, authorization` | `200, 422` |
| `GET` | `/api/v1/admin/organizations` | List Admin Organizations | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/organizations` | Create Admin Organization | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/admin/organizations/{org_id}/status` | Update Org Status | `org_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/payments` | List Payments | `status_filter, plan, search, token, authorization` | `200, 422` |
| `GET` | `/api/v1/admin/payments/config` | Get Payment Config Admin | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/payments/config` | Update Payment Config Admin | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/admin/payments/config/upload-qr` | Upload Payment Qr Admin | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/payments/stats` | Get Payment Stats Admin | `token, authorization` | `200, 422` |
| `GET` | `/api/v1/admin/payments/{payment_id}` | Get Payment Details Admin | `payment_id, token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/payments/{payment_id}/approve` | Approve Payment | `payment_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/payments/{payment_id}/proof` | View Payment Proof Admin | `payment_id, token, authorization` | `200, 422` |
| `GET` | `/api/v1/admin/payments/{payment_id}/proof-image` | View Payment Proof Image Admin | `payment_id, token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/payments/{payment_id}/reject` | Reject Payment | `payment_id, token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/admin/payments/{payment_id}/verify` | Approve Payment | `payment_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/security/admins` | List Admins | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/security/admins/invite` | Invite Admin | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/admin/security/admins/{admin_id}/status` | Toggle Admin Status | `admin_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/settings` | Get System Settings | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/settings` | Update System Settings | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/subscriptions` | List Subscriptions | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/subscriptions/{sub_id}/cancel` | Cancel Subscription | `sub_id, token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/admin/subscriptions/{sub_id}/extend` | Extend Subscription | `sub_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/support/tickets` | List Support Tickets | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/support/tickets/{ticket_id}/reply` | Reply Support Ticket | `ticket_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/system-health` | Get System Health | `token, authorization` | `200, 422` |
| `GET` | `/api/v1/admin/taxonomy/hierarchy` | Get Taxonomy Hierarchy | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/taxonomy/item` | Upsert Taxonomy Item | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/taxonomy/streams` | Get All Taxonomy Streams | `token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/taxonomy/streams` | Register Or Update Taxonomy Stream | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/admin/taxonomy/toggle` | Toggle Taxonomy Item | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/taxonomy/tree` | Get Taxonomy Tree | `token, authorization` | `200, 422` |
| `GET` | `/api/v1/admin/users` | List Admin Users | `search, plan, token, authorization` | `200, 422` |
| `DELETE` | `/api/v1/admin/users/{user_id}` | Delete User | `user_id, reason, token, authorization` | `200, 422` |
| `GET` | `/api/v1/admin/users/{user_id}` | Get User Details | `user_id, token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/users/{user_id}/plan` | Update User Plan | `user_id, token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/admin/users/{user_id}/reset-password` | Reset User Password | `user_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/admin/users/{user_id}/resume` | View User Resume Content | `user_id, token, authorization` | `200, 422` |
| `GET` | `/api/v1/admin/users/{user_id}/resume-view` | View User Resume Content | `user_id, token, authorization` | `200, 422` |
| `POST` | `/api/v1/admin/users/{user_id}/status` | Update User Status | `user_id, token, authorization + [RequestBody]` | `200, 422` |

### Tag: `admin-legacy` (108 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/admin/ai/retry/{failure_id}` | Retry Ai Failure | `failure_id, token, authorization` | `200, 422` |
| `GET` | `/admin/ai/telemetry` | Get Ai Telemetry | `token, authorization` | `200, 422` |
| `GET` | `/admin/audit-logs` | Get Audit Logs | `limit, action, token, authorization` | `200, 422` |
| `POST` | `/admin/auth/login` | Admin Login Step1 | `[RequestBody]` | `200, 422` |
| `POST` | `/admin/auth/logout` | Admin Logout | `token, authorization` | `200, 422` |
| `POST` | `/admin/auth/refresh` | Admin Refresh Token | `[RequestBody]` | `200, 422` |
| `GET` | `/admin/auth/verify` | Verify Admin Session | `token, authorization` | `200, 422` |
| `POST` | `/admin/auth/verify-2fa` | Admin Verify Step2 2Fa | `[RequestBody]` | `200, 422` |
| `GET` | `/admin/dashboard` | Get Admin Dashboard | `token, authorization` | `200, 422` |
| `POST` | `/admin/jobs/disable-listing` | Disable Job Listing | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/jobs/providers` | Get Job Providers | `token, authorization` | `200, 422` |
| `POST` | `/admin/jobs/providers/{provider_id}/toggle` | Toggle Job Provider | `provider_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/jobs/telemetry` | Get Jobs Telemetry | `token, authorization` | `200, 422` |
| `POST` | `/admin/notifications/broadcast` | Send Broadcast | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/notifications/broadcasts` | List Broadcasts | `token, authorization` | `200, 422` |
| `GET` | `/admin/organizations` | List Admin Organizations | `token, authorization` | `200, 422` |
| `POST` | `/admin/organizations` | Create Admin Organization | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/admin/organizations/{org_id}/status` | Update Org Status | `org_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/payments` | List Payments | `status_filter, plan, search, token, authorization` | `200, 422` |
| `GET` | `/admin/payments/config` | Get Payment Config Admin | `token, authorization` | `200, 422` |
| `POST` | `/admin/payments/config` | Update Payment Config Admin | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/admin/payments/config/upload-qr` | Upload Payment Qr Admin | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/payments/stats` | Get Payment Stats Admin | `token, authorization` | `200, 422` |
| `GET` | `/admin/payments/{payment_id}` | Get Payment Details Admin | `payment_id, token, authorization` | `200, 422` |
| `POST` | `/admin/payments/{payment_id}/approve` | Approve Payment | `payment_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/payments/{payment_id}/proof` | View Payment Proof Admin | `payment_id, token, authorization` | `200, 422` |
| `GET` | `/admin/payments/{payment_id}/proof-image` | View Payment Proof Image Admin | `payment_id, token, authorization` | `200, 422` |
| `POST` | `/admin/payments/{payment_id}/reject` | Reject Payment | `payment_id, token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/admin/payments/{payment_id}/verify` | Approve Payment | `payment_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/security/admins` | List Admins | `token, authorization` | `200, 422` |
| `POST` | `/admin/security/admins/invite` | Invite Admin | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/admin/security/admins/{admin_id}/status` | Toggle Admin Status | `admin_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/settings` | Get System Settings | `token, authorization` | `200, 422` |
| `POST` | `/admin/settings` | Update System Settings | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/subscriptions` | List Subscriptions | `token, authorization` | `200, 422` |
| `POST` | `/admin/subscriptions/{sub_id}/cancel` | Cancel Subscription | `sub_id, token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/admin/subscriptions/{sub_id}/extend` | Extend Subscription | `sub_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/support/tickets` | List Support Tickets | `token, authorization` | `200, 422` |
| `POST` | `/admin/support/tickets/{ticket_id}/reply` | Reply Support Ticket | `ticket_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/system-health` | Get System Health | `token, authorization` | `200, 422` |
| `GET` | `/admin/taxonomy/hierarchy` | Get Taxonomy Hierarchy | `token, authorization` | `200, 422` |
| `POST` | `/admin/taxonomy/item` | Upsert Taxonomy Item | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/taxonomy/streams` | Get All Taxonomy Streams | `token, authorization` | `200, 422` |
| `POST` | `/admin/taxonomy/streams` | Register Or Update Taxonomy Stream | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/admin/taxonomy/toggle` | Toggle Taxonomy Item | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/taxonomy/tree` | Get Taxonomy Tree | `token, authorization` | `200, 422` |
| `GET` | `/admin/users` | List Admin Users | `search, plan, token, authorization` | `200, 422` |
| `DELETE` | `/admin/users/{user_id}` | Delete User | `user_id, reason, token, authorization` | `200, 422` |
| `GET` | `/admin/users/{user_id}` | Get User Details | `user_id, token, authorization` | `200, 422` |
| `POST` | `/admin/users/{user_id}/plan` | Update User Plan | `user_id, token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/admin/users/{user_id}/reset-password` | Reset User Password | `user_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/admin/users/{user_id}/resume` | View User Resume Content | `user_id, token, authorization` | `200, 422` |
| `GET` | `/admin/users/{user_id}/resume-view` | View User Resume Content | `user_id, token, authorization` | `200, 422` |
| `POST` | `/admin/users/{user_id}/status` | Update User Status | `user_id, token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/admin/ai/retry/{failure_id}` | Retry Ai Failure | `failure_id, token, authorization` | `200, 422` |
| `GET` | `/api/admin/ai/telemetry` | Get Ai Telemetry | `token, authorization` | `200, 422` |
| `GET` | `/api/admin/audit-logs` | Get Audit Logs | `limit, action, token, authorization` | `200, 422` |
| `POST` | `/api/admin/auth/login` | Admin Login Step1 | `[RequestBody]` | `200, 422` |
| `POST` | `/api/admin/auth/logout` | Admin Logout | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/auth/refresh` | Admin Refresh Token | `[RequestBody]` | `200, 422` |
| `GET` | `/api/admin/auth/verify` | Verify Admin Session | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/auth/verify-2fa` | Admin Verify Step2 2Fa | `[RequestBody]` | `200, 422` |
| `GET` | `/api/admin/dashboard` | Get Admin Dashboard | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/jobs/disable-listing` | Disable Job Listing | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/jobs/providers` | Get Job Providers | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/jobs/providers/{provider_id}/toggle` | Toggle Job Provider | `provider_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/jobs/telemetry` | Get Jobs Telemetry | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/notifications/broadcast` | Send Broadcast | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/notifications/broadcasts` | List Broadcasts | `token, authorization` | `200, 422` |
| `GET` | `/api/admin/organizations` | List Admin Organizations | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/organizations` | Create Admin Organization | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/admin/organizations/{org_id}/status` | Update Org Status | `org_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/payments` | List Payments | `status_filter, plan, search, token, authorization` | `200, 422` |
| `GET` | `/api/admin/payments/config` | Get Payment Config Admin | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/payments/config` | Update Payment Config Admin | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/admin/payments/config/upload-qr` | Upload Payment Qr Admin | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/payments/stats` | Get Payment Stats Admin | `token, authorization` | `200, 422` |
| `GET` | `/api/admin/payments/{payment_id}` | Get Payment Details Admin | `payment_id, token, authorization` | `200, 422` |
| `POST` | `/api/admin/payments/{payment_id}/approve` | Approve Payment | `payment_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/payments/{payment_id}/proof` | View Payment Proof Admin | `payment_id, token, authorization` | `200, 422` |
| `GET` | `/api/admin/payments/{payment_id}/proof-image` | View Payment Proof Image Admin | `payment_id, token, authorization` | `200, 422` |
| `POST` | `/api/admin/payments/{payment_id}/reject` | Reject Payment | `payment_id, token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/admin/payments/{payment_id}/verify` | Approve Payment | `payment_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/security/admins` | List Admins | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/security/admins/invite` | Invite Admin | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/admin/security/admins/{admin_id}/status` | Toggle Admin Status | `admin_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/settings` | Get System Settings | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/settings` | Update System Settings | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/subscriptions` | List Subscriptions | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/subscriptions/{sub_id}/cancel` | Cancel Subscription | `sub_id, token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/admin/subscriptions/{sub_id}/extend` | Extend Subscription | `sub_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/support/tickets` | List Support Tickets | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/support/tickets/{ticket_id}/reply` | Reply Support Ticket | `ticket_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/system-health` | Get System Health | `token, authorization` | `200, 422` |
| `GET` | `/api/admin/taxonomy/hierarchy` | Get Taxonomy Hierarchy | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/taxonomy/item` | Upsert Taxonomy Item | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/taxonomy/streams` | Get All Taxonomy Streams | `token, authorization` | `200, 422` |
| `POST` | `/api/admin/taxonomy/streams` | Register Or Update Taxonomy Stream | `token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/admin/taxonomy/toggle` | Toggle Taxonomy Item | `token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/taxonomy/tree` | Get Taxonomy Tree | `token, authorization` | `200, 422` |
| `GET` | `/api/admin/users` | List Admin Users | `search, plan, token, authorization` | `200, 422` |
| `DELETE` | `/api/admin/users/{user_id}` | Delete User | `user_id, reason, token, authorization` | `200, 422` |
| `GET` | `/api/admin/users/{user_id}` | Get User Details | `user_id, token, authorization` | `200, 422` |
| `POST` | `/api/admin/users/{user_id}/plan` | Update User Plan | `user_id, token, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/admin/users/{user_id}/reset-password` | Reset User Password | `user_id, token, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/admin/users/{user_id}/resume` | View User Resume Content | `user_id, token, authorization` | `200, 422` |
| `GET` | `/api/admin/users/{user_id}/resume-view` | View User Resume Content | `user_id, token, authorization` | `200, 422` |
| `POST` | `/api/admin/users/{user_id}/status` | Update User Status | `user_id, token, authorization + [RequestBody]` | `200, 422` |

### Tag: `analytics` (4 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/v1/analytics/career-forecast` | Career Forecast | `-` | `200` |
| `GET` | `/api/v1/analytics/confidence-score` | Confidence Score | `-` | `200` |
| `GET` | `/api/v1/analytics/skill-gap` | Skill Gap | `-` | `200` |
| `GET` | `/api/v1/analytics/test` | Analytics Test | `-` | `200` |

### Tag: `analytics-legacy` (4 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/analytics/career-forecast` | Career Forecast | `-` | `200` |
| `GET` | `/analytics/confidence-score` | Confidence Score | `-` | `200` |
| `GET` | `/analytics/skill-gap` | Skill Gap | `-` | `200` |
| `GET` | `/analytics/test` | Analytics Test | `-` | `200` |

### Tag: `applications` (6 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/v1/applications` | List Applications | `status, search, authorization` | `200, 422` |
| `POST` | `/api/v1/applications` | Create Application | `authorization + [RequestBody]` | `201, 422` |
| `GET` | `/api/v1/applications/analytics/summary` | Get Application Analytics | `authorization` | `200, 422` |
| `DELETE` | `/api/v1/applications/{app_id}` | Delete Application | `app_id, authorization` | `204, 422` |
| `GET` | `/api/v1/applications/{app_id}` | Get Application | `app_id, authorization` | `200, 422` |
| `PATCH` | `/api/v1/applications/{app_id}` | Update Application | `app_id, authorization + [RequestBody]` | `200, 422` |

### Tag: `applications-legacy` (6 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/applications` | List Applications | `status, search, authorization` | `200, 422` |
| `POST` | `/applications` | Create Application | `authorization + [RequestBody]` | `201, 422` |
| `GET` | `/applications/analytics/summary` | Get Application Analytics | `authorization` | `200, 422` |
| `DELETE` | `/applications/{app_id}` | Delete Application | `app_id, authorization` | `204, 422` |
| `GET` | `/applications/{app_id}` | Get Application | `app_id, authorization` | `200, 422` |
| `PATCH` | `/applications/{app_id}` | Update Application | `app_id, authorization + [RequestBody]` | `200, 422` |

### Tag: `auth` (16 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/auth/detect` | Detect Account | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/auth/login` | Login | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/auth/me` | Get Me | `-` | `200` |
| `POST` | `/api/v1/auth/register` | Register | `[RequestBody]` | `201, 422` |
| `POST` | `/api/v1/auth/send-otp` | Send Otp | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/auth/test` | Auth Test | `-` | `200` |
| `POST` | `/api/v1/auth/token` | Login For Access Token | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/auth/verify-otp` | Verify Otp | `[RequestBody]` | `200, 422` |
| `POST` | `/auth/detect` | Detect Account | `[RequestBody]` | `200, 422` |
| `POST` | `/auth/login` | Login | `[RequestBody]` | `200, 422` |
| `GET` | `/auth/me` | Get Me | `-` | `200` |
| `POST` | `/auth/register` | Register | `[RequestBody]` | `201, 422` |
| `POST` | `/auth/send-otp` | Send Otp | `[RequestBody]` | `200, 422` |
| `GET` | `/auth/test` | Auth Test | `-` | `200` |
| `POST` | `/auth/token` | Login For Access Token | `[RequestBody]` | `200, 422` |
| `POST` | `/auth/verify-otp` | Verify Otp | `[RequestBody]` | `200, 422` |

### Tag: `career` (23 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/career/candidate-profile` | Get Candidate Intelligence Profile | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career/compare` | Compare Career Paths | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career/helix-copilot` | Helix Copilot Endpoint | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career/interview-prep` | Get Interview Prep | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career/job-match` | Get Job Matches | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/career/missions` | List Missions | `target_role, authorization` | `200, 422` |
| `POST` | `/api/v1/career/missions/create` | Create Custom Mission | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career/missions/{mission_id}/status` | Update Mission Status | `mission_id, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/career/passport` | Get User Passport | `authorization` | `200, 422` |
| `PUT` | `/api/v1/career/passport/config` | Update Passport Config | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career/passport/evidence` | Create Passport Evidence | `authorization + [RequestBody]` | `200, 422` |
| `DELETE` | `/api/v1/career/passport/evidence/{evidence_id}` | Delete Passport Evidence | `evidence_id, authorization` | `200, 422` |
| `GET` | `/api/v1/career/passport/public/{slug}` | Get Public Passport | `slug` | `200, 422` |
| `POST` | `/api/v1/career/passport/regenerate-slug` | Regenerate Passport Slug | `authorization` | `200, 422` |
| `POST` | `/api/v1/career/path` | Get Career Path | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career/paths` | Get Personalized Career Paths | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/career/profile` | Get My Career Profile | `authorization` | `200, 422` |
| `POST` | `/api/v1/career/profile` | Generate Career Profile | `authorization + [RequestBody]` | `200, 422` |
| `PUT` | `/api/v1/career/profile` | Update My Career Profile | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career/radar` | Get Personalized Career Radar | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/career/test` | Career Intelligence Test | `-` | `200` |
| `GET` | `/api/v1/career/twin` | Get Career Twin | `target_role, authorization` | `200, 422` |
| `POST` | `/api/v1/career/twin/target-role` | Set Career Twin Target Role | `authorization + [RequestBody]` | `200, 422` |

### Tag: `career-decision` (3 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/decision/bottleneck` | Get Career Bottleneck | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/decision/evaluate` | Evaluate Career Decision | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/decision/feedback` | Record Action Feedback | `[RequestBody]` | `200, 422` |

### Tag: `career-dna` (11 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/career-dna/event` | Record Career Event | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/career-dna/events` | Get Career Events | `user_id, limit, authorization` | `200, 422` |
| `POST` | `/api/v1/career-dna/flow/directions` | Get Flow Directions | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career-dna/flow/evidence-graph` | Get Evidence Relationship Graph | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career-dna/flow/switch-direction` | Switch Career Direction | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career-dna/graph` | Get Intelligence Graph | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career-dna/synthesize` | Synthesize Career Dna | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/career-dna/taxonomy` | Get Career Taxonomy | `active_only` | `200, 422` |
| `GET` | `/api/v1/career-dna/taxonomy/{domain_id}/disciplines` | Get Disciplines For Domain | `domain_id, active_only` | `200, 422` |
| `POST` | `/api/v1/career-dna/transition` | Configure Career Transition | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/career-dna/versions` | Get Career Dna Versions | `user_id, authorization` | `200, 422` |

### Tag: `career-graph` (6 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/career-graph/event` | Dispatch Career Event | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career-graph/next-best-action` | Get Next Best Action | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/career-graph/node/{node_type}/{node_id}` | Inspect Graph Node | `node_type, node_id` | `200, 422` |
| `POST` | `/api/v1/career-graph/query` | Query Career Graph | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career-graph/readiness` | Get Explainable Readiness | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/career-graph/skills/normalize` | Normalize Skills Batch | `[RequestBody]` | `200, 422` |

### Tag: `career-legacy` (23 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/career-intelligence/candidate-profile` | Get Candidate Intelligence Profile | `[RequestBody]` | `200, 422` |
| `POST` | `/api/career-intelligence/compare` | Compare Career Paths | `[RequestBody]` | `200, 422` |
| `POST` | `/api/career-intelligence/helix-copilot` | Helix Copilot Endpoint | `[RequestBody]` | `200, 422` |
| `POST` | `/api/career-intelligence/interview-prep` | Get Interview Prep | `[RequestBody]` | `200, 422` |
| `POST` | `/api/career-intelligence/job-match` | Get Job Matches | `[RequestBody]` | `200, 422` |
| `GET` | `/api/career-intelligence/missions` | List Missions | `target_role, authorization` | `200, 422` |
| `POST` | `/api/career-intelligence/missions/create` | Create Custom Mission | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/career-intelligence/missions/{mission_id}/status` | Update Mission Status | `mission_id, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/career-intelligence/passport` | Get User Passport | `authorization` | `200, 422` |
| `PUT` | `/api/career-intelligence/passport/config` | Update Passport Config | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/career-intelligence/passport/evidence` | Create Passport Evidence | `authorization + [RequestBody]` | `200, 422` |
| `DELETE` | `/api/career-intelligence/passport/evidence/{evidence_id}` | Delete Passport Evidence | `evidence_id, authorization` | `200, 422` |
| `GET` | `/api/career-intelligence/passport/public/{slug}` | Get Public Passport | `slug` | `200, 422` |
| `POST` | `/api/career-intelligence/passport/regenerate-slug` | Regenerate Passport Slug | `authorization` | `200, 422` |
| `POST` | `/api/career-intelligence/path` | Get Career Path | `[RequestBody]` | `200, 422` |
| `POST` | `/api/career-intelligence/paths` | Get Personalized Career Paths | `[RequestBody]` | `200, 422` |
| `GET` | `/api/career-intelligence/profile` | Get My Career Profile | `authorization` | `200, 422` |
| `POST` | `/api/career-intelligence/profile` | Generate Career Profile | `authorization + [RequestBody]` | `200, 422` |
| `PUT` | `/api/career-intelligence/profile` | Update My Career Profile | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/career-intelligence/radar` | Get Personalized Career Radar | `[RequestBody]` | `200, 422` |
| `GET` | `/api/career-intelligence/test` | Career Intelligence Test | `-` | `200` |
| `GET` | `/api/career-intelligence/twin` | Get Career Twin | `target_role, authorization` | `200, 422` |
| `POST` | `/api/career-intelligence/twin/target-role` | Set Career Twin Target Role | `authorization + [RequestBody]` | `200, 422` |

### Tag: `chatbot` (2 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/chatbot/query` | Helix Query | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/chatbot/test` | Helix Test | `-` | `200` |

### Tag: `chatbot-legacy` (2 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/chatbot/query` | Helix Query | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/chatbot/test` | Helix Test | `-` | `200` |

### Tag: `cover-letter` (4 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/cover-letter/formalize` | Formalize Content | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/cover-letter/generate` | Generate Cover Letter | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/cover-letter/rewrite` | Rewrite Content | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/cover-letter/shorten` | Shorten Content | `authorization + [RequestBody]` | `200, 422` |

### Tag: `enterprise` (20 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/enterprise/billing` | Get Enterprise Billing | `-` | `200` |
| `GET` | `/api/enterprise/integrations` | List Enterprise Integrations | `-` | `200` |
| `GET` | `/api/enterprise/opportunities` | List Internal Opportunities | `-` | `200` |
| `GET` | `/api/enterprise/overview` | Get Enterprise Overview | `-` | `200` |
| `GET` | `/api/enterprise/people` | List Enterprise People | `search, department` | `200, 422` |
| `POST` | `/api/enterprise/people/{employee_id}/assign-path` | Assign Development Path | `employee_id + [RequestBody]` | `200, 422` |
| `GET` | `/api/enterprise/settings` | Get Enterprise Settings | `-` | `200` |
| `POST` | `/api/enterprise/settings` | Update Enterprise Settings | `[RequestBody]` | `200, 422` |
| `GET` | `/api/enterprise/talent` | Get Talent Intelligence | `-` | `200` |
| `GET` | `/api/enterprise/teams` | List Enterprise Teams | `-` | `200` |
| `GET` | `/api/v1/enterprise/billing` | Get Enterprise Billing | `-` | `200` |
| `GET` | `/api/v1/enterprise/integrations` | List Enterprise Integrations | `-` | `200` |
| `GET` | `/api/v1/enterprise/opportunities` | List Internal Opportunities | `-` | `200` |
| `GET` | `/api/v1/enterprise/overview` | Get Enterprise Overview | `-` | `200` |
| `GET` | `/api/v1/enterprise/people` | List Enterprise People | `search, department` | `200, 422` |
| `POST` | `/api/v1/enterprise/people/{employee_id}/assign-path` | Assign Development Path | `employee_id + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/enterprise/settings` | Get Enterprise Settings | `-` | `200` |
| `POST` | `/api/v1/enterprise/settings` | Update Enterprise Settings | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/enterprise/talent` | Get Talent Intelligence | `-` | `200` |
| `GET` | `/api/v1/enterprise/teams` | List Enterprise Teams | `-` | `200` |

### Tag: `enterprise-legacy` (10 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/enterprise/billing` | Get Enterprise Billing | `-` | `200` |
| `GET` | `/enterprise/integrations` | List Enterprise Integrations | `-` | `200` |
| `GET` | `/enterprise/opportunities` | List Internal Opportunities | `-` | `200` |
| `GET` | `/enterprise/overview` | Get Enterprise Overview | `-` | `200` |
| `GET` | `/enterprise/people` | List Enterprise People | `search, department` | `200, 422` |
| `POST` | `/enterprise/people/{employee_id}/assign-path` | Assign Development Path | `employee_id + [RequestBody]` | `200, 422` |
| `GET` | `/enterprise/settings` | Get Enterprise Settings | `-` | `200` |
| `POST` | `/enterprise/settings` | Update Enterprise Settings | `[RequestBody]` | `200, 422` |
| `GET` | `/enterprise/talent` | Get Talent Intelligence | `-` | `200` |
| `GET` | `/enterprise/teams` | List Enterprise Teams | `-` | `200` |

### Tag: `gamification` (3 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/v1/gamification/badges` | Get Badges | `-` | `200` |
| `GET` | `/api/v1/gamification/points` | Get Points | `-` | `200` |
| `GET` | `/api/v1/gamification/test` | Gamification Test | `-` | `200` |

### Tag: `gamification-legacy` (3 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/gamification/badges` | Get Badges | `-` | `200` |
| `GET` | `/gamification/points` | Get Points | `-` | `200` |
| `GET` | `/gamification/test` | Gamification Test | `-` | `200` |

### Tag: `interview` (33 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/interview/blueprint` | Generate Blueprint | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interview/categories` | Get Categories | `-` | `200` |
| `POST` | `/api/v1/interview/coding/evaluate` | Evaluate Coding Submission | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interview/companies` | Get Companies | `-` | `200` |
| `GET` | `/api/v1/interview/digital-twin` | Get Interview Digital Twin | `-` | `200` |
| `POST` | `/api/v1/interview/elevenlabs/signed-url` | Get Interview Elevenlabs Signed Url | `authorization, x-user-email + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/interview/evaluate` | Evaluate Answer | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/interview/evaluate-advanced` | Evaluate Answer Advanced | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/interview/followup` | Generate Followup | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interview/hf-sync-status` | Get Hf Sync Status | `-` | `200` |
| `POST` | `/api/v1/interview/job-questions` | Get Job Specific Questions | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/interview/job-war-room` | Generate Job War Room | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/interview/live-turn` | Generate Live Turn | `authorization, x-user-email + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interview/memories` | Get Interview Memories | `-` | `200` |
| `POST` | `/api/v1/interview/memories/add-real` | Add Real Interview Reflection | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interview/project-defense` | Get Project Defense Profile | `project_name` | `200, 422` |
| `GET` | `/api/v1/interview/question-bank` | Get Question Bank | `query, category, difficulty, role, limit` | `200, 422` |
| `GET` | `/api/v1/interview/questions` | Query Question Bank | `query, domain, topic, subtopic, question_type, difficulty, source, verified, page, limit` | `200, 422` |
| `POST` | `/api/v1/interview/questions` | Get Questions | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/interview/questions/seed` | Seed Canonical Question Bank | `-` | `200` |
| `POST` | `/api/v1/interview/questions/submit` | Submit Crowdsourced Question | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interview/questions/taxonomy` | Get Question Taxonomy | `-` | `200` |
| `POST` | `/api/v1/interview/questions/{question_id}/upvote` | Upvote Question | `question_id` | `200, 422` |
| `GET` | `/api/v1/interview/quiz` | Get Interview Quiz | `mode, count, authorization, x-user-email` | `200, 422` |
| `POST` | `/api/v1/interview/resume-questions` | Get Resume Grounded Questions | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interview/resume-xray` | Get Resume Xray Claims | `resume_id` | `200, 422` |
| `POST` | `/api/v1/interview/retry-weak` | Retry Weak Questions | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interview/roles` | Get Roles | `-` | `200` |
| `GET` | `/api/v1/interview/subjects` | Get Subjects | `-` | `200` |
| `POST` | `/api/v1/interview/sync-hf-questions` | Trigger Hf Sync | `-` | `200` |
| `GET` | `/api/v1/interview/synced-questions` | Get Synced Questions | `category, limit` | `200, 422` |
| `GET` | `/api/v1/interview/test` | Interview Test | `-` | `200` |
| `POST` | `/api/v1/interview/tts` | Interview Tts Synthesis | `[RequestBody]` | `200, 422` |

### Tag: `interview-arena` (18 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/interviews/admin/questions/{question_id}/review` | Admin Review Question | `question_id + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interviews/bookmarks` | Get User Bookmarks | `-` | `200` |
| `POST` | `/api/v1/interviews/elevenlabs/signed-url` | Get General Elevenlabs Signed Url | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interviews/history` | Get Interview History | `limit, offset` | `200, 422` |
| `GET` | `/api/v1/interviews/questions/{question_id}` | Get Question Details | `question_id` | `200, 422` |
| `POST` | `/api/v1/interviews/questions/{question_id}/bookmark` | Toggle Question Bookmark | `question_id + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interviews/readiness` | Get Interview Readiness | `-` | `200` |
| `POST` | `/api/v1/interviews/sessions` | Create Interview Session | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interviews/sessions/{session_id}` | Get Session State | `session_id` | `200, 422` |
| `POST` | `/api/v1/interviews/sessions/{session_id}/answer` | Submit Answer | `session_id + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/interviews/sessions/{session_id}/complete` | Complete Session | `session_id` | `200, 422` |
| `POST` | `/api/v1/interviews/sessions/{session_id}/elevenlabs-url` | Get Session Elevenlabs Url | `session_id + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interviews/sessions/{session_id}/feedback` | Get Session Feedback | `session_id` | `200, 422` |
| `POST` | `/api/v1/interviews/sessions/{session_id}/follow-up` | Get Follow Up | `session_id` | `200, 422` |
| `POST` | `/api/v1/interviews/sessions/{session_id}/live-turn` | Handle Session Live Turn | `session_id + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/interviews/sessions/{session_id}/next-question` | Get Next Question | `session_id + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/interviews/tts` | Synthesize Interview Tts | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/interviews/weaknesses` | Get Interview Weaknesses | `-` | `200` |

### Tag: `interview-legacy` (33 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/interview/blueprint` | Generate Blueprint | `[RequestBody]` | `200, 422` |
| `GET` | `/interview/categories` | Get Categories | `-` | `200` |
| `POST` | `/interview/coding/evaluate` | Evaluate Coding Submission | `[RequestBody]` | `200, 422` |
| `GET` | `/interview/companies` | Get Companies | `-` | `200` |
| `GET` | `/interview/digital-twin` | Get Interview Digital Twin | `-` | `200` |
| `POST` | `/interview/elevenlabs/signed-url` | Get Interview Elevenlabs Signed Url | `authorization, x-user-email + [RequestBody]` | `200, 422` |
| `POST` | `/interview/evaluate` | Evaluate Answer | `[RequestBody]` | `200, 422` |
| `POST` | `/interview/evaluate-advanced` | Evaluate Answer Advanced | `[RequestBody]` | `200, 422` |
| `POST` | `/interview/followup` | Generate Followup | `[RequestBody]` | `200, 422` |
| `GET` | `/interview/hf-sync-status` | Get Hf Sync Status | `-` | `200` |
| `POST` | `/interview/job-questions` | Get Job Specific Questions | `[RequestBody]` | `200, 422` |
| `POST` | `/interview/job-war-room` | Generate Job War Room | `[RequestBody]` | `200, 422` |
| `POST` | `/interview/live-turn` | Generate Live Turn | `authorization, x-user-email + [RequestBody]` | `200, 422` |
| `GET` | `/interview/memories` | Get Interview Memories | `-` | `200` |
| `POST` | `/interview/memories/add-real` | Add Real Interview Reflection | `[RequestBody]` | `200, 422` |
| `GET` | `/interview/project-defense` | Get Project Defense Profile | `project_name` | `200, 422` |
| `GET` | `/interview/question-bank` | Get Question Bank | `query, category, difficulty, role, limit` | `200, 422` |
| `GET` | `/interview/questions` | Query Question Bank | `query, domain, topic, subtopic, question_type, difficulty, source, verified, page, limit` | `200, 422` |
| `POST` | `/interview/questions` | Get Questions | `[RequestBody]` | `200, 422` |
| `POST` | `/interview/questions/seed` | Seed Canonical Question Bank | `-` | `200` |
| `POST` | `/interview/questions/submit` | Submit Crowdsourced Question | `[RequestBody]` | `200, 422` |
| `GET` | `/interview/questions/taxonomy` | Get Question Taxonomy | `-` | `200` |
| `POST` | `/interview/questions/{question_id}/upvote` | Upvote Question | `question_id` | `200, 422` |
| `GET` | `/interview/quiz` | Get Interview Quiz | `mode, count, authorization, x-user-email` | `200, 422` |
| `POST` | `/interview/resume-questions` | Get Resume Grounded Questions | `[RequestBody]` | `200, 422` |
| `GET` | `/interview/resume-xray` | Get Resume Xray Claims | `resume_id` | `200, 422` |
| `POST` | `/interview/retry-weak` | Retry Weak Questions | `[RequestBody]` | `200, 422` |
| `GET` | `/interview/roles` | Get Roles | `-` | `200` |
| `GET` | `/interview/subjects` | Get Subjects | `-` | `200` |
| `POST` | `/interview/sync-hf-questions` | Trigger Hf Sync | `-` | `200` |
| `GET` | `/interview/synced-questions` | Get Synced Questions | `category, limit` | `200, 422` |
| `GET` | `/interview/test` | Interview Test | `-` | `200` |
| `POST` | `/interview/tts` | Interview Tts Synthesis | `[RequestBody]` | `200, 422` |

### Tag: `job-tailoring` (5 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/tailor` | Tailor Resume To Job | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/tailor/sample-jd` | Get Sample Job Descriptions | `-` | `200` |
| `POST` | `/api/v1/tailor/session` | Save Tailoring Session | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/tailor/sessions` | List Tailoring Sessions | `authorization` | `200, 422` |
| `GET` | `/api/v1/tailor/sessions/{session_id}` | Get Tailoring Session | `session_id, authorization` | `200, 422` |

### Tag: `job-tailoring-legacy` (5 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/tailor` | Tailor Resume To Job | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/tailor/sample-jd` | Get Sample Job Descriptions | `-` | `200` |
| `POST` | `/api/tailor/session` | Save Tailoring Session | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/tailor/sessions` | List Tailoring Sessions | `authorization` | `200, 422` |
| `GET` | `/api/tailor/sessions/{session_id}` | Get Tailoring Session | `session_id, authorization` | `200, 422` |

### Tag: `jobs` (14 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/v1/jobs/debug/active` | Debug Active Jobs Endpoint | `q, location` | `200, 422` |
| `GET` | `/api/v1/jobs/debug/adzuna` | Debug Adzuna Endpoint | `q, location` | `200, 422` |
| `GET` | `/api/v1/jobs/debug/all` | Debug All Endpoint | `q, location` | `200, 422` |
| `GET` | `/api/v1/jobs/debug/jsearch` | Debug Jsearch Endpoint | `q, location` | `200, 422` |
| `POST` | `/api/v1/jobs/explain` | Explain Job Match | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/jobs/recommendations` | Get Personalized Recommendations | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/jobs/resolve-apply` | Resolve Apply Url Endpoint | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/jobs/save` | Save Job Endpoint | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/jobs/saved` | Get Saved Jobs | `userId` | `200, 422` |
| `POST` | `/api/v1/jobs/saved` | Save Job | `[RequestBody]` | `200, 422` |
| `DELETE` | `/api/v1/jobs/saved/{job_id}` | Delete Saved Job | `job_id, userId` | `200, 422` |
| `POST` | `/api/v1/jobs/score-custom-jd` | Score Custom Job Description | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/jobs/search` | Search Jobs | `q, keyword, location, remote, work_mode, employment_type, experience_level, salary_min, industry, sort, page, limit, authorization, x-user-email` | `200, 422` |
| `POST` | `/api/v1/jobs/track-apply` | Track Apply Click | `[RequestBody]` | `200, 422` |

### Tag: `jobs-legacy` (14 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/jobs/debug/active` | Debug Active Jobs Endpoint | `q, location` | `200, 422` |
| `GET` | `/api/jobs/debug/adzuna` | Debug Adzuna Endpoint | `q, location` | `200, 422` |
| `GET` | `/api/jobs/debug/all` | Debug All Endpoint | `q, location` | `200, 422` |
| `GET` | `/api/jobs/debug/jsearch` | Debug Jsearch Endpoint | `q, location` | `200, 422` |
| `POST` | `/api/jobs/explain` | Explain Job Match | `[RequestBody]` | `200, 422` |
| `POST` | `/api/jobs/recommendations` | Get Personalized Recommendations | `[RequestBody]` | `200, 422` |
| `POST` | `/api/jobs/resolve-apply` | Resolve Apply Url Endpoint | `[RequestBody]` | `200, 422` |
| `POST` | `/api/jobs/save` | Save Job Endpoint | `[RequestBody]` | `200, 422` |
| `GET` | `/api/jobs/saved` | Get Saved Jobs | `userId` | `200, 422` |
| `POST` | `/api/jobs/saved` | Save Job | `[RequestBody]` | `200, 422` |
| `DELETE` | `/api/jobs/saved/{job_id}` | Delete Saved Job | `job_id, userId` | `200, 422` |
| `POST` | `/api/jobs/score-custom-jd` | Score Custom Job Description | `[RequestBody]` | `200, 422` |
| `GET` | `/api/jobs/search` | Search Jobs | `q, keyword, location, remote, work_mode, employment_type, experience_level, salary_min, industry, sort, page, limit, authorization, x-user-email` | `200, 422` |
| `POST` | `/api/jobs/track-apply` | Track Apply Click | `[RequestBody]` | `200, 422` |

### Tag: `learning` (3 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/api/v1/learning/milestone/complete` | Complete Roadmap Milestone | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/learning/personalized` | Get Personalized Learning Path | `-` | `200` |
| `GET` | `/api/v1/learning/test` | Learning Path Test | `-` | `200` |

### Tag: `learning-legacy` (3 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `POST` | `/learning-path/milestone/complete` | Complete Roadmap Milestone | `[RequestBody]` | `200, 422` |
| `GET` | `/learning-path/personalized` | Get Personalized Learning Path | `-` | `200` |
| `GET` | `/learning-path/test` | Learning Path Test | `-` | `200` |

### Tag: `linkedin-optimizer` (3 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/v1/linkedin/keywords` | Get High Value Keywords | `role, authorization` | `200, 422` |
| `POST` | `/api/v1/linkedin/optimize` | Optimize Linkedin Section | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/linkedin/profile-score` | Get Profile Score | `authorization + [RequestBody]` | `200, 422` |

### Tag: `notifications` (1 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/v1/notifications/test` | Notifications Test | `-` | `200` |

### Tag: `notifications-legacy` (1 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/notifications/test` | Notifications Test | `-` | `200` |

### Tag: `payments` (18 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/payments/config` | Get Public Payment Config | `-` | `200` |
| `POST` | `/api/payments/create` | Create Payment | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/payments/my` | Get My Payments | `authorization` | `200, 422` |
| `GET` | `/api/payments/qr-image` | Get Active Qr Image | `-` | `200` |
| `POST` | `/api/payments/submit` | Submit Payment | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/payments/submit-json` | Submit Payment Json | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/payments/subscription-status` | Get Subscription Status | `authorization` | `200, 422` |
| `GET` | `/api/payments/{payment_id}` | Get Payment Details | `payment_id, authorization` | `200, 422` |
| `GET` | `/api/payments/{payment_id}/proof` | Get Payment Proof | `payment_id, token, authorization` | `200, 422` |
| `GET` | `/api/v1/payments/config` | Get Public Payment Config | `-` | `200` |
| `POST` | `/api/v1/payments/create` | Create Payment | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/payments/my` | Get My Payments | `authorization` | `200, 422` |
| `GET` | `/api/v1/payments/qr-image` | Get Active Qr Image | `-` | `200` |
| `POST` | `/api/v1/payments/submit` | Submit Payment | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/payments/submit-json` | Submit Payment Json | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/payments/subscription-status` | Get Subscription Status | `authorization` | `200, 422` |
| `GET` | `/api/v1/payments/{payment_id}` | Get Payment Details | `payment_id, authorization` | `200, 422` |
| `GET` | `/api/v1/payments/{payment_id}/proof` | Get Payment Proof | `payment_id, token, authorization` | `200, 422` |

### Tag: `payments-legacy` (9 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/payments/config` | Get Public Payment Config | `-` | `200` |
| `POST` | `/payments/create` | Create Payment | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/payments/my` | Get My Payments | `authorization` | `200, 422` |
| `GET` | `/payments/qr-image` | Get Active Qr Image | `-` | `200` |
| `POST` | `/payments/submit` | Submit Payment | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/payments/submit-json` | Submit Payment Json | `authorization + [RequestBody]` | `200, 422` |
| `GET` | `/payments/subscription-status` | Get Subscription Status | `authorization` | `200, 422` |
| `GET` | `/payments/{payment_id}` | Get Payment Details | `payment_id, authorization` | `200, 422` |
| `GET` | `/payments/{payment_id}/proof` | Get Payment Proof | `payment_id, token, authorization` | `200, 422` |

### Tag: `progress` (2 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/v1/progress/load` | Load Progress | `-` | `200` |
| `POST` | `/api/v1/progress/save` | Save Progress | `[RequestBody]` | `200, 422` |

### Tag: `progress-legacy` (2 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/progress/load` | Load Progress | `-` | `200` |
| `POST` | `/progress/save` | Save Progress | `[RequestBody]` | `200, 422` |

### Tag: `resume` (27 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/api/v1/resume/analysis/{analysis_id}` | Get Analysis | `analysis_id, authorization` | `200, 422` |
| `GET` | `/api/v1/resume/analysis/{analysis_id}/status` | Get Analysis Status | `analysis_id` | `200, 422` |
| `POST` | `/api/v1/resume/analyze` | Analyze Resume | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/resume/career-analysis` | Career Analysis | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/resume/chat` | Chat With Resume | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/resume/dashboard/{analysis_id}` | Get Dashboard | `analysis_id` | `200, 422` |
| `POST` | `/api/v1/resume/extract-structured` | Extract Structured | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/resume/health` | Health Check | `-` | `200` |
| `POST` | `/api/v1/resume/interview-questions` | Interview Questions | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/resume/jobs/{analysis_id}` | Get Job Matches | `analysis_id` | `200, 422` |
| `GET` | `/api/v1/resume/my-analyses` | List My Analyses | `authorization` | `200, 422` |
| `GET` | `/api/v1/resume/my-resumes` | List My Resumes | `authorization` | `200, 422` |
| `POST` | `/api/v1/resume/parse-only` | Parse Only | `[RequestBody]` | `200, 422` |
| `GET` | `/api/v1/resume/report/{analysis_id}` | Get Report | `analysis_id` | `200, 422` |
| `POST` | `/api/v1/resume/rewrite` | Rewrite Section | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/resume/save-bullet-evidence` | Save Bullet Evidence To Career Dna | `authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/resume/skill-gap` | Skill Gap | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/resume/upload` | Upload Resume | `[RequestBody]` | `200, 422` |
| `POST` | `/api/v1/resume/upload-and-analyze` | Upload And Analyze | `authorization + [RequestBody]` | `200, 422` |
| `DELETE` | `/api/v1/resume/{resume_id}` | Delete Resume By Id | `resume_id, authorization` | `200, 422` |
| `GET` | `/api/v1/resume/{resume_id}` | Get Resume By Id | `resume_id, authorization` | `200, 422` |
| `GET` | `/api/v1/resume/{resume_id}/analysis/{analysis_id}` | Get Scoped Analysis | `resume_id, analysis_id, authorization` | `200, 422` |
| `POST` | `/api/v1/resume/{resume_id}/analyze` | Analyze Scoped Resume | `resume_id, authorization + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/resume/{resume_id}/job-match` | Job Match Resume | `resume_id + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/resume/{resume_id}/optimize` | Optimize Resume Bullets | `resume_id + [RequestBody]` | `200, 422` |
| `POST` | `/api/v1/resume/{resume_id}/reanalyze` | Reanalyze Resume | `resume_id, authorization + [RequestBody]` | `200, 422` |
| `GET` | `/api/v1/resume/{resume_id}/versions` | Get Resume Versions | `resume_id` | `200, 422` |

### Tag: `system` (4 Endpoints)

| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |
|---|---|---|---|---|
| `GET` | `/` | Root | `-` | `200` |
| `GET` | `/api/v1/system/status` | System Status | `-` | `200` |
| `GET` | `/check-keys` | Check Keys | `-` | `200` |
| `GET` | `/health` | Health | `-` | `200` |

