# Hirevix Interview Intelligence Platform — Data Model & Schema

## 1. Overview

The Interview Intelligence Platform leverages an enterprise relational schema designed in SQLAlchemy and hosted in PostgreSQL (with SQLite for local development).

---

## 2. Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ INTERVIEW_SESSIONS : "owns"
    USERS ||--o{ QUESTION_ATTEMPTS : "executes"
    USERS ||--o{ ANSWER_EVALUATIONS : "receives"
    USERS ||--o{ INTERVIEW_WEAKNESSES : "tracks"
    USERS ||--o{ SAVED_QUESTIONS : "bookmarks"
    USERS ||--o{ JOB_INTERVIEW_PLANS : "constructs"

    INTERVIEW_SESSIONS ||--o{ QUESTION_ATTEMPTS : "contains"
    QUESTION_ATTEMPTS ||--|| ANSWER_EVALUATIONS : "evaluated_by"
    INTERVIEW_QUESTIONS ||--o{ SAVED_QUESTIONS : "referenced_by"

    INTERVIEW_SESSIONS {
        string id PK
        int user_id FK
        string mode
        string target_role
        string target_company
        string difficulty
        int duration_minutes
        int total_questions_answered
        float overall_score
        string status
        datetime started_at
        datetime completed_at
    }

    QUESTION_ATTEMPTS {
        string id PK
        string session_id FK
        int user_id FK
        string question_id
        string question_text
        string question_type
        text answer_text
        float overall_score
        boolean is_follow_up
        datetime started_at
        datetime submitted_at
    }

    ANSWER_EVALUATIONS {
        string id PK
        string attempt_id FK
        string session_id FK
        int user_id FK
        float overall_score
        float technical_accuracy
        float conceptual_depth
        float problem_solving
        float communication
        float practical_understanding
        json covered_concepts
        json missing_concepts
        json strengths
        json weaknesses
        datetime evaluated_at
    }

    INTERVIEW_WEAKNESSES {
        string id PK
        int user_id FK
        string topic
        string category
        string severity
        int occurrence_count
        float average_score
        boolean resolved
        json missing_concepts
        datetime first_detected_at
        datetime last_detected_at
    }

    JOB_INTERVIEW_PLANS {
        int id PK
        int user_id FK
        string job_title
        json interview_preparation
        datetime created_at
        datetime updated_at
    }
```

---

## 3. Data Dictionary

### 3.1 `InterviewSession`
- **`id`** (`String(36)`, PK): Prefixed session UUID e.g. `IS-A8D7AABB08EB47DA`.
- **`user_id`** (`Integer`, Indexed): Owning candidate identifier.
- **`mode`** (`String(50)`): Mode of simulation (`technical`, `behavioral`, `system_design`, `mock_interview`).
- **`target_role`** (`String(100)`): Target qualification bar.
- **`difficulty`** (`String(30)`): `standard`, `senior_bar`, `principal_bar`, `adaptive`.
- **`status`** (`String(30)`): `draft`, `ready`, `in_progress`, `paused`, `completed`, `failed`.
- **`overall_score`** (`Float`): Aggregated composite score (0-100).
- **`total_questions_answered`** (`Integer`): Count of evaluated turns.
- **`started_at` / `completed_at`** (`DateTime`): Timestamp markers for session duration tracking.

### 3.2 `AnswerEvaluation`
- **`id`** (`String(36)`, PK): `EV-...` unique grading event.
- **`attempt_id`** (`String(36)`, FK): Target question attempt.
- **`overall_score`** (`Float`): Composite round score.
- **`technical_accuracy`** (`Float`): Precision of technical assertions and terminology.
- **`problem_solving`** (`Float`): Algorithmic correctness and edge case handling.
- **`communication`** (`Float`): Delivery structure, brevity, and STAR alignment.
- **`practical_understanding`** (`Float`): Real-world production tradeoffs and failure mitigation.
- **`covered_concepts`** (`JSON`): List of verified concept keywords matched in candidate answer.
- **`missing_concepts`** (`JSON`): High-value concept keywords omitted by candidate.

### 3.3 `InterviewWeakness`
- **`id`** (`String(36)`, PK): Unique weakness record.
- **`topic`** (`String(100)`): Domain topic (e.g. `Distributed Cache Invalidation`).
- **`category`** (`String(50)`): Subsystem grouping (`System Design`, `Behavioral`, `Databases`).
- **`severity`** (`String(20)`): Priority rating (`low`, `medium`, `high`, `critical`).
- **`occurrence_count`** (`Integer`): Number of times candidate missed key concepts in this topic.
- **`resolved`** (`Boolean`): Marked true when candidate subsequent score in topic exceeds 80%.
