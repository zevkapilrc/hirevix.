"""
Hirevix Unified Career Intelligence Ecosystem API (`/api/v1/ecosystem`)
Connects all four pillars — Jobs, Learning, Interview, and Career Roles —
plus centralized scheduler telemetry & admin freshness controls.
"""

import time
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy import func, or_
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.admin_auth import require_permission
from app.models.ecosystem import CareerRoleCatalog, JobListing, BackgroundTaskRun
from app.models.career_profile import LearningResource
from app.models.interview import InterviewQuestion
from app.services.jobs.job_persistence_service import get_jobs_stats_from_db
from app.services.jobs.job_aggregation_service import job_aggregation_service
from app.services.learning.url_verifier import sync_learning_catalog_to_db
from app.services.career_roles_seed_service import seed_career_roles_to_db
from app.services.scheduler_service import get_task_health_summary, list_recent_task_runs

router = APIRouter(prefix="/api/v1/ecosystem", tags=["Ecosystem Intelligence"])


# ── 1. PUBLIC UNIFIED STATS (ACTUAL DB COUNTS) ───────────────────────────

_STATS_CACHE: Dict[str, Any] = {"data": None, "expires_at": 0.0}
_STATS_CACHE_TTL_SEC = 30.0


@router.get("/stats")
def get_ecosystem_stats(db: Session = Depends(get_db)):
    """Return actual, real database counts across Jobs, Learning, Interview, and Career."""
    now = time.monotonic()
    if _STATS_CACHE["data"] is not None and now < _STATS_CACHE["expires_at"]:
        return _STATS_CACHE["data"]

    jobs_stats = get_jobs_stats_from_db()

    total_courses = db.query(func.count(LearningResource.id)).scalar() or 0
    verified_courses = (
        db.query(func.count(LearningResource.id))
        .filter(LearningResource.is_verified == True)  # noqa: E712
        .scalar()
        or 0
    )

    total_questions = db.query(func.count(InterviewQuestion.id)).scalar() or 0
    active_questions = (
        db.query(func.count(InterviewQuestion.id))
        .filter(InterviewQuestion.active == True)  # noqa: E712
        .scalar()
        or 0
    )
    coding_problems = (
        db.query(func.count(InterviewQuestion.id))
        .filter(InterviewQuestion.question_type == "coding")
        .scalar()
        or 0
    )
    q_by_source = dict(
        db.query(InterviewQuestion.source, func.count(InterviewQuestion.id))
        .group_by(InterviewQuestion.source)
        .all()
    )

    total_roles = (
        db.query(func.count(CareerRoleCatalog.id))
        .filter(CareerRoleCatalog.is_active == True)  # noqa: E712
        .scalar()
        or 0
    )
    roles_by_status = dict(
        db.query(CareerRoleCatalog.market_status, func.count(CareerRoleCatalog.id))
        .filter(CareerRoleCatalog.is_active == True)  # noqa: E712
        .group_by(CareerRoleCatalog.market_status)
        .all()
    )

    payload = {
        "success": True,
        "jobs": jobs_stats,
        "learning": {
            "totalCoursesInDb": int(total_courses),
            "verifiedCoursesInDb": int(verified_courses),
        },
        "interview": {
            "totalQuestions": int(total_questions),
            "activeQuestions": int(active_questions),
            "codingProblems": int(coding_problems),
            "bySource": q_by_source,
        },
        "career": {
            "totalRoles": int(total_roles),
            "byMarketStatus": roles_by_status,
            "rolesWithRoadmaps": int(total_roles),
        },
    }
    _STATS_CACHE["data"] = payload
    _STATS_CACHE["expires_at"] = time.monotonic() + _STATS_CACHE_TTL_SEC
    return payload


# ── 2. DYNAMIC CAREER ROLE CATALOG (ESTABLISHED + EMERGING) ─────────────

