# Hirevix Interview Intelligence Platform — REST API Reference

All routes are authenticated via server-side Bearer JWT with automatic user extraction.

---

## 1. Analytics & Progress Endpoints

### `GET /api/v1/interviews/analytics`
Retrieves aggregated 5-dimensional interview readiness metrics, performance by track, persistent weaknesses, and historical trends.

- **Headers**: `Authorization: Bearer <token>`
- **Response `200 OK`**:
```json
{
  "status": "success",
  "has_data": true,
  "overall_score": 82.5,
  "total_sessions": 4,
  "total_questions_answered": 18,
  "five_dimensions": {
    "technical_knowledge": 85.0,
    "problem_solving": 81.2,
    "communication": 83.0,
    "behavioral_preparation": 79.5,
    "practical_experience": 84.0
  },
  "performance_by_type": {
    "Technical": 85.0,
    "Behavioral": 79.5,
    "System Design": 84.0,
    "Coding": 81.2
  },
  "topic_weaknesses": [
    {
      "id": "W-102",
      "topic": "Distributed Cache Invalidation",
      "category": "System Design",
      "severity": "high",
      "occurrences": 2,
      "missing_concepts": ["Cache Stampede Prevention", "Write-Through Consistency"]
    }
  ],
  "historical_trends": [
    {
      "id": "IS-A8D7AABB08EB47DA",
      "date": "Nov 19, 2026",
      "role": "AI Systems Engineer",
      "score": 84,
      "status": "completed",
      "duration": 30,
      "questions_answered": 5
    }
  ],
  "recommended_moves": [
    {
      "title": "Target Weak Topic: Distributed Cache Invalidation",
      "description": "Detected 2 times in past interviews. Strengthen core concepts before your next mock round.",
      "action_label": "Review Questions",
      "action_url": "/interview/questions?search=cache"
    }
  ]
}
```

---

## 2. Preparation Plan Endpoints

### `POST /api/v1/interviews/prep/plan`
Saves or updates the candidate's customized 21-day onboarding plan and milestones.

- **Request Body**:
```json
{
  "target_role": "AI Systems Architect",
  "target_timeline_days": 21,
  "experience_level": "Senior",
  "weekly_hours": 12,
  "focus_areas": ["System Design", "Coding & DSA", "Behavioral STAR"]
}
```
- **Response `200 OK`**:
```json
{
  "status": "success",
  "plan": {
    "timeline_days": 21,
    "experience_level": "Senior",
    "weekly_hours": 12,
    "focus_areas": ["System Design", "Coding & DSA", "Behavioral STAR"],
    "completed_milestones": ["day-1"],
    "created_at": "2026-11-19T10:00:00Z"
  },
  "role": "AI Systems Architect"
}
```

### `GET /api/v1/interviews/prep/plan`
Fetches current preparation plan parameters and completed milestone list.

---

## 3. Session Endpoints

### `POST /api/v1/interviews/sessions`
Initializes a new mock interview session container.
- **Request Body**:
```json
{
  "mode": "mock_interview",
  "target_role": "Senior Backend Engineer",
  "target_company": "Stripe",
  "difficulty": "senior_bar",
  "duration_minutes": 30,
  "max_questions": 5
}
```

### `POST /api/v1/interviews/sessions/{id}/answer`
Submits an answer for real-time objective evaluation.

### `POST /api/v1/interviews/sessions/{id}/live-turn`
Submits turn response in active live dialogue, grades the turn, and generates a grounded adaptive follow-up.

### `POST /api/v1/interviews/sessions/{id}/complete`
Finalizes session, compiles multi-round scores, and updates composite readiness.

---

## 4. Question Bookmarks & Quality Controls

### `POST /api/v1/interviews/questions/{id}/bookmark`
Toggles bookmark state for the question.

### `GET /api/v1/interviews/bookmarks`
Returns all saved questions for the authenticated candidate.
