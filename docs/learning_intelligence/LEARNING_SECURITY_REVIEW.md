# Hirevix Learning Intelligence Security Review

## 1. Security Scope & Assessment Objectives

This security review evaluates the integrity, authorization controls, data validation, and input sanitization of the Learning Intelligence Hub across both frontend App Router workspaces and backend FastAPI endpoints.

---

## 2. Threat Modeling & Mitigation Analysis

| Threat / Vulnerability | Vector | Mitigation Strategy | Status |
| :--- | :--- | :--- | :--- |
| **Assessment Answer Leakage** | Client inspection of test payload | The backend route `GET /assessments/{id}` explicitly strips out `correct_index` and `explanation` prior to serialization. Correct keys are stored exclusively in the server-side question bank. | **VERIFIED SECURE** |
| **Unauthorized Evidence Injection** | Malicious injection into `skill_evidence` | Submissions to `/assessments/submit` and `/projects/submit` require deterministic validation. The candidate must answer questions matching server-side keys; arbitrary skill insertion is rejected. | **VERIFIED SECURE** |
| **Cross-Site Scripting (XSS)** | Markdown rendering of repository notes & explanations | All user-submitted project notes and AI assistant responses are strictly encoded and sanitized using standard React JSX text nodes, preventing raw HTML / `<script>` injection. | **VERIFIED SECURE** |
| **Unbounded Input Lengths** | Payload bloat on code snippet / notes | Pydantic payload models enforce bounded schemas, with max string constraints on URLs and notes. | **VERIFIED SECURE** |
| **Paywall & Gating Abuse** | Accidental locking of learning tools | In compliance with core project directives, no artificial paywalls or pro-subscription locks gate courses, roadmaps, or progress tracking. Free users have uninhibited educational access. | **VERIFIED SECURE** |

---

## 3. Authentication & Tenant Isolation

- Endpoints safely read candidate identity from the `Authorization: Bearer <JWT>` header via `resolve_user_from_request`.
- If an unauthenticated session is detected, progress is safely tracked in memory and synced to the client's local store without leaking other users' records.
- Database queries on `UserLearningProgress` and `SkillEvidence` filter strictly by `user_id == user.id`.
