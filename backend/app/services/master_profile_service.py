"""
Hirevix Centralized Master User Profile & Onboarding Service.

Single authoritative source of truth for user-provided personal and career data:
- Atomic database persistence across normalized user_profiles & related tables
- Transparent profile completion calculation adapting for fresher vs experienced paths
- Bidirectional synchronization to canonical CareerProfile without modifying saved resumes
- Feature-specific lightweight projections (Resume Builder, ATS, Career, Jobs, Interview, Learning, Copilot)
- Grounded AI profile suggestions via centralized ai_core_gateway requiring explicit confirmation
"""

from __future__ import annotations

import logging
import re
from datetime import datetime
from typing import Any, Dict, List, Optional, Sequence
from urllib.parse import urlparse

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from ..models.career_profile import CareerProfile
from ..models.master_profile import (
    OnboardingProgress,
    ProfileChangeLog,
    UserCertification,
    UserEducation,
    UserExperience,
    UserMasterProfile,
    UserPreference,
    UserProject,
    UserSkill,
)
from ..models.user import User

logger = logging.getLogger("hirevix.master_profile")

URL_FIELDS = ("linkedin_url", "github_url", "portfolio_url", "website_url", "profile_photo_url")


def sanitize_str(value: Any, max_len: int = 500) -> Optional[str]:
    if value is None:
        return None
    text = str(value).strip()
    if not text:
        return None
    return text[:max_len]


def sanitize_url(value: Any, max_len: int = 500) -> Optional[str]:
    raw = sanitize_str(value, max_len=max_len)
    if not raw:
        return None
    if raw.startswith("/") and not raw.startswith("//"):
        return raw
    if ":" in raw and not re.match(r"^https?://", raw, re.IGNORECASE):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Invalid URL '{raw}'. Only http:// or https:// URLs are permitted.",
        )
    candidate = raw if "://" in raw else f"https://{raw}"
    parsed = urlparse(candidate)
    if (
        parsed.scheme.lower() not in ("http", "https")
        or not parsed.netloc
        or "." not in parsed.netloc
        or "@" in parsed.netloc
    ):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Invalid URL '{raw}'. Only valid http:// or https:// URLs are permitted.",
        )
    return candidate[:max_len]


def sanitize_email(value: Any) -> Optional[str]:
    raw = sanitize_str(value, max_len=255)
    if not raw:
        return None
    if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", raw):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Please provide a valid email address.",
        )
    return raw.lower()


def _log_change(db: Session, user_id: int, section: str, action: str, fields: Sequence[str]) -> None:
    try:
        db.add(
            ProfileChangeLog(
                user_id=user_id,
                section=section,
                action=action,
                changed_fields=[str(f) for f in fields if f][:30],
            )
        )
    except Exception:
        pass


def get_or_create_master_records(db: Session, user: User):
    profile = db.query(UserMasterProfile).filter(UserMasterProfile.user_id == user.id).first()
    prefs = db.query(UserPreference).filter(UserPreference.user_id == user.id).first()
    progress = db.query(OnboardingProgress).filter(OnboardingProgress.user_id == user.id).first()
    created = False

    if not profile:
        # Backfill gracefully from any existing CareerProfile without creating duplicates
        legacy_cp = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
        profile = UserMasterProfile(
            user_id=user.id,
            full_name=(legacy_cp.candidate_name if legacy_cp and legacy_cp.candidate_name else user.name) or "",
            email=user.email,
            phone=user.phone,
            country=None,
            city=legacy_cp.location if legacy_cp else None,
            linkedin_url=legacy_cp.linkedin_url if legacy_cp else None,
            github_url=legacy_cp.github_url if legacy_cp else None,
            portfolio_url=legacy_cp.portfolio_url if legacy_cp else None,
            headline=legacy_cp.headline if legacy_cp else None,
            professional_summary=legacy_cp.bio if legacy_cp else None,
            primary_career_goal=legacy_cp.target_role if legacy_cp else None,
            onboarding_status="not_started",
        )
        db.add(profile)
        created = True

    if not prefs:
        legacy_cp = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
        prefs = UserPreference(
            user_id=user.id,
            preferred_roles=legacy_cp.target_roles if legacy_cp and isinstance(legacy_cp.target_roles, list) else [],
            preferred_industries=legacy_cp.target_industries if legacy_cp and isinstance(legacy_cp.target_industries, list) else [],
            preferred_locations=legacy_cp.preferred_locations if legacy_cp and isinstance(legacy_cp.preferred_locations, list) else [],
            work_modes=[legacy_cp.work_preference] if legacy_cp and legacy_cp.work_preference else [],
            employment_types=[],
            salary_preferences=legacy_cp.salary_expectations if legacy_cp and isinstance(legacy_cp.salary_expectations, dict) else {},
        )
        db.add(prefs)
        created = True

    if not progress:
        progress = OnboardingProgress(
            user_id=user.id,
            current_step=0,
            completed_steps=[],
            skipped_steps=[],
            step_drafts={},
            onboarding_status=profile.onboarding_status or "not_started",
        )
        db.add(progress)
        created = True

    if created:
        db.commit()
        db.refresh(profile)
        db.refresh(prefs)
        db.refresh(progress)

    return profile, prefs, progress


def calculate_profile_completion(
    profile: UserMasterProfile,
    educations: Sequence[UserEducation],
    skills: Sequence[UserSkill],
    experiences: Sequence[UserExperience],
    projects: Sequence[UserProject],
    certifications: Sequence[UserCertification],
    prefs: Optional[UserPreference],
) -> Dict[str, Any]:
    """
    Transparent weighted profile completion engine (total = 100%).
    Adapts Experience/Projects criteria automatically between fresher & experienced users.
    """
    sections: List[Dict[str, Any]] = []

    # 1. Personal Information (20%)
    personal_missing: List[str] = []
    if not (profile.full_name or "").strip():
        personal_missing.append("full_name")
    if not (profile.email or "").strip():
        personal_missing.append("email")
    if not (profile.country or "").strip():
        personal_missing.append("country")
    if not (profile.city or "").strip():
        personal_missing.append("city")
    personal_score = 20.0 * ((4 - len(personal_missing)) / 4.0)
    sections.append(
        {
            "key": "personal",
            "label": "Personal Information",
            "weight": 20,
            "score": round(personal_score, 1),
            "completed": len(personal_missing) == 0,
            "missing_fields": personal_missing,
            "edit_route": "/profile?section=personal",
        }
    )

    # 2. Education (15%)
    edu_ok = len(educations) > 0 or bool((profile.education_status or "").strip())
    edu_missing = [] if edu_ok else ["education_record"]
    sections.append(
        {
            "key": "education",
            "label": "Education",
            "weight": 15,
            "score": 15.0 if edu_ok else 0.0,
            "completed": edu_ok,
            "missing_fields": edu_missing,
            "edit_route": "/profile?section=education",
        }
    )

    # 3. Career Goals (15%)
    pref_roles = (prefs.preferred_roles or []) if prefs else []
    goals_ok = bool((profile.primary_career_goal or "").strip()) or len(pref_roles) > 0
    sections.append(
        {
            "key": "career_goals",
            "label": "Career Goals",
            "weight": 15,
            "score": 15.0 if goals_ok else 0.0,
            "completed": goals_ok,
            "missing_fields": [] if goals_ok else ["primary_career_goal", "preferred_roles"],
            "edit_route": "/profile?section=career",
        }
    )

    # 4. Skills (15%)
    confirmed_skills = [s for s in skills if s.confirmed]
    skills_ratio = min(1.0, len(confirmed_skills) / 3.0) if confirmed_skills else 0.0
    skills_ok = len(confirmed_skills) >= 2
    sections.append(
        {
            "key": "skills",
            "label": "Skills & Expertise",
            "weight": 15,
            "score": round(15.0 * skills_ratio, 1),
            "completed": skills_ok,
            "missing_fields": [] if skills_ok else ["skills"],
            "edit_route": "/profile?section=skills",
        }
    )

    # 5. Experience or Projects (15%) — Adaptive based on experience_level
    is_experienced = (profile.experience_level or "").lower() == "experienced"
    if is_experienced:
        exp_ok = len(experiences) > 0
        exp_missing = [] if exp_ok else ["work_experience"]
    else:
        exp_ok = len(projects) > 0 or len(experiences) > 0 or len(certifications) > 0
        exp_missing = [] if exp_ok else ["projects_or_internships"]
    sections.append(
        {
            "key": "experience",
            "label": "Experience & Projects",
            "weight": 15,
            "score": 15.0 if exp_ok else 0.0,
            "completed": exp_ok,
            "missing_fields": exp_missing,
            "edit_route": "/profile?section=experience",
        }
    )

    # 6. Job Preferences (10%)
    work_modes = (prefs.work_modes or []) if prefs else []
    emp_types = (prefs.employment_types or []) if prefs else []
    pref_locs = (prefs.preferred_locations or []) if prefs else []
    pref_ok = len(work_modes) > 0 or len(emp_types) > 0 or len(pref_locs) > 0
    sections.append(
        {
            "key": "preferences",
            "label": "Job Preferences",
            "weight": 10,
            "score": 10.0 if pref_ok else 0.0,
            "completed": pref_ok,
            "missing_fields": [] if pref_ok else ["work_modes", "preferred_locations"],
            "edit_route": "/profile?section=preferences",
        }
    )

    # 7. Career Readiness & Learning Interests (10%)
    learn_interests = (prefs.learning_interests or []) if prefs else []
    skills_dev = (prefs.skills_to_develop or []) if prefs else []
    readiness_ok = (
        bool((profile.career_readiness_level or "").strip())
        or len(learn_interests) > 0
        or len(skills_dev) > 0
    )
    sections.append(
        {
            "key": "readiness",
            "label": "Career Readiness & Learning",
            "weight": 10,
            "score": 10.0 if readiness_ok else 0.0,
            "completed": readiness_ok,
            "missing_fields": [] if readiness_ok else ["career_readiness_level", "learning_interests"],
            "edit_route": "/profile?section=learning",
        }
    )

    total_pct = round(min(100.0, sum(sec["score"] for sec in sections)), 1)
    incomplete = [sec for sec in sections if not sec["completed"]]
    return {
        "percentage": total_pct,
        "sections": sections,
        "incomplete_sections": incomplete,
        "completed_count": len(sections) - len(incomplete),
        "total_sections": len(sections),
    }


