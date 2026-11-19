# HIREVIX — DASHBOARD API ARCHITECTURE
## Endpoints, Request/Response Contracts, Aggregation Pipeline & Database Query Optimization

**Module:** Personal Career Dashboard & User Account Center  
**Backend Framework:** FastAPI / Python  
**Database:** SQLite / PostgreSQL via SQLAlchemy ORM  
**Route Mounts:** `/api/v1/dashboard` and `/api/dashboard` (Backward Compatibility Alias)  
**Implementation Files:**
- `backend/app/routes/dashboard.py`
- `backend/app/services/dashboard_service.py`
- `frontend/src/lib/services/dashboardService.ts`

---

## 1. ENDPOINT REGISTRY

| Method | Path | Auth Required | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/dashboard/overview` | Yes (Bearer Token) | Primary unified aggregation for authenticated candidate cockpit |
| `GET` | `/api/dashboard/overview` | Yes (Bearer Token) | Backward-compatible alias for overview |
| `GET` | `/api/v1/dashboard/activity` | Yes (Bearer Token) | Paginated chronological activity timeline across all 5 modules |
| `GET` | `/api/v1/dashboard/saved-items` | Yes (Bearer Token) | Unified library of saved jobs, courses, resources, roles, questions |

---

## 2. API REQUEST & RESPONSE SPECIFICATIONS

### `GET /api/v1/dashboard/overview`

#### Request Headers:
```http
GET /api/v1/dashboard/overview HTTP/1.1
Host: api.hirevix.com
Authorization: Bearer <Firebase_ID_Token_or_Session_JWT>
Content-Type: application/json
```

#### Response Payload (HTTP 200 OK):
```json
{
  "user_summary": {
    "id": "usr_948f21e",
    "name": "Alex Rivera",
    "email": "alex.rivera@hirevix.com",
    "plan": "PRO",
    "plan_badge": "Pro",
    "is_verified": true,
    "avatar_url": null,
    "joined_at": "2026-11-10T12:00:00Z"
  },
  "profile_completion": {
    "percent": 80,
    "completed_fields": ["Full Name", "Email Address", "Target Role", "Technical Skills"],
    "missing_fields": ["Portfolio Link", "Target Salary"]
  },
  "modules": {
    "career": {
      "target_role": "Senior Full Stack Engineer",
      "readiness_score": 75,
      "target_salary": "$140,000 - $180,000",
      "top_gap_skills": ["System Design Fundamentals", "Kubernetes Orchestration"],
      "active_milestones": 3,
      "total_milestones": 6
    },
    "resume": {
      "total_resumes": 2,
      "latest_ats_score": 78,
      "ats_breakdown": {
        "format": 82,
        "impact": 72,
        "skills": 80
      },
      "target_role": "Senior Full Stack Engineer",
      "last_analyzed_at": "2026-11-18T14:30:00Z"
    },
    "interview": {
      "sessions_completed": 4,
      "average_score": 74,
      "latest_readiness": 78,
      "weaknesses_detected": 2,
      "top_weaknesses": ["Quantifying STAR Impact", "Handling Edge Cases"]
    },
    "jobs": {
      "saved_count": 8,
      "applications_count": 3,
      "active_interviews": 1,
      "application_statuses": {
        "Saved": 4,
        "Applied": 2,
        "Interview": 1
      }
    },
    "learning": {
      "active_paths_count": 2,
      "courses_in_progress": 3,
      "hours_spent": 14.5,
      "verified_skills_count": 5
    }
  },
  "journey_stages": [
    {
      "stage_key": "discover",
      "title": "1. Discover",
      "description": "Define target role & aspirations",
      "status": "completed",
      "progress_percent": 100,
      "action_href": "/career-intelligence",
      "action_label": "View Role"
    },
    {
      "stage_key": "skills",
      "title": "2. Skills",
      "description": "Diagnostic gap assessment",
      "status": "completed",
      "progress_percent": 100,
      "action_href": "/career-intelligence",
      "action_label": "Review Gaps"
    },
    {
      "stage_key": "learn",
      "title": "3. Learn",
      "description": "Skill acquisition & labs",
      "status": "in_progress",
      "progress_percent": 55,
      "action_href": "/learning",
      "action_label": "Resume Track"
    },
    {
      "stage_key": "resume",
      "title": "4. Resume",
      "description": "ATS optimization & bullets",
      "status": "in_progress",
      "progress_percent": 78,
      "action_href": "/resume/analyze",
      "action_label": "Audit ATS"
    },
    {
      "stage_key": "interview",
      "title": "5. Interview",
      "description": "Mock technical & behavioral",
      "status": "in_progress",
      "progress_percent": 74,
      "action_href": "/interview",
      "action_label": "Practice Session"
    },
    {
      "stage_key": "opportunities",
      "title": "6. Opportunities",
      "description": "Role & internship discovery",
      "status": "recommended",
      "progress_percent": 40,
      "action_href": "/jobs",
      "action_label": "Match Jobs"
    },
    {
      "stage_key": "applications",
      "title": "7. Applications",
      "description": "Pipeline & offer follow-up",
      "status": "in_progress",
      "progress_percent": 30,
      "action_href": "/jobs/tracker",
      "action_label": "Open Board"
    }
  ],
  "next_actions": [
    {
      "id": "act-ats-opt",
      "module": "resume",
      "title": "Boost Resume Impact Metrics",
      "description": "Add quantified engineering outcomes to reach 85%+ ATS benchmark.",
      "reason": "Because your impact score is 72%",
      "cta_label": "Optimize in Studio",
      "cta_url": "/resume/builder",
      "priority": "high",
      "badge": "High Priority"
    }
  ],
  "timeline": [
    {
      "id": "evt-app-1",
      "module": "jobs",
      "action_type": "interview_scheduled",
      "title": "Interview Scheduled",
      "description": "Technical Screening with Stripe for Senior Full Stack Engineer.",
      "timestamp": "2026-11-18T10:00:00Z",
      "relative_time": "Yesterday",
      "status": "Interview",
      "href": "/jobs/tracker"
    }
  ],
  "weekly_progress": {
    "days": [
      { "day": "Mon", "date": "2026-11-17", "activities_count": 2, "minutes_spent": 60 },
      { "day": "Tue", "date": "2026-11-18", "activities_count": 3, "minutes_spent": 90 },
      { "day": "Wed", "date": "2026-11-19", "activities_count": 4, "minutes_spent": 120 }
    ],
    "current_streak": 3,
    "weekly_goal_hours": 5.0,
    "weekly_hours_completed": 4.5,
    "goal_progress_percent": 90
  },
  "saved_and_upcoming": {
    "saved_items": [],
    "upcoming_events": [
      {
        "id": "up-int-1",
        "type": "interview",
        "title": "Technical Screening with Stripe",
        "scheduled_at": "2026-11-22T14:00:00Z",
        "relative_time": "in 3 days",
        "href": "/jobs/tracker"
      }
    ],
    "summary": {
      "saved_jobs_count": 8,
      "saved_learning_count": 2,
      "saved_roles_count": 2,
      "upcoming_events_count": 1
    }
  },
  "notifications": {
    "unread_count": 0,
    "latest": []
  },
  "server_timestamp": "2026-11-19T08:35:00Z"
}
```

---

## 3. QUERY OPTIMIZATION & ISOLATION STRATEGY

1. **User Isolation Enforcement:** Every SQL query explicitly scopes to `user_id == current_user.id`. No data leakage is possible across candidate profiles.
2. **Selective Column Projection & Aggregation:** Uses SQLAlchemy `.count()` and limited `.slice(0, 5)` to prevent memory bloat.
3. **Graceful Nullability Handling:** If a candidate has no resumes, zero applications, or no interview sessions, the service constructs safe empty defaults with valid types instead of raising 500 exceptions.
4. **Single-Roundtrip Aggregation:** The endpoint gathers the entire cockpit state in a single synchronous DB session call, reducing client roundtrips from 5+ down to 1.
