# Hirevix Learning Intelligence Data Model

## 1. Relational Entities & Schema Definitions

The Learning Intelligence subsystem is backed by two primary relational tables and integrated with the Career Graph schema.

```mermaid
erDiagram
    USERS ||--o{ USER_LEARNING_PROGRESS : tracks
    USERS ||--o{ SKILL_EVIDENCE : owns
    
    USER_LEARNING_PROGRESS {
        int id PK
        int user_id FK
        string resource_title
        string status
        float progress_percent
        datetime enrolled_at
        datetime completed_at
        datetime updated_at
    }

    SKILL_EVIDENCE {
        int id PK
        int user_id FK
        string skill_name
        string source_type
        string source_id
        text evidence_text
        float confidence
        boolean verified
        datetime created_at
    }

    LEARNING_RESOURCES {
        int id PK
        string title
        string provider
        string url
        string resource_type
        string difficulty
        string category
        json skills
        json curriculum
    }
```

---

## 2. Table Specifications

### 2.1. `user_learning_progress`
Tracks user enrollment, current progress percentage, and milestone completion across courses and career paths.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | Integer | Primary Key, Auto-increment | Unique progress record ID |
| `user_id` | Integer | Foreign Key (`users.id`), Index | Owning user identifier |
| `resource_title` | String(255) | Not Null, Index | Resource / Course ID or Title (e.g. `res-cs50p`, `ai-engineer`) |
| `status` | String(50) | Default `'in_progress'` | Status: `'in_progress'`, `'completed'`, `'paused'`, `'archived'` |
| `progress_percent` | Float | Default `0.0` | Value between `0.0` and `100.0` |
| `enrolled_at` | DateTime | Default `utcnow()` | Enrollment timestamp |
| `completed_at` | DateTime | Nullable | Milestone completion timestamp |
| `updated_at` | DateTime | Default `utcnow()` | Last activity timestamp |

### 2.2. `skill_evidence`
Ingests deterministic proofs of competency derived from topic assessments and capstone project submissions.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | Integer | Primary Key, Auto-increment | Unique evidence record ID |
| `user_id` | Integer | Foreign Key (`users.id`), Index | Candidate identifier |
| `skill_name` | String(100) | Not Null, Index | Competency evaluated (e.g. `Python`, `SQL & Databases`, `Project: proj-rag-assistant`) |
| `source_type` | String(50) | Not Null | Source discriminator: `'ROADMAP'`, `'ASSESSMENT'`, `'PROJECT'`, `'COURSE'` |
| `source_id` | String(100) | Not Null | Assessment ID or Milestone title |
| `evidence_text` | Text | Not Null | Summary evidence string |
| `confidence` | Float | Default `0.85` | Confidence metric (`0.0` - `1.0`) based on test score |
| `verified` | Boolean | Default `True` | Deterministically verified flag |
| `created_at` | DateTime | Default `utcnow()` | Ingestion timestamp |

---

## 3. Client-Side TypeScript Interface Contracts

```typescript
export interface LearningResource {
  id: string;
  title: string;
  description: string;
  provider: string;
  providerUrl: string;
  url: string;
  isExternal: boolean;
  resourceType: "course" | "tutorial" | "documentation" | "article" | "exercise";
  accessType: "free" | "open-access";
  skills: string[];
  careerPaths: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: string;
  language: string;
  verifiedAt: string;
  topics: string[];
  category: "Programming" | "Data" | "Artificial Intelligence" | "Development" | "Infrastructure" | "Professional";
}

export interface CareerPath {
  id: string;
  title: string;
  shortTitle: string;
  targetRoles: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  totalEstimatedHours: number;
  category: string;
  description: string;
  jobMarketDemandNote: string;
  steps: PathStep[];
  recommendedProjects: string[];
}
```
