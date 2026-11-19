"""
Hirevix Recommendation Intelligence Engine — Context & Feature Normalization Service
"""

import hashlib
import json
from datetime import datetime, timedelta, timezone
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import desc, and_

from ...models.user import User
from ...models.career_profile import (
    CareerProfile,
    UserLearningProgress,
)
from ...models.career_intelligence_system import (
    PassportEvidence,
    CareerMission,
)
from ...models.resume import Resume, ResumeAnalysis
from ...models.ats import ATSResult
from ...models.interview import InterviewSession, InterviewWeakness
from ...models.application import JobApplication
from ...models.recommendation import (
    RecommendationItem,
    RecommendationFeedback,
    RecommendationPreferences,
)
from .models import UserRecommendationContext, UserSkillSignal


class RecommendationContextService:
    @staticmethod
    def build_user_context(db: Session, user: User) -> UserRecommendationContext:
        """
        Extract and normalize verified user signals across all 5 Hirevix modules.
        Enforces strict tenant isolation to user.id.
        """
        now = datetime.now(timezone.utc)

        # 1. User Preferences
        user_pref = (
            db.query(RecommendationPreferences)
            .filter(RecommendationPreferences.user_id == user.id)
            .first()
        )
        suppress_days = user_pref.suppress_dismissed_days if user_pref else 14
        suppress_cutoff = now - timedelta(days=suppress_days)

        # 2. Dismissed Candidates (within suppression window)
        dismissed_items = (
            db.query(RecommendationItem.candidate_id)
            .filter(
                RecommendationItem.user_id == user.id,
                RecommendationItem.lifecycle_state == "dismissed",
                RecommendationItem.dismissed_at >= suppress_cutoff,
            )
            .all()
        )
        dismissed_ids = set([item[0] for item in dismissed_items])

        # 3. Career Profile
        career_profile = (
            db.query(CareerProfile)
            .filter(CareerProfile.user_id == user.id)
            .order_by(desc(CareerProfile.updated_at))
            .first()
        )

        target_role = (
            (user_pref.target_role_override if user_pref and user_pref.target_role_override else None)
            or (career_profile.target_role if career_profile and career_profile.target_role else None)
            or "Software Engineer"
        )
        career_level = (career_profile.career_level if career_profile and career_profile.career_level else "Mid")
        experience_years = float(career_profile.experience_years) if career_profile and career_profile.experience_years else 1.0
        location = career_profile.location if career_profile else None
        preferred_locs = career_profile.preferred_locations if career_profile and career_profile.preferred_locations else []
        work_pref = career_profile.work_preference if career_profile and career_profile.work_preference else "flexible"

        # 4. Skills Aggregation with Provenance
        skills_map: Dict[str, UserSkillSignal] = {}

        # Profile declared skills
        if career_profile and career_profile.core_skills:
            for s in career_profile.core_skills:
                s_clean = str(s).strip()
                if s_clean:
                    skills_map[s_clean.lower()] = UserSkillSignal(
                        skill=s_clean,
                        provenance="self_reported",
                        proficiency=60,
                        confidence=0.6,
                    )

        # Verified Evidence / Passport skills
        evidence_items = (
            db.query(PassportEvidence)
            .filter(PassportEvidence.user_id == user.id)
            .all()
        )
        for ev in evidence_items:
            s_clean = ev.skill_name.strip()
            if s_clean:
                key = s_clean.lower()
                prov = ev.trust_level or "evidence_attached"
                prof = 85 if prov in ["assessment_completed", "externally_verified"] else 75
                conf = 0.9 if prov == "externally_verified" else 0.8
                skills_map[key] = UserSkillSignal(
                    skill=s_clean,
                    provenance=prov,
                    proficiency=prof,
                    confidence=conf,
                )

        missing_skills: List[str] = []
        if career_profile and career_profile.missing_skills:
            missing_skills = [str(s).strip() for s in career_profile.missing_skills if str(s).strip()]

        weak_skills: List[str] = []
        if career_profile and career_profile.weak_skills:
            weak_skills = [str(s).strip() for s in career_profile.weak_skills if str(s).strip()]

        # 5. Resume & ATS State
        latest_resume = (
            db.query(Resume)
            .filter(Resume.user_id == user.id)
            .order_by(desc(Resume.updated_at))
            .first()
        )
        has_resume = latest_resume is not None
        latest_ats = None
        if latest_resume:
            latest_ats = (
                db.query(ATSResult)
                .filter(ATSResult.resume_id == latest_resume.id)
                .order_by(desc(ATSResult.created_at))
                .first()
            )
        latest_resume_score = int(latest_ats.overall_score) if latest_ats and latest_ats.overall_score else None
        resume_needs_improvement = latest_resume_score is not None and latest_resume_score < 75
        resume_notes: List[str] = []
        if latest_ats and latest_ats.missing_keywords:
            for kw in latest_ats.missing_keywords[:4]:
                resume_notes.append(f"Add missing keyword: {kw}")

        # 6. Learning Progress
        learning_records = (
            db.query(UserLearningProgress)
            .filter(UserLearningProgress.user_id == user.id)
            .all()
        )
        completed_course_ids = [
            str(rec.resource_id)
            for rec in learning_records
            if rec.status in ["completed", "verified"]
        ]
        in_progress_course_ids = [
            str(rec.resource_id)
            for rec in learning_records
            if rec.status == "in_progress"
        ]

        # 7. Interview Intelligence
        weakness_records = (
            db.query(InterviewWeakness.topic)
            .filter(InterviewWeakness.user_id == user.id)
            .order_by(desc(InterviewWeakness.updated_at))
            .limit(10)
            .all()
        )
        interview_weakness_topics = [w[0] for w in weakness_records if w[0]]

        interview_sessions_count = 0
        try:
            interview_sessions_count = (
                db.query(InterviewSession.id)
                .filter(InterviewSession.user_id == user.id, InterviewSession.status == "completed")
                .count()
            )
        except Exception as e:
            logger.warning(f"Error querying interview sessions count: {e}")

        # 8. Jobs Application Records
        job_apps = (
            db.query(JobApplication.job_id, JobApplication.status)
            .filter(JobApplication.user_id == user.id)
            .all()
        )
        saved_job_ids = [app.job_id for app in job_apps if app.status == "Saved" and app.job_id]
        applied_job_ids = [app.job_id for app in job_apps if app.status != "Saved" and app.job_id]

        # 9. Career Missions
        missions = (
            db.query(CareerMission.id)
            .filter(CareerMission.user_id == user.id, CareerMission.status == "completed")
            .all()
        )
        completed_mission_ids = [m[0] for m in missions]

        # 10. Cold Start Check
        core_skills_list = [s.skill for s in skills_map.values()]
        is_cold_start = (
            not has_resume
            and len(core_skills_list) == 0
            and interview_sessions_count == 0
            and len(completed_course_ids) == 0
        )

        # 11. Context Hash for Caching & Freshness
        hash_payload = {
            "user_id": user.id,
            "target_role": target_role,
            "skills_count": len(core_skills_list),
            "missing_skills_count": len(missing_skills),
            "courses_count": len(completed_course_ids),
            "interviews_count": interview_sessions_count,
            "resume_score": latest_resume_score,
            "saved_jobs_count": len(saved_job_ids),
        }
        context_hash = hashlib.sha256(json.dumps(hash_payload, sort_keys=True).encode()).hexdigest()[:16]

        pref_dict = {
            "preferred_categories": user_pref.preferred_categories if user_pref else None,
            "preferred_difficulty": user_pref.preferred_difficulty if user_pref else "all",
            "weekly_learning_hours": user_pref.weekly_learning_hours if user_pref else 5,
            "exploration_rate": user_pref.exploration_rate if user_pref else 0.2,
        }

        return UserRecommendationContext(
            user_id=user.id,
            name=user.name or "Candidate",
            target_role=target_role,
            career_level=career_level,
            experience_years=experience_years,
            location=location,
            preferred_locations=preferred_locs,
            work_preference=work_pref,
            skills=list(skills_map.values()),
            core_skills=core_skills_list,
            missing_skills=missing_skills,
            weak_skills=weak_skills,
            has_resume=has_resume,
            latest_resume_score=latest_resume_score,
            resume_needs_improvement=resume_needs_improvement,
            resume_improvement_notes=resume_notes,
            completed_course_ids=completed_course_ids,
            in_progress_course_ids=in_progress_course_ids,
            interview_weakness_topics=interview_weakness_topics,
            total_interviews_completed=interview_sessions_count,
            saved_job_ids=saved_job_ids,
            applied_job_ids=applied_job_ids,
            completed_mission_ids=completed_mission_ids,
            dismissed_candidate_ids=list(dismissed_ids),
            preferences=pref_dict,
            context_hash=context_hash,
            is_cold_start=is_cold_start,
        )
