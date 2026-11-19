# HIREVIX JOB INTELLIGENCE API REFERENCE
**Base URL:** `/api/v1` (FastAPI Backend)  
**Authentication:** Standard JWT Bearer Token (`Authorization: Bearer <token>`)

---

## 1. Job Search & Recommendations

### 1.1 `GET /api/v1/jobs/search`
Searches multi-provider aggregated job postings with state-aware geography and filters.
- **Query Parameters**:
  - `q` (string, optional): Keywords, job title, or technical competencies.
  - `location` (string, default: "India"): Target city, metro area, or state.
  - `remote` (bool, optional): Remote-only filter flag.
  - `work_mode` (string, optional): `Remote` | `Hybrid` | `On-site`.
  - `employment_type` (string, optional): `Full-time` | `Internship` | `Contract`.
  - `experience_level` (string, optional): `Entry` | `Mid` | `Senior`.
  - `page` (int, default: 1): Page number.
  - `limit` (int, default: 20): Results per page.
- **Response Format**:
  ```json
  {
    "success": true,
    "jobs": [...],
    "pagination": { "page": 1, "limit": 20, "hasMore": true },
    "providers": { "adzuna": { "success": true, "count": 20 }, "jsearch": { "success": true, "count": 15 } },
    "total": 35,
    "totalUniqueJobs": 35,
    "sources": ["adzuna", "jsearch"],
    "entitlements": { "is_pro": true, "pro_gated": false, "visible_count": 35, "upgrade_prompt": null }
  }
  ```

### 1.2 `POST /api/v1/jobs/recommendations`
Returns personalized recommendations scored against candidate profile.
- **Request Body**:
  ```json
  {
    "career_profile": { "skills": ["Python", "FastAPI", "PostgreSQL"], "target_role": "Backend Engineer" },
    "location": "Bengaluru",
    "page": 1
  }
  ```

---

## 2. Saved Jobs Shortlist

### 2.1 `GET /api/v1/jobs/saved`
Retrieves bookmarked jobs for the user. Supports DB-backed persistence with in-memory sync.
- **Query Parameters**: `userId` (string).
- **Headers**: Optional `Authorization: Bearer <token>`.

### 2.2 `POST /api/v1/jobs/saved`
Saves or bookmarks a job listing with duplicate prevention.
- **Request Body**:
  ```json
  {
    "userId": "usr_101",
    "jobId": "adzuna_88921",
    "title": "Senior Distributed Systems Engineer",
    "company": "Stripe",
    "location": "Bengaluru / Remote",
    "workMode": "Remote",
    "salaryDisplay": "₹45,00,000",
    "source": "Adzuna",
    "applicationUrl": "https://stripe.com/jobs/88921",
    "matchScore": 94,
    "notes": "Target referral through ex-colleague"
  }
  ```

### 2.3 `DELETE /api/v1/jobs/saved/{job_id}`
Removes a saved job from both DB and memory store.

---

## 3. Direct Apply Tracking

### 3.1 `POST /api/v1/jobs/track-apply`
Dispatches `JOB_APPLIED` event to `CareerEventBus` and logs outbound apply activity.
- **Request Body**:
  ```json
  {
    "userId": "usr_101",
    "jobId": "adzuna_88921",
    "title": "Senior Distributed Systems Engineer",
    "company": "Stripe",
    "source": "Adzuna",
    "applicationUrl": "https://stripe.com/jobs/88921"
  }
  ```

---

## 4. Application Tracker CRUD & Analytics

### 4.1 `GET /api/v1/applications`
Returns list of applications owned by authenticated user.
- **Query Parameters**: `status` (optional stage filter), `search` (optional string search).

### 4.2 `POST /api/v1/applications`
Creates a new application entry (from external search or manual entry).
- **Response**: `201 Created` with `JobApplication` JSON.

### 4.3 `PATCH /api/v1/applications/{app_id}`
Updates application stage (Kanban drag-and-drop), interview session links, notes, or next actions.
- **Request Body**: `{"status": "Interview", "next_action": "System Design on Nov 25"}`.

### 4.4 `GET /api/v1/applications/analytics/summary`
Calculates pipeline metrics:
```json
{
  "total_applications": 12,
  "active_pipeline": 8,
  "stage_breakdown": {
    "saved": 3,
    "applied": 4,
    "assessment": 1,
    "interview": 2,
    "offer": 1,
    "rejected": 1,
    "withdrawn": 0
  },
  "interview_rate_percent": 25.0,
  "offer_rate_percent": 8.3,
  "upcoming_deadlines_count": 2
}
```
