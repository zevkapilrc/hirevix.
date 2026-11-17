# Hirevix Phase 16.0 — Frontend-to-Backend Traceability Matrix

**Date:** 2026-11-17  
**Auditor:** Principal Next.js Engineer, Senior FastAPI Backend Engineer, Database Architect  
**Scope:** Complete interaction-to-endpoint mapping across all 190 routes  

---

## 1. Executive Summary

This matrix establishes the definitive contract between user interactions across all 190 frontend routes and the corresponding FastAPI backend services, Next.js proxy route handlers, database models, and authentication requirements.

### Integration Health Summary
- **Fully Connected Workflows:** Resume upload & 28-point analysis, Cashfree order creation & webhook verification, candidate authentication & session validation, multi-tenant resume isolation, and admin audit logging.
- **Partially Connected / Fallback Workflows:** Some secondary tools (e.g., cover letter generation, LinkedIn optimization) use a resilient fallback pattern (trying backend first, falling back to local client generators if backend fails).
- **Redundant Routes:** Legacy compatibility routes (`/applications` vs `/api/v1/applications`, `/interview` vs `/api/v1/interviews`) are preserved via FastAPI router aliases to prevent breaking legacy consumers.

---

## 2. Master Traceability Matrix

| Route & Component | User Action | Ingress / Client Call | Backend Endpoint | Method | Auth Req | Models / DB Tables | Expected State Behavior |
|---|---|---|---|---|---|---|---|
| **`/resume/analyze`**<br>`UploadZone.tsx` | Drag & drop PDF/DOCX resume | `uploadAndAnalyze()` in `resume-api.ts` | `/api/v1/resume/parse` | `POST` | `Optional[User]` | `resumes`, `resume_analyses`, `ats_scores` | **Loading:** Progress bar with 5 analysis steps<br>**Error:** File size/format toast<br>**Success:** Redirects to `/resume/report/[id]` |
| **`/resume/report/[id]`**<br>`ReportHeader.tsx` | View ATS audit & 28 points | `getAnalysisById()` in `resume-api.ts` | `/api/v1/resume/analysis/{id}` | `GET` | `User` (Owner) | `resumes`, `resume_analyses`, `ats_scores` | **Loading:** Full structural skeleton<br>**Empty:** "Analysis not found" with re-upload CTA<br>**Error:** 403 Forbidden on cross-user access |
| **`/resume/tailoring`**<br>`TailorToJdModal.tsx` | Paste JD to calculate match | `tailorResume()` in `tailoring.py` | `/api/v1/tailor/compare` | `POST` | `User` | `resumes`, `job_matches` | **Loading:** Pulsing comparison rings<br>**Success:** Side-by-side keyword delta & score |
| **`/pricing`**<br>`PricingCard.tsx` | Select Pro Plan (₹99 or ₹199) | `fetch('/api/cashfree/create-order')` | Next.js API handler + Cashfree PG | `POST` | `User` | `payments`, `subscriptions` | **Loading:** Spinner in checkout button<br>**Error:** Gateway unavailable modal<br>**Success:** Opens Cashfree modal |
| **`/api/cashfree/webhook`**<br>Gateway Webhook | Payment completed on Cashfree | Inbound POST from Cashfree | `/api/payments/cashfree/verify-order` | `POST` | Webhook HMAC | `payments`, `subscriptions` | **Idempotent:** Unique check on `order_id` & `transaction_reference`; commits transaction & activates plan |
| **`/interview/arena`**<br>`ArenaSetupCard.tsx` | Start mock interview session | `createInterviewSession()` | `/api/v1/interviews/sessions` | `POST` | `User` | `interview_sessions`, `interview_turns` | **Loading:** Loading room animation<br>**Success:** Navigates to `/interview/session/[id]` |
| **`/interview/session/[id]`**<br>`InterviewConsole.tsx` | Submit answer via voice/text | `submitAnswerTurn()` | `/api/v1/interviews/sessions/{id}/turns` | `POST` | `User` | `interview_turns`, `rubric_scores` | **Loading:** Waveform analyzing indicator<br>**Success:** Streams follow-up question & score |
| **`/jobs`**<br>`JobSearchFilter.tsx` | Search by title & location | `searchJobs()` in `jobs.ts` | `/api/v1/jobs/search` | `GET` | Public | External Adzuna / JSearch cache | **Loading:** 6-card shimmer skeleton<br>**Empty:** "No matching positions found" filter reset |
| **`/jobs/[id]`**<br>`JobDetailView.tsx` | Save job to tracker | `saveJobApplication()` | `/api/v1/applications/` | `POST` | `User` | `applications`, `job_applications` | **Success:** Toast notification + updates saved icon |
| **`/career-twin`**<br>`CareerTwinDashboard.tsx` | View readiness & skill vector | `getCareerTwinData()` | `/api/v1/career/twin` | `GET` | `User` | `career_profiles`, `skill_nodes` | **Loading:** Readiness ring skeleton<br>**Success:** Renders weighted score & readiness band |
| **`/career/missions`**<br>`MissionList.tsx` | Mark mission as completed | `completeMission()` | `/api/v1/career/missions/{id}/complete` | `POST` | `User` | `decision_actions`, `career_event_logs` | **Success:** Updates XP counter & advances next action |
| **`/tools/linkedin-optimizer`**<br>`LinkedInOptimizer.tsx` | Generate optimized summary | `optimizeLinkedInProfile()` | `/api/v1/linkedin/optimize` | `POST` | `User` | `career_profiles` | **Loading:** Streaming token generation<br>**Success:** Displays copyable markdown output |
| **`/dashboard`**<br>`CandidateDashboard.tsx` | Load candidate overview | `getDashboardOverview()` | `/api/v1/analytics/dashboard` | `GET` | `User` | Multi-table aggregation | **Loading:** Bento-grid skeleton<br>**Success:** Synchronized readiness, tasks, and applications |
| **`/admin/audit`**<br>`AdminAuditTable.tsx` | Review security event ledger | `getAdminAuditLogs()` | `/api/v1/admin/audit-logs` | `GET` | `Admin` | `admin_audit_logs` | **Auth Check:** Enforces admin role + email allowlist<br>**Success:** Paginated immutable ledger |
| **`/admin/payments`**<br>`AdminPaymentTable.tsx` | Audit Cashfree transactions | `getAdminPayments()` | `/api/v1/admin/payments` | `GET` | `Admin` | `payments`, `subscriptions` | **Success:** Table with UTR, status, amount, and actions |

---

## 3. Discrepancy & Gap Analysis

### 3.1 Endpoint Redundancies & Legacy Aliases
FastAPI defines several redundant prefixes to preserve backward compatibility:
- `/api/v1/career` vs `/api/career-intelligence`
- `/api/v1/jobs` vs `/api/jobs`
- `/api/v1/applications` vs `/applications`
- `/api/v1/interview` vs `/interview` vs `/api/v1/interviews`
- `/api/v1/payments` vs `/api/payments` vs `/payments`
**Strategy:** Retain all backend aliases to ensure zero regression, but standardize 100% of frontend client requests to canonical `/api/v1/*` endpoints.

### 3.2 Error & Recovery Protocol Standardization
- **401 Unauthorized:** Next.js fetch interceptor clears stale tokens and redirects to `/login?redirect=[current_path]` with toast message: *"Session expired. Please sign in to continue."*
- **403 Forbidden:** Renders inline `ErrorPanel` indicating: *"Access restricted. You do not have permission to view this resource."*
- **429 Rate Limited:** Displays cooldown timer: *"Too many requests. Please wait X seconds before retrying."*
- **500 Server Error:** Renders graceful fallback with diagnostic reference ID and "Retry Request" button.