def _serialize_education(e: UserEducation) -> Dict[str, Any]:
    return {
        "id": e.id,
        "institution": e.institution,
        "degree": e.degree,
        "specialization": e.specialization,
        "education_level": e.education_level,
        "start_year": e.start_year,
        "graduation_year": e.graduation_year,
        "academic_status": e.academic_status,
        "grade": e.grade,
        "source": e.source,
        "updated_at": e.updated_at.isoformat() if e.updated_at else None,
    }


def _serialize_skill(s: UserSkill) -> Dict[str, Any]:
    return {
        "id": s.id,
        "skill_name": s.skill_name,
        "skill_category": s.skill_category,
        "proficiency_level": s.proficiency_level,
        "years_of_experience": s.years_of_experience,
        "verification_status": s.verification_status,
        "confirmed": s.confirmed,
        "updated_at": s.updated_at.isoformat() if s.updated_at else None,
    }


def _serialize_experience(ex: UserExperience) -> Dict[str, Any]:
    return {
        "id": ex.id,
        "company_name": ex.company_name,
        "job_title": ex.job_title,
        "employment_type": ex.employment_type,
        "location": ex.location,
        "start_date": ex.start_date,
        "end_date": ex.end_date,
        "currently_working": ex.currently_working,
        "responsibilities": ex.responsibilities,
        "achievements": ex.achievements,
        "is_fresher_record": ex.is_fresher_record,
        "updated_at": ex.updated_at.isoformat() if ex.updated_at else None,
    }


def _serialize_project(p: UserProject) -> Dict[str, Any]:
    return {
        "id": p.id,
        "project_name": p.project_name,
        "description": p.description,
        "technologies": p.technologies or [],
        "project_url": p.project_url,
        "repository_url": p.repository_url,
        "start_date": p.start_date,
        "end_date": p.end_date,
        "project_type": p.project_type,
        "updated_at": p.updated_at.isoformat() if p.updated_at else None,
    }


def _serialize_certification(c: UserCertification) -> Dict[str, Any]:
    return {
        "id": c.id,
        "certification_name": c.certification_name,
        "issuing_organization": c.issuing_organization,
        "issue_date": c.issue_date,
        "expiry_date": c.expiry_date,
        "credential_url": c.credential_url,
        "verification_status": c.verification_status,
        "updated_at": c.updated_at.isoformat() if c.updated_at else None,
    }


def sync_to_career_profile(db: Session, user: User) -> None:
    """
    Atomically synchronizes Master User Profile changes into the legacy canonical
    CareerProfile & User tables so all modules stay 100% consistent.
    Never modifies individual Resume / ResumeVersion documents.
    """
    profile, prefs, _ = get_or_create_master_records(db, user)
    educations = db.query(UserEducation).filter(UserEducation.user_id == user.id).all()
    skills = db.query(UserSkill).filter(UserSkill.user_id == user.id, UserSkill.confirmed == True).all()
    experiences = db.query(UserExperience).filter(UserExperience.user_id == user.id).all()
    projects = db.query(UserProject).filter(UserProject.user_id == user.id).all()
    certifications = db.query(UserCertification).filter(UserCertification.user_id == user.id).all()

    completion = calculate_profile_completion(
        profile, educations, skills, experiences, projects, certifications, prefs
    )
    profile.profile_completion_percentage = completion["percentage"]
    profile.last_synced_at = datetime.utcnow()

    if profile.full_name and profile.full_name != user.name:
        user.name = profile.full_name

    cp = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
    if not cp:
        cp = CareerProfile(user_id=user.id, resume_id=prefs.uploaded_resume_id or 0)
        db.add(cp)
    elif getattr(cp, "resume_id", None) is None:
        cp.resume_id = prefs.uploaded_resume_id or 0

    preferred_roles = prefs.preferred_roles or []
    secondary_roles = prefs.secondary_roles or []
    all_roles = [r for r in [*preferred_roles, *secondary_roles] if r]
    if profile.primary_career_goal and profile.primary_career_goal not in all_roles:
        all_roles.insert(0, profile.primary_career_goal)

    cp.candidate_name = profile.full_name or user.name
    if all_roles:
        cp.target_role = all_roles[0]
        cp.target_roles = all_roles
    cp.career_level = prefs.career_level or (
        "Experienced" if profile.experience_level == "experienced" else "Fresher"
    )
    if prefs.preferred_industries:
        cp.target_industries = prefs.preferred_industries
        cp.industry = prefs.preferred_industries[0]
    if profile.city or profile.country:
        cp.location = ", ".join([p for p in [profile.city, profile.country] if p])
    cp.preferred_locations = prefs.preferred_locations or []
    if prefs.work_modes:
        cp.work_preference = prefs.work_modes[0]
    cp.linkedin_url = profile.linkedin_url
    cp.github_url = profile.github_url
    cp.portfolio_url = profile.portfolio_url
    cp.headline = profile.headline
    cp.bio = profile.professional_summary

    cp.education_details = [
        {
            "institution": e.institution,
            "degree": e.degree,
            "field": e.specialization or "",
            "year": e.graduation_year or "",
            "gpa": e.grade or "",
            "status": e.academic_status or "",
        }
        for e in educations
    ]
    if educations:
        cp.degree_discipline = educations[0].specialization or educations[0].degree

    skill_names = [s.skill_name for s in skills]
    cp.core_skills = skill_names
    categories: Dict[str, List[str]] = {}
    for s in skills:
        cat = s.skill_category or "technical"
        categories.setdefault(cat, []).append(s.skill_name)
    cp.skill_categories = categories

    cp.experience_entries = [
        {
            "title": ex.job_title,
            "company": ex.company_name,
            "type": ex.employment_type,
            "duration": f"{ex.start_date or ''} - {'Present' if ex.currently_working else (ex.end_date or '')}".strip(" -"),
            "bullets": [b.strip() for b in (ex.responsibilities or "").splitlines() if b.strip()],
        }
        for ex in experiences
    ]
    if experiences and (not cp.current_role):
        cp.current_role = experiences[0].job_title

    cp.project_entries = [
        {
            "title": p.project_name,
            "description": p.description or "",
            "technologies": p.technologies or [],
            "url": p.project_url or p.repository_url or "",
        }
        for p in projects
    ]
    cp.certifications = [
        {
            "name": c.certification_name,
            "issuer": c.issuing_organization or "",
            "year": c.issue_date or "",
        }
        for c in certifications
    ]
    cp.career_goals = {
        "short_term": prefs.short_term_goal or "",
        "long_term": prefs.long_term_goal or "",
        "primary_goal": profile.primary_career_goal or "",
    }
    cp.salary_expectations = prefs.salary_preferences or {}
    cp.updated_at = datetime.utcnow()


def get_full_profile_bundle(db: Session, user: User) -> Dict[str, Any]:
    profile, prefs, progress = get_or_create_master_records(db, user)
    educations = (
        db.query(UserEducation)
        .filter(UserEducation.user_id == user.id)
        .order_by(UserEducation.id.asc())
        .all()
    )
    skills = (
        db.query(UserSkill)
        .filter(UserSkill.user_id == user.id)
        .order_by(UserSkill.id.asc())
        .all()
    )
    experiences = (
        db.query(UserExperience)
        .filter(UserExperience.user_id == user.id)
        .order_by(UserExperience.id.desc())
        .all()
    )
    projects = (
        db.query(UserProject)
        .filter(UserProject.user_id == user.id)
        .order_by(UserProject.id.desc())
        .all()
    )
    certifications = (
        db.query(UserCertification)
        .filter(UserCertification.user_id == user.id)
        .order_by(UserCertification.id.desc())
        .all()
    )

    completion = calculate_profile_completion(
        profile, educations, skills, experiences, projects, certifications, prefs
    )
    if abs((profile.profile_completion_percentage or 0.0) - completion["percentage"]) > 0.05:
        profile.profile_completion_percentage = completion["percentage"]
        db.commit()

    return {
        "personal": {
            "user_id": user.id,
            "full_name": profile.full_name or user.name or "",
            "email": profile.email or user.email,
            "phone": profile.phone or "",
            "country": profile.country or "",
            "city": profile.city or "",
            "profile_photo_url": profile.profile_photo_url or "",
            "linkedin_url": profile.linkedin_url or "",
            "github_url": profile.github_url or "",
            "portfolio_url": profile.portfolio_url or "",
            "website_url": profile.website_url or "",
            "headline": profile.headline or "",
            "professional_summary": profile.professional_summary or "",
            "education_status": profile.education_status or "",
            "experience_level": profile.experience_level or "",
            "primary_career_goal": profile.primary_career_goal or "",
            "career_readiness_level": profile.career_readiness_level or "",
            "languages": profile.languages or [],
            "achievements": profile.achievements or [],
            "field_metadata": profile.field_metadata or {},
            "version": profile.version,
            "updated_at": profile.updated_at.isoformat() if profile.updated_at else None,
        },
        "education": [_serialize_education(e) for e in educations],
        "skills": [_serialize_skill(s) for s in skills],
        "experience": [_serialize_experience(ex) for ex in experiences],
        "projects": [_serialize_project(p) for p in projects],
        "certifications": [_serialize_certification(c) for c in certifications],
        "languages": profile.languages or [],
        "achievements": profile.achievements or [],
        "field_metadata": profile.field_metadata or {},
        "preferences": {
            "preferred_roles": prefs.preferred_roles or [],
            "secondary_roles": prefs.secondary_roles or [],
            "preferred_industries": prefs.preferred_industries or [],
            "target_companies": prefs.target_companies or [],
            "preferred_locations": prefs.preferred_locations or [],
            "work_modes": prefs.work_modes or [],
            "employment_types": prefs.employment_types or [],
            "salary_preferences": prefs.salary_preferences or {},
            "availability": prefs.availability or "",
            "relocation_preference": bool(prefs.relocation_preference),
            "career_level": prefs.career_level or "",
            "short_term_goal": prefs.short_term_goal or "",
            "long_term_goal": prefs.long_term_goal or "",
            "skills_to_develop": prefs.skills_to_develop or [],
            "learning_interests": prefs.learning_interests or [],
            "learning_formats": prefs.learning_formats or [],
            "interview_goals": prefs.interview_goals or [],
            "assistance_areas": prefs.assistance_areas or [],
            "career_challenges": prefs.career_challenges or "",
            "uploaded_resume_id": prefs.uploaded_resume_id,
            "privacy_settings": prefs.privacy_settings
            or {"public_profile": False, "share_with_recruiters": False, "allow_ai_personalization": True},
        },
        "onboarding": {
            "onboarding_status": progress.onboarding_status,
            "current_step": progress.current_step,
            "completed_steps": progress.completed_steps or [],
            "skipped_steps": progress.skipped_steps or [],
            "step_drafts": progress.step_drafts or {},
            "onboarding_completed_at": (
                profile.onboarding_completed_at.isoformat()
                if profile.onboarding_completed_at
                else None
            ),
            "last_saved_at": progress.last_saved_at.isoformat() if progress.last_saved_at else None,
        },
        "completion": completion,
    }


