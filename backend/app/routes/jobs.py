"""
Universal Job Match API Router V3.0 — Unified 3-Source Engine
Endpoints for 3-provider job search (Adzuna, JSearch, Active Jobs DB),
personalized resume recommendations, interactive match breakdown,
AI job explainer, saved jobs persistence, and diagnostic test endpoints.
"""

import os
from typing import Dict, List, Any, Optional
from datetime import datetime
from pydantic import BaseModel
from fastapi import APIRouter, Body, Query, HTTPException, status, Header, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, desc, or_

from ..database import get_db
from ..models.application import JobApplication
from ..core.admin_auth import AdminUserRecord, require_permission
from ..core.entitlements import (
    resolve_user_from_request,
    get_user_subscription_status,
)
from ..services.jobs.models import (
    NormalizedJob,
    JobSearchParams,
    JobRecommendationResponse,
    JobExplanationRequest,
    CustomJDScoreRequest,
    MatchedJobItem,
    CareerAlignedGroup,
)
from ..services.jobs.jsearch_service import jsearch_service
from ..services.jobs.adzuna_service import adzuna_service
from ..services.jobs.active_jobs_service import active_jobs_service
from ..services.jobs.arbeitnow_service import arbeitnow_service
from ..services.jobs.remotive_service import remotive_service
from ..services.jobs.jobicy_service import jobicy_service
from ..services.jobs.job_aggregation_service import job_aggregation_service, DISCOVERY_CATEGORIES
from ..services.jobs.personalized_job_matcher import personalized_job_matcher
from ..services.jobs.job_explainer import job_explainer
from ..services.jobs.apply_url_resolver import apply_url_resolver
from ..services import master_profile_service

router = APIRouter(tags=["Universal Job Match"])


# ── DISCOVERY CATEGORIES ENDPOINT ───────────────────────────────────────

@router.get("/categories")
async def get_discovery_categories():
    """Return the 20 verified job discovery categories with metadata and slugs."""
    return {
        "success": True,
        "count": len(DISCOVERY_CATEGORIES),
        "categories": list(DISCOVERY_CATEGORIES.values()),
    }


# ── DIAGNOSTIC DEBUG ENDPOINTS (PHASE 2 & 3) ─────────────────────────────

@router.get("/debug/jsearch")
async def debug_jsearch_endpoint(
    q: str = Query("software", description="Search query"),
    location: str = Query("India", description="Location"),
    admin: AdminUserRecord = Depends(require_permission("platform.overview.read")),
):
    """Super Admin only: Directly test JSearch provider and return raw & normalized counts."""
    jobs = await jsearch_service.fetch_jobs(query=q, location=location, page=1)
    return {
        "success": len(jobs) > 0,
        "provider": "jsearch",
        "httpStatus": 200 if len(jobs) > 0 else 403,
        "rawCount": len(jobs),
        "normalizedCount": len(jobs),
        "error": None if len(jobs) > 0 else "Provider unavailable or rate limited",
        "keyConfigured": bool(jsearch_service.api_key),
    }


@router.get("/debug/adzuna")
async def debug_adzuna_endpoint(
    q: str = Query("software", description="Search query"),
    location: str = Query("Chennai", description="Location"),
    admin: AdminUserRecord = Depends(require_permission("platform.overview.read")),
):
    """Super Admin only: Directly test Adzuna provider and return raw & normalized counts."""
    jobs = await adzuna_service.fetch_jobs(query=q, location=location, page=1)
    return {
        "success": len(jobs) > 0,
        "provider": "adzuna",
        "httpStatus": 200 if len(jobs) > 0 else 500,
        "rawCount": len(jobs),
        "normalizedCount": len(jobs),
        "error": None if len(jobs) > 0 else "Failed to retrieve from Adzuna",
        "appIdConfigured": bool(adzuna_service.app_id),
        "appKeyConfigured": bool(adzuna_service.app_key),
    }


