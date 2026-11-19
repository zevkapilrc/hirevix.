# User Context Normalization & Feature Engineering

## 1. Normalized User Context Model

The Recommendation Engine operates on a unified user context extracted across all five core modules.

```json
{
  "user_id": 1,
  "name": "Alex Morgan",
  "target_role": "Software Engineer",
  "career_level": "Mid",
  "experience_years": 2.5,
  "location": "San Francisco, CA",
  "preferred_locations": ["San Francisco, CA", "Remote"],
  "work_preference": "flexible",
  "skills": [
    { "skill": "Python", "provenance": "externally_certified", "proficiency": 85, "confidence": 0.9 },
    { "skill": "FastAPI", "provenance": "project_demonstrated", "proficiency": 75, "confidence": 0.8 },
    { "skill": "Docker", "provenance": "self_reported", "proficiency": 50, "confidence": 0.5 }
  ],
  "core_skills": ["Python", "FastAPI"],
  "missing_skills": ["Kubernetes", "PostgreSQL", "System Design"],
  "weak_skills": ["Docker"],
  "has_resume": true,
  "latest_resume_score": 74,
  "resume_needs_improvement": true,
  "resume_improvement_notes": ["Add quantifiable impact metrics", "Include Docker in skills section"],
  "completed_course_ids": ["course-py-official"],
  "in_progress_course_ids": ["course-cs50p"],
  "interview_weakness_topics": ["System Design Scalability", "Behavioral Conflict Resolution"],
  "total_interviews_completed": 1,
  "saved_job_ids": ["job-101", "job-104"],
  "applied_job_ids": ["job-099"],
  "completed_mission_ids": [101, 102],
  "dismissed_candidate_ids": ["course-obsolete-1"],
  "preferences": {
    "preferred_difficulty": "all",
    "weekly_learning_hours": 5,
    "exploration_rate": 0.2,
    "suppress_dismissed_days": 14
  },
  "context_hash": "a4f8c2b1e9d345f7",
  "is_cold_start": false
}
```

---

## 2. Skill Provenance Hierarchy

Skills are normalized with a strict provenance level that dictates their confidence score in the ranking model:

| Provenance Level | Description | Default Proficiency | Confidence |
| :--- | :--- | :--- | :--- |
| `externally_certified` | Verified via third-party certificate or credentials | 85 - 95 | 0.95 |
| `assessment_validated` | Passed structured Hirevix diagnostic quiz or lab | 80 - 90 | 0.90 |
| `project_demonstrated` | Code committed in verified GitHub repo or portfolio project | 70 - 85 | 0.80 |
| `resume_extracted` | Extracted from validated work history bullet in ATS diagnostic | 60 - 75 | 0.70 |
| `self_reported` | Manually added by user in onboarding or profile settings | 50 - 65 | 0.50 |

---

## 3. Context Fingerprinting (Context Hash)

To avoid running costly candidate generation and ranking queries on every single page load, the `ContextService` computes a deterministic SHA-256 fingerprint:

$$\text{Hash} = \text{SHA256}(\text{JSON}(\{\text{user\_id}, \text{target\_role}, N_{\text{skills}}, N_{\text{missing}}, N_{\text{courses}}, N_{\text{interviews}}, \text{ATS\_score}, N_{\text{saved\_jobs}}\}))[:16]$$

If the user's `context_hash` matches the hash stored on cached recommendations and less than 1 hour has elapsed, cached recommendations are served instantly in $<10\text{ms}$. When the user uploads a new resume, completes a mock interview, or validates a skill, the hash changes, triggering an on-demand re-ranking.
