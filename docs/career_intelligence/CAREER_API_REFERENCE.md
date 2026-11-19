# Hirevix Career Intelligence Platform — API Reference Manual

**Date:** November 2024 / Q4 2024  
**Product:** Hirevix AI Career Operating System  
**Document:** `CAREER_API_REFERENCE.md`  
**Base URL:** `/api/v1/career` and `/api/career-intelligence`  
**Status:** Validated & Active  

---

## 1. Career Explorer Endpoints

### 1.1 `GET /roles`
Returns the curated, versioned multi-domain Career Roles Catalog.
- **Query Parameters**:
  - `search` (string, optional): Search keyword against title, description, skills, or tools.
  - `domain` (string, optional): Filter by domain (e.g. `Artificial Intelligence`, `Software Engineering`, `Design`, `Agriculture`).
  - `level` (string, optional): Filter by career seniority level.
  - `page` (integer, default: `1`): Pagination page index.
  - `limit` (integer, default: `20`): Page size.
- **Response**: `200 OK`
```json
{
  "success": true,
  "data": {
    "items": [...],
    "total": 14,
    "page": 1,
    "limit": 20,
    "total_pages": 1,
    "available_domains": ["Agriculture", "Artificial Intelligence", "Business and Finance", "..."],
    "catalog_version": "v3.0-multi-domain"
  }
}
```

### 1.2 `GET /roles/{role_id}`
Retrieves complete structured profile for a specific career role.
- **Path Parameter**: `role_id` (string, e.g. `ai-systems-engineer`)
- **Response**: `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "ai-systems-engineer",
    "title": "AI Systems Engineer",
    "domain": "Artificial Intelligence",
    "salary_range": "₹28,00,000 – ₹42,00,000 CTC",
    "responsibilities": [...],
    "required_skills": ["Python", "FastAPI", "Docker", "PyTorch", "vLLM", "pgvector"],
    "tools": ["vLLM", "Docker", "Kubernetes", "Prometheus"],
    "progression": [...],
    "example_projects": [...]
  }
}
```

### 1.3 `POST /roles/compare`
Compares 2 to 4 roles side by side across skills, responsibilities, and user alignment.
- **Request Body**:
```json
{
  "role_ids": ["ai-systems-engineer", "backend-infra-engineer"],
  "user_skills": ["Python", "FastAPI", "Docker"]
}
```
- **Response**: `200 OK`
```json
{
  "success": true,
  "data": {
    "roles": [
      {
        "role_id": "ai-systems-engineer",
        "title": "AI Systems Engineer",
        "skill_coverage_pct": 50,
        "matched_skills": ["Python", "FastAPI", "Docker"],
        "missing_skills": ["PyTorch", "vLLM", "pgvector", "Kubernetes", "Redis"]
      }
    ],
    "recommended_role": "AI Systems Engineer",
    "recommendation_summary": "AI Systems Engineer offers the highest immediate skill overlap (50% coverage).",
    "comparison_timestamp": "2024-11-19T02:00:00Z"
  }
}
```

---

## 2. AI Career Path Endpoints

### 2.1 `POST /path/generate`
Generates a structured, evidence-grounded 4-stage personalized Career Path.
- **Request Body**:
```json
{
  "target_role": "AI Systems Engineer",
  "weekly_hours": 12,
  "current_level": "Junior",
  "current_skills": ["Python", "FastAPI"]
}
```
- **Response**: `200 OK` (Returns full 4-stage roadmap with calibrated weeks and capstones).

### 2.2 `POST /path/adapt`
Adapts an existing Career Path while strictly preserving completed milestones.
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**:
```json
{
  "existing_path": { ... },
  "completed_milestone_ids": ["m1-async-syntax"],
  "weekly_hours": 16
}
```
- **Response**: `200 OK` (Returns adapted path with `adaptation_audit` preserving completed milestones).

### 2.3 `GET /path/active`
Retrieves candidate's currently active path and progress.
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `200 OK`

---

## 3. Career Readiness & Skill Gap Endpoints

### 3.1 `GET /readiness/breakdown`
Transparent 6-dimensional Career Readiness evaluation.
- **Query Parameter**: `target_role` (string, optional)
- **Response**: `200 OK`
```json
{
  "success": true,
  "data": {
    "overall_readiness_score": 64.5,
    "confidence_level": "Medium (Grounded in verified profile data and project evidence)",
    "methodology_version": "v2.0-transparent-weighted",
    "dimensions": [
      { "id": "technical_coverage", "label": "Technical Skill Coverage", "score": 72.0, "weight": 0.30, "contribution": 21.6 },
      { "id": "skill_proficiency", "label": "Skill Proficiency & Depth", "score": 65.0, "weight": 0.20, "contribution": 13.0 },
      { "id": "project_evidence", "label": "Practical Project Evidence", "score": 68.0, "weight": 0.20, "contribution": 13.6 },
      { "id": "relevant_experience", "label": "Relevant Experience & Work History", "score": 55.0, "weight": 0.15, "contribution": 8.3 },
      { "id": "education_certifications", "label": "Education & Certifications", "score": 70.0, "weight": 0.10, "contribution": 7.0 },
      { "id": "interview_readiness", "label": "Interview Readiness", "score": 60.0, "weight": 0.05, "contribution": 3.0 }
    ],
    "action_recommendations": [...]
  }
}
```

### 3.2 `GET /skills/gap`
Skill gap matrix comparing verified skills against target requirements.
- **Query Parameter**: `target_role` (string, optional)
- **Response**: `200 OK` (Categorized by `evidence_verified`, `assessment_completed`, `resume_extracted`, or `unverified_gap`).

---

## 4. Career Twin, Passport & Missions Endpoints

### 4.1 `GET /twin` & `POST /twin/target-role`
Retrieves living career twin model and updates active target roles.

### 4.2 `GET /passport` & `POST /passport/evidence`
Manages Proof-of-Skill Passport evidence records and configuration.

### 4.3 `GET /passport/public/{slug}`
Public unauthenticated read-only endpoint sanitizing private account data.

### 4.4 `GET /missions` & `POST /missions/{id}/status`
Fetches assigned career missions and handles status transitions with auto-evidence creation.
