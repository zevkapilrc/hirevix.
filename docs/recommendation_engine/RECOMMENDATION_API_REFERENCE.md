# Recommendation Intelligence Engine API Reference

## Base URL
`/api/recommendations` (also aliased under `/api/v1/recommendations`)

All endpoints require standard user authentication via `Authorization: Bearer <JWT>` header.

---

## 1. Get Curated Feed (`GET /api/recommendations/for-you`)

Retrieve top personalized recommendations for the authenticated user across all modules.

### Query Parameters
- `limit` (integer, optional, default: 10, min: 1, max: 50): Max items to return.

### Response `200 OK`
```json
{
  "userId": 1,
  "nextBestAction": {
    "id": 1,
    "candidate_id": "nba_create_resume",
    "category": "next_action",
    "source_module": "resume",
    "title": "Build your master resume",
    "subtitle": "Phase 1: Profile Foundation",
    "description": "You need an ATS-tested master resume to apply for verified openings.",
    "relevance_score": 98.0,
    "confidence_score": 0.95,
    "priority": "critical",
    "explanation": "Identified as your highest-priority career bottleneck right now.",
    "explanation_signals": ["critical_journey_bottleneck"],
    "action_label": "Open Resume Studio",
    "action_url": "/resume/builder",
    "action_type": "internal_route",
    "metadata": { "priority_rank": 1 },
    "lifecycle_state": "active",
    "saved_at": null,
    "created_at": "2026-11-19T13:00:00Z"
  },
  "items": [
    {
      "id": 2,
      "candidate_id": "interview_starter_mock",
      "category": "interview",
      "source_module": "interview",
      "title": "Run First Mock Interview for Software Engineer",
      "subtitle": "Interactive Technical & Behavioral Simulation",
      "description": "Simulate real screening questions asked by tier-1 tech employers.",
      "relevance_score": 86.0,
      "confidence_score": 0.88,
      "priority": "high",
      "explanation": "Recommended to validate your response structure under simulated conditions.",
      "explanation_signals": ["unvalidated_interview_readiness"],
      "action_label": "Start Mock Interview",
      "action_url": "/interview",
      "action_type": "internal_route",
      "metadata": { "session_type": "technical_screening" },
      "lifecycle_state": "active",
      "saved_at": null,
      "created_at": "2026-11-19T13:00:00Z"
    }
  ],
  "total": 10,
  "limit": 10
}
```

---

## 2. Get Next Best Action (`GET /api/recommendations/next-actions`)

Fetch the single highest-priority bottleneck or action item.

### Response `200 OK`
```json
{
  "userId": 1,
  "nextBestAction": { ... }
}
```

---

## 3. Filter by Category (`GET /api/recommendations/categories/{category}`)

Filter items by category (`career`, `skills`, `learning`, `projects`, `resume`, `interview`, `jobs`, `tools`, `all`).

### Response `200 OK`
```json
{
  "userId": 1,
  "category": "learning",
  "items": [ ... ],
  "total": 6
}
```

---

## 4. Get Saved Recommendations (`GET /api/recommendations/saved`)

Retrieve all items bookmarked by the user.

### Response `200 OK`
```json
{
  "userId": 1,
  "items": [ ... ],
  "total": 3
}
```

---

## 5. Save Recommendation (`POST /api/recommendations/{id}/save`)
Bookmark an item.

### Response `200 OK`
```json
{ "status": "saved", "recommendation_id": 2 }
```

---

## 6. Unsave Recommendation (`POST /api/recommendations/{id}/unsave`)
Remove an item from bookmarks.

### Response `200 OK`
```json
{ "status": "unsaved", "recommendation_id": 2 }
```

---

## 7. Dismiss Recommendation (`POST /api/recommendations/{id}/dismiss`)
Dismiss an item with optional feedback reason.

### Request Body
```json
{ "reason": "Not interested in this technology" }
```

### Response `200 OK`
```json
{ "status": "dismissed", "recommendation_id": 2 }
```

---

## 8. Complete Recommendation (`POST /api/recommendations/{id}/complete`)
Mark an item completed.

### Response `200 OK`
```json
{ "status": "completed", "recommendation_id": 2 }
```

---

## 9. Submit Explicit Feedback (`POST /api/recommendations/{id}/feedback`)
Submit training/tuning feedback.

### Request Body
```json
{
  "feedback_type": "more_like_this",
  "user_comment": "Very relevant for backend microservices"
}
```

### Response `200 OK`
```json
{ "status": "feedback_recorded", "recommendation_id": 2 }
```

---

## 10. Get User Preferences (`GET /api/recommendations/preferences`)
Retrieve recommendation tuning parameters.

### Response `200 OK`
```json
{
  "target_role_override": null,
  "preferred_categories": ["career", "skills", "learning", "projects", "resume", "interview", "jobs", "tools"],
  "preferred_learning_formats": ["courses", "projects", "documentation"],
  "preferred_difficulty": "all",
  "weekly_learning_hours": 5,
  "exploration_rate": 0.2,
  "suppress_dismissed_days": 14
}
```

---

## 11. Update User Preferences (`PATCH /api/recommendations/preferences`)
Update recommendation tuning parameters.

### Request Body
```json
{
  "target_role_override": "Senior Backend Engineer",
  "weekly_learning_hours": 8
}
```

### Response `200 OK`
```json
{ "status": "updated", "preferences": { ... } }
```

---

## 12. Pipeline Cache Invalidation (`POST /api/recommendations/refresh`)
Force re-computation of recommendations.

### Response `200 OK`
```json
{ "status": "refreshed", "message": "Recommendations successfully recalculated." }
```