def get_feature_projection(db: Session, user: User, scope: str) -> Dict[str, Any]:
    """
    Lightweight feature-specific projection ensuring each module fetches only
    relevant master profile fields without duplicating or leaking unnecessary PII.
    """
    bundle = get_full_profile_bundle(db, user)
    p = bundle["personal"]
    prefs = bundle["preferences"]

    if scope in ("resume_builder", "templates"):
        return {
            "identity": {
                "full_name": p["full_name"],
                "email": p["email"],
                "phone": p["phone"],
                "location": ", ".join([x for x in [p["city"], p["country"]] if x]),
                "linkedin_url": p["linkedin_url"],
                "github_url": p["github_url"],
                "portfolio_url": p["portfolio_url"],
                "website_url": p["website_url"],
                "headline": p["headline"],
                "professional_summary": p["professional_summary"],
            },
            "education": bundle["education"],
            "skills": [s["skill_name"] for s in bundle["skills"] if s["confirmed"]],
            "experience": bundle["experience"],
            "projects": bundle["projects"],
            "certifications": bundle["certifications"],
            "languages": bundle.get("languages", []),
            "achievements": bundle.get("achievements", []),
            "completion": bundle["completion"],
        }

    if scope == "jobs":
        return {
            "target_roles": prefs["preferred_roles"] + prefs["secondary_roles"],
            "preferred_industries": prefs["preferred_industries"],
            "preferred_locations": prefs["preferred_locations"],
            "work_modes": prefs["work_modes"],
            "employment_types": prefs["employment_types"],
            "salary_preferences": prefs["salary_preferences"],
            "relocation_preference": prefs["relocation_preference"],
            "experience_level": p["experience_level"] or prefs["career_level"],
            "skills": [s["skill_name"] for s in bundle["skills"] if s["confirmed"]],
        }

    if scope == "interview":
        return {
            "target_role": p["primary_career_goal"]
            or (prefs["preferred_roles"][0] if prefs["preferred_roles"] else ""),
            "target_roles": prefs["preferred_roles"],
            "career_level": prefs["career_level"] or p["experience_level"],
            "skills": [s["skill_name"] for s in bundle["skills"] if s["confirmed"]],
            "education": bundle["education"],
            "experience": bundle["experience"],
            "projects": bundle["projects"],
            "interview_goals": prefs["interview_goals"],
        }

    if scope == "learning":
        return {
            "primary_career_goal": p["primary_career_goal"],
            "experience_level": p["experience_level"],
            "existing_skills": [s["skill_name"] for s in bundle["skills"] if s["confirmed"]],
            "skills_to_develop": prefs["skills_to_develop"],
            "learning_interests": prefs["learning_interests"],
            "learning_formats": prefs["learning_formats"],
            "career_readiness_level": p["career_readiness_level"],
        }

    if scope in ("career", "ats_analyzer"):
        return {
            "full_name": p["full_name"],
            "experience_level": p["experience_level"],
            "education_status": p["education_status"],
            "primary_career_goal": p["primary_career_goal"],
            "target_roles": prefs["preferred_roles"],
            "short_term_goal": prefs["short_term_goal"],
            "long_term_goal": prefs["long_term_goal"],
            "education": bundle["education"],
            "skills": bundle["skills"],
            "experience": bundle["experience"],
            "projects": bundle["projects"],
            "completion": bundle["completion"],
        }

    if scope == "copilot":
        # Grounded, token-bounded AI context without raw phone/sensitive PII
        return {
            "candidate_name": p["full_name"],
            "experience_level": p["experience_level"],
            "education_status": p["education_status"],
            "primary_career_goal": p["primary_career_goal"],
            "target_roles": prefs["preferred_roles"][:4],
            "top_skills": [s["skill_name"] for s in bundle["skills"] if s["confirmed"]][:14],
            "skills_to_develop": prefs["skills_to_develop"][:8],
            "work_modes": prefs["work_modes"],
            "preferred_locations": prefs["preferred_locations"][:4],
            "education_summary": [
                f"{e['degree']} in {e['specialization'] or 'General'} ({e['institution']})"
                for e in bundle["education"][:2]
            ],
            "experience_count": len(bundle["experience"]),
            "project_count": len(bundle["projects"]),
            "profile_completion_percentage": bundle["completion"]["percentage"],
        }

    return bundle


def update_personal_info(db: Session, user: User, payload: Dict[str, Any]) -> Dict[str, Any]:
    profile, _, _ = get_or_create_master_records(db, user)
    expected_version = payload.get("expected_version")
    if expected_version is not None and int(expected_version) != int(profile.version):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Profile was updated from another session. Refresh to load the latest changes.",
        )

    changed: List[str] = []
    str_fields = {
        "full_name": 200,
        "phone": 40,
        "country": 120,
        "city": 120,
        "headline": 300,
        "professional_summary": 2500,
        "education_status": 60,
        "experience_level": 40,
        "primary_career_goal": 200,
        "career_readiness_level": 60,
    }
    for key, max_len in str_fields.items():
        if key in payload:
            setattr(profile, key, sanitize_str(payload[key], max_len=max_len))
            changed.append(key)

    if "email" in payload and payload["email"] is not None:
        profile.email = sanitize_email(payload["email"])
        changed.append("email")

    for url_key in URL_FIELDS:
        if url_key in payload:
            setattr(profile, url_key, sanitize_url(payload[url_key]))
            changed.append(url_key)

    source_tag = sanitize_str(payload.get("source"), 32) or "manual"
    if isinstance(payload.get("languages"), list):
        cleaned_langs: List[Dict[str, Any]] = []
        seen_langs = set()
        now_iso = datetime.utcnow().isoformat()
        for item in payload["languages"]:
            if isinstance(item, str):
                lname = sanitize_str(item, 80)
                prof = "Conversational"
            elif isinstance(item, dict):
                lname = sanitize_str(item.get("language") or item.get("name"), 80)
                prof = sanitize_str(item.get("proficiency") or item.get("level"), 60) or "Conversational"
            else:
                continue
            if lname and lname.lower() not in seen_langs:
                seen_langs.add(lname.lower())
                cleaned_langs.append({
                    "language": lname,
                    "proficiency": prof,
                    "source": source_tag,
                    "updated_at": now_iso,
                })
        profile.languages = cleaned_langs[:25]
        changed.append("languages")

    if isinstance(payload.get("achievements"), list):
        cleaned_ach: List[Dict[str, Any]] = []
        seen_ach = set()
        now_iso = datetime.utcnow().isoformat()
        for item in payload["achievements"]:
            if isinstance(item, str):
                title = sanitize_str(item, 240)
                desc = ""
                dt = ""
            elif isinstance(item, dict):
                title = sanitize_str(item.get("title") or item.get("name"), 240)
                desc = sanitize_str(item.get("description"), 600) or ""
                dt = sanitize_str(item.get("date"), 40) or ""
            else:
                continue
            if title and title.lower() not in seen_ach:
                seen_ach.add(title.lower())
                cleaned_ach.append({
                    "title": title,
                    "description": desc,
                    "date": dt,
                    "source": source_tag,
                    "updated_at": now_iso,
                })
        profile.achievements = cleaned_ach[:40]
        changed.append("achievements")

    _record_field_provenance(profile, changed, source_tag)
    profile.version += 1
    profile.updated_at = datetime.utcnow()
    _log_change(db, user.id, "personal", "update", changed)
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def update_preferences(db: Session, user: User, payload: Dict[str, Any]) -> Dict[str, Any]:
    profile, prefs, _ = get_or_create_master_records(db, user)
    changed: List[str] = []

    list_fields = (
        "preferred_roles",
        "secondary_roles",
        "preferred_industries",
        "target_companies",
        "preferred_locations",
        "work_modes",
        "employment_types",
        "skills_to_develop",
        "learning_interests",
        "learning_formats",
        "interview_goals",
        "assistance_areas",
    )
    for key in list_fields:
        if key in payload and isinstance(payload[key], list):
            cleaned = [sanitize_str(x, 120) for x in payload[key]]
            setattr(prefs, key, [x for x in cleaned if x][:30])
            changed.append(key)

    if "primary_career_goal" in payload:
        profile.primary_career_goal = sanitize_str(payload["primary_career_goal"], 200)
        changed.append("primary_career_goal")
    if "career_readiness_level" in payload:
        profile.career_readiness_level = sanitize_str(payload["career_readiness_level"], 60)
        changed.append("career_readiness_level")
    if "career_level" in payload:
        prefs.career_level = sanitize_str(payload["career_level"], 60)
        changed.append("career_level")
    if "short_term_goal" in payload:
        prefs.short_term_goal = sanitize_str(payload["short_term_goal"], 1000)
        changed.append("short_term_goal")
    if "long_term_goal" in payload:
        prefs.long_term_goal = sanitize_str(payload["long_term_goal"], 1000)
        changed.append("long_term_goal")
    if "availability" in payload:
        prefs.availability = sanitize_str(payload["availability"], 80)
        changed.append("availability")
    if "career_challenges" in payload:
        prefs.career_challenges = sanitize_str(payload["career_challenges"], 1500)
        changed.append("career_challenges")
    if "relocation_preference" in payload:
        prefs.relocation_preference = bool(payload["relocation_preference"])
        changed.append("relocation_preference")
    if "salary_preferences" in payload and isinstance(payload["salary_preferences"], dict):
        prefs.salary_preferences = payload["salary_preferences"]
        changed.append("salary_preferences")
    if "privacy_settings" in payload and isinstance(payload["privacy_settings"], dict):
        current_priv = dict(prefs.privacy_settings or {})
        for k in ("public_profile", "share_with_recruiters", "allow_ai_personalization"):
            if k in payload["privacy_settings"]:
                current_priv[k] = bool(payload["privacy_settings"][k])
        prefs.privacy_settings = current_priv
        changed.append("privacy_settings")
    if "uploaded_resume_id" in payload and payload["uploaded_resume_id"] is not None:
        prefs.uploaded_resume_id = int(payload["uploaded_resume_id"])
        changed.append("uploaded_resume_id")

    prefs.updated_at = datetime.utcnow()
    profile.version += 1
    _log_change(db, user.id, "preferences", "update", changed)
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def _ensure_owned(row: Any, entity_name: str):
    if not row:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"{entity_name} record not found for authenticated user.",
        )
    return row


