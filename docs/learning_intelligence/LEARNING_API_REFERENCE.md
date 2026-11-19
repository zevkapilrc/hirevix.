# Hirevix Learning Intelligence API Reference

**Base URL:** `/api/v1/learning` (and legacy alias `/learning-path`)

---

## 1. Course Catalog Endpoints

### 1.1. `GET /courses`
Retrieve structured courses catalog with multi-domain taxonomy filters.

**Query Parameters:**
- `category` (optional, string): Filter by domain category (`Programming`, `Data`, `Artificial Intelligence`, `Development`, `Infrastructure`, `Professional`).
- `difficulty` (optional, string): Filter by difficulty (`beginner`, `intermediate`, `advanced`).
- `q` / `search` (optional, string): Keyword search in title, description, and skills.

**Response (200 OK):**
```json
{
  "success": true,
  "total": 35,
  "courses": [
    {
      "id": "course-cs50p",
      "title": "CS50's Introduction to Programming with Python",
      "provider": "Harvard University",
      "category": "Programming",
      "difficulty": "beginner",
      "duration": "40 hours",
      "access_type": "Free / Open Access",
      "skills": ["Python", "Algorithms", "Testing"],
      "curriculum": [ ... ]
    }
  ],
  "categories": ["Programming", "Data", "Artificial Intelligence", "Development", "Infrastructure", "Professional"]
}
```

---

### 1.2. `GET /courses/{course_id}`
Retrieve complete course details, learning objectives, syllabus, and lesson breakdown.

**Path Parameters:**
- `course_id` (string): Unique course ID (supports both `course-cs50p` and `res-cs50p`).

**Response (200 OK):**
```json
{
  "success": true,
  "course": {
    "id": "course-cs50p",
    "title": "CS50's Introduction to Programming with Python",
    "provider": "Harvard University",
    "url": "https://cs50.harvard.edu/python/2022/",
    "objectives": [ ... ],
    "prerequisites": [ ... ],
    "curriculum": [ ... ]
  }
}
```

---

## 2. Canonical Career Learning Path Endpoints

### 2.1. `GET /paths`
List all 10 canonical engineering learning paths.

**Query Parameters:**
- `category` (optional, string): Filter by domain category.
- `role` (optional, string): Filter by target role title.

**Response (200 OK):**
```json
{
  "success": true,
  "total": 10,
  "paths": [
    {
      "id": "ai-engineer",
      "title": "AI Engineer Learning Path",
      "short_title": "AI Engineer",
      "estimated_hours": 240,
      "category": "Artificial Intelligence",
      "stages": [ ... ]
    }
  ]
}
```

---

### 2.2. `GET /paths/{path_id}`
Retrieve full roadmap specification with sequential stages, competencies, and recommended capstone projects.

**Response (200 OK):**
```json
{
  "success": true,
  "path": {
    "id": "ai-engineer",
    "title": "AI Engineer Learning Path",
    "stages": [
      {
        "stage": 1,
        "title": "Python for AI Foundations",
        "estimated_hours": 25,
        "skills": ["Python"]
      }
    ]
  }
}
```

---

## 3. Enrollment & Progress Endpoints

### 3.1. `POST /enroll`
Enrolls a candidate in a course or career learning path with relational database persistence.

**Headers:**
- `Authorization` (optional, string): `Bearer <JWT>`

**Request Body:**
```json
{
  "course_id": "course-cs50p",
  "path_id": null,
  "title": "CS50 Python"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Successfully enrolled in course-cs50p",
  "enrolled_id": "course-cs50p",
  "active_enrollments": ["course-cs50p"]
}
```

---

### 3.2. `POST /progress`
Updates completion status, progress percentage, and time spent on a lesson/milestone.

**Request Body:**
```json
{
  "resource_id": "course-cs50p",
  "progress_percentage": 75.0,
  "completed_lesson_id": "lesson-file-io",
  "time_spent_minutes": 60,
  "status": "in_progress"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Progress recorded successfully",
  "progress": {
    "status": "in_progress",
    "progress_percent": 75.0,
    "lesson_id": "lesson-file-io",
    "updated_at": "2026-11-19T05:40:00Z"
  }
}
```

---

## 4. Assessment & Skill Evidence Endpoints

### 4.1. `GET /assessments/{assessment_id}`
Fetches assessment questions for a topic without exposing answer keys.

**Response (200 OK):**
```json
{
  "success": true,
  "id": "quiz-python-foundations",
  "title": "Python Foundations & Mechanics Assessment",
  "topic": "Python",
  "duration_minutes": 15,
  "total_questions": 4,
  "questions": [
    {
      "id": "q1",
      "question": "Which of the following data types in Python is immutable?",
      "options": ["List", "Dictionary", "Tuple", "Set"],
      "skill": "Python"
    }
  ]
}
```

---

### 4.2. `POST /assessments/submit`
Deterministically grades assessment, calculates score, returns question explanations, and ingests `SkillEvidence` into the candidate's Career Twin graph.

**Request Body:**
```json
{
  "assessment_id": "quiz-python-foundations",
  "answers": {
    "q1": 2,
    "q2": 1,
    "q3": 0,
    "q4": 1
  }
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "assessment_id": "quiz-python-foundations",
  "score_percent": 100.0,
  "score_percentage": 100.0,
  "correct_count": 4,
  "total_questions": 4,
  "passed": true,
  "feedback": [ ... ],
  "evaluations": [ ... ]
}
```

---

### 4.3. `POST /projects/submit`
Records capstone repository evidence, repository URL, and notes into the candidate's portfolio.

**Request Body:**
```json
{
  "project_id": "proj-rag-assistant",
  "repository_url": "https://github.com/candidate/rag-knowledge-engine",
  "notes": "FastAPI + pgvector + Docker compose"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Capstone project 'proj-rag-assistant' submitted and verified",
  "evidence_recorded": true,
  "submission_id": "sub-proj-rag-assistant",
  "submission": { ... }
}
```

---

## 5. AI Learning Assistant Endpoint

### 5.1. `POST /ai-assistant`
Context-aware guidance endpoint providing concept explanations, code breakdowns, practice questions, and study strategies.

**Request Body:**
```json
{
  "action": "explain_concept",
  "topic": "Backpropagation",
  "query": "How does gradient descent propagate through hidden layers?",
  "career_role": "AI Engineer"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "action": "explain_concept",
  "topic": "Backpropagation",
  "headline": "Understanding Backpropagation in Modern Systems",
  "explanation": "...",
  "response": "...",
  "key_takeaways": [ ... ],
  "recommended_practice": "..."
}
```
