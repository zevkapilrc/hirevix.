# HIREVIX JOB & APPLICATION DATA MODEL SPECIFICATION
**Product:** Hirevix AI Career Operating System  
**Module:** Database Schemas & Pydantic Data Contracts  
**RDBMS:** PostgreSQL / SQLite (via SQLAlchemy ORM)

---

## 1. Entity-Relationship Architecture

```mermaid
erDiagram
    User ||--o{ JobApplication : owns
    User ||--o{ Resume : creates
    User ||--o{ InterviewSession : conducts
    JobApplication }o--o| Resume : links_resume_version
    JobApplication }o--o| InterviewSession : links_interview

    JobApplication {
        int id PK
        int user_id FK
        string job_id "External job identifier"
        string company "Company name"
        string role "Target position title"
        string job_url "Direct application / portal link"
        string source "Adzuna | JSearch | Manual | Wishlist"
        string status "Saved | Applied | Assessment | Interview | Offer | Rejected | Withdrawn"
        datetime date_found
        datetime date_applied
        string location "City, State, or Remote"
        string salary "Compensation string or telemetry"
        float match_score "Deterministic alignment score"
        int resume_version_id FK
        string resume_version_name
        text cover_letter_text
        int interview_session_id FK
        text job_description "Cached JD content"
        text notes "Candidate notes and learnings"
        string next_action "Upcoming milestone or follow-up"
        datetime deadline "Submission or interview deadline"
        datetime created_at
        datetime updated_at
    }
```

---

## 2. SQLAlchemy Model Definition (`backend/app/models/application.py`)

```python
class JobApplication(Base):
    __tablename__ = "job_applications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    job_id = Column(String(100), nullable=True, index=True)
    company = Column(String(200), nullable=False, index=True)
    role = Column(String(200), nullable=False)
    job_url = Column(String(500), nullable=True)
    source = Column(String(50), default="Manual")
    status = Column(String(30), default="Applied", index=True)
    date_found = Column(DateTime, nullable=True)
    date_applied = Column(DateTime, nullable=True)
    location = Column(String(150), nullable=True)
    salary = Column(String(100), nullable=True)
    match_score = Column(Float, nullable=True)
    resume_version_id = Column(Integer, nullable=True)
    resume_version_name = Column(String(150), nullable=True)
    cover_letter_text = Column(Text, nullable=True)
    interview_session_id = Column(Integer, nullable=True)
    job_description = Column(Text, nullable=True)
    notes = Column(Text, nullable=True)
    next_action = Column(String(255), nullable=True)
    deadline = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
```

---

## 3. Canonical Job Contract (`NormalizedJob`)

```typescript
export interface NormalizedJob {
  id: string;
  source: string;
  sources: string[];
  sourceJobId?: string;
  title: string;
  company: string;
  companyLogo?: string;
  description: string;
  location: string;
  country: string;
  city?: string;
  state?: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  employmentType: "Full-time" | "Part-time" | "Contract" | "Internship";
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  salaryDisplay: string;
  requiredSkills: string[];
  preferredSkills: string[];
  skills?: string[];
  experienceLevel: string;
  postedAt?: string;
  postedDateFormatted: string;
  applicationUrl: string;
  applyUrl?: string;
  isDirectApply?: boolean;
  category: string;
  industry: string;
}
```
