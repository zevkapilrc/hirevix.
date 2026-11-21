# Hirevix Learning Progress Tracking & Skill Telemetry

## 1. Overview & Data Flow

Learning progress tracking within Hirevix connects daily learning activity directly to the learner's **Career DNA Twin** and **Skill Passport**. Progress is not merely a vanity metric; it provides verifiable evidence of continuous professional growth and technical mastery.

```
[User Completes Lesson / Quiz / Project]
                    |
                    v
[Frontend Zustand Store (useLearningStore)]  <-- Optimistic UI Update (<10ms)
                    |
                    v
[Backend API: /api/v1/learning/progress]
                    |
                    +---> [SQLite / Supabase: user_course_progress]
                    |
                    +---> [Study Streak Engine (Calculates Day Streaks)]
                    |
                    v
[Career Intelligence Event Bus (Domain Event)]
                    |
                    +---> [Career DNA Skill Passport (Acquired Skills)]
                    +---> [Recommendation Engine (Refreshes Opportunity Matches)]
                    +---> [Notification Engine (Streak Milestone Alerts)]
```

---

## 2. Database Schema & State Models

### 1. `user_course_enrollments` Table
Tracks user enrollments and aggregate completion state.
```sql
CREATE TABLE IF NOT EXISTS user_course_enrollments (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    course_id TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('enrolled', 'in_progress', 'completed', 'archived')),
    progress_percentage REAL DEFAULT 0.0,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP,
    last_accessed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    certificate_url TEXT,
    UNIQUE(user_id, course_id)
);
```

### 2. `user_lesson_progress` Table
Tracks granular lesson-by-lesson completions within a course curriculum.
```sql
CREATE TABLE IF NOT EXISTS user_lesson_progress (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    course_id TEXT NOT NULL,
    lesson_id TEXT NOT NULL,
    completed BOOLEAN DEFAULT FALSE,
    time_spent_seconds INTEGER DEFAULT 0,
    completed_at TIMESTAMP,
    UNIQUE(user_id, course_id, lesson_id)
);
```

### 3. `user_assessment_submissions` Table
Stores deterministic topic assessment quiz attempts.
```sql
CREATE TABLE IF NOT EXISTS user_assessment_submissions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    assessment_id TEXT NOT NULL,
    score_percentage REAL NOT NULL,
    passed BOOLEAN NOT NULL,
    answers_json TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. `user_project_submissions` Table
Logs capstone engineering project repositories and rubric evaluations.
```sql
CREATE TABLE IF NOT EXISTS user_project_submissions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    project_id TEXT NOT NULL,
    github_url TEXT NOT NULL,
    live_demo_url TEXT,
    notes TEXT,
    status TEXT NOT NULL CHECK (status IN ('submitted', 'under_review', 'verified')),
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 3. Study Streak & Velocity Calculation

The streak engine maintains the user's daily study habit:
1. **Activity Timestamp**: Whenever a lesson or assessment is marked complete, `last_accessed_at` is recorded in UTC.
2. **Calendar Day Delta**:
   - `delta == 0`: Activity on the same day; streak remains constant.
   - `delta == 1`: Consecutive day study; `current_streak_days += 1`.
   - `delta > 1`: Missed day; `current_streak_days = 1`.
3. **Milestone Celebrations**: At 3-day, 7-day, 14-day, and 30-day intervals, the notification engine emits an encouraging achievement notification.

---

## 4. Career DNA & Skill Passport Ingestion

When a course reaches **100% completion** or an assessment is passed with **>= 70% score**:
1. The course's verified skill tags (e.g., `["Python", "FastAPI", "SQLAlchemy"]`) are ingested into the user's **Skill Passport**.
2. Mastery level is bumped from `Theoretical` to `Practiced` or `Verified`.
3. The Job Recommendation Engine uses this updated skill inventory to boost the user's match score against open technical job listings.
