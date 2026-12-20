# HIREVIX — Centralized User Onboarding, Master Profile & Global Personalization Architecture

> **Status:** Production Architecture (Permanent Foundation)  
> **Scope:** Database Schema, API Contracts, Onboarding Flow, Feature Synchronization, AI Grounding, Privacy & RBAC

---

## 1. Core Architectural Principle

Hirevix maintains **one authoritative Master User Profile** anchored to the authenticated `users.id`. User career details are collected once (via multi-step onboarding, profile settings, or incremental progressive prompts) and projected across every product workspace without creating separate duplicate personal databases or silently overwriting saved resumes.

```text
Authenticated User (users.id)
       │
       ▼
Master User Profile Core (user_profiles + relational entities)
  ├── user_profiles          (identity, contact, URLs, experience_level, readiness, optimistic version)
  ├── user_education         (multiple structured academic / school / diploma qualifications)
  ├── user_skills            (category + self-reported proficiency + confirmation flag)
  ├── user_experiences       (work roles & fresher internships/freelance records)
  ├── user_projects          (projects, stack tags, repository & live links)
  ├── user_certifications    (certifications & issuer metadata)
  ├── user_preferences       (target roles, locations, work modes, learning interests, privacy opt-ins)
  ├── onboarding_progress    (step drafts JSON, completed/skipped step indices, autosave timestamps)
  └── profile_change_logs    (audit trail of section mutations)
       │
       ├── Synced cleanly (one-way mirror) ──► legacy career_profiles (backward compatibility)
       └── Scoped Feature Projections (get_feature_projection)
             ├── resume_builder / templates (explicit user-confirmed merge; never overwrites saved resumes)
             ├── ats_analyzer               (role context without modifying deterministic 28-point scoring)
             ├── jobs                       (filters/ranking preferences; zero auto-apply)
             ├── interview                  (target role, level, project context)
             ├── learning                   (skills_to_develop & learning_interests)
             ├── career                     (goals, readiness, gaps)
             └── copilot                    (token-bounded non-sensitive summary for Helix & AI Assistant)
```

---

## 2. Three Centralized Onboarding Entry Points

1. **First-Time Signup / Sign-In (`FirebaseAuthContext.redirectAfterLogin`):**
   - Queries `GET /api/v1/onboarding/status`.
   - Incomplete or unstarted users route to `/onboarding` and automatically resume from their saved `current_step` and `step_drafts`.
   - Completed users route directly to `/dashboard` (unless an explicit valid internal `redirect` URL was requested).
2. **Dedicated Profile Settings (`/profile` — `UserProfileWorkspace.tsx`):**
   - Full CRUD management across all 12 sections (`Overview`, `Personal Info`, `Education`, `Skills`, `Experience`, `Projects`, `Certifications`, `Career Goals`, `Job Preferences`, `Learning & Readiness`, `Resume & Documents`, `Privacy & Export`).
3. **Feature-Level Progressive Onboarding (`ProgressiveProfileBanner.tsx`):**
   - Embedded inside Resume Analyzer, Jobs, Interview, Learning, and Career Intelligence.
   - Detects only missing Master Profile fields needed by that feature, explains why, lets users skip optionally, and saves updates incrementally via `PATCH /api/v1/profile/progressive`.

---

## 3. Multi-Step Onboarding Flow (`CareerOnboardingFlow.tsx`)

| Step | Route State / Key | Conditionality & Persistence Rules |
|---|---|---|
| `0` | Welcome | Title `"Let's build your career profile."`, CTA `"Get Started"` |
| `1` | Personal Information | Prefilled `full_name`, `email`; required `country`, `city`; optional `phone`, links |
| `2` | Education | Optional multi-record qualifications + academic status |
| `3` | Career Goals | Primary goal, predefined + custom roles, industries, career level, goals |
| `4` | Skills & Expertise | Categorized technical & soft skills + proficiency levels |
| `5` | Experience & Background | Conditional **Fresher vs Experienced** branch (freshers never forced to add jobs) |
| `6` | Job Preferences | Work modes, locations, employment types, availability, relocation |
| `7` | Career Readiness & Learning | Learning interests, readiness level + **Optional Resume Upload & Preview Confirmation** |
| `8` | Review | Edit shortcuts + live completeness progress meter |
| `9` | Complete | Title `"Your career profile is ready."`, CTA `"Explore My Dashboard"` |

