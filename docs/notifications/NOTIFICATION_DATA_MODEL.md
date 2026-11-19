# HIREVIX NOTIFICATION INTELLIGENCE DATA MODEL
## Database Schema, Lifecycle States & Entity Relationships

**Module:** Notification Intelligence  
**Backend ORM:** SQLAlchemy 2.0 / PostgreSQL  
**Frontend Types:** TypeScript Interfaces  

---

## 1. Entity-Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ NOTIFICATIONS : "receives"
    USERS ||--o{ NOTIFICATION_PREFERENCES : "configures"
    USERS ||--o{ PUSH_SUBSCRIPTIONS : "registers"
    NOTIFICATIONS ||--o{ NOTIFICATION_DELIVERIES : "dispatches via"

    NOTIFICATIONS {
        string id PK
        string user_id FK
        string category
        string type
        string title
        text message
        string action_url
        string priority
        boolean is_read
        datetime read_at
        datetime dismissed_at
        datetime expires_at
        string source_event_id
        string related_entity_type
        string related_entity_id
        json meta_data
        datetime created_at
    }

    NOTIFICATION_DELIVERIES {
        string id PK
        string notification_id FK
        string channel
        string status
        int attempt_count
        string provider_ref
        text failure_reason
        datetime last_attempt_at
        datetime delivered_at
    }

    NOTIFICATION_PREFERENCES {
        string id PK
        string user_id FK
        boolean push_enabled
        boolean email_enabled
        boolean in_app_enabled
        boolean job_alerts
        boolean resume_updates
        boolean career_updates
        boolean interview_reminders
        boolean learning_updates
        boolean billing_updates
        boolean system_announcements
        string quiet_hours_start
        string quiet_hours_end
        string timezone
        string digest_frequency
        string privacy_mode
        datetime updated_at
    }

    PUSH_SUBSCRIPTIONS {
        string id PK
        string user_id FK
        text endpoint
        text p256dh
        text auth
        string device_type
        string browser
        string os
        text user_agent
        boolean is_active
        datetime created_at
        datetime last_active_at
    }
```

---

## 2. Notification Lifecycle States

Every notification transitions through a deterministic state machine:

```mermaid
stateDiagram-v2
    [*] --> CREATED: Event Generated
    CREATED --> QUEUED: Enqueued in Delivery Pipeline
    QUEUED --> PROCESSING: Channel Worker Dispatches
    PROCESSING --> DELIVERED: Provider Confirmed (In-App/Push/Email)
    PROCESSING --> FAILED: Invalid Endpoint or Expired Key
    DELIVERED --> READ: User Opens in UI or Clicks Action
    DELIVERED --> DISMISSED: User Clicks Trash/Dismiss
    DELIVERED --> EXPIRED: TTL Threshold Exceeded
    FAILED --> [*]
    READ --> [*]
    DISMISSED --> [*]
    EXPIRED --> [*]
```

### State Definitions:
1. `CREATED`: Notification record minted in database.
2. `QUEUED`: Pushed to channel-specific delivery queues.
3. `PROCESSING`: Encryption, network transmission, or email SMTP dispatch in flight.
4. `DELIVERED`: Delivered to client browser or user in-app feed.
5. `READ`: User viewed notification details or clicked action link.
6. `DISMISSED`: User explicitly removed notification.
7. `EXPIRED`: Notification passed its Time-To-Live threshold without user action.
8. `FAILED`: Delivery failed permanently (e.g. 410 Gone push subscription).

---

## 3. SQL & TypeScript Data Dictionary

### Priority Levels:
- `LOW`: Subtle updates, daily summaries.
- `NORMAL`: Standard job matches, course completions, profile reminders.
- `HIGH`: Real-time ATS audit completed, interview evaluation ready.
- `CRITICAL`: Security alerts, subscription payment failures, UTR verification updates.

### Categories:
- `CAREER`: Roadmap milestones, skill passport level-ups, radar alerts.
- `RESUME`: ATS audit reports, STAR rewrites, export ready notices.
- `INTERVIEW`: Mock simulation reports, behavioral rubric diagnostics.
- `JOBS`: Matched verified roles, pipeline advancement notices.
- `LEARNING`: Lesson progress, project briefs, skill masteries.
- `BILLING`: Payment receipts, plan renewals, checkout confirmations.
- `SYSTEM`: Maintenance announcements, major platform updates.
