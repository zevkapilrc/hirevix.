# HIREVIX DASHBOARD DOMAIN AUDIT
**Phase Zero: Comprehensive Architecture, Schemas, Services & Cross-Module Review**  
**Project:** Hirevix AI Career Operating System  
**Module:** Dashboard & User Account Center  
**Audited Date:** 2026-11-19  
**Status:** COMPLETE & AUTHORITATIVE

---

## 1. Executive Summary

This audit assesses the state of user authentication, profile management, global navigation, and data across all five core Hirevix intelligence domains (**Career, Resume, Interview, Jobs, Learning**).

The objective is to establish an integrated **Personal Career Dashboard & User Account Center** where:
- A single user principal owns a single career profile.
- All five modules synchronize their states, progress, events, and milestones into a unified, authenticated workspace.
- The user profile dropdown provides intuitive, standard SaaS navigation with plan badges, account management, and session control.
- An aggregation backend endpoint (`GET /api/v1/dashboard/overview`) consolidates live user data with zero data hallucination, zero paywall lockouts during active development, and robust graceful degradation.

---

## 2. Detailed Audit Across the 16 Architectural Dimensions

### 2.1. Authenticated Layout (`frontend/app/(app)/layout.tsx`)
- **Structure:** Client component wrapping all authenticated `/(app)` pages.
- **Session Enforcement:** Checks `useFirebaseAuth()` for `user` and `loading`. In production, unauthenticated users are redirected to `/login` with `sessionStorage.setItem(REDIRECT_KEY, pathname)`.
- **Public Tool Whitelist:** `/resume/analyze` and `/resume/create` are whitelisted so public users can test foundational tools.
- **Integration Points:** Hosts the shared `HirevixAppShell` and page hierarchy.

### 2.2. Global Navigation (`frontend/src/navigation/components/MarketingNavbar.tsx`)
- **Dual State:**
  - *Public State:* Home, Resume, Templates, Tools (with dropdown), Pricing, About, Log in.
  - *Authenticated State:* Home, Resume, Templates, Career, Interview, Jobs, Learning, Notification Bell, and User Avatar Dropdown.
- **Rule Verification:** Zero dropdowns on the top authenticated navigation pillars; one-click direct routing.
- **Center Alignment:** Primary navigation is strictly centered using `absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2`.
- **Preservation:** The global navbar and footer remain 100% preserved.

### 2.3. Profile/Avatar Dropdown Component
- **Current State:** Located in `MarketingNavbar.tsx` (lines 448–549) with basic initials avatar, user name, and link list.
- **Gaps Identified vs Specification:**
  - Currently lacks a clear **Account Header** with plan badge (`Free (₹0)`, `Pro (₹99/mo)`, `Enterprise (₹149/mem/mo)`).
  - Lacks email verification status indicator.
  - Missing structured categorization between *Primary Navigation* and *Account Management*.
  - Missing direct links to *My Progress* (`/dashboard/progress` or `/progress`) and *Saved Items* (`/dashboard/saved` or `/saved`).
  - Dropdown closes on outside click and Escape, but lacks dedicated accessible keyboard arrow-key focus traversal.
- **Plan:** Upgrade into a polished, dedicated component `<UserAccountDropdown />` integrated seamlessly into `MarketingNavbar.tsx`.

### 2.4. Authentication and Session Handling
- **Frontend Contexts:** `FirebaseAuthContext` (`user`, `token`, `signOut`, `sendResetEmail`) and Zustand `useAuthStore` (`user`, `setUser`, `token`).
- **Backend Resolvers:**
  - `backend/app/core/auth_resolver.py`: Resolves active user strictly from verified Bearer JWT tokens (HS256 from backend or Firebase RS256).
  - Never trusts spoofed client headers or unverified `user_id` query parameters.
- **User Data Isolation:** Enforced via `User.id` foreign keys and Row-Level security principles across all tables.

### 2.5. User Profile and Settings Pages
- **Profile:** `frontend/app/(app)/profile/page.tsx` renders `UserProfileWorkspace.tsx`.
  - Comprehensive 5-tab architecture: Personal, Career Direction, Skills, Education, Experience.
  - Profile completeness auditor calculates required and optional scores.
- **Settings:** `frontend/app/(app)/settings/page.tsx` renders `HirevixSettingsView.tsx`.
  - Features General, Security (Firebase password reset), Privacy (data export and deletion), and redirects for notifications/preferences.
  - Needs structured organization into 5 distinct categories: *General, Security, Notifications, Privacy & Data, Subscription*.

### 2.6. Existing Dashboard Routes & Services
- **Route:** `frontend/app/(app)/dashboard/page.tsx` renders `HirevixMasterDashboard.tsx`.
- **Existing Services:**
  - `authenticatedHomeService.ts`: Local candidate analysis and draft retrieval via localStorage/sessionStorage.
  - `paymentService.ts`: `/api/v1/payments/subscription-status` queries.
- **Gaps Identified:**
  - Dashboard currently operates on fragmented local stores (`useCareerProfileStore`, `useSavedJobsStore`, `useLearningStore`) rather than an authoritative server aggregation endpoint.
  - Missing the 7-stage Career Journey visualization.
  - Missing cross-module chronological Activity Timeline.
  - Missing structured Weekly Progress tracking.