@router.get("/debug/active")
async def debug_active_jobs_endpoint(
    q: str = Query("software", description="Search query"),
    location: str = Query("India", description="Location"),
    admin: AdminUserRecord = Depends(require_permission("platform.overview.read")),
):
    """Super Admin only: Directly test Active Jobs DB provider and return raw & normalized counts."""
    jobs = await active_jobs_service.fetch_jobs(query=q, location=location, page=1, limit=10)
    return {
        "success": len(jobs) > 0,
        "provider": "active_jobs_db",
        "httpStatus": 200 if len(jobs) > 0 else 500,
        "rawCount": len(jobs),
        "normalizedCount": len(jobs),
        "error": None if len(jobs) > 0 else "Failed to retrieve from Active Jobs DB",
        "keyConfigured": bool(active_jobs_service.rapidapi_key),
        "hostConfigured": bool(active_jobs_service.rapidapi_host),
        "sample": jobs[0].dict() if jobs else None,
    }


@router.get("/debug/all")
async def debug_all_endpoint(
    q: str = Query("software", description="Search query"),
    location: str = Query("All", description="Location"),
    country: Optional[str] = Query("India", description="Country"),
    admin: AdminUserRecord = Depends(require_permission("platform.overview.read")),
):
    """Super Admin only: Directly test all 6 providers, aggregation, deduplication, and return full pipeline counts."""
    jsearch_res = await debug_jsearch_endpoint(q=q, location=location, admin=admin)
    adzuna_res = await debug_adzuna_endpoint(q=q, location=location, admin=admin)
    active_res = await debug_active_jobs_endpoint(q=q, location=location, admin=admin)

    # Test open free providers
    arbeitnow_jobs = await arbeitnow_service.fetch_jobs(query=q, location=location, limit=10)
    remotive_jobs = await remotive_service.fetch_jobs(query=q, location=location, limit=10)
    jobicy_jobs = await jobicy_service.fetch_jobs(query=q, location=location, limit=10)

    jobs, total, sources, stats = await job_aggregation_service.aggregate_jobs(
        query=q, location=location, country=country, page=1, limit=20
    )

    return {
        "providers": {
            "adzuna": adzuna_res,
            "arbeitnow": {"success": len(arbeitnow_jobs) > 0, "count": len(arbeitnow_jobs)},
            "remotive": {"success": len(remotive_jobs) > 0, "count": len(remotive_jobs)},
            "jobicy": {"success": len(jobicy_jobs) > 0, "count": len(jobicy_jobs)},
            "jsearch": jsearch_res,
            "active_jobs_db": active_res,
        },
        "aggregation": {
            "combinedRaw": adzuna_res["rawCount"] + len(arbeitnow_jobs) + len(remotive_jobs) + len(jobicy_jobs) + jsearch_res["rawCount"] + active_res["rawCount"],
            "deduplicated": len(jobs),
            "totalAvailable": total,
            "sourcesActive": sources,
            "providerStats": stats,
            "sampleJob": jobs[0].dict() if jobs else None,
        }
    }


# ── MAIN SEARCH & RECOMMENDATION ENDPOINTS ────────────────────────────

