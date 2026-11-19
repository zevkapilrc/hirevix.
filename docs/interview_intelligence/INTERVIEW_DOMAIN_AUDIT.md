# Hirevix Interview Intelligence Platform — Domain Audit Report

## 1. Executive Summary

This document presents a comprehensive domain audit of the Hirevix Interview Intelligence and Assessment Platform, covering existing data structures, backend route capabilities, AI evaluation models, frontend workspaces, and identified architectural gaps.

The mission of this transformation is to elevate Hirevix Interview from a conventional question viewer and isolated simulation tool into a coherent, high-fidelity **AI Career Operating System Interview Hub** (`Discover → Prepare → Practice → Evaluate → Improve → Repeat`).

---

## 2. Inventory of Pre-Existing Assets

### 2.1 Backend Data Models (`backend/app/models/interview.py`)
Prior to the transformation, the database schema contained 19 comprehensive SQLAlchemy models:
- **`InterviewSession`**: Primary lifecycle container tracking mode (`technical`, `behavioral`, `system-design`, `mock_interview`), difficulty, candidate level, telemetry turns, status (`draft`, `ready`, `in_progress`, `paused`, `completed`, `failed`), and scores.
- **`QuestionAttempt`**: Granular attempt records linking user answers to session questions with timestamps, durations, and follow-up links.
- **`AnswerEvaluation`**: Multi-dimensional grading records with dimensions for technical accuracy, conceptual depth, relevance, clarity, communication, problem solving, reasoning, practical understanding, and covered/missing concepts.
- **`InterviewWeakness` & `InterviewStrength`**: Persistent weakness tracking across sessions with severity, recurrence counts, and resolution tracking.
- **`InterviewQuestion` & `SavedQuestion`**: Curated question entities with provenance, verification status, and bookmarks.
- **`JobInterviewPlan`**: Role-grounded preparation plan containers.
- **`InterviewFeedback`, `InterviewProfile`, `InterviewReport`, `InterviewMemory`**: Auxiliary telemetry and digital twin representations.

### 2.2 Backend API Routes
- **`backend/app/routes/v1/interviews.py` (Session & Telemetry V1 Routes)**:
  - `POST /sessions`: Create adaptive session with application link.
  - `GET /sessions/{id}`: Fetch active session state.
  - `POST /sessions/{id}/next-question`: Adaptive question retrieval.
  - `POST /sessions/{id}/answer`: Submit turn response & evaluate.
  - `POST /sessions/{id}/follow-up`: Context-aware follow-up.
  - `POST /sessions/{id}/complete`: Finalize session & generate report.
  - `GET /sessions/{id}/feedback`: Retrieve report and rubrics.
  - `GET /history`, `GET /weaknesses`, `GET /readiness`: Cross-session analytics.
  - `POST /tts`, `POST /sessions/{id}/elevenlabs-url`: Voice synthesis & live dialogue.
  - `GET /questions/{id}`, `POST /questions/{id}/bookmark`, `GET /bookmarks`: Curated question bookmarks.
- **`backend/app/routes/interview.py` (Core Interview Arena Routes)**:
  - `POST /evaluate-advanced`: Senior rubric answer grading with expected concept matching.
  - `POST /coding/evaluate`: Coding challenge sandbox evaluation.
  - `GET /question-bank`: Searchable catalog with taxonomy filtering.
  - `GET /resume-questions`: Extraction of project defense prompts from candidate resumes.

### 2.3 Frontend Workspaces (`frontend/src/components/interview/`)
- **`InterviewOverviewWorkspace.tsx`**: Central landing hub with hero, readiness scores, practice tracks, resume defense, and recent activity.
- **`QuestionBankWorkspace.tsx`**: Curated question catalog with topic/difficulty filters and inspection modals.
- **`InterviewPrepWorkspace.tsx`**: 21-Day structured preparation curriculum with practice drills.
- **`MockInterviewWorkspace.tsx`**: Multi-round hiring loop simulation suite with timer, speech dictation, and rubric evaluation.
- **`InterviewHubNav.tsx`**: Sub-navigation header connecting all interview modules.

---

## 3. Gaps Identified & Remediation Strategy

| Domain Gap Identified | Impact | Remediation Executed |
| :--- | :--- | :--- |
| **Hero Heading & Copy Divergence** | Inconsistent branding and unaligned marketing copy. | Standardized hero heading to `"Prepare Smarter. Interview Better."` with Satoshi Bold 700 typography and General Sans body text. |
| **Manufactured vs Grounded Readiness** | Users lacked transparent dimension breakdown matching the 5 canonical areas. | Implemented 5 canonical dimensions (Technical Knowledge, Problem Solving, Communication, Behavioral Preparation, Practical Experience) with zero fake scores and transparent baseline diagnostic states. |
| **Missing Analytics Endpoint** | No single unified endpoint aggregated cross-session trends and weaknesses. | Added `GET /api/v1/interviews/analytics` in `backend/app/routes/v1/interviews.py`, returning 5-dimensional breakdown, track comparisons, persistent weaknesses, and historical trends. |
| **Prep Plan Persistence Gap** | 21-day milestones were stored only in browser local storage. | Implemented `GET /api/v1/interviews/prep/plan` and `POST /api/v1/interviews/prep/plan` backed by `JobInterviewPlan` entity. |
| **Mock Interview Video Mode Missing** | Simulation lacked explicit webcam self-preview and media device check. | Integrated live camera test and floating simulation video container with explicit permissions check and zero cloud upload. |
| **Follow-Up Dialogue Gap** | Round evaluations lacked contextual AI follow-up prompts. | Wired context-aware AI follow-up questions into round evaluation cards based on question type and answer depth. |
| **Isolated Analytics Page Shell** | `/interview/analytics` used deprecated `GlobalNavbar` instead of `MarketingNavbar`. | Created `InterviewAnalyticsWorkspace.tsx` wrapped in `HirevixAppShell`, fully integrating with global 72px sticky navbar and sub-navigation. |