def upsert_education(db: Session, user: User, payload: Dict[str, Any], item_id: Optional[int] = None):
    get_or_create_master_records(db, user)
    institution = sanitize_str(payload.get("institution"), 255)
    degree = sanitize_str(payload.get("degree"), 180)
    if not institution or not degree:
        raise HTTPException(status_code=422, detail="Institution and degree are required.")

    if item_id is not None:
        row = _ensure_owned(
            db.query(UserEducation).filter(UserEducation.id == item_id, UserEducation.user_id == user.id).first(),
            "Education",
        )
    else:
        row = UserEducation(user_id=user.id)
        db.add(row)

    row.institution = institution
    row.degree = degree
    row.specialization = sanitize_str(payload.get("specialization"), 180)
    row.education_level = sanitize_str(payload.get("education_level"), 80)
    row.start_year = sanitize_str(payload.get("start_year"), 20)
    row.graduation_year = sanitize_str(payload.get("graduation_year"), 20)
    row.academic_status = sanitize_str(payload.get("academic_status"), 60)
    row.grade = sanitize_str(payload.get("grade"), 40)
    row.source = sanitize_str(payload.get("source"), 32) or "user"
    row.updated_at = datetime.utcnow()
    _log_change(db, user.id, "education", "update" if item_id else "create", ["education"])
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def delete_education(db: Session, user: User, item_id: int):
    row = _ensure_owned(
        db.query(UserEducation).filter(UserEducation.id == item_id, UserEducation.user_id == user.id).first(),
        "Education",
    )
    db.delete(row)
    _log_change(db, user.id, "education", "delete", [str(item_id)])
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def upsert_skill(db: Session, user: User, payload: Dict[str, Any], item_id: Optional[int] = None):
    get_or_create_master_records(db, user)
    skill_name = sanitize_str(payload.get("skill_name"), 140)
    if not skill_name:
        raise HTTPException(status_code=422, detail="skill_name is required.")

    if item_id is not None:
        row = _ensure_owned(
            db.query(UserSkill).filter(UserSkill.id == item_id, UserSkill.user_id == user.id).first(),
            "Skill",
        )
    else:
        existing = (
            db.query(UserSkill)
            .filter(UserSkill.user_id == user.id, UserSkill.skill_name.ilike(skill_name))
            .first()
        )
        row = existing or UserSkill(user_id=user.id)
        if not existing:
            db.add(row)

    row.skill_name = skill_name
    row.skill_category = sanitize_str(payload.get("skill_category"), 60) or "technical"
    row.proficiency_level = sanitize_str(payload.get("proficiency_level"), 40) or "intermediate"
    yoe = payload.get("years_of_experience")
    row.years_of_experience = float(yoe) if yoe is not None and yoe != "" else None
    row.verification_status = sanitize_str(payload.get("verification_status"), 32) or "self_reported"
    row.confirmed = bool(payload.get("confirmed", True))
    row.updated_at = datetime.utcnow()
    _log_change(db, user.id, "skills", "upsert", [skill_name])
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def delete_skill(db: Session, user: User, item_id: int):
    row = _ensure_owned(
        db.query(UserSkill).filter(UserSkill.id == item_id, UserSkill.user_id == user.id).first(),
        "Skill",
    )
    db.delete(row)
    _log_change(db, user.id, "skills", "delete", [str(item_id)])
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def upsert_experience(db: Session, user: User, payload: Dict[str, Any], item_id: Optional[int] = None):
    get_or_create_master_records(db, user)
    company_name = sanitize_str(payload.get("company_name"), 220)
    job_title = sanitize_str(payload.get("job_title"), 200)
    if not company_name or not job_title:
        raise HTTPException(status_code=422, detail="Company name and job title are required.")

    if item_id is not None:
        row = _ensure_owned(
            db.query(UserExperience).filter(UserExperience.id == item_id, UserExperience.user_id == user.id).first(),
            "Experience",
        )
    else:
        row = UserExperience(user_id=user.id)
        db.add(row)

    row.company_name = company_name
    row.job_title = job_title
    row.employment_type = sanitize_str(payload.get("employment_type"), 60) or "full_time"
    row.location = sanitize_str(payload.get("location"), 160)
    row.start_date = sanitize_str(payload.get("start_date"), 40)
    row.end_date = sanitize_str(payload.get("end_date"), 40)
    row.currently_working = bool(payload.get("currently_working", False))
    row.responsibilities = sanitize_str(payload.get("responsibilities"), 4000)
    row.achievements = sanitize_str(payload.get("achievements"), 3000)
    row.is_fresher_record = bool(payload.get("is_fresher_record", row.employment_type == "internship"))
    row.updated_at = datetime.utcnow()
    _log_change(db, user.id, "experience", "update" if item_id else "create", [job_title])
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def delete_experience(db: Session, user: User, item_id: int):
    row = _ensure_owned(
        db.query(UserExperience).filter(UserExperience.id == item_id, UserExperience.user_id == user.id).first(),
        "Experience",
    )
    db.delete(row)
    _log_change(db, user.id, "experience", "delete", [str(item_id)])
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def upsert_project(db: Session, user: User, payload: Dict[str, Any], item_id: Optional[int] = None):
    get_or_create_master_records(db, user)
    project_name = sanitize_str(payload.get("project_name"), 220)
    if not project_name:
        raise HTTPException(status_code=422, detail="project_name is required.")

    if item_id is not None:
        row = _ensure_owned(
            db.query(UserProject).filter(UserProject.id == item_id, UserProject.user_id == user.id).first(),
            "Project",
        )
    else:
        row = UserProject(user_id=user.id)
        db.add(row)

    row.project_name = project_name
    row.description = sanitize_str(payload.get("description"), 2500)
    tech = payload.get("technologies") or []
    if isinstance(tech, str):
        tech = [x.strip() for x in tech.split(",") if x.strip()]
    row.technologies = [sanitize_str(t, 80) for t in tech if sanitize_str(t, 80)][:25]
    row.project_url = sanitize_url(payload.get("project_url"))
    row.repository_url = sanitize_url(payload.get("repository_url"))
    row.start_date = sanitize_str(payload.get("start_date"), 40)
    row.end_date = sanitize_str(payload.get("end_date"), 40)
    row.project_type = sanitize_str(payload.get("project_type"), 50) or "personal"
    row.updated_at = datetime.utcnow()
    _log_change(db, user.id, "projects", "update" if item_id else "create", [project_name])
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def delete_project(db: Session, user: User, item_id: int):
    row = _ensure_owned(
        db.query(UserProject).filter(UserProject.id == item_id, UserProject.user_id == user.id).first(),
        "Project",
    )
    db.delete(row)
    _log_change(db, user.id, "projects", "delete", [str(item_id)])
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def upsert_certification(db: Session, user: User, payload: Dict[str, Any], item_id: Optional[int] = None):
    get_or_create_master_records(db, user)
    cert_name = sanitize_str(payload.get("certification_name"), 220)
    if not cert_name:
        raise HTTPException(status_code=422, detail="certification_name is required.")

    if item_id is not None:
        row = _ensure_owned(
            db.query(UserCertification)
            .filter(UserCertification.id == item_id, UserCertification.user_id == user.id)
            .first(),
            "Certification",
        )
    else:
        row = UserCertification(user_id=user.id)
        db.add(row)

    row.certification_name = cert_name
    row.issuing_organization = sanitize_str(payload.get("issuing_organization"), 200)
    row.issue_date = sanitize_str(payload.get("issue_date"), 40)
    row.expiry_date = sanitize_str(payload.get("expiry_date"), 40)
    row.credential_url = sanitize_url(payload.get("credential_url"))
    row.verification_status = sanitize_str(payload.get("verification_status"), 32) or "self_reported"
    row.updated_at = datetime.utcnow()
    _log_change(db, user.id, "certifications", "update" if item_id else "create", [cert_name])
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def delete_certification(db: Session, user: User, item_id: int):
    row = _ensure_owned(
        db.query(UserCertification)
        .filter(UserCertification.id == item_id, UserCertification.user_id == user.id)
        .first(),
        "Certification",
    )
    db.delete(row)
    _log_change(db, user.id, "certifications", "delete", [str(item_id)])
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def save_onboarding_step(
    db: Session,
    user: User,
    step: int,
    data: Dict[str, Any],
    mark_completed: bool = True,
    skipped: bool = False,
) -> Dict[str, Any]:
    """
    Transactionally saves an onboarding step draft and commits normalized relational
    profile records for that step so browser refreshes/closes preserve state.
    """
    profile, prefs, progress = get_or_create_master_records(db, user)

    drafts = dict(progress.step_drafts or {})
    drafts[str(step)] = data
    progress.step_drafts = drafts
    progress.current_step = max(0, min(9, int(step)))

    if skipped:
        skipped_list = list(progress.skipped_steps or [])
        if step not in skipped_list:
            skipped_list.append(step)
        progress.skipped_steps = sorted(skipped_list)
    elif mark_completed:
        comp_list = list(progress.completed_steps or [])
        if step not in comp_list:
            comp_list.append(step)
        progress.completed_steps = sorted(comp_list)

    if profile.onboarding_status == "not_started":
        profile.onboarding_status = "in_progress"
    progress.onboarding_status = profile.onboarding_status
    progress.last_saved_at = datetime.utcnow()

    # Persist relational entities per step cleanly (skipping persistence only when step was skipped with empty values)
    if step == 1 and not skipped:
        # Personal Information
        if mark_completed:
            missing = [
                f for f in ("full_name", "email", "country", "city")
                if not sanitize_str(data.get(f))
            ]
            if missing:
                raise HTTPException(
                    status_code=422,
                    detail=f"Required personal fields missing: {', '.join(missing)}",
                )
        if "full_name" in data:
            profile.full_name = sanitize_str(data.get("full_name"), 200)
        if "email" in data and data.get("email"):
            profile.email = sanitize_email(data.get("email"))
        if "country" in data:
            profile.country = sanitize_str(data.get("country"), 120)
        if "city" in data:
            profile.city = sanitize_str(data.get("city"), 120)
        if "phone" in data:
            profile.phone = sanitize_str(data.get("phone"), 40)
        if "profile_photo_url" in data:
            profile.profile_photo_url = sanitize_url(data.get("profile_photo_url"))
        for url_field in ("linkedin_url", "github_url", "portfolio_url", "website_url"):
            if url_field in data:
                setattr(profile, url_field, sanitize_url(data.get(url_field)))

    elif step == 2 and not skipped:
        # Education (supports multiple entries)
        if "education_status" in data:
            profile.education_status = sanitize_str(data.get("education_status"), 60)
        entries = data.get("records") or data.get("education")
        if isinstance(entries, list):
            valid_entries = [
                e for e in entries
                if isinstance(e, dict)
                and sanitize_str(e.get("institution"))
                and sanitize_str(e.get("degree"))
            ]
            if valid_entries:
                db.query(UserEducation).filter(UserEducation.user_id == user.id).delete()
                for e in valid_entries:
                    db.add(
                        UserEducation(
                            user_id=user.id,
                            institution=sanitize_str(e.get("institution"), 255) or "",
                            degree=sanitize_str(e.get("degree"), 180) or "",
                            specialization=sanitize_str(e.get("specialization"), 180),
                            education_level=sanitize_str(e.get("education_level"), 80),
                            start_year=sanitize_str(e.get("start_year"), 20),
                            graduation_year=sanitize_str(e.get("graduation_year"), 20),
                            academic_status=sanitize_str(e.get("academic_status"), 60),
                            grade=sanitize_str(e.get("grade"), 40),
                            source="user",
                        )
                    )

    elif step == 3 and not skipped:
        # Career Goals
        if "primary_career_goal" in data:
            profile.primary_career_goal = sanitize_str(data.get("primary_career_goal"), 200)
        if isinstance(data.get("preferred_roles"), list):
            prefs.preferred_roles = [
                sanitize_str(x, 120) for x in data["preferred_roles"] if sanitize_str(x, 120)
            ][:20]
        if isinstance(data.get("secondary_roles"), list):
            prefs.secondary_roles = [
                sanitize_str(x, 120) for x in data["secondary_roles"] if sanitize_str(x, 120)
            ][:20]
        if isinstance(data.get("preferred_industries"), list):
            prefs.preferred_industries = [
                sanitize_str(x, 120) for x in data["preferred_industries"] if sanitize_str(x, 120)
            ][:20]
        if "career_level" in data:
            prefs.career_level = sanitize_str(data.get("career_level"), 60)
        if isinstance(data.get("target_companies"), list):
            prefs.target_companies = [
                sanitize_str(x, 120) for x in data["target_companies"] if sanitize_str(x, 120)
            ][:20]
        if "short_term_goal" in data:
            prefs.short_term_goal = sanitize_str(data.get("short_term_goal"), 1000)
        if "long_term_goal" in data:
            prefs.long_term_goal = sanitize_str(data.get("long_term_goal"), 1000)

    elif step == 4 and not skipped:
        # Skills & Expertise (structured rows)
        skill_list = data.get("skills")
        if isinstance(skill_list, list):
            valid_skills = [
                s for s in skill_list
                if isinstance(s, dict) and sanitize_str(s.get("skill_name"))
            ]
            db.query(UserSkill).filter(UserSkill.user_id == user.id).delete()
            seen = set()
            for s in valid_skills:
                sname = sanitize_str(s.get("skill_name"), 140)
                if not sname or sname.lower() in seen:
                    continue
                seen.add(sname.lower())
                db.add(
                    UserSkill(
                        user_id=user.id,
                        skill_name=sname,
                        skill_category=sanitize_str(s.get("skill_category"), 60) or "technical",
                        proficiency_level=sanitize_str(s.get("proficiency_level"), 40) or "intermediate",
                        verification_status="self_reported",
                        confirmed=True,
                    )
                )

    elif step == 5 and not skipped:
        # Experience & Background (fresher vs experienced)
        if "experience_level" in data:
            profile.experience_level = sanitize_str(data.get("experience_level"), 40)

        exps = data.get("experiences")
        if isinstance(exps, list):
            db.query(UserExperience).filter(UserExperience.user_id == user.id).delete()
            for ex in exps:
                if isinstance(ex, dict) and sanitize_str(ex.get("company_name")) and sanitize_str(ex.get("job_title")):
                    db.add(
                        UserExperience(
                            user_id=user.id,
                            company_name=sanitize_str(ex.get("company_name"), 220) or "",
                            job_title=sanitize_str(ex.get("job_title"), 200) or "",
                            employment_type=sanitize_str(ex.get("employment_type"), 60) or "full_time",
                            location=sanitize_str(ex.get("location"), 160),
                            start_date=sanitize_str(ex.get("start_date"), 40),
                            end_date=sanitize_str(ex.get("end_date"), 40),
                            currently_working=bool(ex.get("currently_working", False)),
                            responsibilities=sanitize_str(ex.get("responsibilities"), 4000),
                            achievements=sanitize_str(ex.get("achievements"), 3000),
                            is_fresher_record=profile.experience_level == "fresher",
                        )
                    )

        projs = data.get("projects")
        if isinstance(projs, list):
            db.query(UserProject).filter(UserProject.user_id == user.id).delete()
            for pr in projs:
                if isinstance(pr, dict) and sanitize_str(pr.get("project_name")):
                    tech = pr.get("technologies") or []
                    if isinstance(tech, str):
                        tech = [x.strip() for x in tech.split(",") if x.strip()]
                    db.add(
                        UserProject(
                            user_id=user.id,
                            project_name=sanitize_str(pr.get("project_name"), 220) or "",
                            description=sanitize_str(pr.get("description"), 2500),
                            technologies=[sanitize_str(t, 80) for t in tech if sanitize_str(t, 80)][:25],
                            project_url=sanitize_url(pr.get("project_url")),
                            repository_url=sanitize_url(pr.get("repository_url")),
                            project_type=sanitize_str(pr.get("project_type"), 50) or "personal",
                        )
                    )

        certs = data.get("certifications")
        if isinstance(certs, list):
            db.query(UserCertification).filter(UserCertification.user_id == user.id).delete()
            for ct in certs:
                if isinstance(ct, dict) and sanitize_str(ct.get("certification_name")):
                    db.add(
                        UserCertification(
                            user_id=user.id,
                            certification_name=sanitize_str(ct.get("certification_name"), 220) or "",
                            issuing_organization=sanitize_str(ct.get("issuing_organization"), 200),
                            issue_date=sanitize_str(ct.get("issue_date"), 40),
                            credential_url=sanitize_url(ct.get("credential_url")),
                        )
                    )

    elif step == 6 and not skipped:
        # Career & Job Preferences
        for key in ("preferred_roles", "preferred_industries", "preferred_locations", "work_modes", "employment_types"):
            if isinstance(data.get(key), list):
                setattr(prefs, key, [sanitize_str(x, 120) for x in data[key] if sanitize_str(x, 120)][:25])
        if isinstance(data.get("salary_preferences"), dict):
            prefs.salary_preferences = data["salary_preferences"]
        if "availability" in data:
            prefs.availability = sanitize_str(data.get("availability"), 80)
        if "relocation_preference" in data:
            prefs.relocation_preference = bool(data.get("relocation_preference"))

    elif step == 7 and not skipped:
        # Career Readiness & Learning Interests
        if "career_readiness_level" in data:
            profile.career_readiness_level = sanitize_str(data.get("career_readiness_level"), 60)
        for key in ("skills_to_develop", "learning_interests", "learning_formats", "interview_goals", "assistance_areas"):
            if isinstance(data.get(key), list):
                setattr(prefs, key, [sanitize_str(x, 120) for x in data[key] if sanitize_str(x, 120)][:25])
        if "career_challenges" in data:
            prefs.career_challenges = sanitize_str(data.get("career_challenges"), 1500)
        if data.get("uploaded_resume_id") is not None:
            prefs.uploaded_resume_id = int(data["uploaded_resume_id"])

    profile.version += 1
    db.flush()
    sync_to_career_profile(db, user)
    _log_change(db, user.id, f"onboarding_step_{step}", "skip" if skipped else "save", list(data.keys()))
    db.commit()
    return get_full_profile_bundle(db, user)


