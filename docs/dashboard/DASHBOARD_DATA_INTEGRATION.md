# HIREVIX — DASHBOARD DATA INTEGRATION
## Cross-Module Data Sources, Aggregation Logic, State Hydration & Offline Fallback Strategy

**Module:** Personal Career Dashboard & User Account Center  
**Service:** `DashboardAggregationService` (`backend/app/services/dashboard_service.py`)  
**Frontend Client:** `dashboardService` (`frontend/src/lib/services/dashboardService.ts`)  
**Store Synchronizers:** `useCareerProfileStore`, `useSavedJobsStore`, `useLearningStore`, `useNotificationStore`

---

## 1. INTEGRATION DATA MAPPINGS

The dashboard service integrates data across seven database tables and four frontend Zustand stores:

| Module | Source Table / Store | Fields Extracted | Aggregated Dashboard Destination |
| :--- | :--- | :--- | :--- |
| **Auth / User** | `User` / `useFirebaseAuth` | `id`, `name`, `email`, `role`, `tier`, `is_verified` | `user_summary`, plan badge, profile header |
| **Career** | `CareerProfile` / `useCareerProfileStore` | `target_roles`, `career_goals`, `skills` | `modules.career`, target role, journey stage 1 & 2 |
| **Resume** | `Resume`, `ResumeAnalysis` | `ats_score`, `overall_score`, `created_at` | `modules.resume`, ATS breakdown, journey stage 4 |
| **Interview** | `InterviewSession`, `InterviewWeakness` | `overall_score`, `readiness_score`, `weakness_type` | `modules.interview`, weak skill alerts, journey stage 5 |
| **Jobs** | `Application`, `SavedJob` / `useSavedJobsStore` | `company`, `role`, `status`, `interview_date` | `modules.jobs`, application pipeline, upcoming interviews |
| **Learning** | `UserLearningProgress` / `useLearningStore` | `progress_percent`, `status`, `resource_title` | `modules.learning`, hours spent, completed labs count |
| **Notifications**| `Notification` / `useNotificationStore` | `title`, `message`, `is_read`, `created_at` | `notifications.unread_count`, notification alerts |

---

## 2. CROSS-MODULE EVENT TIMELINE AGGREGATION

The service merges events across all domains into a unified, chronological timeline:

```python
# Event Consolidation Pipeline
events = []

# 1. Resume Analyses
for a in resume_analyses:
    events.append({
        "id": f"res_{a.id}",
        "module": "resume",
        "action_type": "analyzed",
        "title": "Resume Diagnostic Completed",
        "description": f"Scored {a.ats_score}% ATS compatibility benchmark.",
        "timestamp": a.created_at.isoformat(),
        "href": f"/resume/report/{a.analysis_id or a.id}"
    })

# 2. Interview Sessions
for s in interview_sessions:
    events.append({
        "id": f"int_{s.id}",
        "module": "interview",
        "action_type": "interview_completed",
        "title": f"Mock Interview: {s.session_type}",
        "description": f"Scored {s.overall_score}% overall readiness rating.",
        "timestamp": (s.completed_at or s.updated_at).isoformat(),
        "href": "/interview"
    })

# 3. Job Applications
for app in applications:
    events.append({
        "id": f"app_{app.id}",
        "module": "jobs",
        "action_type": "application_status",
        "title": f"Application: {app.company}",
        "description": f"Role: {app.role} · Current status: {app.status}.",
        "timestamp": app.updated_at.isoformat(),
        "href": "/jobs/tracker"
    })

# 4. Learning Progress
for prog in learning_records:
    events.append({
        "id": f"lrn_{prog.id}",
        "module": "learning",
        "action_type": "module_progress",
        "title": "Learning Milestone",
        "description": f"{prog.resource_title or 'Course module'} ({prog.progress_percent}%).",
        "timestamp": prog.updated_at.isoformat(),
        "href": "/learning/my-learning"
    })

# Sort all events chronologically descending
events.sort(key=lambda x: x["timestamp"], reverse=True)
```

---

## 3. DYNAMIC NEXT BEST ACTION ENGINE

Recommendations are generated dynamically by evaluating the candidate's holistic state:

```
Candidate State Audit:
┌─────────────────────────────────┬─────────────────────────────────┬─────────────────────────────────┐
│ State Detected                  │ Next Best Action Generated      │ Priority / Direct CTA           │
├─────────────────────────────────┼─────────────────────────────────┼─────────────────────────────────┤
│ 0 Resumes uploaded or analyzed  │ "Upload your baseline resume"   │ HIGH → /resume/analyze          │
│ Latest ATS score < 70           │ "Optimize resume for ATS"       │ HIGH → /resume/builder          │
│ 0 Mock interviews completed     │ "Practice your first interview" │ MEDIUM → /interview             │
│ Top skill gaps detected         │ "Start learning {gap_skill}"    │ MEDIUM → /learning              │
│ High ATS & interview score ready│ "Apply to matched opportunities"│ HIGH → /jobs                    │
└─────────────────────────────────┴─────────────────────────────────┴─────────────────────────────────┘
```

---

## 4. OFFLINE & ASYNCHRONOUS HYDRATION RESILIENCE

1. **Client-Side Store Merging:** If the FastAPI backend is temporarily unreachable or the candidate is browsing offline, `HirevixMasterDashboard.tsx` automatically falls back to client Zustand stores (`useCareerProfileStore`, `useSavedJobsStore`, `useLearningStore`).
2. **Non-Blocking Error Boundary:** When an API error occurs, an error recovery banner is surfaced with a single-click `"Sync"` retry button, preserving access to all quick actions and workspace links.
3. **Optimistic Store Updates:** Actions performed across other pages (e.g. saving a job on `/jobs`, completing a lab on `/learning`, analyzing a resume on `/resume/analyze`) immediately persist to local storage and reflect on `/dashboard` upon return.
