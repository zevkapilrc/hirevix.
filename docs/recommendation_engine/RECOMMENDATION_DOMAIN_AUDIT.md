# Hirevix AI-Powered Career Recommendation Intelligence Engine — System Audit

## 1. Executive Summary
This audit inspects the entire Hirevix codebase across backend Python/FastAPI services, PostgreSQL data models, and Next.js 14 / TypeScript modules. Prior to this initiative, recommendation features were fragmented across individual silos (isolated job matchers, ad-hoc mission generators, hardcoded dashboard action items, and uncoordinated learning paths). 

The primary objective is to replace these isolated heuristics with a **centralized, production-grade Career Recommendation Intelligence Engine** that normalizes authorized user context, coordinates domain-specific candidate generators, applies deterministic eligibility rules, ranks via explainable multi-signal scorers, enforces diversity, collects user feedback, and delivers actionable Next Best Actions across both a dedicated **Recommendation Center (`/recommendations`)** and cross-module widgets.

---

## 2. Existing Recommendation Sources & Fragmented Logic

| Domain / Module | Existing File / Service | Current Implementation Type | Limitations & Gaps |
| :--- | :--- | :--- | :--- |
| **Personal Dashboard** | `backend/app/services/dashboard_service.py` (`DashboardAggregationService`) | Hardcoded conditional list (`if not latest_resume: ... elif not latest_analysis: ...`) | Fixed sequential if-else logic; cannot rank competing opportunities, lacks user feedback/dismissal persistence. |
| **Job Intelligence** | `backend/app/services/jobs/personalized_job_matcher.py` & `routes/jobs.py` | Standalone TF-IDF & keyword overlap between resume text and job titles | Isolated to Jobs module; cannot take active learning progress or mock interview weak points into account. |
| **Career Intelligence** | `backend/app/models/career_intelligence_system.py` (`CareerMission`) & `routes/career_intelligence.py` | Mission generation based on Career Twin competency delta | Standalone mission table; lacks unified recommendation contracts, feedback collection, or cross-domain scoring. |
| **Learning Intelligence** | `backend/app/services/learning/learning_service.py` (`CANONICAL_COURSES`, `CANONICAL_PATHS`) | Static course catalogs with skill tags | No connection to verified interview weaknesses or active resume tailoring targets. |
| **Interview Arena** | `backend/app/models/interview.py` (`InterviewWeakness`) | Stores failed topics after mock sessions | Not fed back into learning recommendations or project suggestions. |
| **Resume Studio** | `frontend/src/modules/builder/qualityAssistant.ts` | Standalone content hygiene checklist (0-100 score) | Disconnected from job market demand and target role skill requirements. |

---

## 3. Data Availability & Schema Inventory

### 3.1 Existing Tables (Reusable Assets)
- `career_profiles`: Comprehensive professional identity (`user_id`, `current_role`, `target_role`, `core_skills`, `weak_skills`, `missing_skills`, `experience_entries`, `project_entries`, `career_goals`).
- `career_missions`: Gap-driven tasks (`user_id`, `target_role`, `competency`, `title`, `priority`, `status`).
- `passport_evidence`: Provenance-tracked skills with trust levels (`self_reported`, `evidence_attached`, `assessment_completed`, `externally_verified`).
- `interview_weaknesses`: Persistent records of candidate weak areas from mock interviews (`user_id`, `topic`, `severity`).
- `job_applications`: User application tracking records (`user_id`, `company`, `role`, `status`, `match_score`, `deadline`).
- `user_learning_progress`: Tracks enrolled and completed courses/modules.
- `notifications`: Centralized notification system with preference management.

### 3.2 Data Availability Gaps (To Implement)
1. **No Recommendation Records Table**: No table currently tracks active, viewed, saved, or dismissed recommendations.
2. **No Recommendation Feedback Table**: No mechanism captures user responses ("Not relevant", "Already completed", "More like this").
3. **No Recommendation Preferences Table**: No user-controllable discovery radius or category suppression settings.

---

## 4. Duplicate Logic & Inconsistencies
1. **Duplicate Skill Parsers**: Resume parsing, Career Profile sync, and Job Matching each used slightly different skill normalization and casing logic.
2. **Unsynchronized Saved Items**: Saving a job saved it in `job_applications`, but saving a recommended course or project was either stored in localStorage or lost on reload.
3. **Inconsistent Scoring Semantics**: Different screens used "Match Score", "Readiness Score", and "ATS Score" interchangeably without clear attribution or provenance.

---

## 5. Security & Privacy Audit
- **Cross-User Isolation**: Recommendations must strictly filter by `user.id` derived from verified JWT session tokens.
- **Provenance Transparency**: Every skill, gap, and prerequisite signal must preserve its origin (e.g. self-reported vs. assessment-validated).
- **Zero Hallucination Guarantee**: AI providers must never invent jobs, salaries, deadlines, university courses, or test scores.
- **Least-Privilege Exposure**: Endpoints must return only the candidate's authorized recommendations; private resumes or interview answers of other users must never influence collaborative filtering without strict differential privacy and minimum sample thresholds ($N \ge 50$).

---

## 6. Implementation Roadmap

```mermaid
flowchart TD
  Audit[Phase 0: System Audit Complete] --> CoreModels[Phase 1: Database Models & Architecture]
  CoreModels --> EngineServices[Phase 2: Central Recommendation Engine & Adapters]
  EngineServices --> APIEndpoints[Phase 3: FastAPI Recommendation Router & Schemas]
  APIEndpoints --> FrontendClient[Phase 4: Next.js Recommendation Client & Types]
  FrontendClient --> RecCenter[Phase 5: Central Recommendation Center UI /recommendations]
  RecCenter --> DashIntegration[Phase 6: Dashboard & Cross-Module Integrations]
  DashIntegration --> Verification[Phase 7: Automated Playwright Verification & Full Docs]
```
