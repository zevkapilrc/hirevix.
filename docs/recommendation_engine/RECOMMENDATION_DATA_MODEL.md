# Recommendation Data Model

## 1. Database Schema Overview

The Recommendation Intelligence Engine introduces three dedicated database models in `backend/app/models/recommendation.py`:

```mermaid
erDiagram
    USERS ||--o{ RECOMMENDATION_ITEMS : owns
    USERS ||--o{ RECOMMENDATION_FEEDBACK : submits
    USERS ||--o| RECOMMENDATION_PREFERENCES : configures
    RECOMMENDATION_ITEMS ||--o{ RECOMMENDATION_FEEDBACK : receives

    USERS {
        int id PK
        string email
        string name
        string role
    }

    RECOMMENDATION_ITEMS {
        int id PK
        int user_id FK
        string candidate_id
        string category
        string source_module
        string source_record_id
        string title
        string subtitle
        text description
        float relevance_score
        float confidence_score
        string priority
        text explanation
        json explanation_signals
        string action_label
        string action_url
        string action_type
        json metadata_payload
        string lifecycle_state
        datetime saved_at
        datetime dismissed_at
        datetime completed_at
        datetime created_at
        datetime expires_at
    }

    RECOMMENDATION_FEEDBACK {
        int id PK
        int user_id FK
        int recommendation_id FK
        string candidate_id
        string feedback_type
        text user_comment
        json feedback_metadata
        datetime created_at
    }

    RECOMMENDATION_PREFERENCES {
        int id PK
        int user_id FK
        string target_role_override
        json preferred_categories
        json preferred_learning_formats
        string preferred_difficulty
        int weekly_learning_hours
        float exploration_rate
        int suppress_dismissed_days
        datetime created_at
        datetime updated_at
    }
```

---

## 2. Model Definitions

### `RecommendationItem`
- Represents persisted recommendations generated for a user.
- **Indexes**:
  - `(user_id, lifecycle_state)`: High-performance retrieval of active or saved items.
  - `(user_id, category)`: Fast category filtering.
  - `(candidate_id, user_id)`: Uniqueness and deduplication check.
- **Lifecycle States**: `active`, `viewed`, `saved`, `dismissed`, `completed`, `expired`.

### `RecommendationFeedback`
- Captures explicit user feedback events.
- **Feedback Types**: `save`, `unsave`, `dismiss`, `complete`, `not_relevant`, `already_completed`, `not_interested`, `more_like_this`, `fewer_like_this`, `report_inaccurate`.
- Powers future affinity updates and ranking calibration.

### `RecommendationPreferences`
- Stores individual user tuning flags:
  - `target_role_override`: Enables users to target a different role than their primary profile.
  - `preferred_categories`: Controls visible modules.
  - `weekly_learning_hours`: Caps volume and pacing of recommended courses.
  - `exploration_rate`: Probability ($\varepsilon$) of exploratory suggestions.
  - `suppress_dismissed_days`: Default 14 days before a dismissed candidate can re-emerge.
