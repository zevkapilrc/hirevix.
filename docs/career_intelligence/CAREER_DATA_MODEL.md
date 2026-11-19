# Hirevix Career Intelligence Platform — Data Models & Schemas

**Date:** November 2024 / Q4 2024  
**Product:** Hirevix AI Career Operating System  
**Document:** `CAREER_DATA_MODEL.md`  
**Status:** Validated & Active  

---

## 1. Entity-Relationship Architecture

```mermaid
erDiagram
    User ||--o{ CareerProfile : owns
    User ||--o{ CareerTwinTarget : tracks
    User ||--o{ PassportEvidence : possesses
    User ||--|| CareerPassportConfig : configures
    User ||--o{ CareerMission : executes

    CareerProfile {
        int id PK
        int user_id FK
        string candidate_name
        string current_role
        string career_level
        json core_skills
        json target_roles
        float ats_score
        float career_readiness_score
        float interview_readiness_score
        json learning_roadmap
        datetime updated_at
    }

    CareerTwinTarget {
        int id PK
        int user_id FK
        string target_role
        boolean is_primary
        float readiness_score
        string trajectory_status
        datetime last_calculated_at
    }

    PassportEvidence {
        int id PK
        int user_id FK
        string skill_name
        string evidence_type
        string title
        string url
        string verification_status
        float verification_confidence
        datetime created_at
    }

    CareerPassportConfig {
        int id PK
        int user_id FK
        string share_slug UK
        boolean is_public
        string display_name
        string headline
        json visible_sections
        datetime updated_at
    }

    CareerMission {
        int id PK
        int user_id FK
        string target_role
        string competency
        string title
        string description
        string priority
        float estimated_hours
        string status
        string completion_criteria
        datetime completed_at
    }
```

---

## 2. Table Specifications

### 2.1 `career_twin_targets`
- `id` (Integer, Primary Key)
- `user_id` (Integer, Foreign Key `users.id`, Indexed)
- `target_role` (String, Indexed)
- `is_primary` (Boolean, default `False`)
- `readiness_score` (Float, default `0.0`)
- `trajectory_status` (String: `active`, `paused`, `archived`)
- `last_calculated_at` (DateTime, UTC)

### 2.2 `passport_evidences`
- `id` (Integer, Primary Key)
- `user_id` (Integer, Foreign Key `users.id`, Indexed)
- `skill_name` (String, Indexed)
- `evidence_type` (Enum: `code_repo`, `live_demo`, `certification`, `assessment_result`, `project_artifact`)
- `title` (String, 255 chars)
- `description` (Text)
- `url` (String, 500 chars)
- `verification_status` (Enum: `self_reported`, `evidence_attached`, `assessment_completed`, `externally_verified`)
- `verification_confidence` (Float: 0.0 to 1.0)
- `created_at` (DateTime, UTC)

### 2.3 `career_passport_configs`
- `id` (Integer, Primary Key)
- `user_id` (Integer, Foreign Key `users.id`, Unique)
- `share_slug` (String, Unique, Cryptographic 16-char token)
- `is_public` (Boolean, default `True`)
- `display_name` (String, sanitized)
- `headline` (String)
- `bio` (Text)
- `visible_sections` (JSON dict of boolean section toggles)
- `custom_links` (JSON array of verified public URLs)
- `updated_at` (DateTime, UTC)

### 2.4 `career_missions`
- `id` (Integer, Primary Key)
- `user_id` (Integer, Foreign Key `users.id`, Indexed)
- `target_role` (String)
- `competency` (String)
- `title` (String)
- `description` (Text)
- `reason` (Text)
- `gap_type` (Enum: `unverified_gap`, `missing_skill`, `interview_prep`, `custom_goal`)
- `priority` (Enum: `critical`, `high`, `medium`, `low`)
- `estimated_hours` (Float, default `2.0`)
- `status` (Enum: `recommended`, `in_progress`, `submitted`, `completed`, `abandoned`)
- `completion_criteria` (Text)
- `proof_url` (String, optional)
- `completed_at` (DateTime, UTC, nullable)
