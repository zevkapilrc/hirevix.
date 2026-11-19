# Candidate Generation Specification

## 1. Multi-Domain Generator Architecture

Candidate generators are modular, stateless functions that accept the normalized `UserRecommendationContext` and emit a list of typed `CandidateItem` objects.

```mermaid
flowchart LR
    CTX["Normalized User Context"] --> G1["Career Generator"]
    CTX --> G2["Skill Gap Generator"]
    CTX --> G3["Course Generator"]
    CTX --> G4["Project Generator"]
    CTX --> G5["Resume Generator"]
    CTX --> G6["Interview Generator"]
    CTX --> G7["Job Generator"]
    CTX --> G8["Tool Generator"]
    CTX --> G9["NBA Generator"]

    G1 --> POOL["Candidate Pool (50-100 items)"]
    G2 --> POOL
    G3 --> POOL
    G4 --> POOL
    G5 --> POOL
    G6 --> POOL
    G7 --> POOL
    G8 --> POOL
    G9 --> POOL
```

---

## 2. Generator Detailed Rules

### 1. Next Best Action (NBA) Generator
- **Trigger**: Runs first to identify the single most critical career blocker.
- **Rules**:
  1. If `has_resume == False`: Emits `nba_create_resume` (Priority: Critical).
  2. If `latest_resume_score < 70`: Emits `nba_optimize_ats` (Priority: Critical).
  3. If `total_interviews_completed == 0`: Emits `nba_first_interview` (Priority: High).
  4. If `len(missing_skills) > 0`: Emits `nba_learn_core_skill` targeting top missing skill.
  5. Default: Emits `nba_advance_mission` targeting next career mission.

### 2. Career Mission Generator
- Pulls active, uncompleted records from `career_missions`.
- Emits milestone candidates linking directly to `/career-intelligence` or `/career/explorer`.

### 3. Skill Gap Generator
- Compares user's validated skills against canonical requirements for `target_role`.
- Emits priority gap items:
  - Role-critical missing skills (e.g., Docker, Kubernetes, PostgreSQL).
  - Weak skills requiring reinforcement.

### 4. Learning Course Generator
- Queries `CANONICAL_COURSES` catalogue.
- Filters out courses already in `completed_course_ids` or `in_progress_course_ids`.
- Prioritizes courses that teach one of the user's `missing_skills` or `weak_skills`.

### 5. Project Blueprint Generator
- Generates capstone project candidates tailored to the user's career level:
  - *Enterprise RAG Assistant with Hybrid Search* (FastAPI, Qdrant, RRF)
  - *Distributed Microservice with Prometheus Telemetry* (Docker, OpenTelemetry, Redis)
  - *Real-time Event Stream Processing Pipeline* (Kafka, PySpark, Dead-letter queue)
- Provides tangible proof-of-skill portfolio assets for employers.

### 6. Resume Studio Generator
- If no resume: Emits `resume_build_master`.
- If ATS score is low: Emits bullet metric quantification and keyword optimization candidates.

### 7. Interview Arena Generator
- Pulls detected topics from `interview_weaknesses` (e.g., System Design, STAR-behavioral).
- Emits targeted simulation prompts with direct route `/interview`.

### 8. Job Match Generator
- Queries active job openings matching `target_role` and preferred locations.
- Emits postings with calculated fit scores $\ge 75\%$.

### 9. Platform Tools Generator
- Surfaces high-utility career accelerators:
  - Job Description Analyzer (`/tools/jd-analyzer`)
  - LinkedIn Profile Summary Studio (`/tools/linkedin-summary`)
  - Career DNA Explorer (`/career-intelligence`)
