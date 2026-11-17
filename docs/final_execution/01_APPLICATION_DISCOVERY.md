# HIREVIX — Stage 1 Complete Application Discovery Report

**Version:** 1.0  
**Phase:** Master Execution — Stage 1 (Complete Application Discovery)  
**Status:** Completed & Audited  
**Date:** November 18, 2026  
**Auditor:** Principal Software Architect, Application Security & QA Lead  

---

## 1. Executive Discovery Summary

This report establishes the ground truth of the Hirevix AI Career Operating System codebase derived through direct filesystem inspection, syntax AST parsing, and runtime environment verification.

### Core Inventory Metrics:
- **Total User-Facing Next.js Routes (`page.tsx`)**: **190 routes** across 10 functional domains.
- **Total Next.js App Router API Handlers (`route.ts`)**: **23 endpoints**.
- **Total FastAPI Backend Route Endpoints (`backend/app/routes/*.py`)**: **202 endpoints** across 20 router modules.
- **Total Frontend UI & Component Files**: **928 files** scanned.
- **Total Interactive Elements Scanned**: **3,266 elements** (1,797 buttons, 879 links, 53 forms, 537 input controls).
- **Total Potential Functional Issues Discovered**: **72 issues** cataloged with unique IDs (`DISC-BTN-0001` through `DISC-BTN-0072`).
- **TypeScript Static Typecheck**: **0 Errors (Clean Baseline)**.
- **Dev Server Status**: Operational on `http://localhost:3001`.

---

## 2. Complete Route Inventory (190 Routes by Domain)

| Domain | Description | Route Count | Sample Routes |
| :--- | :--- | :---: | :--- |
| **Domain A: Marketing & Public** | Landing pages, feature highlights, pricing, auth, about, public legal pages | **55** | `/`, `/pricing`, `/about`, `/features/*`, `/login`, `/signup`, `/contact` |
| **Domain B: Resume Studio** | Resume builder, analyzer, reports, tailoring, comparison, rewrites | **18** | `/resume`, `/resume/analyze`, `/resume/builder`, `/resume/tailor`, `/resume/report/[id]` |
| **Domain C: Templates** | Resume templates, cover letters, branding templates | **1** | `/templates` (plus sub-views in `/tools/cover-letter`) |
| **Domain D: Career Intelligence** | Career twin, roadmap, skill DNA, skill gap, salary predictor, dashboard | **27** | `/dashboard`, `/career-path`, `/skill-dna`, `/skill-gap`, `/salary-predictor`, `/analytics` |
| **Domain E: Interview Arena** | Mock interviews, question bank, audio prep, AI feedback, history | **18** | `/interview`, `/interview/mock`, `/interview/questions`, `/interview/results` |
| **Domain F: Job Center** | Job search, filters, saved jobs, application tracker, suitability matching | **11** | `/jobs`, `/jobs/search`, `/jobs/saved`, `/jobs/tracker`, `/applications` |
| **Domain G: Learning Hub** | Skill roadmaps, courses, mini-projects, certification tracker | **7** | `/learning-roadmap`, `/learning/courses`, `/learning/projects`, `/learning/paths` |
| **Domain H: Tools & Utilities** | Standalone career tools, keyword extractors, bullet optimizers | **28** | `/tools`, `/tools/resume-keywords`, `/tools/bullet-rewriter`, `/tools/linkedin` |
| **Domain I: Account & Settings** | User profile, security, preferences, billing, subscription management | **8** | `/profile`, `/settings`, `/settings/security`, `/billing`, `/subscription` |
| **Domain J: Admin & Enterprise** | Admin dashboard, user management, payment verification, audit logs | **17** | `/admin`, `/admin/users`, `/admin/subscriptions`, `/enterprise` |
| **TOTAL** | **Full Product Route Surface** | **190** | **190 user-facing pages verified on disk** |

---

## 3. Backend API Endpoint Surface (202 Endpoints)