@router.get("/search")
async def search_jobs(
    q: Optional[str] = Query(None, description="Job title, skill, or keyword"),
    keyword: Optional[str] = Query(None, description="Alias for q"),
    location: Optional[str] = Query("All", description="City, state, or region"),
    country: Optional[str] = Query(None, description="Country filter (e.g. India, United States, Germany)"),
    remote: Optional[bool] = Query(None, description="Filter remote only"),
    work_mode: Optional[str] = Query(None, description="Remote, Hybrid, On-site, or All"),
    employment_type: Optional[str] = Query(None, description="Full-time, Part-time, Contract, Internship"),
    experience_level: Optional[str] = Query(None, description="Entry-Level, Mid-Level, Senior, Lead"),
    salary_min: Optional[float] = Query(None, description="Minimum salary filter"),
    industry: Optional[str] = Query(None, description="Industry filter"),
    category: Optional[str] = Query(None, description="Category slug from /categories"),
    source: Optional[str] = Query(None, description="Provider filter (adzuna, arbeitnow, remotive, jobicy)"),
    sort: str = Query("best_match", description="best_match, newest, salary_high, salary_low"),
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(20, ge=1, le=50, description="Results per page"),
    authorization: Optional[str] = Header(None),
    x_user_email: Optional[str] = Header(None, alias="x-user-email"),
    db: Session = Depends(get_db),
):
    """Search marketplace jobs across all 6 providers with high-volume discovery, multi-country routing, and filtering."""
    query = q or keyword or ""
    loc = location or "All"
    print(f"[JOBS] Request: query='{query}', country='{country}', location='{loc}', category='{category}', page={page}")

    # Determine user subscription tier
    user = resolve_user_from_request(db, authorization=authorization)
    sub_status = get_user_subscription_status(db, user)

    try:
        search_params = JobSearchParams(
            q=query,
            location=loc,
            country=country,
            remote=remote,
            workMode=work_mode,
            employmentType=employment_type,
            experienceLevel=experience_level,
            salaryMin=salary_min,
            industry=industry,
            category=category,
            source=source,
            sort=sort,
            page=page,
            limit=limit,
        )

        jobs, total_matching, sources, stats = await job_aggregation_service.aggregate_jobs(
            query=query,
            location=loc,
            country=country,
            remote_only=bool(remote or (work_mode and work_mode.lower() == "remote")),
            category=category,
            source=source,
            page=page,
            limit=limit,
            filter_params=search_params,
        )

        visible_jobs = jobs

        return {
            "success": True,
            "jobs": visible_jobs,
            "pagination": {
                "page": page,
                "limit": limit,
                "hasMore": (total_matching > (page * limit)),
            },
            "providers": stats,
            "total": total_matching,
            "totalUniqueJobs": total_matching,
            "sources": sources,
            "entitlements": {
                "is_pro": True,
                "state": sub_status["state"],
                "pro_gated": False,
                "visible_count": len(visible_jobs),
                "total_available": total_matching,
                "upgrade_prompt": None,
            }
        }
    except Exception as e:
        print(f"[Jobs Search Error]: {e}")
        raise HTTPException(status_code=500, detail=f"Job search failed: {str(e)}")


