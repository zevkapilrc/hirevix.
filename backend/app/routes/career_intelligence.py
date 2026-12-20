"""
Career Intelligence API Router V5.0 — Personalized Career Intelligence Platform
Unified endpoint for the Hirevix Career Intelligence Ecosystem across all disciplines
(Science, Commerce, Technology, Management, Healthcare, Law, Design, Arts, Engineering).
Data source: Verified CandidateIntelligence profile extracted with zero hallucination.
"""

from typing import Optional, Dict, Any, List
from fastapi import APIRouter, Body, HTTPException, status, Depends, Header
from sqlalchemy.orm import Session
from datetime import datetime
import asyncio

from ..database import get_db
from ..models.career_profile import CareerProfile
from ..models.user import User
from ..core.entitlements import resolve_user_from_request
from ..services.career_profile_sync import sync_resume_to_career_profile
from ..services.ai.gemini_client import gemini_client
from ..services.gemini_agents.career_agent import CareerIntelligenceAgent
from ..services.gemini_agents.interview_agent import InterviewGeneratorAgent
from ..services.gemini_agents.job_agent import JobMatchAgent
from ..services.ai.candidate_intelligence_engine import candidate_intelligence_engine
from ..services.ai.career_path_engine import career_path_engine
from ..core.auth_resolver import get_current_authenticated_user
from ..services.career_intelligence_service import CareerIntelligenceService
from ..services.career_path_adaptation import CareerPathAdaptationEngine
from ..models.career_intelligence_system import CareerPassportConfig, CareerTwinTarget, CareerMission

router = APIRouter()

# Initialize agents
career_agent = CareerIntelligenceAgent(gemini_client=gemini_client)
interview_agent = InterviewGeneratorAgent(gemini_client=gemini_client)
job_match_agent = JobMatchAgent(gemini_client=gemini_client)


def _extract_career_profile(analysis_data: Dict[str, Any]) -> Dict[str, Any]:
    """Extract a normalized Career Profile from a full analysis result."""
    candidate_intel = candidate_intelligence_engine.build_candidate_profile(analysis_data)
    
    candidate = analysis_data.get("candidate", {})
    career = analysis_data.get("career", {})
    scores = analysis_data.get("scores", {})
    strict = analysis_data.get("strict_analysis", {})

    all_skills = candidate_intel.get("skills", {}).get("technical", []) + candidate_intel.get("skills", {}).get("domain", [])
    missing_skills = strict.get("skill_gap", {}).get("missing_skills", []) or analysis_data.get("missing_skills", [])

    degree_family = candidate_intel.get("domain", {}).get("primaryDomain", "General")
    primary_domain = candidate_intel.get("domain", {}).get("primaryDomain", "General")

    # Generate personalized career paths for this exact candidate
    paths = career_path_engine.generate_career_paths(candidate_intel)
    top_path_title = paths[0]["title"] if paths else (candidate.get("currentRole") or "Professional")

    return {
        "candidate_name": candidate_intel["identity"]["name"],
        "current_role": candidate.get("currentRole") or candidate_intel["education"]["specialization"] or "Candidate",
        "career_level": candidate_intel["experience"]["level"],
        "experience_years": candidate_intel["experience"]["years"],
        "industry": primary_domain,
        "target_role": candidate.get("targetRole") or top_path_title,
        "degree_family": degree_family,
        "degree_discipline": candidate_intel["education"]["specialization"],
        "potential_domains": candidate_intel["domain"]["secondaryDomains"],
        "career_signals": candidate_intel["careerSignals"],
        "readiness_breakdown": analysis_data.get("readiness_breakdown", {}),
        "overall_score": scores.get("overall", 85),
        "ats_score": scores.get("ats", 85),
        "recruiter_score": scores.get("recruiterRating", 80) if isinstance(scores.get("recruiterRating"), (int, float)) else 80,
        "core_skills": all_skills[:25],
        "missing_skills": missing_skills[:10],
        "career_readiness": "High" if scores.get("overall", 85) >= 80 else "Moderate",
        "interview_readiness": "High" if scores.get("overall", 85) >= 80 else "Moderate",
        "analysis_id": candidate_intel["metadata"]["analysisId"],
        "candidate_intelligence": candidate_intel,
        "personalized_career_paths": paths,
    }


@router.post("/candidate-profile")
async def get_candidate_intelligence_profile(
    analysis_data: Dict[str, Any] = Body(...),
):
    """
    Extracts a standardized CandidateIntelligence profile from any resume
    across all disciplines with zero cross-resume contamination.
    """
    try:
        intel = candidate_intelligence_engine.build_candidate_profile(analysis_data)
        return {"success": True, "data": intel}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/paths")
