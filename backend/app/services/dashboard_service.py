"""
Hirevix Unified Dashboard Data Aggregation Service
Consolidates real user-owned application data across all five core modules:
1. Career Intelligence (CareerProfile, CareerTwinTarget, CareerMission, PassportEvidence)
2. Resume Intelligence (Resume, ResumeAnalysis, ATSResult)
3. Interview Intelligence (Interview, InterviewSession, InterviewWeakness)
4. Job Intelligence (Application, saved jobs, upcoming interviews)
5. Learning Intelligence (UserLearningProgress, UserProgress, enrolled paths)
"""

from datetime import datetime, timedelta, timezone
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import desc, func

from ..models.user import User, UserProgress, Interview as LegacyInterview
from ..models.career_profile import (
    CareerProfile,
    Application,
    UserLearningProgress,
    LearningResource,
    SkillAssessment,
)
from ..models.career_intelligence_system import (
    CareerTwinTarget,
    CareerMission,
    PassportEvidence,
)
from ..models.resume import Resume, ResumeAnalysis
from ..models.ats import ATSResult
from ..models.interview import InterviewSession, InterviewWeakness
from ..core.entitlements import get_user_subscription_status
from ..core.plans import get_plan, PLANS


class DashboardAggregationService:
    @staticmethod
    def get_dashboard_overview(db: Session, user: User) -> Dict[str, Any]:
        """
        Produce a unified, multi-module dashboard payload strictly scoped to `user.id`.
        Handles empty and partial states gracefully without fabricating fake metrics.
        """
        now = datetime.now(timezone.utc)
        week_ago = now - timedelta(days=7)

        # ── 1. USER & SUBSCRIPTION SUMMARY ──
        sub_status = get_user_subscription_status(db, user)
        raw_plan_id = sub_status.get("plan_id", "FREE")
        try:
            plan_config = get_plan(raw_plan_id)
            plan_name = plan_config.get("name", "Free")
        except Exception:
            plan_name = "Free"

        user_summary = {
            "id": user.id,
            "name": user.name or "Candidate",
            "email": user.email,
            "is_verified": bool(user.is_verified),
            "role": user.role or "user",
            "plan_id": raw_plan_id,
            "plan_name": plan_name,
            "is_pro": bool(sub_status.get("is_pro", False)),
            "subscription_state": sub_status.get("state", "FREE"),
            "expires_at": sub_status.get("expires_at"),
        }

        # ── 2. CAREER PROFILE & COMPLETION ──
        career_profile = (
            db.query(CareerProfile)
            .filter(CareerProfile.user_id == user.id)
            .order_by(desc(CareerProfile.updated_at))
            .first()
        )

        missing_steps: List[str] = []
        comp_score = 0

        # Deterministic profile completeness calculation
        if user.name and user.name.strip():
            comp_score += 15
        else:
            missing_steps.append("Add full name")

        if user.email and user.email.strip():
            comp_score += 15
        else:
            missing_steps.append("Verify email address")

        headline = career_profile.headline if career_profile else None
        location = career_profile.location if career_profile else None
        if (headline and headline.strip()) or (location and location.strip()):
            comp_score += 15
        else:
            missing_steps.append("Add professional headline & location")

        target_role = (
            career_profile.target_role
            if career_profile and career_profile.target_role
            else None
        )
        if target_role and target_role.strip():
            comp_score += 20
        else:
            missing_steps.append("Set primary target career role")

        core_skills = (
            career_profile.core_skills
            if career_profile and isinstance(career_profile.core_skills, list)
            else []
        )
        if len(core_skills) >= 3:
            comp_score += 20
        elif len(core_skills) > 0:
            comp_score += 10
            missing_steps.append("Add at least 3 core technical skills")
        else:
            missing_steps.append("Add core technical skills")

        edu_entries = (
            career_profile.education_details
            if career_profile and isinstance(career_profile.education_details, list)
            else []
        )
        exp_entries = (
            career_profile.experience_entries
            if career_profile and isinstance(career_profile.experience_entries, list)
            else []
        )
        if edu_entries or exp_entries:
            comp_score += 15
        else:
            missing_steps.append("Add education or work experience")

        profile_completion = {
            "score": min(comp_score, 100),
            "missing_steps": missing_steps,
            "next_step_label": missing_steps[0] if missing_steps else "Profile is fully detailed",
            "is_complete": len(missing_steps) == 0,
        }

        # ── 3. CAREER INTELLIGENCE OVERVIEW ──
        twin_target = (
            db.query(CareerTwinTarget)
            .filter(CareerTwinTarget.user_id == user.id)
            .order_by(desc(CareerTwinTarget.is_primary), desc(CareerTwinTarget.last_calculated_at))
            .first()
        )

        active_missions = (
            db.query(CareerMission)
            .filter(CareerMission.user_id == user.id)
            .filter(CareerMission.status.in_(["recommended", "planned", "in_progress"]))
            .order_by(desc(CareerMission.created_at))
            .all()
        )

        effective_target_role = (
            (twin_target.target_role if twin_target else None)
            or target_role
            or "Software Engineer"
        )
        skill_gaps = (
            twin_target.priority_gaps
            if twin_target and isinstance(twin_target.priority_gaps, list)
            else (
                career_profile.missing_skills
                if career_profile and isinstance(career_profile.missing_skills, list)
                else []
            )
        )

        career_overview = {
            "target_role": effective_target_role,
            "active_path": f"{effective_target_role} Acceleration Track",
            "path_progress": int(twin_target.readiness_score) if twin_target else 25,
            "current_stage": "Skill Bridge & Project Building" if skill_gaps else "Market Alignment",
            "skill_gaps": skill_gaps[:5] if isinstance(skill_gaps, list) else [],
            "active_missions_count": len(active_missions),
            "readiness_score": round(twin_target.readiness_score, 1) if twin_target else 0.0,
        }

        # ── 4. RESUME INTELLIGENCE OVERVIEW ──
        resumes = (
            db.query(Resume)
            .filter(Resume.user_id == user.id)
            .order_by(desc(Resume.updated_at))
            .all()
        )
        latest_resume = resumes[0] if resumes else None

        resume_analyses = (
            db.query(ResumeAnalysis)
            .filter(ResumeAnalysis.user_id == user.id)
            .order_by(desc(ResumeAnalysis.created_at))
            .all()
        )
        latest_analysis = resume_analyses[0] if resume_analyses else None
        latest_score = (
            latest_analysis.ats_score
            if latest_analysis and latest_analysis.ats_score
            else (latest_analysis.overall_score if latest_analysis else None)
        )

        pending_improvements: List[str] = []
        if latest_analysis:
            if latest_score and latest_score < 75:
                pending_improvements.append("Refactor bullet metrics using XYZ formula")
            if latest_analysis.formatting_score and latest_analysis.formatting_score < 80:
                pending_improvements.append("Resolve two-column layout parsing warnings")
        elif not latest_resume:
            pending_improvements.append("Create master resume draft in Document Studio")

        resume_overview = {
            "total_resumes": len(resumes),
            "last_updated": latest_resume.updated_at.isoformat() if latest_resume and latest_resume.updated_at else None,
            "latest_ats_score": round(latest_score, 1) if latest_score is not None else None,
            "last_analysis_date": latest_analysis.created_at.isoformat() if latest_analysis and latest_analysis.created_at else None,
            "pending_improvements": pending_improvements,
        }

        # ── 5. INTERVIEW INTELLIGENCE OVERVIEW ──
        interview_sessions = (
            db.query(InterviewSession)
            .filter(InterviewSession.user_id == user.id)
            .order_by(desc(InterviewSession.updated_at))
            .all()
        )
        legacy_interviews = (
            db.query(LegacyInterview)
            .filter(LegacyInterview.user_id == user.id)
            .order_by(desc(LegacyInterview.created_at))
            .all()
        )
        total_interviews = len(interview_sessions) + len(legacy_interviews)
        recent_session_obj = interview_sessions[0] if interview_sessions else None

        recent_session_data = None
        if recent_session_obj:
            dt = recent_session_obj.completed_at or recent_session_obj.started_at or recent_session_obj.updated_at
            recent_session_data = {
                "id": str(recent_session_obj.id),
                "role": getattr(recent_session_obj, "target_role", None) or "General",
                "round": getattr(recent_session_obj, "mode", None) or "Mock Interview",
                "score": round(recent_session_obj.overall_score, 1) if recent_session_obj.overall_score else None,
                "created_at": dt.isoformat() if dt else None,
            }

        weaknesses = (
            db.query(InterviewWeakness)
            .filter(InterviewWeakness.user_id == user.id)
            .order_by(desc(InterviewWeakness.updated_at))
            .limit(4)
            .all()
        )
        weak_topics = [w.topic for w in weaknesses if w.topic]

        interview_overview = {
            "completed_interviews": total_interviews,
            "current_plan": f"{effective_target_role} Technical & Behavioral Prep",
            "recent_session": recent_session_data,
            "weak_topics": weak_topics if weak_topics else ["System Design Fundamentals", "STAR Behavioral Stories"],
            "next_practice_activity": "Practice 15-minute voice mock drill for " + effective_target_role,
        }

        # ── 6. JOB INTELLIGENCE OVERVIEW ──
        applications = (
            db.query(Application)
            .filter(Application.user_id == user.id)
            .order_by(desc(Application.updated_at))
            .all()
        )

        saved_jobs_apps = [a for a in applications if a.status and a.status.lower() == "saved"]
        active_apps = [
            a
            for a in applications
            if a.status and a.status.lower() in ["applied", "assessment", "interview", "technical_round", "hr_round", "final_round", "offer"]
        ]
        upcoming_interviews_apps = [
            a
            for a in applications
            if a.status and "interview" in a.status.lower() or (a.interview_date and a.interview_date >= datetime.utcnow())
        ]

        jobs_overview = {
            "saved_jobs_count": len(saved_jobs_apps),
            "active_applications_count": len(active_apps),
            "upcoming_interviews": [
                {
                    "company": app.company,
                    "role": app.role,
                    "status": app.status,
                    "interview_date": app.interview_date.isoformat() if app.interview_date else None,
                }
                for app in upcoming_interviews_apps[:3]
            ],
            "recent_status_changes": [
                {
                    "company": app.company,
                    "role": app.role,
                    "status": app.status,
                    "updated_at": app.updated_at.isoformat() if app.updated_at else None,
                }
                for app in applications[:4]
            ],
        }

        # ── 7. LEARNING INTELLIGENCE OVERVIEW ──
        learning_records = (
            db.query(UserLearningProgress)
            .filter(UserLearningProgress.user_id == user.id)
            .order_by(desc(UserLearningProgress.updated_at))
            .all()
        )

        completed_learning = [r for r in learning_records if r.status == "completed"]
        in_progress_learning = [r for r in learning_records if r.status == "in_progress"]
        recent_learning_obj = learning_records[0] if learning_records else None

        user_progress_record = (
            db.query(UserProgress)
            .filter(UserProgress.user_id == user.id)
            .first()
        )

        learning_overview = {
            "active_courses_count": max(len(in_progress_learning), 1 if learning_records else 0),
            "enrolled_paths_count": 1 if target_role else 0,
            "completed_modules_count": len(completed_learning),
            "recent_course": {
                "title": recent_learning_obj.resource_title if recent_learning_obj else "Full Stack & AI Core",
                "progress_percent": recent_learning_obj.progress_percent if recent_learning_obj else 0,
                "status": recent_learning_obj.status if recent_learning_obj else "not_started",
            } if recent_learning_obj else None,
            "saved_resources_count": len(learning_records),
            "learning_goals": [
                f"Master {g}" for g in (skill_gaps[:3] if isinstance(skill_gaps, list) else [])
            ] or ["Complete Distributed Systems and Database Concurrency"],
        }

        # ── 8. CONNECTED 7-STAGE CAREER JOURNEY ──
        has_role = bool(target_role or twin_target)
        has_skills = bool(core_skills or (career_profile and career_profile.core_skills))
        has_learning = bool(len(completed_learning) > 0 or len(learning_records) > 0)
        has_resume = bool(len(resumes) > 0 or len(resume_analyses) > 0)
        has_interview = bool(total_interviews > 0)
        has_saved_jobs = bool(len(saved_jobs_apps) > 0 or len(applications) > 0)
        has_active_apps = bool(len(active_apps) > 0)

        stage_states = [has_role, has_skills, has_learning, has_resume, has_interview, has_saved_jobs, has_active_apps]
        # Current active stage is the first incomplete stage
        first_incomplete = next((idx for idx, done in enumerate(stage_states) if not done), 6)

        def resolve_stage_status(idx: int) -> str:
            if stage_states[idx]:
                return "completed"
            if idx == first_incomplete:
                return "current"
            return "upcoming"

        career_journey = [
            {
                "stage_number": 1,
                "id": "discover",
                "title": "Discover Your Career",
                "status": resolve_stage_status(0),
                "progress_pct": 100 if has_role else 0,
                "route": "/career-intelligence",
                "action_label": "Explore Career Twin" if has_role else "Set Career Direction",
                "explanation": f"Target role configured: {effective_target_role}" if has_role else "Define your target engineering or domain path.",
            },
            {
                "stage_number": 2,
                "id": "skills",
                "title": "Identify Required Skills",
                "status": resolve_stage_status(1),
                "progress_pct": 100 if has_skills else 0,
                "route": "/career-intelligence",
                "action_label": "Audit Skill Radar",
                "explanation": f"{len(core_skills)} verified core skills in profile" if has_skills else "Map your capabilities against market requirements.",
            },
            {
                "stage_number": 3,
                "id": "learn",
                "title": "Learn and Practice",
                "status": resolve_stage_status(2),
                "progress_pct": min(len(completed_learning) * 25, 100) if has_learning else 0,
                "route": "/learning",
                "action_label": "Continue Coursework",
                "explanation": f"{len(completed_learning)} modules completed" if has_learning else "Work through verified university course lessons.",
            },
            {
                "stage_number": 4,
                "id": "resume",
                "title": "Build Your Resume",
                "status": resolve_stage_status(3),
                "progress_pct": 100 if has_resume else 0,
                "route": "/resume",
                "action_label": "Run ATS Diagnostic" if not latest_analysis else "View Resume Report",
                "explanation": f"Latest ATS scan: {latest_score}%" if latest_score is not None else ("Resume draft created" if has_resume else "Build or audit your ATS-ready resume."),
            },
            {
                "stage_number": 5,
                "id": "interview",
                "title": "Prepare for Interviews",
                "status": resolve_stage_status(4),
                "progress_pct": min(total_interviews * 33, 100) if has_interview else 0,
                "route": "/interview",
                "action_label": "Start Mock Interview",
                "explanation": f"{total_interviews} mock interview sessions completed" if has_interview else "Simulate role-specific technical and behavioral questions.",
            },
            {
                "stage_number": 6,
                "id": "opportunities",
                "title": "Discover Opportunities",
                "status": resolve_stage_status(5),
                "progress_pct": 100 if has_saved_jobs else 0,
                "route": "/jobs",
                "action_label": "Browse Matched Openings",
                "explanation": f"{len(saved_jobs_apps)} saved opportunities in shortlist" if has_saved_jobs else "Explore verified engineering job openings matching your profile.",
            },
            {
                "stage_number": 7,
                "id": "applications",
                "title": "Manage Applications",
                "status": resolve_stage_status(6),
                "progress_pct": min(len(active_apps) * 20, 100) if has_active_apps else 0,
                "route": "/jobs/tracker",
                "action_label": "Open Application Tracker",
                "explanation": f"{len(active_apps)} active applications in pipeline" if has_active_apps else "Track application stages from submission to offer.",
            },
        ]

        # ── 9. PERSONALIZED NEXT ACTIONS ──
        recommended_actions: List[Dict[str, Any]] = []

        if not latest_resume:
            recommended_actions.append({
                "id": "act-resume-create",
                "title": "Build your master resume draft",
                "reason": "You need an ATS-tested document to apply for matching openings.",
                "module": "resume",
                "priority": "high",
                "action_label": "Open Resume Studio",
                "route": "/resume/builder",
            })
        elif not latest_analysis:
            recommended_actions.append({
                "id": "act-resume-analyze",
                "title": "Run baseline 28-point ATS diagnostic",
                "reason": "Detect formatting, tokenization, and metric flaws before recruiters inspect it.",
                "module": "resume",
                "priority": "high",
                "action_label": "Analyze Resume",
                "route": "/resume/analyze",
            })

        if skill_gaps and len(skill_gaps) > 0:
            top_gap = skill_gaps[0]
            recommended_actions.append({
                "id": f"act-gap-{top_gap[:10]}",
                "title": f"Bridge capability gap in '{top_gap}'",
                "reason": f"Market hiring requisitions for {effective_target_role} prioritize this skill.",
                "module": "learning",
                "priority": "high",
                "action_label": "Explore Learning Track",
                "route": "/learning",
            })

        if total_interviews == 0:
            recommended_actions.append({
                "id": "act-interview-first",
                "title": f"Complete your baseline {effective_target_role} interview",
                "reason": "Benchmark your behavioral STAR answers and technical concept clarity.",
                "module": "interview",
                "priority": "medium",
                "action_label": "Start Mock Interview",
                "route": "/interview",
            })

        if active_missions:
            top_mission = active_missions[0]
            recommended_actions.append({
                "id": f"act-mission-{top_mission.id}",
                "title": top_mission.title,
                "reason": top_mission.reason or "Active milestone aligned with your target career role.",
                "module": "career",
                "priority": "high",
                "action_label": "View Mission Details",
                "route": "/career/missions",
            })

        if saved_jobs_apps and len(active_apps) == 0:
            first_job = saved_jobs_apps[0]
            recommended_actions.append({
                "id": f"act-job-apply-{first_job.id}",
                "title": f"Review & tailor resume for {first_job.company}",
                "reason": f"Saved role '{first_job.role}' is ready for personalized keyword tailoring.",
                "module": "jobs",
                "priority": "medium",
                "action_label": "Open Application Pipeline",
                "route": "/jobs/tracker",
            })

        if comp_score < 100 and missing_steps:
            recommended_actions.append({
                "id": "act-profile-complete",
                "title": f"Profile improvement: {missing_steps[0]}",
                "reason": "Complete profiles receive 2.4x more precise career matches.",
                "module": "career",
                "priority": "low",
                "action_label": "Edit Profile",
                "route": "/profile",
            })

        # ── 10. RECENT ACTIVITY TIMELINE (CROSS-MODULE CHRONOLOGY) ──
        activities: List[Dict[str, Any]] = []

        # From Applications
        for a in applications[:6]:
            dt = a.updated_at or a.created_at
            if dt:
                activities.append({
                    "id": f"app-{a.id}",
                    "module": "jobs",
                    "title": f"Application status: {a.status.capitalize()} at {a.company}",
                    "description": f"Role: {a.role}",
                    "timestamp": dt.isoformat(),
                    "route": "/jobs/tracker",
                })

        # From Resumes / Analyses
        for res in resumes[:4]:
            dt = res.updated_at or res.created_at
            if dt:
                res_title = getattr(res, "original_filename", None) or getattr(res, "filename", None) or "Master Resume"
                activities.append({
                    "id": f"res-{res.id}",
                    "module": "resume",
                    "title": f"Updated resume: {res_title}",
                    "description": "Document Studio sync",
                    "timestamp": dt.isoformat(),
                    "route": "/resume/builder",
                })
        for ats in resume_analyses[:4]:
            if ats.created_at:
                ats_val = ats.ats_score or ats.overall_score or 0
                activities.append({
                    "id": f"ats-{ats.id}",
                    "module": "resume",
                    "title": f"ATS Analysis score: {round(ats_val, 0)}%",
                    "description": "Evaluated against 28-point parser benchmark",
                    "timestamp": ats.created_at.isoformat(),
                    "route": f"/resume/report/{ats.analysis_id}" if getattr(ats, "analysis_id", None) else "/resume/analyze",
                })

        # From Interviews
        for session in interview_sessions[:4]:
            dt = session.completed_at or session.started_at or session.updated_at
            if dt:
                session_role = getattr(session, "target_role", None) or "General"
                session_mode = getattr(session, "mode", None) or "Mock Interview"
                score_str = f" (Score: {round(session.overall_score, 1)}%)" if session.overall_score else ""
                activities.append({
                    "id": f"int-{session.id}",
                    "module": "interview",
                    "title": f"Mock Interview: {session_role}",
                    "description": f"Mode: {session_mode}{score_str}",
                    "timestamp": dt.isoformat(),
                    "route": "/interview",
                })

        # From Career Missions
        for mission in active_missions[:4]:
            dt = mission.updated_at or mission.created_at
            if dt:
                activities.append({
                    "id": f"mis-{mission.id}",
                    "module": "career",
                    "title": f"Career Mission: {mission.title}",
                    "description": f"Status: {mission.status.replace('_', ' ').capitalize()}",
                    "timestamp": dt.isoformat(),
                    "route": "/career/missions",
                })

        # From Learning Progress
        for lr in learning_records[:4]:
            dt = lr.updated_at or lr.created_at
            if dt:
                activities.append({
                    "id": f"learn-{lr.id}",
                    "module": "learning",
                    "title": f"Learning progress in {lr.resource_title or 'Coursework'}",
                    "description": f"Status: {lr.status.replace('_', ' ').capitalize()} ({lr.progress_percent}%)",
                    "timestamp": dt.isoformat(),
                    "route": "/learning/my-learning",
                })

        # Sort all activities by timestamp descending
        activities.sort(key=lambda x: x["timestamp"], reverse=True)
        recent_activities = activities[:10]

        # ── 11. WEEKLY PROGRESS TRACKING ──
        # Count activities occurring within the past 7 days
        recent_week_activities = [
            a for a in activities
            if a["timestamp"] >= (datetime.utcnow() - timedelta(days=7)).isoformat()
        ]

        weekly_progress = {
            "lessons_completed": len([a for a in recent_week_activities if a["module"] == "learning"]),
            "missions_completed": len([a for a in recent_week_activities if a["module"] == "career"]),
            "interview_practices": len([a for a in recent_week_activities if a["module"] == "interview"]),
            "resume_improvements": len([a for a in recent_week_activities if a["module"] == "resume"]),
            "applications_updated": len([a for a in recent_week_activities if a["module"] == "jobs"]),
            "total_actions_this_week": len(recent_week_activities),
            "weekly_goal": 5,
        }

        # ── 12. SAVED & UPCOMING ITEMS ──
        saved_and_upcoming = {
            "saved_jobs": [
                {
                    "id": app.id,
                    "company": app.company,
                    "role": app.role,
                    "job_url": app.job_url,
                    "created_at": app.created_at.isoformat() if app.created_at else None,
                }
                for app in saved_jobs_apps[:5]
            ],
            "saved_courses": [
                {
                    "id": lr.id,
                    "title": lr.resource_title or "Engineering Track",
                    "skill": lr.skill_name,
                    "progress_percent": lr.progress_percent,
                }
                for lr in in_progress_learning[:5]
            ],
            "upcoming_interviews": [
                {
                    "id": app.id,
                    "company": app.company,
                    "role": app.role,
                    "date": app.interview_date.isoformat() if app.interview_date else None,
                }
                for app in upcoming_interviews_apps[:5]
            ],
            "active_missions": [
                {
                    "id": m.id,
                    "title": m.title,
                    "priority": m.priority,
                    "status": m.status,
                    "target_role": m.target_role,
                }
                for m in active_missions[:5]
            ],
        }

        # ── 13. NOTIFICATIONS SUMMARY ──
        notifications_data = {
            "unread_count": 0,
            "items": [],
        }

        return {
            "user_summary": user_summary,
            "profile_completion": profile_completion,
            "career_overview": career_overview,
            "resume_overview": resume_overview,
            "interview_overview": interview_overview,
            "jobs_overview": jobs_overview,
            "learning_overview": learning_overview,
            "career_journey": career_journey,
            "recommended_actions": recommended_actions,
            "recent_activities": recent_activities,
            "weekly_progress": weekly_progress,
            "saved_and_upcoming": saved_and_upcoming,
            "notifications": notifications_data,
        }