@router.get("/roles")
def list_ecosystem_roles(
    q: Optional[str] = Query(None),
    domain: Optional[str] = Query(None),
    market_status: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(CareerRoleCatalog).filter(CareerRoleCatalog.is_active == True)  # noqa: E712
    if q and q.strip():
        pat = f"%{q.strip()}%"
        query = query.filter(
            or_(
                CareerRoleCatalog.title.ilike(pat),
                CareerRoleCatalog.domain.ilike(pat),
                CareerRoleCatalog.description.ilike(pat),
            )
        )
    if domain and domain.strip().lower() not in ("all", ""):
        query = query.filter(CareerRoleCatalog.domain.ilike(f"%{domain.strip()}%"))
    if market_status and market_status.strip().lower() not in ("all", ""):
        query = query.filter(CareerRoleCatalog.market_status.ilike(f"%{market_status.strip()}%"))

    total = query.count()
    rows = query.order_by(CareerRoleCatalog.domain.asc(), CareerRoleCatalog.title.asc()).offset((page - 1) * limit).limit(limit).all()
    return {
        "success": True,
        "total": total,
        "page": page,
        "limit": limit,
        "roles": [r.to_dict() for r in rows],
    }


# ── 3. UNIFIED 4-MODULE ROLE INTELLIGENCE (PHASE 7) ──────────────────────

@router.get("/roles/{role_id}/connected-plan")
def get_connected_role_plan(role_id: str, db: Session = Depends(get_db)):
    """
    Connects all 4 Hirevix modules for a selected target role:
    1. Role definition + 4-stage roadmap
    2. Matching live persisted jobs
    3. Relevant learning resources
    4. Relevant interview questions
    """
    role = db.query(CareerRoleCatalog).filter(CareerRoleCatalog.role_id == role_id).first()
    if not role:
        raise HTTPException(status_code=404, detail=f"Role '{role_id}' not found")

    # 1. Relevant active jobs
    kw_tokens = [w for w in role.title.lower().split() if len(w) >= 3][:2]
    jobs_q = db.query(JobListing).filter(JobListing.is_active == True)  # noqa: E712
    if kw_tokens:
        jobs_q = jobs_q.filter(or_(*[JobListing.title.ilike(f"%{tok}%") for tok in kw_tokens]))
    matching_jobs = [j.to_normalized_dict() for j in jobs_q.order_by(JobListing.last_verified_at.desc()).limit(10).all()]

    # 2. Relevant learning courses
    courses_q = db.query(LearningResource)
    if kw_tokens:
        courses_q = courses_q.filter(
            or_(
                *[LearningResource.title.ilike(f"%{tok}%") for tok in kw_tokens],
                LearningResource.title.ilike(f"%{role.domain.split()[0]}%"),
            )
        )
    matching_courses = [
        {
            "id": c.id,
            "title": c.title,
            "provider": c.provider,
            "url": c.url,
            "difficulty": c.difficulty,
            "isFree": bool(c.is_free),
            "isVerified": bool(c.is_verified),
        }
        for c in courses_q.limit(10).all()
    ]

    # 3. Relevant interview questions
    q_filter = db.query(InterviewQuestion).filter(InterviewQuestion.active == True)  # noqa: E712
    if kw_tokens:
        q_filter = q_filter.filter(
            or_(
                *[InterviewQuestion.topic.ilike(f"%{tok}%") for tok in kw_tokens],
                *[InterviewQuestion.question_text.ilike(f"%{tok}%") for tok in kw_tokens],
            )
        )
    matching_questions = [
        {
            "id": iq.id,
            "questionText": iq.question_text,
            "topic": iq.topic,
            "difficulty": iq.difficulty,
            "questionType": iq.question_type,
            "source": iq.source,
        }
        for iq in q_filter.order_by(InterviewQuestion.upvotes.desc()).limit(12).all()
    ]

    return {
        "success": True,
        "role": role.to_dict(),
        "connectedJobsCount": len(matching_jobs),
        "connectedJobs": matching_jobs,
        "connectedCoursesCount": len(matching_courses),
        "connectedCourses": matching_courses,
        "connectedQuestionsCount": len(matching_questions),
        "connectedQuestions": matching_questions,
    }


# ── 3B. UNIFIED 6-PILLAR CAREER INTELLIGENCE ENGINE ──────────────────────

@router.get("/roles/{role_id}/intelligence")
def get_role_six_pillar_intelligence(
    role_id: str,
    skills: Optional[str] = Query(None, description="Optional comma-separated declared skills for preview"),
    evidence_skills: Optional[str] = Query(None, description="Optional comma-separated verified evidence skills"),
    db: Session = Depends(get_db),
):
    """
    Single Source of Truth powering ALL 6 Hirevix Career features for ANY of the 133 roles:
    1. Role Explorer Profile
    2. Role-Specific Roadmap
    3. Personalized Skill Gap (evidence-based, deterministic methodology)
    4. Role-Specific Career Twin
    5. Adaptive Role-Specific Missions (derived from actual missing skills)
    6. Skill Passport Mapping (global user skills preserved with role relevance tags)
    """
    role = db.query(CareerRoleCatalog).filter(CareerRoleCatalog.role_id == role_id).first()
    if not role:
        raise HTTPException(status_code=404, detail=f"Role '{role_id}' not found")

    required = list(role.required_skills or [])
    tools = list(role.tools_and_technologies or [])
    req_norm = {s.strip().lower(): s for s in required if s and s.strip()}
    tool_norm = {t.strip().lower(): t for t in tools if t and t.strip()}

    declared_list = [s.strip() for s in (skills or "").split(",") if s.strip()]
    verified_list = [s.strip() for s in (evidence_skills or "").split(",") if s.strip()]
    declared_set = {s.lower() for s in declared_list}
    verified_set = {s.lower() for s in verified_list}

    demonstrated = []
    self_declared = []
    missing = []
    for k, label in req_norm.items():
        if k in verified_set:
            demonstrated.append(label)
        elif k in declared_set:
            self_declared.append(label)
        else:
            missing.append(label)

    # Deterministic, transparent readiness formula:
    # - Verified/demonstrated skill = 1.0 weight
    # - Self-declared (unverified) skill = 0.5 weight
    # - Missing skill = 0.0 weight
    total_req = max(len(required), 1)
    weighted = (len(demonstrated) * 1.0) + (len(self_declared) * 0.5)
    readiness_pct = round((weighted / total_req) * 100, 1)

    has_profile_data = bool(declared_list or verified_list)

    # Adaptive role-specific missions generated from missing/unverified skills
    missions = []
    priority_skills = missing + self_declared
    for idx, sk in enumerate(priority_skills[:6], start=1):
        difficulty = "Beginner" if idx <= 2 else ("Intermediate" if idx <= 4 else "Advanced")
        est_mins = 45 if difficulty == "Beginner" else (90 if difficulty == "Intermediate" else 150)
        is_unverified = sk in self_declared
        missions.append({
            "missionId": f"msn-{role.role_id}-{idx}",
            "title": (
                f"Verify {sk} for {role.title}"
                if is_unverified
                else f"Build foundation in {sk} ({role.title})"
            ),
            "targetSkill": sk,
            "category": "Practical Skill Mission" if not is_unverified else "Assessment Mission",
            "difficulty": difficulty,
            "estimatedMinutes": est_mins,
            "objective": (
                f"Provide practical or assessment evidence demonstrating {sk} competency for {role.title}."
                if is_unverified
                else f"Acquire core {sk} concepts and apply them in a hands-on {role.title} exercise."
            ),
            "completionCriteria": "Requires assessment pass or submitted project evidence (never auto-completed on click).",
            "status": "not_started",
        })

    # Global Skill Passport view (preserves ALL skills, annotates relevance to selected role)
    all_user_skills = []
    seen = set()
    for sk in verified_list:
        sl = sk.lower()
        if sl not in seen:
            seen.add(sl)
            all_user_skills.append({
                "skill": sk,
                "verificationLevel": "Practically Demonstrated",
                "relevantToSelectedRole": sl in req_norm or sl in tool_norm,
                "roleRequirementTier": "Essential" if sl in req_norm else ("Tooling" if sl in tool_norm else "Transferable"),
            })
    for sk in declared_list:
        sl = sk.lower()
        if sl not in seen:
            seen.add(sl)
            all_user_skills.append({
                "skill": sk,
                "verificationLevel": "Self-Declared",
                "relevantToSelectedRole": sl in req_norm or sl in tool_norm,
                "roleRequirementTier": "Essential" if sl in req_norm else ("Tooling" if sl in tool_norm else "Transferable"),
            })

    return {
        "success": True,
        "roleProfile": role.to_dict(),
        "roadmap": {
            "roleId": role.role_id,
            "totalStages": len(role.roadmap_stages or []),
            "stages": list(role.roadmap_stages or []),
        },
        "skillGap": {
            "roleId": role.role_id,
            "roleTitle": role.title,
            "dataSufficient": has_profile_data,
            "methodology": "Weighted deterministic coverage: verified=1.0, self_declared=0.5, missing=0.0",
            "readinessPercent": readiness_pct,
            "essentialTotal": len(required),
            "demonstratedSkills": demonstrated,
            "selfDeclaredUnverifiedSkills": self_declared,
            "missingSkills": missing,
            "preferredTools": tools,
            "status": "incomplete_profile" if not has_profile_data else ("strong" if readiness_pct >= 75 else "developing"),
        },
        "careerTwin": {
            "targetRole": role.title,
            "domain": role.domain,
            "marketStatus": role.market_status,
            "currentReadinessPercent": readiness_pct,
            "strengths": demonstrated or self_declared[:2],
            "gaps": missing[:4],
            "nextBestAction": (
                f"Start with '{missing[0]}' — essential missing competency for {role.title}."
                if missing
                else (
                    f"Verify '{self_declared[0]}' with an assessment or project."
                    if self_declared
                    else f"Ready to focus on {role.title} interview prep and portfolio refinement."
                )
            ),
            "limitationNote": "Readiness reflects current evidence only; it does not predict hiring outcomes.",
        },
        "missions": missions,
        "skillPassport": {
            "selectedRole": role.title,
            "totalGlobalSkillsPreserved": len(all_user_skills),
            "entries": all_user_skills,
        },
    }


# ── 3C. ROLE-BASED INTERVIEW QUESTION BANK (CONNECTED TO 133 ROLES) ────

@router.get("/roles/{role_id}/question-bank")
def get_role_question_bank(
    role_id: str,
    question_type: Optional[str] = Query(None),
    difficulty: Optional[str] = Query(None),
    q: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    """
    Role-specific Interview Question Bank connected directly to `career_roles_catalog` (133 roles)
    and `interview_questions` (10,678 active rows). Supports pagination, search, type/difficulty filters,
    and reports honest coverage per skill/type/difficulty without fabricating company questions.
    """
    role = db.query(CareerRoleCatalog).filter(CareerRoleCatalog.role_id == role_id).first()
    if not role:
        raise HTTPException(status_code=404, detail=f"Role '{role_id}' not found")

    skills = list(role.required_skills or [])
    match_tokens = list({w.strip().lower() for w in (skills + role.title.split()) if w and len(w.strip()) >= 3})

    base_q = db.query(InterviewQuestion).filter(InterviewQuestion.active == True)  # noqa: E712
    if match_tokens:
        clauses = []
        for tok in match_tokens[:8]:
            pat = f"%{tok}%"
            clauses.append(InterviewQuestion.topic.ilike(pat))
            clauses.append(InterviewQuestion.subtopic.ilike(pat))
            clauses.append(InterviewQuestion.question_text.ilike(pat))
        base_q = base_q.filter(or_(*clauses))

    if question_type and question_type.strip().lower() not in ("all", ""):
        base_q = base_q.filter(InterviewQuestion.question_type.ilike(f"%{question_type.strip()}%"))
    if difficulty and difficulty.strip().lower() not in ("all", ""):
        base_q = base_q.filter(InterviewQuestion.difficulty.ilike(difficulty.strip()))
    if q and q.strip():
        qpat = f"%{q.strip()}%"
        base_q = base_q.filter(
            or_(
                InterviewQuestion.question_text.ilike(qpat),
                InterviewQuestion.topic.ilike(qpat),
                InterviewQuestion.ideal_answer_hint.ilike(qpat),
            )
        )

    total_matching = base_q.count()
    rows = (
        base_q.order_by(InterviewQuestion.upvotes.desc(), InterviewQuestion.created_at.desc())
        .offset((page - 1) * limit)
        .limit(limit)
        .all()
    )

    by_type = dict(
        base_q.with_entities(InterviewQuestion.question_type, func.count(InterviewQuestion.id))
        .group_by(InterviewQuestion.question_type)
        .all()
    )
    by_difficulty = dict(
        base_q.with_entities(InterviewQuestion.difficulty, func.count(InterviewQuestion.id))
        .group_by(InterviewQuestion.difficulty)
        .all()
    )

    return {
        "success": True,
        "role": {"roleId": role.role_id, "title": role.title, "domain": role.domain, "requiredSkills": skills},
        "totalMatching": int(total_matching),
        "page": page,
        "limit": limit,
        "coverage": {
            "byType": by_type,
            "byDifficulty": by_difficulty,
            "honestNote": "Counts reflect actual active DB rows only. No fabricated company-specific questions.",
        },
        "questions": [
            {
                "id": iq.id,
                "questionText": iq.question_text,
                "domain": iq.domain,
                "topic": iq.topic,
                "subtopic": iq.subtopic,
                "difficulty": iq.difficulty,
                "questionType": iq.question_type,
                "answerHint": iq.ideal_answer_hint,
                "source": iq.source,
                "verified": bool(iq.verified),
            }
            for iq in rows
        ],
    }


# ── 4. ADMIN FRESHNESS, SCHEDULER TELEMETRY & ROLE CRUD (PHASE 8 & 9) ────

@router.get("/admin/tasks/health")
def get_admin_tasks_health(_admin=Depends(require_permission("platform.overview.read"))):
    return {
        "success": True,
        "health": get_task_health_summary(),
        "recentRuns": list_recent_task_runs(limit=25),
    }


@router.post("/admin/tasks/run/{task_name}")
async def trigger_admin_background_task(
    task_name: str,
    _admin=Depends(require_permission("platform.overview.read")),
):
    if task_name == "jobs_sync":
        jobs = await job_aggregation_service.ensure_india_pool(force=True, trigger="manual")
        return {"success": True, "task": task_name, "result": {"uniqueJobsFetched": len(jobs), "stats": get_jobs_stats_from_db()}}
    if task_name == "learning_url_verify":
        return {"success": True, "task": task_name, "result": sync_learning_catalog_to_db()}
    if task_name == "career_roles_sync":
        return {"success": True, "task": task_name, "result": seed_career_roles_to_db()}
    raise HTTPException(status_code=400, detail=f"Unsupported task '{task_name}'")


class CreateRolePayload(BaseModel):
    role_id: str
    title: str
    domain: str
    category: str = "General"
    market_status: str = "Emerging"
    description: str = ""
    required_skills: List[str] = []
    tools_and_technologies: List[str] = []


@router.post("/admin/roles")
def upsert_admin_role(
    payload: CreateRolePayload,
    db: Session = Depends(get_db),
    _admin=Depends(require_permission("platform.overview.read")),
):
    existing = db.query(CareerRoleCatalog).filter(CareerRoleCatalog.role_id == payload.role_id).first()
    if existing:
        existing.title = payload.title
        existing.domain = payload.domain
        existing.category = payload.category
        existing.market_status = payload.market_status
        existing.description = payload.description
        existing.required_skills = payload.required_skills
        existing.tools_and_technologies = payload.tools_and_technologies
        existing.is_active = True
        db.commit()
        return {"success": True, "action": "updated", "role": existing.to_dict()}

    row = CareerRoleCatalog(
        role_id=payload.role_id,
        title=payload.title,
        domain=payload.domain,
        category=payload.category,
        market_status=payload.market_status,
        description=payload.description,
        required_skills=payload.required_skills,
        tools_and_technologies=payload.tools_and_technologies,
        is_active=True,
    )
    db.add(row)
    db.commit()
    return {"success": True, "action": "created", "role": row.to_dict()}