@router.post("/recommendations", response_model=JobRecommendationResponse)
async def get_personalized_recommendations(
    career_profile: Dict[str, Any] = Body(..., description="Universal Career Profile from Resume Intelligence"),
    location: Optional[str] = Body("All"),
    page: int = Body(1),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Primary Job Match Experience:
    Returns (1) Recommended Jobs (6-10 highest compatibility),
    (2) Career-Aligned Opportunities, and (3) All Jobs Marketplace (unrestricted)
    aggregated in parallel from Adzuna, JSearch, and Active Jobs DB.
    """
    # Domain-adaptive target role resolution (never force software engineering)
    domain_default_roles = {
        "healthcare": "Staff Nurse",
        "nursing": "Staff Nurse",
        "commerce": "Financial Analyst",
        "finance": "Financial Analyst",
        "law": "Legal Associate",
        "agriculture": "Agronomist",
        "design": "UI UX Designer",
        "education": "Curriculum Specialist",
        "science": "Research Assistant",
        "management": "Business Analyst",
        "vocational": "Maintenance Technician",
        "engineering_core": "Mechanical Engineer",
        "technology": "Software Engineer",
        "general_professional": "Operations Associate",
    }
    
    stream_key = (
        (career_profile.get("domain") if isinstance(career_profile.get("domain"), str) else (career_profile.get("domain", {}).get("stream") or career_profile.get("domain", {}).get("id")))
        or career_profile.get("primary_domain")
        or career_profile.get("domainContext")
        or "general_professional"
    )
    if isinstance(stream_key, str):
        stream_key = stream_key.lower()
    else:
        stream_key = "general_professional"

    user = resolve_user_from_request(db, authorization=authorization)
    if user:
        jobs_proj = master_profile_service.get_feature_projection(db, user, "jobs")
        if not career_profile.get("target_role") and jobs_proj.get("target_roles"):
            career_profile["target_role"] = jobs_proj["target_roles"][0]
        if not career_profile.get("core_skills") and jobs_proj.get("skills"):
            career_profile["core_skills"] = jobs_proj["skills"]
        if (not location or location == "All") and jobs_proj.get("preferred_locations"):
            location = jobs_proj["preferred_locations"][0]

    default_fallback_role = domain_default_roles.get(stream_key, "Operations Associate / Project Coordinator")
    candidate_target = career_profile.get("target_role") or career_profile.get("current_role") or default_fallback_role
    candidate_degree = career_profile.get("degree_family") or career_profile.get("degreeFamily") or "General"
    readiness_score = float(career_profile.get("career_readiness_score") or career_profile.get("overall_score") or 78.0)
    skills = career_profile.get("core_skills") or []
    
    print(f"[JOBS] Request received: recommendations for role='{candidate_target}', degree='{candidate_degree}', loc='{location}'")

    try:
        # 1. Fetch live jobs based on candidate target direction
        jobs, total_count, sources, stats = await job_aggregation_service.aggregate_jobs(
            query=candidate_target, location=location or "All", page=page, limit=40
        )

        # 2. Score and rank all fetched jobs against candidate profile
        scored_jobs = personalized_job_matcher.rank_and_score_jobs(jobs, career_profile)
        print(f"[RANKING] Ranked count: {len(scored_jobs)}")

        # 3. Section 1: Jobs Recommended for You (Top 6 to 10 with highest compatibility)
        recommended_items = scored_jobs[:8]

        # 4. Section 2: Career-Aligned Opportunities (Grouped by related career directions)
        career_directions = career_profile.get("career_directions") or [
            {"role": candidate_target, "domain": "Primary", "reason": "Direct profile fit"},
            {"role": f"Lead {candidate_target}", "domain": "Progression", "reason": "Promotion pathway"},
            {"role": "Operations Analyst", "domain": "Cross-Functional", "reason": "Adjacent skill application"},
        ]

        career_aligned_groups: List[CareerAlignedGroup] = []
        for direction in career_directions[:3]:
            dir_role = direction.get("role") or candidate_target
            dir_domain = direction.get("domain") or "General"
            matching_for_dir = [
                item for item in scored_jobs
                if dir_role.lower() in item.job.title.lower() or any(w in item.job.title.lower() for w in dir_role.lower().split())
            ]
            if not matching_for_dir:
                matching_for_dir = scored_jobs[2:5]

            career_aligned_groups.append(
                CareerAlignedGroup(
                    careerRole=dir_role,
                    domain=dir_domain,
                    fitReason=direction.get("reason", f"Alters trajectory into {dir_role}"),
                    jobs=matching_for_dir[:3]
                )
            )

        # 5. Section 3: All Jobs Marketplace (Pure discovery, NO minimum match threshold applied)
        all_marketplace_jobs = jobs

        return JobRecommendationResponse(
            success=True,
            candidateTargetRole=candidate_target,
            candidateDegreeFamily=candidate_degree,
            careerReadinessScore=readiness_score,
            candidateCoreSkills=skills,
            recommendedJobs=recommended_items,
            careerAlignedOpportunities=career_aligned_groups,
            allJobs=all_marketplace_jobs,
            totalAllJobs=total_count,
        )
    except Exception as e:
        print(f"[Jobs Recommendation Error]: {e}")
        raise HTTPException(status_code=500, detail=f"Personalized recommendation failed: {str(e)}")


@router.post("/explain")
async def explain_job_match(payload: JobExplanationRequest):
    """Provides AI-powered, human-friendly explanation of why a job matches."""
    explanation = await job_explainer.explain_match(
        job=payload.job,
        match=payload.matchBreakdown,
        candidate_summary=payload.candidateSummary
    )
    return {"explanation": explanation}


@router.post("/score-custom-jd")
async def score_custom_job_description(payload: CustomJDScoreRequest):
    """Scores a custom pasted job description against candidate profile."""
    normalized_custom_job = NormalizedJob(
        id=f"custom-{int(hash(payload.jobDescription) % 1e8)}",
        source="curated",
        title=payload.jobTitle or "Custom Opportunity",
        company=payload.companyName or "Target Company",
        description=payload.jobDescription,
        location="Remote",
        requiredSkills=payload.requiredSkills,
        category="General",
        industry="Technology"
    )

    scored = personalized_job_matcher.rank_and_score_jobs([normalized_custom_job], payload.candidateProfile)
    if not scored:
        raise HTTPException(status_code=400, detail="Failed to evaluate custom job description")

    explanation = await job_explainer.explain_match(
        job=normalized_custom_job,
        match=scored[0].match,
        candidate_summary=payload.candidateProfile
    )

    return {
        "job": normalized_custom_job,
        "match": scored[0].match,
        "explanation": explanation
    }


# ── IN-MEMORY / DB SAVED JOBS STORE (PERSISTENT) ──────────────────────────

SAVED_JOBS_STORE: Dict[str, Dict[str, Any]] = {}

class SavedJobPayload(BaseModel):
    userId: Optional[str] = "default_user"
    jobId: str
    title: str
    company: str
    location: str
    workMode: Optional[str] = "On-site"
    salaryDisplay: Optional[str] = "Competitive"
    source: Optional[str] = "Adzuna"
    applicationUrl: str
    companyLogo: Optional[str] = None
    postedDateFormatted: Optional[str] = "Recently"
    matchScore: Optional[float] = None
    matchedSkills: Optional[List[str]] = []
    missingSkills: Optional[List[str]] = []
    notes: Optional[str] = None


@router.get("/saved")
async def get_saved_jobs(
    userId: str = Query("default_user"),
    authorization: Optional[str] = Header(None),
    x_user_email: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Get all saved jobs for a specific user with DB persistence and in-memory fallback."""
    user_jobs = []

    # Try retrieving from DB if user resolved
    try:
        user = resolve_user_from_request(db, authorization=authorization)
        if user:
            db_saved = (
                db.query(JobApplication)
                .filter(
                    JobApplication.user_id == user.id,
                    func.lower(JobApplication.status) == "saved",
                )
                .order_by(desc(JobApplication.updated_at))
                .all()
            )

            for item in db_saved:
                user_jobs.append({
                    "id": item.job_id or str(item.id),
                    "db_id": item.id,
                    "title": item.role,
                    "company": item.company,
                    "location": item.location or "Remote",
                    "workMode": "Remote" if "remote" in (item.location or "").lower() else "On-site",
                    "salaryDisplay": item.salary or "Competitive",
                    "source": item.source or "Saved Jobs",
                    "applicationUrl": item.job_url or "#",
                    "companyLogo": None,
                    "postedDateFormatted": "Saved",
                    "matchScore": item.match_score or 85,
                    "matchedSkills": [],
                    "missingSkills": [],
                    "notes": item.notes,
                    "savedAt": item.created_at.isoformat() if item.created_at else "Recently",
                    "status": "Saved",
                })
    except Exception as e:
        print(f"[Saved Jobs DB retrieval error]: {e}")

    # Merge with memory store
    mem_jobs = [
        job_data
        for key, job_data in SAVED_JOBS_STORE.items()
        if key.startswith(f"{userId}:")
    ]

    seen_ids = {j["id"] for j in user_jobs}
    for m in mem_jobs:
        if m["id"] not in seen_ids:
            user_jobs.append(m)
            seen_ids.add(m["id"])

    return {
        "success": True,
        "userId": userId,
        "total": len(user_jobs),
        "jobs": user_jobs,
    }


@router.post("/saved")
async def save_job(
    payload: SavedJobPayload,
    authorization: Optional[str] = Header(None),
    x_user_email: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Save a job to user's saved list with duplicate prevention and DB persistence."""
    key = f"{payload.userId}:{payload.jobId}"
    now_iso = datetime.utcnow().isoformat()
    SAVED_JOBS_STORE[key] = {
        "id": payload.jobId,
        "title": payload.title,
        "company": payload.company,
        "location": payload.location,
        "workMode": payload.workMode,
        "salaryDisplay": payload.salaryDisplay,
        "source": payload.source,
        "applicationUrl": payload.applicationUrl,
        "companyLogo": payload.companyLogo,
        "postedDateFormatted": payload.postedDateFormatted,
        "matchScore": payload.matchScore,
        "matchedSkills": payload.matchedSkills,
        "missingSkills": payload.missingSkills,
        "notes": payload.notes,
        "savedAt": now_iso,
        "status": "Saved",
    }

    # Persist to DB if user resolved
    try:
        user = resolve_user_from_request(db, authorization=authorization)
        if user:
            existing = (
                db.query(JobApplication)
                .filter(
                    JobApplication.user_id == user.id,
                    JobApplication.job_id == payload.jobId,
                )
                .first()
            )
            if existing:
                existing.status = "Saved"
                if payload.notes:
                    existing.notes = payload.notes
            else:
                new_app = JobApplication(
                    user_id=user.id,
                    job_id=payload.jobId,
                    company=payload.company,
                    role=payload.title,
                    job_url=payload.applicationUrl,
                    source=payload.source or "Find Jobs",
                    status="Saved",
                    location=payload.location,
                    salary=payload.salaryDisplay,
                    match_score=payload.matchScore or 85.0,
                    notes=payload.notes,
                    date_found=datetime.utcnow(),
                )
                db.add(new_app)
            db.commit()
            from ..services.career_os_service import CareerOSService
            CareerOSService.record_activity(
                db,
                user_id=user.id,
                event_type="job_saved",
                source_page="jobs",
                entity_type="job",
                entity_id=payload.jobId,
                title=f"Saved job: {payload.title} at {payload.company}",
                summary=f"{payload.location} · {payload.workMode or 'Flexible'}",
            )
    except Exception as e:
        print(f"[Save Job DB persistence error]: {e}")
        db.rollback()

    return {"success": True, "message": "Job saved successfully", "key": key}


@router.delete("/saved/{job_id}")
async def delete_saved_job(
    job_id: str,
    userId: str = Query("default_user"),
    authorization: Optional[str] = Header(None),
    x_user_email: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Remove a job from user's saved list."""
    key = f"{userId}:{job_id}"
    if key in SAVED_JOBS_STORE:
        del SAVED_JOBS_STORE[key]

    try:
        user = resolve_user_from_request(db, authorization=authorization)
        if user:
            db_job = (
                db.query(JobApplication)
                .filter(
                    JobApplication.user_id == user.id,
                    or_(
                        JobApplication.job_id == job_id,
                        JobApplication.id == (int(job_id) if job_id.isdigit() else -1),
                    ),
                )
                .first()
            )
            if db_job:
                removed_title = db_job.role or "Job"
                removed_company = db_job.company or ""
                db.delete(db_job)
                db.commit()
                from ..services.career_os_service import CareerOSService
                CareerOSService.record_activity(
                    db,
                    user_id=user.id,
                    event_type="job_removed",
                    source_page="jobs",
                    entity_type="job",
                    entity_id=job_id,
                    title=f"Removed saved job: {removed_title}",
                    summary=removed_company,
                )
    except Exception as e:
        print(f"[Delete Saved Job DB error]: {e}")
        db.rollback()

    return {"success": True, "message": "Job removed from saved"}


# ── DIRECT APPLY TRACKING ────────────────────────────────────────────────

class ApplyTrackPayload(BaseModel):
    userId: Optional[str] = "default_user"
    jobId: str
    title: str
    company: str
    source: str
    applicationUrl: str


@router.post("/track-apply")
async def track_apply_click(
    payload: ApplyTrackPayload,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Records when a user clicks 'Apply' to navigate to external provider.
    Marks status accurately as 'Application link opened' (never auto-marks 'Applied').
    Dispatches JOB_APPLIED event into CareerEventBus & persists CareerActivityEvent.
    """
    from ..services.graph.career_event_bus import career_event_bus
    from ..services.career_os_service import CareerOSService
    print(f"[APPLY_TRACK] User '{payload.userId}' opened application link for '{payload.title}' at '{payload.company}' ({payload.source})")
    
    event_res = career_event_bus.dispatch("JOB_APPLIED", {
        "user_id": payload.userId,
        "job_id": payload.jobId,
        "title": payload.title,
        "company": payload.company,
        "source": payload.source
    })

    user = resolve_user_from_request(db, authorization=authorization)
    if user:
        CareerOSService.record_activity(
            db,
            user_id=user.id,
            event_type="job_viewed",
            source_page="jobs",
            entity_type="job",
            entity_id=payload.jobId,
            title=f"Opened external apply link: {payload.title} at {payload.company}",
            summary="Confirm status in tracker after completing external application.",
        )

    return {
        "success": True,
        "jobId": payload.jobId,
        "status": "Application link opened",
        "applicationUrl": payload.applicationUrl,
        "eventResult": event_res
    }


@router.post("/save")
async def save_job_endpoint(payload: Dict[str, Any] = Body(...)):
    """
    Saves a job to candidate watchlist and dispatches JOB_SAVED into CareerEventBus.
    """
    from ..services.graph.career_event_bus import career_event_bus
    user_id = payload.get("userId", "default_user")
    job_id = payload.get("jobId", "job_1")
    title = payload.get("title", "Software Engineer")
    company = payload.get("company", "Tech Corp")

    event_res = career_event_bus.dispatch("JOB_SAVED", {
        "user_id": user_id,
        "job_id": job_id,
        "title": title,
        "company": company
    })

    return {
        "success": True,
        "message": f"Job '{title}' saved to watchlist.",
        "jobId": job_id,
        "eventResult": event_res
    }


# ── RESOLVE DIRECT APPLY URL ENDPOINT ────────────────────────────────────

class ResolveApplyPayload(BaseModel):
    url: str
    company: Optional[str] = ""
    source: Optional[str] = "adzuna"
    followRedirects: Optional[bool] = True


@router.post("/resolve-apply")
async def resolve_apply_url_endpoint(payload: ResolveApplyPayload):
    """
    Universal Apply URL Resolver:
    Resolves direct employer application or ATS URL from aggregator links.
    Safely follows redirects server-side, detects ATS, and returns verified metadata.
    """
    if not payload.url or not apply_url_resolver.is_safe_url(payload.url):
        return {
            "success": False,
            "error": "Only valid http/https job URLs are permitted.",
            "data": {
                "applyUrl": "",
                "applicationType": "unknown",
                "isDirectApply": False,
                "applyUrlVerified": False,
            },
        }
    try:
        resolved = apply_url_resolver.resolve_apply_url(
            raw_url=payload.url,
            company=payload.company or "",
            source=payload.source or "adzuna",
            follow_redirects=payload.followRedirects if payload.followRedirects is not None else True,
        )
        return {
            "success": True,
            "data": resolved
        }
    except Exception as e:
        print(f"[ApplyResolveError]: {e}")
        return {
            "success": False,
            "error": "Unable to resolve application URL right now.",
            "data": {
                "applyUrl": "",
                "applicationType": "aggregator",
                "isDirectApply": False,
                "applyUrlVerified": False,
            }
        }


# ── DATABASE STATS, HEALTH, SYNC & DETAIL LOOKUP ─────────────────────────

@router.get("/health")
async def get_jobs_health():
    """Lightweight public health check for the jobs backend and provider configuration."""
    from ..services.jobs.job_persistence_service import get_jobs_stats_from_db
    from ..services.scheduler_service import get_task_health_summary
    from ..services.jobs.adzuna_service import adzuna_service
    from ..services.jobs.jsearch_service import jsearch_service
    from ..services.jobs.active_jobs_service import active_jobs_service

    stats = get_jobs_stats_from_db()
    health = get_task_health_summary()
    total_db = int(stats.get("total", 0)) if isinstance(stats, dict) else 0
    return {
        "status": "ok",
        "totalJobsInDb": total_db,
        "providersConfigured": {
            "adzuna": bool(adzuna_service.is_configured),
            "jsearch": bool(jsearch_service.is_configured),
            "active_jobs_db": bool(active_jobs_service.is_configured),
            "arbeitnow": True,
            "remotive": True,
            "jobicy": True,
        },
        "syncHealth": health.get("jobs_sync"),
    }


@router.get("/stats")
async def get_jobs_stats():
    """Return real persisted job counts by provider, category, country, state, and work mode."""
    from ..services.jobs.job_persistence_service import get_jobs_stats_from_db
    from ..services.scheduler_service import get_task_health_summary
    stats = get_jobs_stats_from_db()
    health = get_task_health_summary()
    return {
        "success": True,
        "stats": stats,
        "syncHealth": health.get("jobs_sync"),
    }


@router.post("/sync")
async def trigger_jobs_sync(
    _admin=Depends(require_permission("platform.overview.read")),
):
    """Super Admin manual trigger to synchronize live jobs into the database."""
    jobs = await job_aggregation_service.ensure_india_pool(force=True, trigger="manual")
    from ..services.jobs.job_persistence_service import get_jobs_stats_from_db
    return {
        "success": True,
        "fetchedUnique": len(jobs),
        "stats": get_jobs_stats_from_db(),
    }


@router.get("/{job_id}")
async def get_job_detail(job_id: str):
    """Retrieve a single persisted job listing by its canonical job_id."""
    from ..services.jobs.job_persistence_service import get_job_by_id_from_db
    job = get_job_by_id_from_db(job_id)
    if not job:
        raise HTTPException(status_code=404, detail=f"Job '{job_id}' not found")
    return {"success": True, "job": job}