def complete_onboarding(db: Session, user: User) -> Dict[str, Any]:
    """Marks onboarding completed only if essential Step 1 personal fields exist."""
    profile, prefs, progress = get_or_create_master_records(db, user)
    missing_required = [
        f for f in ("full_name", "email", "country", "city")
        if not sanitize_str(getattr(profile, f, None))
    ]
    if missing_required:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Cannot complete onboarding before required personal fields are saved: {', '.join(missing_required)}",
        )

    profile.onboarding_status = "completed"
    profile.onboarding_completed_at = datetime.utcnow()
    progress.onboarding_status = "completed"
    progress.current_step = 9
    progress.last_saved_at = datetime.utcnow()
    _log_change(db, user.id, "onboarding", "complete", ["onboarding_status"])
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


def apply_progressive_patch(db: Session, user: User, payload: Dict[str, Any]) -> Dict[str, Any]:
    """
    Feature-level progressive onboarding: updates only supplied missing fields
    without forcing the user through the full onboarding wizard.
    """
    profile, prefs, _ = get_or_create_master_records(db, user)
    changed: List[str] = []

    if "country" in payload and payload["country"] is not None:
        profile.country = sanitize_str(payload["country"], 120)
        changed.append("country")
    if "city" in payload and payload["city"] is not None:
        profile.city = sanitize_str(payload["city"], 120)
        changed.append("city")
    if "primary_career_goal" in payload and payload["primary_career_goal"] is not None:
        profile.primary_career_goal = sanitize_str(payload["primary_career_goal"], 200)
        changed.append("primary_career_goal")
    if "experience_level" in payload and payload["experience_level"] is not None:
        profile.experience_level = sanitize_str(payload["experience_level"], 40)
        changed.append("experience_level")
    if "career_readiness_level" in payload and payload["career_readiness_level"] is not None:
        profile.career_readiness_level = sanitize_str(payload["career_readiness_level"], 60)
        changed.append("career_readiness_level")

    for list_key in ("preferred_roles", "preferred_locations", "work_modes", "employment_types", "learning_interests", "skills_to_develop"):
        if isinstance(payload.get(list_key), list):
            setattr(
                prefs,
                list_key,
                [sanitize_str(x, 120) for x in payload[list_key] if sanitize_str(x, 120)][:25],
            )
            changed.append(list_key)

    if isinstance(payload.get("skills"), list):
        for s in payload["skills"]:
            sname = sanitize_str(s.get("skill_name") if isinstance(s, dict) else s, 140)
            if not sname:
                continue
            exists = db.query(UserSkill).filter(UserSkill.user_id == user.id, UserSkill.skill_name.ilike(sname)).first()
            if not exists:
                db.add(
                    UserSkill(
                        user_id=user.id,
                        skill_name=sname,
                        skill_category=(sanitize_str(s.get("skill_category"), 60) if isinstance(s, dict) else None) or "technical",
                        proficiency_level=(sanitize_str(s.get("proficiency_level"), 40) if isinstance(s, dict) else None) or "intermediate",
                        verification_status="self_reported",
                        confirmed=True,
                    )
                )
        changed.append("skills")

    profile.version += 1
    _log_change(db, user.id, "progressive_onboarding", "patch", changed)
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


