# APPLICATION TRACKER INTEGRATION
**Hirevix AI Career Operating System — Unified Application Pipeline Sync**

---

## 1. Pipeline Stages

The Application Tracker (`frontend/src/components/jobs/ApplicationTrackerWorkspace.tsx`) organizes applications into a 5-stage Kanban pipeline:
1. **Saved / Shortlisted:** Opportunities bookmarked during discovery.
2. **Applied:** Outbound applications submitted to the employer.
3. **Interviewing:** Candidate actively engaging in interviews or assessments.
4. **Offered:** Official compensation offer extended.
5. **Archived / Rejected:** Completed applications.

---

## 2. Cross-Module Sync Architecture

```
[ Find Jobs Workspace ]  ──(One-Click Track)──►  [ Application Service API ]
                                                              │
                                                              ▼
                                                   [ SQLite: job_applications ]
                                                              │
                                                              ▼
                                               [ Kanban Tracker Workspace ]
                                               (/jobs?tab=tracker)
```

### Application Model Fields (`backend/app/models/application.py`):
- `id`: Unique identifier
- `user_id`: Candidate identifier
- `company`: Employer name
- `role`: Position title
- `status`: Current pipeline stage
- `location`: Job location
- `salary`: Salary range string
- `job_url`: Outbound application URL
- `source`: Source provider attribution
- `match_score`: ATS match percentage
- `date_applied`: Application timestamp