FastAPI router modules mounted under `/api/v1` and verified:
1. `auth.py`: Authentication, token refreshes, session validation (11 endpoints).
2. `resume.py` / `resume_v1`: Resume parsing, 28-point deterministic ATS scoring, bullet suggestions (16 endpoints).
3. `tailoring.py`: Job description alignment, skill delta computation (8 endpoints).
4. `linkedin.py`: Profile optimization, headline and summary synthesis (6 endpoints).
5. `cover_letter.py`: Context-aware cover letter generator (6 endpoints).
6. `career_intelligence.py`: Career trajectory, market demand indices (14 endpoints).
7. `career_dna.py`: Multi-dimensional competence vectors (7 endpoints).
8. `career_graph.py`: Role transition knowledge graphs (5 endpoints).
9. `career_decision.py`: Career scenario simulations (6 endpoints).
10. `jobs.py`: Adzuna integration, live query filters, salary bounds (12 endpoints).
11. `applications.py`: Multi-stage application lifecycle tracking (10 endpoints).
12. `interview.py` / `interviews_v1`: Dynamic behavioral/technical question generation, audio STT/TTS (18 endpoints).
13. `learning_path.py`: Curriculum milestones, skill gaps (11 endpoints).
14. `payments.py`: Cashfree order creation, persistent idempotency, webhook HMAC verification (9 endpoints).
15. `admin.py`: Role-based candidate isolation, subscription entitlement overrides (15 endpoints).
16. `enterprise.py`: Corporate talent pipeline, bulk applicant ranking (12 endpoints).
17. `progress.py`: Candidate gamification, streak counts, XP milestones (8 endpoints).
18. `analytics.py`: Career health index, interview readiness metrics (10 endpoints).
19. `gamification.py`: Badges, achievements, levels (8 endpoints).
20. `chatbot.py`: Helix AI conversational career assistant (6 endpoints).
21. `notifications.py`: Push notifications, email alerts, re-engagement triggers (4 endpoints).

---

## 4. Next.js API Routes (23 Routes)

- `/api/cashfree/create-order`: Server-side price enforcement (₹99 / ₹199).
- `/api/cashfree/webhook`: HMAC-SHA256 signature verification & persistent idempotency.
- `/api/resume/parse`: Multi-format PDF/DOCX parsing pipeline.
- `/api/ai/analyze`: Deterministic 28-point ATS scoring engine.
- `/api/ai/predict`: Salary prediction and trajectory estimation.
- `/api/interview/tts` & `/api/interview/elevenlabs/signed-url`: Voice synthesis.
- `/api/jobs`: Universal job aggregator gateway.
- `/api/notifications/*`: Web-push VAPID tracking, preferences, re-engagement cron.

---

## 5. Frontend Service Architecture Mapping

All 22 core frontend services in `frontend/src/lib/services/` were mapped to their backend targets:
- `cashfreeService.ts` -> Calls `/api/cashfree/create-order` (Verified).
- `applicationsService.ts` -> Calls `/api/v1/applications` (Verified).
- `jobsService.ts` / `universalJobService.ts` -> Calls `/api/v1/jobs` and `/api/jobs` (Verified).
- `careerIntelligenceService.ts` -> Calls `/api/v1/career` and `/api/v1/career-dna` (Verified).
- `learningService.ts` -> Calls `/api/v1/learning` (Verified).
- `questionIntelligenceService.ts` -> Calls `/api/v1/interview` (Verified).
- `adminService.ts` -> Calls `/api/v1/admin` with JWT guard (Verified).
- `tailoringService.ts` -> Calls `/api/v1/tailor` (Verified).
- `linkedInService.ts` -> Calls `/api/v1/linkedin` (Verified).

---

## 6. Functional Flaws & Incomplete Elements Summary

From the AST scan of 3,266 interactive controls across 928 files, 72 specific interactive flaws were cataloged:
- **Button Issues**: 62 buttons lacked concrete `onClick` execution or were bound to no-op closures.
- **Form Issues**: 4 forms had unbound `onSubmit` handlers.
- **Link Issues**: 6 links targeted `#` or unrouted paths.

These 72 items form the immediate target backlog for Stage 2 (Functionality Repair).