async def generate_ai_profile_suggestions(db: Session, user: User) -> Dict[str, Any]:
    """
    Uses Hirevix centralized ai_core_gateway (`profile_ai_assistant` task) to propose
    clearly labeled, non-fabricated skill/learning/project suggestions based strictly
    on the user's stated role, skills, and experience. Never auto-saves suggestions.
    """
    from .ai_core.gateway import ai_core_gateway
    from .ai_core.types import AIRequest

    ctx = get_feature_projection(db, user, "copilot")
    bundle = get_full_profile_bundle(db, user)

    prompt = (
        "Given ONLY the following real candidate profile facts, recommend actionable improvements.\n"
        f"Profile context: {ctx}\n"
        "Return strict JSON with keys:\n"
        "- suggested_skills: array of {skill_name, skill_category, reason} (max 5)\n"
        "- suggested_projects: array of {project_name, description, technologies} (max 3)\n"
        "- suggested_learning: array of string topics (max 4)\n"
        "- incomplete_guidance: short string explaining which missing section helps most.\n"
        "Rules: Never claim the candidate already holds these skills, jobs, or certifications."
    )

    suggestions: Optional[Dict[str, Any]] = None
    provider_used = "deterministic_fallback"
    try:
        ai_res = await ai_core_gateway.execute(
            AIRequest(
                task_id="profile_ai_assistant",
                prompt=prompt,
                system_prompt=(
                    "You are Hirevix Profile Assistant. Produce truthful, non-fabricated JSON suggestions "
                    "clearly framed as optional recommendations to confirm."
                ),
                expect_json=True,
                user_id=str(user.id),
                temperature=0.25,
            )
        )
        if ai_res.success and isinstance(ai_res.parsed_json, dict):
            suggestions = ai_res.parsed_json
            provider_used = ai_res.provider_used or "ai_core"
    except Exception as exc:
        logger.warning(f"[MasterProfile] AI suggestion gateway fallback: {exc}")

    if not suggestions:
        role = ctx.get("primary_career_goal") or (ctx.get("target_roles") or ["General Professional"])[0]
        existing = {s.lower() for s in ctx.get("top_skills", [])}
        defaults = ["System Design", "SQL", "Git & CI/CD", "API Testing", "Technical Documentation"]
        missing_defaults = [d for d in defaults if d.lower() not in existing][:4]
        suggestions = {
            "suggested_skills": [
                {
                    "skill_name": d,
                    "skill_category": "technical",
                    "reason": f"Commonly paired with {role} career tracks.",
                }
                for d in missing_defaults
            ],
            "suggested_projects": [
                {
                    "project_name": f"{role} Portfolio Case Study",
                    "description": "End-to-end documented project showcasing measurable architecture and problem-solving decisions.",
                    "technologies": missing_defaults[:3] or ["Git"],
                }
            ],
            "suggested_learning": missing_defaults[:3],
            "incomplete_guidance": (
                f"Completing {bundle['completion']['incomplete_sections'][0]['label']} improves personalization."
                if bundle["completion"]["incomplete_sections"]
                else "Your core profile sections are well populated."
            ),
        }

    return {
        "requires_confirmation": True,
        "status": "ai_suggested",
        "provider": provider_used,
        "suggestions": suggestions,
    }


def confirm_ai_suggestions(db: Session, user: User, payload: Dict[str, Any]) -> Dict[str, Any]:
    """Explicitly persists only user-confirmed AI suggestions into the master profile."""
    _, prefs, _ = get_or_create_master_records(db, user)
    confirmed_skills = payload.get("skills") or []
    confirmed_learning = payload.get("learning_interests") or []
    changed: List[str] = []

    if isinstance(confirmed_skills, list):
        for s in confirmed_skills:
            sname = sanitize_str(s.get("skill_name") if isinstance(s, dict) else s, 140)
            if not sname:
                continue
            exists = db.query(UserSkill).filter(UserSkill.user_id == user.id, UserSkill.skill_name.ilike(sname)).first()
            if not exists:
                db.add(
                    UserSkill(
                        user_id=user.id,
                        skill_name=sname,
                        skill_category=(sanitize_str(s.get("skill_category"), 60) if isinstance(s, dict) else None) or "technical",
                        proficiency_level="beginner",
                        verification_status="self_reported",
                        confirmed=True,
                    )
                )
        changed.append("confirmed_skills")

    if isinstance(confirmed_learning, list) and confirmed_learning:
        current_interests = list(prefs.learning_interests or [])
        for item in confirmed_learning:
            clean = sanitize_str(item, 120)
            if clean and clean not in current_interests:
                current_interests.append(clean)
        prefs.learning_interests = current_interests[:25]
        changed.append("confirmed_learning")

    _log_change(db, user.id, "ai_suggestions", "confirm", changed)
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()
    return get_full_profile_bundle(db, user)


# ═══════════════════════════════════════════════════════════════════════
# PHASE 1: FIELD PROVENANCE, CONFLICT-AWARE MERGE & FULL DATA DELETION
# ═══════════════════════════════════════════════════════════════════════

SOURCE_PRIORITY: Dict[str, int] = {
    "manual": 3,
    "onboarding": 3,
    "profile": 3,
    "builder": 2,
    "upload": 1,
}

MERGE_SCALAR_LABELS: Dict[str, str] = {
    "full_name": "Full Name",
    "email": "Email",
    "phone": "Phone",
    "city": "City",
    "country": "Country",
    "headline": "Headline",
    "professional_summary": "Professional Summary",
    "experience_level": "Experience Level",
    "primary_career_goal": "Primary Target Role",
    "linkedin_url": "LinkedIn URL",
    "github_url": "GitHub URL",
    "portfolio_url": "Portfolio URL",
    "website_url": "Website URL",
}