### 2.7. Career Module Backend & Frontend
- **Backend Routes:** `backend/app/routes/career_intelligence.py` mounted at `/api/v1/career` and `/api/career-intelligence`.
- **Models:**
  - `CareerProfile`: Universal profile record (`current_role`, `target_role`, `core_skills`, `missing_skills`, `experience_years`, `education_details`).
  - `CareerTwinTarget`: Individual target roles with `readiness_score`, `competency_breakdown`, `priority_gaps`.
  - `CareerMission`: Gap-closing tasks (`status`: recommended, in_progress, completed).
  - `PassportEvidence`: Verifiable Proof-of-Skill records with trust levels (*self_reported, evidence_attached, assessment_completed, externally_verified*).
- **Frontend Routes:** `/career`, `/career-intelligence`, `/career/missions`, `/career/twin`.

### 2.8. Resume Module Backend & Frontend
- **Backend Routes:** `backend/app/routes/v1/resume.py` mounted at `/api/v1/resume`.
- **Models:** `Resume`, `ATSAnalysisResult`, `TailoringSessionRecord`.
- **Key Capabilities:** Deterministic 28-point ATS parsing, PDF/LaTeX rendering, line-by-line JD keyword tailoring.
- **Frontend Routes:** `/resume`, `/resume/builder`, `/resume/analyze`, `/resume/my-resumes`, `/resume/report/[id]`.

### 2.9. Interview Module Backend & Frontend
- **Backend Routes:** `backend/app/routes/interview.py` and `backend/app/routes/v1/interviews.py`.
- **Models:** `Interview`, `InterviewRoundRecord`, `InterviewSession`.
- **Key Capabilities:** Real-time speech transcription, rubric grading (STAR framework), role-specific question banks.
- **Frontend Routes:** `/interview`, `/interview/arena`, `/interview/questions`.

### 2.10. Jobs Module Backend & Frontend
- **Backend Routes:** `backend/app/routes/jobs.py` and `backend/app/routes/applications.py`.
- **Models:** `Application` (stages: *Saved, Applied, Interviewing, Offer, Rejected, Withdrawn*).
- **Key Capabilities:** Aggregated job search, candidate-to-job match scoring, Kanban pipeline tracking.
- **Frontend Routes:** `/jobs`, `/jobs/tracker`, `/jobs/applications`.

### 2.11. Learning Module Backend & Frontend
- **Backend Routes:** `backend/app/routes/learning_path.py`.
- **Models:** `UserProgress`, `LearningCourse`, `LearningPath`, `UserEnrollment`.
- **Key Capabilities:** 35+ verified courses, 10 canonical tracks, automated topic quizzes, capstone project submissions.
- **Frontend Routes:** `/learning`, `/learning/explore`, `/learning/paths`, `/learning/my-learning`.

### 2.12. Database Schemas & Migrations
- **Engine:** SQLite (local development) / PostgreSQL compatible via SQLAlchemy ORM.
- **Foreign Keys:** All records strictly keyed to `users.id` with indexes on `(user_id, status)` and `(user_id, created_at)`.
- **Data Integrity:** Strict user isolation. No cross-tenant data leakage.

### 2.13. Existing Activity & Event Tracking
- Event records exist across distinct domain models:
  - Career: `CareerMission.completed_at`, `CareerTwinTarget.last_calculated_at`.
  - Resume: `Resume.updated_at`, `ATSAnalysisResult.created_at`, `TailoringSessionRecord.created_at`.
  - Interview: `Interview.created_at`, `InterviewSession.completed_at`.
  - Jobs: `Application.updated_at`, `Application.created_at`.
  - Learning: `UserProgress.updated_at`, `UserEnrollment.last_accessed_at`.
- **Opportunity:** A unified dashboard aggregation query can merge these timestamped domain records into a single chronological activity timeline without requiring a heavyweight second write-log database.

### 2.14. Notification Infrastructure
- **Backend:** `backend/app/routes/notifications.py` provides websocket `/ws/notifications` and REST endpoints.
- **Frontend Store:** `useNotificationStore.ts` manages unread count, notification polling, and mark-as-read actions.
- **Categories:** Career updates, learning reminders, interview drills, application status changes, account notices.

### 2.15. API Clients and Query Caching
- **Standard:** Services use `fetch` with Bearer JWT tokens derived from Firebase/Supabase auth.
- **Resilience:** Graceful error handling with fallback states to ensure the dashboard remains fully operational even if one upstream service is empty or degraded.

### 2.16. Existing Subscription Display Components
- **Client Plans:** `frontend/src/lib/constants/plans.ts` (Free ₹0, Pro ₹99/mo, Enterprise ₹149/member/mo).
- **Backend Configuration:** `backend/app/core/plans.py` and `backend/app/routes/payments.py`.
- **Entitlements:** Zero artificial paywalls or feature blocking during active development.

---

## 3. Reusable Architecture & Zero-Duplication Plan

To adhere strictly to product rules:
1. **No Duplicate User Profiles:** Reuse `CareerProfile` and `User` models; do not create a second profile table.
2. **No Duplicate Career Engine:** Reuse `CareerTwinTarget`, `CareerMission`, and `career_path_engine`.
3. **No Duplicate Saved Items Storage:** Aggregate existing `Application(status="Saved")`, saved learning resources, and saved career roles.
4. **Unified Aggregation Service:** Create `backend/app/routes/dashboard.py` and service `backend/app/services/dashboard_service.py` to deliver `GET /api/v1/dashboard/overview`.