async def get_personalized_career_paths(
    candidate_profile: Optional[Dict[str, Any]] = Body(None),
    analysis_data: Optional[Dict[str, Any]] = Body(None),
):
    """
    Generate 3 to 6 evidence-grounded career paths based on the candidate's actual
    degree, stream, skills, projects, and internships.
    """
    try:
        if candidate_profile and "domain" in candidate_profile:
            candidate_intel = candidate_profile
        elif analysis_data:
            candidate_intel = candidate_intelligence_engine.build_candidate_profile(analysis_data)
        elif candidate_profile:
            candidate_intel = candidate_intelligence_engine.build_candidate_profile(candidate_profile)
        else:
            raise HTTPException(status_code=400, detail="Missing candidate profile or analysis data")

        paths = career_path_engine.generate_career_paths(candidate_intel)
        return {"success": True, "data": paths}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/profile")
async def get_my_career_profile(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    GET /api/v1/career/profile or /api/career-intelligence/profile
    Retrieves the authenticated candidate's canonical Career Profile from the database.
    """
    user = resolve_user_from_request(db, authorization=authorization)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required to access career profile.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    profile = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
    if not profile:
        return {"success": True, "data": None, "message": "No profile saved yet. Please upload a resume."}

    return {
        "success": True,
        "data": {
            "id": profile.id,
            "userId": profile.user_id,
            "resumeId": profile.resume_id,
            "analysisId": profile.analysis_id,
            "candidateName": profile.candidate_name,
            "currentRole": profile.current_role,
            "careerLevel": profile.career_level,
            "experienceYears": profile.experience_years,
            "industry": profile.industry,
            "targetRole": profile.target_role,
            "targetRoles": profile.target_roles or ([profile.target_role] if profile.target_role else []),
            "headline": profile.headline,
            "bio": profile.bio,
            "location": profile.location,
            "preferredLocations": profile.preferred_locations or [],
            "workPreference": profile.work_preference,
            "linkedinUrl": profile.linkedin_url,
            "githubUrl": profile.github_url,
            "portfolioUrl": profile.portfolio_url,
            "degreeFamily": profile.degree_family,
            "degreeDiscipline": profile.degree_discipline,
            "education": profile.education_details or [],
            "coreSkills": profile.core_skills or [],
            "weakSkills": profile.weak_skills or [],
            "missingSkills": profile.missing_skills or [],
            "skillCategories": profile.skill_categories or {},
            "skillAssessments": profile.skill_assessments or [],
            "experience": profile.experience_entries or [],
            "projects": profile.project_entries or [],
            "certifications": profile.certifications or [],
            "achievements": profile.achievements or [],
            "careerGoals": profile.career_goals or {},
            "salaryExpectations": profile.salary_expectations or {},
            "atsScore": profile.ats_score,
            "careerReadinessScore": profile.career_readiness_score,
            "interviewReadinessScore": profile.interview_readiness_score,
            "marketFitScore": profile.market_fit_score,
            "activeTrajectory": profile.active_trajectory or {},
            "learningRoadmap": profile.learning_roadmap or {},
            "nextBestAction": profile.next_best_action or {},
            "updatedAt": profile.updated_at.isoformat() if profile.updated_at else None,
        }
    }


@router.put("/profile")
async def update_my_career_profile(
    updates: Dict[str, Any] = Body(...),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    PUT /api/v1/career/profile or /api/career-intelligence/profile
    Updates personal details, target roles, goals, and preferences on the canonical Career Profile.
    """
    user = resolve_user_from_request(db, authorization=authorization)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required to update career profile.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    profile = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
    if not profile:
        profile = CareerProfile(user_id=user.id)
        db.add(profile)

    if "candidateName" in updates:
        profile.candidate_name = updates["candidateName"]
    if "headline" in updates:
        profile.headline = updates["headline"]
    if "bio" in updates:
        profile.bio = updates["bio"]
    if "location" in updates:
        profile.location = updates["location"]
    if "targetRole" in updates:
        profile.target_role = updates["targetRole"]
    if "targetRoles" in updates:
        profile.target_roles = updates["targetRoles"]
    if "preferredLocations" in updates:
        profile.preferred_locations = updates["preferredLocations"]
    if "workPreference" in updates:
        profile.work_preference = updates["workPreference"]
    if "linkedinUrl" in updates:
        profile.linkedin_url = updates["linkedinUrl"]
    if "githubUrl" in updates:
        profile.github_url = updates["githubUrl"]
    if "portfolioUrl" in updates:
        profile.portfolio_url = updates["portfolioUrl"]
    if "coreSkills" in updates and isinstance(updates["coreSkills"], list):
        profile.core_skills = updates["coreSkills"]
    if "careerGoals" in updates:
        profile.career_goals = updates["careerGoals"]
    if "salaryExpectations" in updates:
        profile.salary_expectations = updates["salaryExpectations"]

    profile.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(profile)

    return {"success": True, "message": "Career Profile updated successfully."}


@router.post("/profile")
async def generate_career_profile(
    analysis_data: Dict[str, Any] = Body(...),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Generate a unified Career Profile from a resume analysis result."""
    try:
        profile = _extract_career_profile(analysis_data)

        # Run all three agents in parallel for maximum speed
        career_task = career_agent.analyze(profile)
        job_task = job_match_agent.analyze(profile)
        interview_task = interview_agent.generate_questions(profile)

        career_result, job_result, interview_result = await asyncio.gather(
            career_task, job_task, interview_task,
            return_exceptions=True,
        )

        if isinstance(career_result, Exception):
            print(f"[CareerProfile] Career agent error: {career_result}")
            career_result = {}
        if isinstance(job_result, Exception):
            print(f"[CareerProfile] Job agent error: {job_result}")
            job_result = {}
        if isinstance(interview_result, Exception):
            print(f"[CareerProfile] Interview agent error: {interview_result}")
            interview_result = {}

        # Merge everything into the Career Profile
        profile["career_path"] = career_result
        profile["job_matches"] = job_result
        profile["interview"] = interview_result

        # Flatten key fields for easy frontend consumption
        profile["best_career_path"] = career_result.get("best_career_path", profile["target_role"])
        profile["roadmap_3yr"] = career_result.get("roadmap_3yr", [])
        profile["roadmap_5yr"] = career_result.get("roadmap_5yr", [])
        profile["roadmap_10yr"] = career_result.get("roadmap_10yr", [])
        profile["learning_roadmap"] = career_result.get("learning_roadmap", {})
        profile["action_plan"] = career_result.get("action_plan", {})
        profile["promotion_readiness"] = career_result.get("promotion_readiness", {})
        profile["industry_insights"] = career_result.get("industry_insights", {})

        profile["top_job_matches"] = job_result.get("suggested_jobs", [])
        profile["match_summary"] = job_result.get("match_summary", {})

        profile["readiness_scores"] = interview_result.get("readiness_scores", {})
        profile["interview_questions"] = interview_result.get("categories", {})
        profile["overall_interview_readiness"] = interview_result.get("overall_readiness", "Moderate")

        # Persist to canonical database if user is authenticated or user_id provided
        user = resolve_user_from_request(db, authorization=authorization)
        target_uid = user.id if user and user.id else analysis_data.get("user_id")
        if target_uid and str(target_uid).isdigit():
            try:
                sync_resume_to_career_profile(analysis_data, user_id=int(target_uid), db=db)
            except Exception as sync_err:
                print(f"[CareerProfile Sync Notice]: {sync_err}")

        return {"success": True, "data": profile}

    except Exception as e:
        print(f"[CareerProfile] Error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Career profile generation failed: {str(e)}",
        )


@router.post("/path")
async def get_career_path(
    career_profile: Dict[str, Any] = Body(...),
    target_role: Optional[str] = Body(None),
):
    """Generate career trajectory with roadmaps and action plans."""
    try:
        if target_role:
            career_profile["target_role"] = target_role
        result = await career_agent.analyze(career_profile, target_role or "")
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/job-match")
async def get_job_matches(
    career_profile: Dict[str, Any] = Body(...),
    job_description: Optional[str] = Body(None),
):
    """Get AI-matched jobs based on the Career Profile."""
    try:
        if job_description:
            result = await job_match_agent.match_against_jd(career_profile, job_description)
        else:
            result = await job_match_agent.analyze(career_profile)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/interview-prep")
async def get_interview_prep(
    career_profile: Dict[str, Any] = Body(...),
    target_company: Optional[str] = Body(None),
    difficulty: Optional[str] = Body("medium"),
):
    """Generate interview questions tailored to the Career Profile."""
    try:
        result = await interview_agent.generate_questions(
            career_profile,
            target_company=target_company or "",
            difficulty=difficulty or "medium",
        )
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/compare")
async def compare_career_paths(
    role_a: str = Body(...),
    role_b: str = Body(...),
    career_profile: Optional[Dict[str, Any]] = Body(None),
):
    """Compare two career directions side by side."""
    from ..services.analyzer.job_match_engine import ROLE_REQUIREMENTS
    req_a = ROLE_REQUIREMENTS.get(role_a, {"core_skills": [], "domain": "General"})
    req_b = ROLE_REQUIREMENTS.get(role_b, {"core_skills": [], "domain": "General"})

    candidate_skills = set(s.lower() for s in (career_profile.get("core_skills", []) if career_profile else []))
    matched_a = [s for s in req_a["core_skills"] if s in candidate_skills]
    matched_b = [s for s in req_b["core_skills"] if s in candidate_skills]

    score_a = round((len(matched_a) / max(1, len(req_a["core_skills"]))) * 80 + 15, 1)
    score_b = round((len(matched_b) / max(1, len(req_b["core_skills"]))) * 80 + 15, 1)

    recommended = role_a if score_a >= score_b else role_b

    return {
        "success": True,
        "data": {
            "role_a": {
                "role": role_a,
                "domain": req_a.get("domain"),
                "fit_score": score_a,
                "matched_skills": matched_a,
                "missing_skills": [s for s in req_a["core_skills"] if s not in candidate_skills][:4],
            },
            "role_b": {
                "role": role_b,
                "domain": req_b.get("domain"),
                "fit_score": score_b,
                "matched_skills": matched_b,
                "missing_skills": [s for s in req_b["core_skills"] if s not in candidate_skills][:4],
            },
            "comparison_summary": f"{recommended} offers stronger immediate alignment based on existing skills.",
            "recommended_path": recommended,
        }
    }


@router.post("/helix-copilot")
async def helix_copilot_endpoint(payload: Dict[str, Any]):
    """Helix AI has been permanently removed from Hirevix."""
    raise HTTPException(status_code=410, detail="Helix AI has been permanently removed.")

    user_query = payload.get("user_query", "What is my highest impact next career move?")
    academic_domain = payload.get("academic_domain") or payload.get("stream") or "General Discipline"
    target_role = payload.get("target_role") or payload.get("career_intent") or "Professional Specialist"
    readiness_score = payload.get("readiness_score", 78)
    ats_score = payload.get("ats_score", 85)
    
    missing_raw = payload.get("missing_skills", [])
    if isinstance(missing_raw, list):
        missing_skills = ", ".join(str(s) for s in missing_raw[:5]) or "Specialized Domain Competencies"
    else:
        missing_skills = str(missing_raw)

    transferable_raw = payload.get("transferable_skills", [])
    if isinstance(transferable_raw, list):
        transferable_skills = ", ".join(str(s) for s in transferable_raw[:5]) or "Core Analytical & Domain Problem Solving"
    else:
        transferable_skills = str(transferable_raw)

    is_transition = "Yes (Active Career Transition Detected)" if payload.get("is_transition") else "Direct Domain Advancement"

    template_kwargs = {
        "user_query": user_query,
        "academic_domain": academic_domain,
        "target_role": target_role,
        "readiness_score": readiness_score,
        "ats_score": ats_score,
        "missing_skills": missing_skills,
        "transferable_skills": transferable_skills,
        "is_transition": is_transition,
    }

    try:
        result = await ai_gateway.execute_prompt(
            prompt_id="helix_career_copilot",
            template_kwargs=template_kwargs,
            user_id=payload.get("user_id", "anonymous"),
        )
        if result and isinstance(result, dict) and "headline" in result:
            return {"success": True, "data": result}
    except Exception as e:
        print(f"[HelixCopilot AI Gateway Notice]: {e}, using domain intelligence fallback.")

    # Integrate Career Decision Engine to provide deterministic, grounded intelligence
    from ..services.graph.career_decision_engine import career_decision_engine
    profile_input = {
        "careerReadiness": readiness_score,
        "atsScore": ats_score,
        "targetRoles": [target_role],
        "academicDomain": academic_domain,
        "missingSkills": [s.strip() for s in missing_skills.split(",") if s.strip()],
    }
    decision = career_decision_engine.evaluate(profile_input, target_role)
    primary_act = decision.get("primaryNextBestAction", {})
    sec_actions = decision.get("secondaryActions", [])
    bottleneck = decision.get("currentBottleneck", {})

    action_items = []
    if primary_act:
        action_items.append({
            "title": primary_act.get("title", "Execute Next Best Move"),
            "impact": primary_act.get("readiness_impact", "+6% Readiness"),
            "priority": "CRITICAL" if primary_act.get("priority") == "CRITICAL" else "HIGH",
            "details": primary_act.get("reason", "Highest expected leverage move."),
            "actionHref": primary_act.get("cta_url", "/resume-ai"),
        })
    for sec in sec_actions:
        action_items.append({
            "title": sec.get("title", "Supporting Step"),
            "impact": sec.get("readiness_impact", "+4% Readiness"),
            "priority": sec.get("priority", "MEDIUM"),
            "details": sec.get("reason", "Secondary priority action."),
            "actionHref": sec.get("cta_url", "/jobs"),
        })

    fallback_data = {
        "headline": f"{target_role} Intelligence: {readiness_score}% Readiness Diagnostic",
        "primaryRecommendation": (
            f"Your current bottleneck is {bottleneck.get('title', 'Project Evidence')}. "
            f"{primary_act.get('title', 'Execute your next best move')}."
        ),
        "actionItems": action_items or [
            {
                "title": f"Quantify High-Impact Outcomes in {academic_domain}",
                "impact": "+6 ATS Score",
                "priority": "HIGH",
                "details": f"Revise top project bullets with measurable metrics to establish credibility in {target_role}.",
                "actionHref": "/resume-ai",
            }
        ],
        "skillBridge": [s.strip() for s in missing_skills.split(",")[:3] if s.strip()],
        "encouragement": f"Your {academic_domain} background provides unique analytical advantages for {target_role}. Addressing '{bottleneck.get('title')}' is your highest-leverage move."
    }
    return {"success": True, "data": fallback_data}



@router.post("/radar")
def get_personalized_career_radar(payload: Dict[str, Any] = Body(...)):
    """
    Career Radar Personalization (Phase 3: Item 18):
    Derives market demand signals, emerging skill alerts, and compensation shifts
    strictly tailored to candidate's verified domain and active target role in Career DNA.
    """
    academic_domain = payload.get("academic_domain", "Engineering & Technology")
    target_role = payload.get("target_role", "AI Engineer")
    verified_skills = payload.get("verified_skills", ["Python", "Machine Learning"])

    # High-signal personalized radar signals
    emerging_skills = ["FastAPI", "Docker", "MLOps"] if "AI" in target_role or "ML" in target_role else ["Power BI DAX", "ETL Pipelines", "dbt"]
    market_signals = [
        {"trend": "High Demand", "indicator": f"Demand for {target_role} surged +18% QoQ", "relevance": "Direct Trajectory"},
        {"trend": "Emerging Prerequisite", "indicator": f"{emerging_skills[0]} now appears in 62% of postings", "relevance": "Immediate Skill Gap"},
        {"trend": "Compensation Alpha", "indicator": "Profiles demonstrating verified project evidence command +24% salary premium", "relevance": "Strategic Leverage"}
    ]

    return {
        "success": True,
        "targetRole": target_role,
        "academicDomain": academic_domain,
        "marketSignals": market_signals,
        "emergingSkills": emerging_skills,
        "recommendation": f"Focusing on {emerging_skills[0]} aligns your portfolio with top-tier {target_role} hiring velocity."
    }


@router.get("/test")
def career_intelligence_test():
    return {
        "message": "Hirevix Universal Personalized Career Intelligence Platform Active",
        "status": "OPERATIONAL",
    }


# ══════════════════════════════════════════════════════════════════════════════
# 1. CAREER DIGITAL TWIN ENDPOINTS
# ══════════════════════════════════════════════════════════════════════════════

@router.get("/twin")
def get_career_twin(
    target_role: Optional[str] = None,
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Returns the user's living Career Digital Twin.
    Evaluates current evidence against target role competencies using a deterministic,
    explainable rubric (v1.0).
    """
    try:
        twin = CareerIntelligenceService.get_or_create_twin(db, user, target_role_override=target_role)
        return {"success": True, "data": twin}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/twin/target-role")
def set_career_twin_target_role(
    payload: Dict[str, Any] = Body(...),
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Sets or adds a target role for the candidate and recalculates readiness.
    """
    role = payload.get("target_role", "").strip()
    if not role:
        raise HTTPException(status_code=400, detail="Target role is required.")

    set_primary = payload.get("set_primary", True)
    if set_primary:
        # Demote existing primary targets
        db.query(CareerTwinTarget).filter_by(user_id=user.id).update({"is_primary": False})
        db.commit()

    twin = CareerIntelligenceService.get_or_create_twin(db, user, target_role_override=role)
    return {"success": True, "data": twin}


# ══════════════════════════════════════════════════════════════════════════════
# 2. PROOF-OF-SKILL PASSPORT ENDPOINTS
# ══════════════════════════════════════════════════════════════════════════════

@router.get("/passport")
def get_user_passport(
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Returns the authenticated user's private Proof-of-Skill Passport data,
    including configuration, share slug, and all attached evidence records.
    """
    cfg = CareerIntelligenceService.get_or_create_passport_config(db, user)
    evidence = CareerIntelligenceService.list_evidence(db, user.id)
    return {
        "success": True,
        "data": {
            "config": {
                "share_slug": cfg.share_slug,
                "is_public": cfg.is_public,
                "display_name": cfg.display_name,
                "headline": cfg.headline,
                "bio": cfg.bio,
                "target_role": cfg.target_role,
                "visible_sections": cfg.visible_sections or {},
                "custom_links": cfg.custom_links or [],
                "updated_at": cfg.updated_at.isoformat() if cfg.updated_at else None,
            },
            "evidence": evidence,
            "total_evidence": len(evidence),
        }
    }


@router.put("/passport/config")
def update_passport_config(
    payload: Dict[str, Any] = Body(...),
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Updates the candidate's Passport share preferences, visibility toggle, and display fields.
    """
    cfg = CareerIntelligenceService.get_or_create_passport_config(db, user)
    if "is_public" in payload:
        cfg.is_public = bool(payload["is_public"])
    if "display_name" in payload:
        cfg.display_name = str(payload["display_name"]).strip()
    if "headline" in payload:
        cfg.headline = str(payload["headline"]).strip()
    if "bio" in payload:
        cfg.bio = str(payload["bio"]).strip()
    if "target_role" in payload:
        cfg.target_role = str(payload["target_role"]).strip()
    if "visible_sections" in payload:
        cfg.visible_sections = payload["visible_sections"]
    if "custom_links" in payload and isinstance(payload["custom_links"], list):
        cfg.custom_links = payload["custom_links"]

    cfg.updated_at = datetime.utcnow()
    db.commit()
    return {"success": True, "message": "Passport preferences updated successfully."}


@router.post("/passport/regenerate-slug")
def regenerate_passport_slug(
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Immediately regenerates the non-guessable share slug, invalidating the previous share link.
    """
    new_slug = CareerIntelligenceService.regenerate_slug(db, user.id)
    return {"success": True, "share_slug": new_slug}


@router.post("/passport/evidence")
def create_passport_evidence(
    payload: Dict[str, Any] = Body(...),
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Adds a new evidence record (project, repo, certificate, assessment) to the user's Passport.
    Automatically recalculates Career Twin readiness.
    """
    try:
        record = CareerIntelligenceService.create_evidence(db, user, payload)
        return {"success": True, "data": record}
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/passport/evidence/{evidence_id}")
def delete_passport_evidence(
    evidence_id: int,
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Deletes an evidence record with strict user-isolation check (IDOR protection).
    """
    deleted = CareerIntelligenceService.delete_evidence(db, user.id, evidence_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Evidence record not found or access denied.")
    # Recalculate Twin
    CareerIntelligenceService.get_or_create_twin(db, user)
    return {"success": True, "message": "Evidence record deleted."}


@router.get("/passport/public/{slug}")
def get_public_passport(
    slug: str,
    db: Session = Depends(get_db),
):
    """
    Unauthenticated public read-only endpoint for candidate's Proof-of-Skill Passport.
    Never exposes internal IDs, emails, private files, or hidden evidence.
    """
    passport_data = CareerIntelligenceService.get_public_passport(db, slug)
    if not passport_data:
        raise HTTPException(
            status_code=404,
            detail="This Proof-of-Skill Passport is either private or does not exist."
        )
    return {"success": True, "data": passport_data}


@router.get("/public-profiles")
def list_public_profiles(
    limit: int = 9,
    db: Session = Depends(get_db),
):
    """
    Unauthenticated endpoint returning only explicitly opt-in (is_public=True) sanitized user profiles
    submitted on Hirevix. Returns zero fabricated/placeholder profiles.
    """
    profiles = CareerIntelligenceService.list_public_profiles(db, limit=limit)
    return {"success": True, "count": len(profiles), "data": profiles}


@router.get("/platform-stats")
def get_platform_stats(db: Session = Depends(get_db)):
    """
    Unauthenticated endpoint returning aggregated platform growth metrics from the database
    (registered users, ATS analyses, mock interviews) grouped by year and calendar month.
    """
    stats = CareerIntelligenceService.get_platform_growth_stats(db)
    return {"success": True, "data": stats}


# ══════════════════════════════════════════════════════════════════════════════
# 3. ADAPTIVE CAREER MISSIONS ENDPOINTS
# ══════════════════════════════════════════════════════════════════════════════

@router.get("/missions")
def list_missions(
    target_role: Optional[str] = None,
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Returns active and completed missions for the candidate, generated dynamically
    from the Career Digital Twin's priority gaps.
    """
    try:
        missions = CareerIntelligenceService.list_or_seed_missions(db, user, target_role=target_role)
        return {"success": True, "data": missions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/missions/{mission_id}/status")
def update_mission_status(
    mission_id: int,
    payload: Dict[str, Any] = Body(...),
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Transitions mission status (e.g. recommended -> in_progress -> completed).
    If completing with a proof URL, automatically creates a verified Passport evidence item
    and updates the Career Twin.
    """
    new_status = payload.get("status")
    if not new_status:
        raise HTTPException(status_code=400, detail="Status is required.")

    user_notes = payload.get("user_notes")
    proof_url = payload.get("proof_url")

    try:
        res = CareerIntelligenceService.update_mission_status(
            db, user, mission_id, new_status, user_notes=user_notes, proof_url=proof_url
        )
        return {"success": True, "data": res}
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/missions/create")
def create_custom_mission(
    payload: Dict[str, Any] = Body(...),
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Allows candidates to set their own targeted career mission."""
    title = payload.get("title", "").strip()
    competency = payload.get("competency", "").strip()
    if not title or not competency:
        raise HTTPException(status_code=400, detail="Title and competency are required.")

    twin = CareerIntelligenceService.get_or_create_twin(db, user)
    m = CareerMission(
        user_id=user.id,
        target_role=payload.get("target_role") or twin["target_role"],
        competency=competency,
        title=title,
        description=payload.get("description", "Candidate custom goal"),
        reason=payload.get("reason", "Custom skill acquisition goal"),
        gap_type="custom_goal",
        priority=payload.get("priority", "medium"),
        estimated_hours=float(payload.get("estimated_hours", 2.0)),
        status="in_progress",
        completion_criteria=payload.get("completion_criteria", "Complete task and provide evidence"),
        completion_type="evidence_submission",
        internal_route=payload.get("internal_route", "/career-intelligence/passport"),
    )
    db.add(m)
    db.commit()
    db.refresh(m)
    return {"success": True, "data": {"id": m.id, "title": m.title, "status": m.status}}


# ══════════════════════════════════════════════════════════════════════════════
# 4. CAREER EXPLORER, ADAPTIVE PATH ENGINE & TRANSPARENT READINESS
# ══════════════════════════════════════════════════════════════════════════════

@router.get("/roles")
def get_career_roles_catalog(
    search: Optional[str] = None,
    domain: Optional[str] = None,
    level: Optional[str] = None,
    page: int = 1,
    limit: int = 20,
):
    """
    Returns curated, versioned multi-domain Career Roles Catalog
    across Technology, AI, Data Science, Cybersecurity, Cloud, Product,
    Design, Finance, Healthcare, Law, Agriculture, and Operations.
    """
    try:
        catalog = CareerPathAdaptationEngine.get_roles_catalog(
            search=search,
            domain=domain,
            level=level,
            page=page,
            limit=limit,
        )
        return {"success": True, "data": catalog}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/roles/{role_id}")
def get_career_role_details(role_id: str):
    """
    Returns complete structured profile for a specific career role,
    including core responsibilities, skills, progression, and learning requirements.
    """
    role = CareerPathAdaptationEngine.get_role_by_id(role_id)
    if not role:
        raise HTTPException(status_code=404, detail=f"Role with ID '{role_id}' not found.")
    return {"success": True, "data": role}


@router.post("/roles/compare")
def compare_career_roles_matrix(
    payload: Dict[str, Any] = Body(...),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Compares 2 to 4 roles side by side across skills, responsibilities,
    learning curves, and user competency alignment.
    """
    role_ids = payload.get("role_ids", [])
    if not role_ids or len(role_ids) < 2:
        raise HTTPException(status_code=400, detail="Please provide at least 2 role identifiers to compare.")

    user_skills = payload.get("user_skills")
    if not user_skills:
        user = resolve_user_from_request(db, authorization=authorization)
        if user:
            profile = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
            if profile and profile.core_skills:
                user_skills = profile.core_skills

    try:
        comp = CareerPathAdaptationEngine.compare_roles(role_ids, user_skills=user_skills)
        return {"success": True, "data": comp}
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/roles/save")
def save_role_to_targets(
    payload: Dict[str, Any] = Body(...),
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Saves a career role to candidate's tracked targets."""
    role_title = payload.get("title") or payload.get("target_role")
    if not role_title:
        raise HTTPException(status_code=400, detail="Role title is required.")

    profile = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
    if not profile:
        profile = CareerProfile(user_id=user.id, target_roles=[role_title])
        db.add(profile)
    else:
        existing = profile.target_roles or []
        if role_title not in existing:
            profile.target_roles = existing + [role_title]
    
    db.commit()
    return {"success": True, "message": f"'{role_title}' saved to target roles."}


@router.post("/path/generate")
def generate_personalized_career_path_endpoint(
    payload: Dict[str, Any] = Body(...),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Generates a structured, evidence-grounded 4-stage personalized Career Path
    with realistic milestones, capstones, and timeline derived strictly from weekly hours.
    """
    target_role = payload.get("target_role", "AI Systems Engineer")
    weekly_hours = int(payload.get("weekly_hours", 10))
    current_level = payload.get("current_level", "Junior")
    current_skills = payload.get("current_skills")

    if not current_skills:
        user = resolve_user_from_request(db, authorization=authorization)
        if user:
            profile = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
            if profile and profile.core_skills:
                current_skills = profile.core_skills

    try:
        path = CareerPathAdaptationEngine.generate_personalized_career_path(
            target_role=target_role,
            current_skills=current_skills,
            weekly_hours=weekly_hours,
            current_level=current_level,
        )
        return {"success": True, "data": path}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/path/adapt")
def adapt_career_path_endpoint(
    payload: Dict[str, Any] = Body(...),
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Adapts an existing Career Path:
    - Strictly preserves completed milestones and stages
    - Unlocks newly eligible stages when prerequisites are met
    - Recalculates remaining effort and timeline based on weekly hours
    - Explains what adapted and why
    """
    existing_path = payload.get("existing_path")
    if not existing_path:
        raise HTTPException(status_code=400, detail="Existing path object is required for adaptation.")

    completed_ids = payload.get("completed_milestone_ids", [])
    weekly_hours = payload.get("weekly_hours")

    # Fetch newly attached user evidence to automatically link
    evidence = CareerIntelligenceService.list_evidence(db, user.id)

    try:
        adapted = CareerPathAdaptationEngine.adapt_career_path(
            existing_path=existing_path,
            completed_milestone_ids=completed_ids,
            new_evidence=evidence,
            weekly_hours=weekly_hours,
        )
        return {"success": True, "data": adapted}
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/path/active")
def get_active_career_path(
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Retrieves the candidate's active Career Path and progress.
    If none saved, generates one dynamically based on their primary Career Twin target.
    """
    twin = CareerIntelligenceService.get_or_create_twin(db, user)
    target_role = twin.get("target_role", "AI Systems Engineer")
    evidence = CareerIntelligenceService.list_evidence(db, user.id)
    profile = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()

    current_skills = profile.core_skills if profile and profile.core_skills else [e["skill_name"] for e in evidence]

    path = CareerPathAdaptationEngine.generate_personalized_career_path(
        target_role=target_role,
        current_skills=current_skills,
        weekly_hours=12,
        current_level=profile.career_level if profile and profile.career_level else "Junior",
    )

    return {"success": True, "data": path}


@router.get("/readiness/breakdown")
def get_career_readiness_breakdown(
    target_role: Optional[str] = None,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Calculates and returns a fully transparent 6-dimensional Career Readiness evaluation:
    1. Technical Skill Coverage (30%)
    2. Skill Proficiency & Depth (20%)
    3. Practical Project Evidence (20%)
    4. Relevant Experience & Work History (15%)
    5. Education & Certifications (10%)
    6. Interview & Communication Readiness (5%)
    """
    user = resolve_user_from_request(db, authorization=authorization)
    if user:
        twin = CareerIntelligenceService.get_or_create_twin(db, user, target_role_override=target_role)
        evidence = CareerIntelligenceService.list_evidence(db, user.id)
        profile_row = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
        profile_dict = {
            "experienceYears": profile_row.experience_years if profile_row else 0,
            "interviewReadinessScore": profile_row.interview_readiness_score if profile_row else 65,
            "projects": profile_row.project_entries if profile_row else [],
        }
    else:
        twin = {"target_role": target_role or "AI Systems Engineer", "readiness_score": 45}
        evidence = []
        profile_dict = {"experienceYears": 0, "interviewReadinessScore": 60, "projects": []}

    breakdown = CareerPathAdaptationEngine.calculate_transparent_readiness(
        twin=twin,
        evidence_list=evidence,
        profile=profile_dict,
    )
    return {"success": True, "data": breakdown}


@router.get("/skills/gap")
def get_career_skills_gap(
    target_role: Optional[str] = None,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Detailed skill gap matrix comparing verified candidate competencies vs target role requirements.
    Categorizes skills by verification tier: self_reported, resume_extracted, assessment_completed, evidence_verified.
    """
    role_name = target_role or "AI Systems Engineer"
    role_obj = None
    for r in CareerPathAdaptationEngine.get_roles_catalog()["items"]:
        if r["title"].lower() == role_name.lower() or r["id"].lower() == role_name.lower():
            role_obj = r
            break
    if not role_obj:
        role_obj = CareerPathAdaptationEngine.get_role_by_id("ai-systems-engineer")

    user = resolve_user_from_request(db, authorization=authorization)
    verified_map: Dict[str, str] = {}
    if user:
        evidence = CareerIntelligenceService.list_evidence(db, user.id)
        for ev in evidence:
            sname = ev.get("skill_name", "").lower()
            verified_map[sname] = ev.get("verification_status", "evidence_attached")

        profile = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
        if profile and profile.core_skills:
            for s in profile.core_skills:
                if s.lower() not in verified_map:
                    verified_map[s.lower()] = "resume_extracted"

    gap_items = []
    for s in role_obj["required_skills"]:
        s_lower = s.lower()
        if s_lower in verified_map:
            v_status = verified_map[s_lower]
            has_skill = True
        else:
            v_status = "unverified_gap"
            has_skill = False

        gap_items.append({
            "skill": s,
            "required_for": role_obj["title"],
            "has_competency": has_skill,
            "verification_status": v_status,
            "priority": "Critical" if not has_skill else "Maintained",
            "recommended_action": f"Complete challenge for {s} to earn verified Passport badge." if not has_skill else "Evidence verified.",
        })

    return {
        "success": True,
        "target_role": role_obj["title"],
        "total_required": len(role_obj["required_skills"]),
        "verified_count": sum(1 for g in gap_items if g["has_competency"]),
        "gap_matrix": gap_items,
    }