def _normalize_source(source: Optional[str]) -> str:
    raw = (source or "manual").strip().lower()
    if raw in ("profile", "user", "manual"):
        return "manual"
    if raw in ("onboarding", "builder", "upload"):
        return raw
    return "manual"


def _record_field_provenance(
    profile: UserMasterProfile, fields: Sequence[str], source: Optional[str] = "manual"
) -> None:
    if not fields:
        return
    norm_source = _normalize_source(source)
    prio = SOURCE_PRIORITY.get(norm_source, 3)
    now_iso = datetime.utcnow().isoformat()
    meta = dict(profile.field_metadata or {})
    for f in fields:
        meta[f] = {
            "source": norm_source,
            "updated_at": now_iso,
            "priority": prio,
        }
    profile.field_metadata = meta


def _extract_incoming_scalars(incoming: Dict[str, Any]) -> Dict[str, str]:
    personal = incoming.get("personal") if isinstance(incoming.get("personal"), dict) else {}
    merged_src = {**incoming, **personal}
    out: Dict[str, str] = {}
    for field in MERGE_SCALAR_LABELS:
        val = merged_src.get(field)
        if val is None and field == "full_name":
            val = merged_src.get("fullName") or merged_src.get("name")
        if val is None and field == "professional_summary":
            val = merged_src.get("summary")
        if val is None and field == "linkedin_url":
            val = merged_src.get("linkedin")
        if val is None and field == "github_url":
            val = merged_src.get("github")
        if val is None and field == "portfolio_url":
            val = merged_src.get("portfolio")
        if val is None and field == "website_url":
            val = merged_src.get("website")
        cleaned = sanitize_str(val, max_len=2500 if field == "professional_summary" else 400)
        if cleaned:
            out[field] = cleaned
    return out


def _evaluate_profile_merge(
    db: Session,
    user: User,
    incoming: Dict[str, Any],
    source: str = "upload",
    is_tailored: bool = False,
    allow_tailored_sync: bool = False,
) -> Dict[str, Any]:
    norm_source = _normalize_source(source)
    if is_tailored and not allow_tailored_sync:
        return {
            "blocked_by_tailored_guard": True,
            "reason": "Job-specific tailored resumes do not update your Career Profile without explicit permission.",
            "source": norm_source,
            "auto_fill_fields": [],
            "conflicts": [],
            "new_items": {"education": [], "experience": [], "projects": [], "skills": [], "certifications": [], "languages": [], "achievements": []},
            "skipped_duplicates": 0,
        }

    profile, prefs, _ = get_or_create_master_records(db, user)
    meta = dict(profile.field_metadata or {})
    incoming_prio = SOURCE_PRIORITY.get(norm_source, 1)
    incoming_scalars = _extract_incoming_scalars(incoming)

    auto_fill_fields: List[Dict[str, Any]] = []
    conflicts: List[Dict[str, Any]] = []

    for field, inc_val in incoming_scalars.items():
        current_val = (getattr(profile, field, None) or "").strip()
        if not current_val:
            auto_fill_fields.append({
                "field": field,
                "label": MERGE_SCALAR_LABELS[field],
                "value": inc_val,
                "source": norm_source,
            })
            continue
        if current_val.lower() == inc_val.lower():
            continue
        existing_meta = meta.get(field) or {}
        existing_source = existing_meta.get("source", "manual")
        existing_prio = int(existing_meta.get("priority", SOURCE_PRIORITY.get(existing_source, 3)))
        conflicts.append({
            "field": field,
            "label": MERGE_SCALAR_LABELS[field],
            "existing_value": current_val,
            "existing_source": existing_source,
            "existing_updated_at": existing_meta.get("updated_at") or (profile.updated_at.isoformat() if profile.updated_at else None),
            "incoming_value": inc_val,
            "incoming_source": norm_source,
            "recommended": "use_incoming" if incoming_prio > existing_prio else "keep_existing",
        })

    # Deduplicate structured list sections
    existing_skills = {
        (s.skill_name or "").strip().lower()
        for s in db.query(UserSkill).filter(UserSkill.user_id == user.id).all()
    }
    existing_edu = {
        ((e.institution or "").strip().lower(), (e.degree or "").strip().lower())
        for e in db.query(UserEducation).filter(UserEducation.user_id == user.id).all()
    }
    existing_exp = {
        ((ex.company_name or "").strip().lower(), (ex.job_title or "").strip().lower(), (ex.start_date or "").strip().lower())
        for ex in db.query(UserExperience).filter(UserExperience.user_id == user.id).all()
    }
    existing_proj = {
        (p.project_name or "").strip().lower()
        for p in db.query(UserProject).filter(UserProject.user_id == user.id).all()
    }
    existing_cert = {
        ((c.certification_name or "").strip().lower(), (c.issuing_organization or "").strip().lower())
        for c in db.query(UserCertification).filter(UserCertification.user_id == user.id).all()
    }
    existing_langs = {
        (str(l.get("language") or "").strip().lower())
        for l in (profile.languages or [])
        if isinstance(l, dict)
    }
    existing_ach = {
        (str(a.get("title") or "").strip().lower())
        for a in (profile.achievements or [])
        if isinstance(a, dict)
    }

    skipped_duplicates = 0
    new_skills: List[Dict[str, Any]] = []
    for s in (incoming.get("skills") or []):
        sname = sanitize_str(s.get("skill_name") if isinstance(s, dict) else s, 140)
        if not sname:
            continue
        if sname.lower() in existing_skills:
            skipped_duplicates += 1
            continue
        existing_skills.add(sname.lower())
        new_skills.append({
            "skill_name": sname,
            "skill_category": (sanitize_str(s.get("skill_category"), 60) if isinstance(s, dict) else None) or "technical",
            "proficiency_level": (sanitize_str(s.get("proficiency_level"), 40) if isinstance(s, dict) else None) or "intermediate",
        })

    new_edu: List[Dict[str, Any]] = []
    for ed in (incoming.get("education") or []):
        if not isinstance(ed, dict):
            continue
        inst = sanitize_str(ed.get("institution") or ed.get("school"), 200) or ""
        deg = sanitize_str(ed.get("degree"), 160) or ""
        if not inst and not deg:
            continue
        key = (inst.lower(), deg.lower())
        if key in existing_edu:
            skipped_duplicates += 1
            continue
        existing_edu.add(key)
        new_edu.append({
            "institution": inst or "Institution",
            "degree": deg or "Degree",
            "specialization": sanitize_str(ed.get("specialization") or ed.get("field") or ed.get("fieldOfStudy"), 160),
            "start_year": sanitize_str(ed.get("start_year") or ed.get("startDate"), 16),
            "graduation_year": sanitize_str(ed.get("graduation_year") or ed.get("endDate") or ed.get("year"), 16),
            "grade": sanitize_str(ed.get("grade") or ed.get("gpa"), 40),
        })

    new_exp: List[Dict[str, Any]] = []
    for ex in (incoming.get("experience") or []):
        if not isinstance(ex, dict):
            continue
        comp = sanitize_str(ex.get("company_name") or ex.get("company"), 200) or ""
        title = sanitize_str(ex.get("job_title") or ex.get("role") or ex.get("position") or ex.get("title"), 200) or ""
        start = sanitize_str(ex.get("start_date") or ex.get("startDate"), 32) or ""
        if not comp and not title:
            continue
        key = (comp.lower(), title.lower(), start.lower())
        if key in existing_exp:
            skipped_duplicates += 1
            continue
        existing_exp.add(key)
        bullets = ex.get("bullets") or ex.get("responsibilities")
        if isinstance(bullets, list):
            resp_text = "\n".join(str(b).strip() for b in bullets if str(b).strip())
        else:
            resp_text = sanitize_str(bullets or ex.get("description"), 2500)
        new_exp.append({
            "company_name": comp or "Company",
            "job_title": title or "Role",
            "location": sanitize_str(ex.get("location"), 160),
            "start_date": start,
            "end_date": sanitize_str(ex.get("end_date") or ex.get("endDate"), 32),
            "currently_working": bool(ex.get("currently_working") or ex.get("current")),
            "responsibilities": resp_text,
        })

    new_proj: List[Dict[str, Any]] = []
    for pr in (incoming.get("projects") or []):
        if not isinstance(pr, dict):
            continue
        pname = sanitize_str(pr.get("project_name") or pr.get("name") or pr.get("title"), 200)
        if not pname:
            continue
        if pname.lower() in existing_proj:
            skipped_duplicates += 1
            continue
        existing_proj.add(pname.lower())
        techs = pr.get("technologies") or pr.get("techStack") or []
        if isinstance(techs, str):
            techs = [t.strip() for t in techs.split(",") if t.strip()]
        new_proj.append({
            "project_name": pname,
            "description": sanitize_str(pr.get("description"), 1500),
            "technologies": [str(t).strip()[:80] for t in techs if str(t).strip()][:15],
            "project_url": sanitize_url(pr.get("project_url") or pr.get("liveUrl") or pr.get("url")),
            "repository_url": sanitize_url(pr.get("repository_url") or pr.get("repoUrl")),
        })

    new_cert: List[Dict[str, Any]] = []
    for ct in (incoming.get("certifications") or []):
        if not isinstance(ct, dict):
            continue
        cname = sanitize_str(ct.get("certification_name") or ct.get("name"), 200)
        issuer = sanitize_str(ct.get("issuing_organization") or ct.get("issuer"), 200) or ""
        if not cname:
            continue
        key = (cname.lower(), issuer.lower())
        if key in existing_cert:
            skipped_duplicates += 1
            continue
        existing_cert.add(key)
        new_cert.append({
            "certification_name": cname,
            "issuing_organization": issuer,
            "issue_date": sanitize_str(ct.get("issue_date") or ct.get("date"), 40),
            "credential_url": sanitize_url(ct.get("credential_url") or ct.get("credentialUrl")),
        })

    new_langs: List[Dict[str, Any]] = []
    for lg in (incoming.get("languages") or []):
        lname = sanitize_str(lg.get("language") or lg.get("name") if isinstance(lg, dict) else lg, 80)
        if not lname:
            continue
        if lname.lower() in existing_langs:
            skipped_duplicates += 1
            continue
        existing_langs.add(lname.lower())
        prof = sanitize_str(lg.get("proficiency") or lg.get("level"), 60) if isinstance(lg, dict) else "Conversational"
        new_langs.append({"language": lname, "proficiency": prof or "Conversational"})

    new_ach: List[Dict[str, Any]] = []
    for ac in (incoming.get("achievements") or []):
        title = sanitize_str(ac.get("title") or ac.get("name") if isinstance(ac, dict) else ac, 240)
        if not title:
            continue
        if title.lower() in existing_ach:
            skipped_duplicates += 1
            continue
        existing_ach.add(title.lower())
        new_ach.append({
            "title": title,
            "description": sanitize_str(ac.get("description"), 600) if isinstance(ac, dict) else "",
            "date": sanitize_str(ac.get("date"), 40) if isinstance(ac, dict) else "",
        })

    return {
        "blocked_by_tailored_guard": False,
        "source": norm_source,
        "auto_fill_fields": auto_fill_fields,
        "conflicts": conflicts,
        "new_items": {
            "education": new_edu,
            "experience": new_exp,
            "projects": new_proj,
            "skills": new_skills,
            "certifications": new_cert,
            "languages": new_langs,
            "achievements": new_ach,
        },
        "skipped_duplicates": skipped_duplicates,
    }