Autosave persists draft JSON + relational entities per step on `PUT /api/v1/onboarding/step` so browser refreshes, tab closes, and re-logins never lose progress.

---

## 4. Transparent Weighted Completion Engine (`calculate_profile_completion`)

Completion percentage is computed deterministically server-side from actual relational records and adapts automatically between **fresher** and **experienced** candidates:

| Section | Weight | Completion Rule |
|---|---:|---|
| Personal Information | 20% | Scaled proportionally across `full_name`, `email`, `country`, `city` |
| Education | 15% | At least one `UserEducation` record or `education_status` |
| Career Goals | 15% | `primary_career_goal` or at least one `preferred_roles` item |
| Skills & Expertise | 15% | Pro-rated up to 3 confirmed `UserSkill` entries (`>= 2` marks completed) |
| Experience / Projects | 15% | **Experienced:** `>= 1` `UserExperience`; **Fresher:** `>= 1` project, internship, or certification |
| Job Preferences | 10% | Any `work_modes`, `employment_types`, or `preferred_locations` |
| Readiness & Learning | 10% | `career_readiness_level`, `learning_interests`, or `skills_to_develop` |

---

## 5. Backend API Reference (`/api/v1/profile` & `/api/v1/onboarding`)

All endpoints require verified Firebase ID tokens or signed HS256 JWTs resolved by `get_current_authenticated_user`.

- `GET /api/v1/profile` (optional `?projection=<scope>`)
- `PUT /api/v1/profile/personal` (optimistic concurrency via `expected_version`, returns `409 Conflict` on mismatch)
- `GET/POST/PUT/DELETE /api/v1/profile/{education,skills,experience,projects,certifications}[/{id}]`
- `GET/PUT /api/v1/profile/preferences`
- `PATCH /api/v1/profile/progressive`
- `POST /api/v1/profile/ai-suggestions` & `POST /api/v1/profile/ai-suggestions/confirm`
- `GET /api/v1/profile/completion` & `GET /api/v1/profile/export`
- `GET /api/v1/onboarding/status` & `GET /api/v1/onboarding/progress`
- `PUT /api/v1/onboarding/step`, `POST /api/v1/onboarding/complete`, `POST /api/v1/onboarding/parse-resume`

---

## 6. AI Personalization, Resume Separation & Security Rules

- **Strict AI Grounding:** `profile_ai_assistant` executes exclusively through `ai_core_gateway` and returns `{ status: "ai_suggested", requires_confirmation: true }`. Suggestions are never auto-written to user records until explicitly confirmed via `POST /api/v1/profile/ai-suggestions/confirm`.
- **Helix Copilot Context (`helix_orchestrator.py`):** Loads `get_feature_projection(db, user, "copilot")` which intentionally excludes phone numbers and sensitive personal identifiers while supplying target roles, verified skills, education summary, and completion state.
- **Resume Separation:** Uploaded resumes parsed through `POST /api/v1/onboarding/parse-resume` create independent `Resume` rows (`meta_data.source = "onboarding_upload"`). Resume Builder reads `resume_builder` projections only when initializing blank drafts or via explicit user confirmation (`"Update this resume using my latest profile"`). Existing saved resumes are never silently overwritten.
- **Admin RBAC Separation:** `FINANCE_ADMIN` lacks `users.read` and `modules.resume.manage` permissions and remains blocked from private user profile/resume data (`403 Forbidden`).

---

## 7. Governance & Permanent Change Policy

All future UI redesigns, AI tools, or modules must comply with the **HIREVIX CENTRALIZED PROFILE ARCHITECTURE — PERMANENT RULE** recorded in root [`AGENTS.md`](../AGENTS.md). Do not introduce separate user-profile stores or bypass `master_profile_service.py`.