def preview_profile_merge(db: Session, user: User, payload: Dict[str, Any]) -> Dict[str, Any]:
    return _evaluate_profile_merge(
        db=db,
        user=user,
        incoming=payload.get("data") if isinstance(payload.get("data"), dict) else payload,
        source=str(payload.get("source") or "upload"),
        is_tailored=bool(payload.get("is_tailored", False)),
        allow_tailored_sync=bool(payload.get("allow_tailored_sync", False)),
    )


def apply_profile_merge(db: Session, user: User, payload: Dict[str, Any]) -> Dict[str, Any]:
    incoming = payload.get("data") if isinstance(payload.get("data"), dict) else payload
    source = str(payload.get("source") or "upload")
    is_tailored = bool(payload.get("is_tailored", False))
    allow_tailored_sync = bool(payload.get("allow_tailored_sync", False))
    resolutions = payload.get("resolutions") if isinstance(payload.get("resolutions"), dict) else {}
    include_sections = set(payload.get("include_sections") or ["education", "experience", "projects", "skills", "certifications", "languages", "achievements"])

    plan = _evaluate_profile_merge(
        db=db,
        user=user,
        incoming=incoming,
        source=source,
        is_tailored=is_tailored,
        allow_tailored_sync=allow_tailored_sync,
    )
    if plan["blocked_by_tailored_guard"]:
        return {
            "applied": False,
            "blocked_by_tailored_guard": True,
            "reason": plan["reason"],
            "applied_fields": [],
            "bundle": get_full_profile_bundle(db, user),
        }

    profile, prefs, _ = get_or_create_master_records(db, user)
    norm_source = plan["source"]
    changed_fields: List[str] = []

    # 1. Auto-fill empty scalar fields
    for item in plan["auto_fill_fields"]:
        f = item["field"]
        val = item["value"]
        if f == "email":
            profile.email = sanitize_email(val)
        elif f in URL_FIELDS:
            setattr(profile, f, sanitize_url(val))
        else:
            setattr(profile, f, val)
        changed_fields.append(f)

    # 2. Apply ONLY explicitly resolved conflicts where user chose "use_incoming"
    for conf in plan["conflicts"]:
        f = conf["field"]
        if resolutions.get(f) == "use_incoming":
            val = conf["incoming_value"]
            if f == "email":
                profile.email = sanitize_email(val)
            elif f in URL_FIELDS:
                setattr(profile, f, sanitize_url(val))
            else:
                setattr(profile, f, val)
            changed_fields.append(f)

    new_items = plan["new_items"]
    now_iso = datetime.utcnow().isoformat()

    if "skills" in include_sections:
        for s in new_items["skills"]:
            db.add(UserSkill(
                user_id=user.id,
                skill_name=s["skill_name"],
                skill_category=s["skill_category"],
                proficiency_level=s["proficiency_level"],
                verification_status="resume_extracted" if norm_source == "upload" else "self_reported",
                confirmed=True,
            ))
        if new_items["skills"]:
            changed_fields.append("skills")

    if "education" in include_sections:
        for ed in new_items["education"]:
            db.add(UserEducation(
                user_id=user.id,
                institution=ed["institution"],
                degree=ed["degree"],
                specialization=ed.get("specialization"),
                start_year=ed.get("start_year"),
                graduation_year=ed.get("graduation_year"),
                grade=ed.get("grade"),
                source=norm_source,
            ))
        if new_items["education"]:
            changed_fields.append("education")

    if "experience" in include_sections:
        for ex in new_items["experience"]:
            db.add(UserExperience(
                user_id=user.id,
                company_name=ex["company_name"],
                job_title=ex["job_title"],
                location=ex.get("location"),
                start_date=ex.get("start_date"),
                end_date=ex.get("end_date"),
                currently_working=bool(ex.get("currently_working", False)),
                responsibilities=ex.get("responsibilities"),
            ))
        if new_items["experience"]:
            changed_fields.append("experience")

    if "projects" in include_sections:
        for pr in new_items["projects"]:
            db.add(UserProject(
                user_id=user.id,
                project_name=pr["project_name"],
                description=pr.get("description"),
                technologies=pr.get("technologies") or [],
                project_url=pr.get("project_url"),
                repository_url=pr.get("repository_url"),
            ))
        if new_items["projects"]:
            changed_fields.append("projects")

    if "certifications" in include_sections:
        for ct in new_items["certifications"]:
            db.add(UserCertification(
                user_id=user.id,
                certification_name=ct["certification_name"],
                issuing_organization=ct.get("issuing_organization"),
                issue_date=ct.get("issue_date"),
                credential_url=ct.get("credential_url"),
                verification_status="uploaded_evidence" if norm_source == "upload" else "self_declared",
            ))
        if new_items["certifications"]:
            changed_fields.append("certifications")

    if "languages" in include_sections and new_items["languages"]:
        langs = list(profile.languages or [])
        for lg in new_items["languages"]:
            langs.append({**lg, "source": norm_source, "updated_at": now_iso})
        profile.languages = langs[:25]
        changed_fields.append("languages")

    if "achievements" in include_sections and new_items["achievements"]:
        achs = list(profile.achievements or [])
        for ac in new_items["achievements"]:
            achs.append({**ac, "source": norm_source, "updated_at": now_iso})
        profile.achievements = achs[:40]
        changed_fields.append("achievements")

    _record_field_provenance(profile, changed_fields, norm_source)
    profile.version += 1
    profile.last_synced_at = datetime.utcnow()
    profile.updated_at = datetime.utcnow()
    _log_change(db, user.id, f"merge_{norm_source}", "merge", changed_fields)
    db.flush()
    sync_to_career_profile(db, user)
    db.commit()

    return {
        "applied": True,
        "blocked_by_tailored_guard": False,
        "source": norm_source,
        "applied_fields": changed_fields,
        "skipped_duplicates": plan["skipped_duplicates"],
        "bundle": get_full_profile_bundle(db, user),
    }


def delete_all_user_profile_data(db: Session, user: User) -> Dict[str, Any]:
    """
    Deletes all Master Profile records, Career Profile snapshots, uploaded Resume records,
    and any stored uploaded resume files on disk belonging to `user`.
    """
    import os
    from ..models.resume import Resume, ResumeAnalysis

    deleted_files = 0
    resumes = db.query(Resume).filter(Resume.user_id == user.id).all()
    for r in resumes:
        fpath = getattr(r, "file_path", None)
        if fpath and isinstance(fpath, str) and os.path.isfile(fpath):
            try:
                os.remove(fpath)
                deleted_files += 1
            except OSError:
                pass

    db.query(ResumeAnalysis).filter(ResumeAnalysis.user_id == user.id).delete(synchronize_session=False)
    db.query(Resume).filter(Resume.user_id == user.id).delete(synchronize_session=False)
    db.query(UserEducation).filter(UserEducation.user_id == user.id).delete(synchronize_session=False)
    db.query(UserSkill).filter(UserSkill.user_id == user.id).delete(synchronize_session=False)
    db.query(UserExperience).filter(UserExperience.user_id == user.id).delete(synchronize_session=False)
    db.query(UserProject).filter(UserProject.user_id == user.id).delete(synchronize_session=False)
    db.query(UserCertification).filter(UserCertification.user_id == user.id).delete(synchronize_session=False)
    db.query(UserPreference).filter(UserPreference.user_id == user.id).delete(synchronize_session=False)
    db.query(OnboardingProgress).filter(OnboardingProgress.user_id == user.id).delete(synchronize_session=False)
    db.query(ProfileChangeLog).filter(ProfileChangeLog.user_id == user.id).delete(synchronize_session=False)
    db.query(CareerProfile).filter(CareerProfile.user_id == user.id).delete(synchronize_session=False)
    db.query(UserMasterProfile).filter(UserMasterProfile.user_id == user.id).delete(synchronize_session=False)
    db.commit()

    return {
        "deleted": True,
        "deleted_resumes": len(resumes),
        "deleted_files": deleted_files,
    }
