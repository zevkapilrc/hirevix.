"""
Hirevix Shared Career Intelligence Engine (Career OS Service V1.0)

Unifies user intelligence across Career, Jobs, Interview, Learning, and Resume:
- Single strict user-isolated context aggregator backed by SQLite / PostgreSQL
- Zero fabricated skills, zero fake scores, explicit evidence provenance
- Skill Provenance tracking: verified_activity | user_confirmed | resume_extracted
- Role-specific Career Gap Analysis combining profile + resume + saved jobs + interview weaknesses
- Persistent Career Goals & Milestones CRUD synced with target_role
- Unified Chronological Activity Event Engine (CareerActivityEvent)
- Grounded Career AI Assistant via centralized Hirevix AI Core (Gemini + Groq)
"""

from __future__ import annotations

import logging
import re
from collections import Counter
from datetime import datetime, timedelta
from typing import Any, Dict, List, Optional

from sqlalchemy import desc
from sqlalchemy.orm import Session

from ..models.application import JobApplication
from ..models.ats import ATSResult
from ..models.career_activity import (
    CareerActivityEvent,
    JobAlertPreference,
    LearningRoadmapState,
)
from ..models.career_intelligence_system import CareerMission, PassportEvidence
from ..models.career_profile import CareerGoal, CareerProfile, UserLearningProgress
from ..models.interview import InterviewSession, InterviewStrength, InterviewWeakness
from ..models.master_profile import (
    UserCertification,
    UserEducation,
    UserExperience,
    UserMasterProfile,
    UserPreference,
    UserProject,
    UserSkill,
)
from ..models.resume import Resume, ResumeAnalysis
from ..models.user import User
from .ai_core.gateway import ai_core_gateway
from .ai_core.types import AIRequest
from .master_profile_service import get_full_profile_bundle, sync_to_career_profile

logger = logging.getLogger("hirevix.career_os")


# ── Justified Role Competency Frameworks (used strictly for transparent gap comparison) ──
ROLE_SKILL_FRAMEWORKS: Dict[str, Dict[str, Any]] = {
    "AI Engineer": {
        "required_skills": ["Python", "SQL", "Machine Learning", "Deep Learning", "PyTorch", "FastAPI", "Docker", "RAG / LLMs", "Cloud Deployment"],
        "recommended_projects": ["Production RAG API with FastAPI & Vector Search", "Fine-tuned / Evaluated ML Classification Service in Docker"],
        "recommended_certs": ["DeepLearning.AI Machine Learning Specialization", "AWS / Google Cloud ML Fundamentals"],
        "learning_path_id": "ai-engineer",
    },
    "AI Systems Engineer": {
        "required_skills": ["Python", "FastAPI", "SQL", "LLM Orchestration", "RAG / Vector DB", "Docker", "Async Programming", "Evaluation & Guardrails"],
        "recommended_projects": ["Multi-Provider LLM Router & Evaluation Pipeline", "Containerized Semantic Search Backend"],
        "recommended_certs": ["DeepLearning.AI Generative AI Engineering"],
        "learning_path_id": "ai-engineer",
    },
    "Machine Learning Engineer": {
        "required_skills": ["Python", "SQL", "Scikit-Learn", "PyTorch", "Statistics", "Feature Engineering", "Docker", "MLOps", "Model Monitoring"],
        "recommended_projects": ["End-to-End Training & Serving Pipeline with Drift Monitoring", "Automated Feature Store & Inference Service"],
        "recommended_certs": ["Google Cloud Professional ML Engineer", "AWS Certified Machine Learning"],
        "learning_path_id": "ai-engineer",
    },
    "Data Scientist": {
        "required_skills": ["Python", "SQL", "Statistics", "Machine Learning", "Pandas", "Data Visualization", "A/B Testing", "Scikit-Learn"],
        "recommended_projects": ["Experimentation & Uplift Modeling Case Study", "Predictive Analytics Notebook with Business KPI Dashboard"],
        "recommended_certs": ["Kaggle Data Science Tracks", "IBM / Coursera Data Science"],
        "learning_path_id": "data-scientist",
    },
    "Data Analyst": {
        "required_skills": ["SQL", "Excel", "Python", "Data Visualization", "Power BI / Tableau", "Statistics", "Data Cleaning"],
        "recommended_projects": ["Executive Cohort & Retention SQL + BI Dashboard", "Automated ETL & Anomaly Report"],
        "recommended_certs": ["Google Data Analytics Professional Certificate"],
        "learning_path_id": "data-scientist",
    },
    "Full Stack Developer": {
        "required_skills": ["TypeScript", "React", "Next.js", "Node.js", "Python / FastAPI", "PostgreSQL", "REST APIs", "Docker", "Git"],
        "recommended_projects": ["Full-Stack SaaS App with Auth, Postgres & CI/CD", "Real-Time Collaborative Workspace"],
        "recommended_certs": ["Meta Front-End / Full-Stack Certificate"],
        "learning_path_id": "full-stack-developer",
    },
    "Backend Developer": {
        "required_skills": ["Python", "Node.js / Go", "PostgreSQL", "REST / GraphQL APIs", "Redis", "Docker", "System Design", "Testing"],
        "recommended_projects": ["High-Throughput API Gateway with Rate Limiting & Redis", "Event-Driven Background Worker System"],
        "recommended_certs": ["AWS Certified Developer Associate"],
        "learning_path_id": "backend-cloud-engineer",
    },
    "Frontend Developer": {
        "required_skills": ["TypeScript", "React", "Next.js", "CSS / Tailwind", "State Management", "Web Accessibility", "Testing", "Web Performance"],
        "recommended_projects": ["Accessible Design System Component Library", "Performance-Audited Next.js Storefront"],
        "recommended_certs": ["Meta Front-End Developer Certificate"],
        "learning_path_id": "full-stack-developer",
    },
    "Cloud Engineer": {
        "required_skills": ["AWS / GCP / Azure", "Linux", "Docker", "Kubernetes", "Terraform", "CI/CD", "Networking", "IAM Security"],
        "recommended_projects": ["Multi-Environment Terraform Infrastructure Blueprint", "Zero-Downtime Kubernetes Deployment Pipeline"],
        "recommended_certs": ["AWS Solutions Architect Associate", "Google Cloud Associate Cloud Engineer"],
        "learning_path_id": "backend-cloud-engineer",
    },
    "DevOps Engineer": {
        "required_skills": ["Linux", "Docker", "Kubernetes", "CI/CD", "Terraform", "Git", "Observability", "Python / Bash"],
        "recommended_projects": ["Automated CI/CD + Prometheus/Grafana Stack", "Infrastructure-as-Code Staging Environment"],
        "recommended_certs": ["Certified Kubernetes Administrator (CKA)"],
        "learning_path_id": "backend-cloud-engineer",
    },
    "Cybersecurity Analyst": {
        "required_skills": ["Network Security", "Linux", "SIEM", "OWASP Top 10", "Vulnerability Assessment", "Incident Response", "IAM", "Python"],
        "recommended_projects": ["SIEM Log Detection & Alert Rule Lab", "Web App OWASP Security Audit Report"],
        "recommended_certs": ["CompTIA Security+", "ISC2 Certified in Cybersecurity"],
        "learning_path_id": "cybersecurity-analyst",
    },
    "UI/UX Designer": {
        "required_skills": ["Figma", "Design Systems", "Wireframing", "Prototyping", "User Research", "Usability Testing", "Information Architecture"],
        "recommended_projects": ["End-to-End SaaS UX Case Study with Usability Testing", "Multi-Theme Component Token Library in Figma"],
        "recommended_certs": ["Google UX Design Certificate"],
        "learning_path_id": "ui-ux-designer",
    },
    "Product Manager": {
        "required_skills": ["Product Strategy", "User Research", "PRD Writing", "SQL / Analytics", "Roadmapping", "A/B Testing", "Stakeholder Alignment"],
        "recommended_projects": ["0-to-1 Product Spec, Metrics Tree & Launch Plan", "Onboarding Funnel Retention Tear-Down"],
        "recommended_certs": ["Software Product Management Specialization"],
        "learning_path_id": "product-manager",
    },
    "Software Engineer": {
        "required_skills": ["Python / Java / TypeScript", "Data Structures & Algorithms", "SQL", "REST APIs", "Git", "System Design", "Unit Testing", "Docker"],
        "recommended_projects": ["Production Web Service with Automated Tests & Docker", "Clean-Architecture CLI or API Tooling"],
        "recommended_certs": ["freeCodeCamp / OSS CS Foundations"],
        "learning_path_id": "full-stack-developer",
    },
}


def _norm(value: Optional[str]) -> str:
    return re.sub(r"\s+", " ", (value or "").strip().lower())


def _match_framework_role(role_name: str) -> tuple[str, Dict[str, Any]]:
    target = _norm(role_name)
    if not target:
        return "Software Engineer", ROLE_SKILL_FRAMEWORKS["Software Engineer"]
    for key, spec in ROLE_SKILL_FRAMEWORKS.items():
        if _norm(key) == target:
            return key, spec
    for key, spec in ROLE_SKILL_FRAMEWORKS.items():
        k_norm = _norm(key)
        if k_norm in target or target in k_norm:
            return key, spec
    if any(tok in target for tok in ("ai", "llm", "genai", "ml", "machine learning")):
        return "AI Engineer", ROLE_SKILL_FRAMEWORKS["AI Engineer"]
    if "data analyst" in target or "bi analyst" in target:
        return "Data Analyst", ROLE_SKILL_FRAMEWORKS["Data Analyst"]
    if "data scientist" in target:
        return "Data Scientist", ROLE_SKILL_FRAMEWORKS["Data Scientist"]
    if "backend" in target or "api" in target:
        return "Backend Developer", ROLE_SKILL_FRAMEWORKS["Backend Developer"]
    if "frontend" in target or "react" in target or "ui developer" in target:
        return "Frontend Developer", ROLE_SKILL_FRAMEWORKS["Frontend Developer"]
    if "full" in target:
        return "Full Stack Developer", ROLE_SKILL_FRAMEWORKS["Full Stack Developer"]
    if "devops" in target or "sre" in target:
        return "DevOps Engineer", ROLE_SKILL_FRAMEWORKS["DevOps Engineer"]
    if "cloud" in target:
        return "Cloud Engineer", ROLE_SKILL_FRAMEWORKS["Cloud Engineer"]
    if "security" in target or "cyber" in target:
        return "Cybersecurity Analyst", ROLE_SKILL_FRAMEWORKS["Cybersecurity Analyst"]
    if "design" in target or "ux" in target:
        return "UI/UX Designer", ROLE_SKILL_FRAMEWORKS["UI/UX Designer"]
    if "product manager" in target or "pm" == target:
        return "Product Manager", ROLE_SKILL_FRAMEWORKS["Product Manager"]
    return role_name or "Software Engineer", ROLE_SKILL_FRAMEWORKS["Software Engineer"]


def _skill_matches(user_skills_lower: List[str], required: str) -> bool:
    parts = [p.strip().lower() for p in re.split(r"[/,&]", required) if p.strip()]
    for req in parts:
        for us in user_skills_lower:
            if us == req or req in us or (len(us) >= 3 and us in req):
                return True
    return False


class CareerOSService:
    """Unified Career Operating System orchestrator shared across Career, Jobs, Interview, Learning."""

    @staticmethod
    def record_activity(
        db: Session,
        user_id: int,
        event_type: str,
        source_page: str,
        title: str,
        summary: str = "",
        entity_type: Optional[str] = None,
        entity_id: Optional[str] = None,
        metadata: Optional[Dict[str, Any]] = None,
        dedupe_minutes: int = 5,
    ) -> Optional[CareerActivityEvent]:
        """Persist a real user activity event with short-window deduplication."""
        try:
            clean_type = (event_type or "activity").strip().lower()[:64]
            clean_page = (source_page or "career").strip().lower()[:32]
            clean_title = (title or clean_type).strip()[:250]
            clean_entity_id = str(entity_id)[:160] if entity_id is not None else None

            if dedupe_minutes > 0 and clean_entity_id:
                cutoff = datetime.utcnow() - timedelta(minutes=dedupe_minutes)
                recent = (
                    db.query(CareerActivityEvent)
                    .filter(
                        CareerActivityEvent.user_id == user_id,
                        CareerActivityEvent.event_type == clean_type,
                        CareerActivityEvent.entity_id == clean_entity_id,
                        CareerActivityEvent.created_at >= cutoff,
                    )
                    .first()
                )
                if recent:
                    return recent

            ev = CareerActivityEvent(
                user_id=user_id,
                event_type=clean_type,
                source_page=clean_page,
                entity_type=entity_type,
                entity_id=clean_entity_id,
                title=clean_title,
                summary=(summary or "")[:1000] if summary else None,
                metadata_json=metadata or {},
            )
            db.add(ev)
            db.commit()
            db.refresh(ev)
            return ev
        except Exception as exc:
            logger.warning("Failed to record activity %s for user=%s: %s", event_type, user_id, exc)
            db.rollback()
            return None

    @staticmethod
    def list_activities(
        db: Session,
        user_id: int,
        source_page: Optional[str] = None,
        event_type: Optional[str] = None,
        limit: int = 40,
    ) -> List[Dict[str, Any]]:
        query = db.query(CareerActivityEvent).filter(CareerActivityEvent.user_id == user_id)
        if source_page and source_page.lower() != "all":
            query = query.filter(CareerActivityEvent.source_page == source_page.lower())
        if event_type and event_type.lower() != "all":
            query = query.filter(CareerActivityEvent.event_type == event_type.lower())
        rows = query.order_by(desc(CareerActivityEvent.created_at)).limit(min(max(limit, 1), 100)).all()
        return [
            {
                "id": r.id,
                "event_type": r.event_type,
                "source_page": r.source_page,
                "entity_type": r.entity_type,
                "entity_id": r.entity_id,
                "title": r.title,
                "summary": r.summary,
                "metadata": r.metadata_json or {},
                "created_at": r.created_at.isoformat() if r.created_at else None,
            }
            for r in rows
        ]

    @staticmethod
    def list_goals(db: Session, user_id: int) -> List[Dict[str, Any]]:
        rows = (
            db.query(CareerGoal)
            .filter(CareerGoal.user_id == user_id)
            .order_by(desc(CareerGoal.updated_at), desc(CareerGoal.created_at))
            .all()
        )
        return [CareerOSService._serialize_goal(g) for g in rows]

    @staticmethod
    def _serialize_goal(g: CareerGoal) -> Dict[str, Any]:
        milestones = g.milestones if isinstance(g.milestones, list) else []
        return {
            "id": g.id,
            "title": g.title,
            "description": g.description or "",
            "goal_type": g.goal_type or "career",
            "target_role": g.target_role or "",
            "target_date": g.target_date.isoformat()[:10] if g.target_date else None,
            "status": g.status or "active",
            "progress_percent": round(float(g.progress_percent or 0), 1),
            "milestones": milestones,
            "required_skills": g.required_skills if isinstance(g.required_skills, list) else [],
            "created_at": g.created_at.isoformat() if g.created_at else None,
            "updated_at": g.updated_at.isoformat() if g.updated_at else None,
        }

    @staticmethod
    def create_goal(db: Session, user: User, payload: Dict[str, Any]) -> Dict[str, Any]:
        title = str(payload.get("title") or "").strip()[:200]
        if not title:
            raise ValueError("Goal title is required.")
        target_role = str(payload.get("target_role") or "").strip()[:150] or None
        raw_milestones = payload.get("milestones") if isinstance(payload.get("milestones"), list) else []
        clean_milestones = []
        for idx, m in enumerate(raw_milestones[:20]):
            if isinstance(m, dict) and str(m.get("title") or "").strip():
                clean_milestones.append({
                    "id": str(m.get("id") or f"ms-{idx + 1}"),
                    "title": str(m["title"]).strip()[:180],
                    "completed": bool(m.get("completed", False)),
                    "due_date": str(m.get("due_date") or "").strip() or None,
                })
            elif isinstance(m, str) and m.strip():
                clean_milestones.append({
                    "id": f"ms-{idx + 1}",
                    "title": m.strip()[:180],
                    "completed": False,
                    "due_date": None,
                })

        if not clean_milestones and target_role:
            _, fw = _match_framework_role(target_role)
            for idx, req in enumerate(fw["required_skills"][:4]):
                clean_milestones.append({
                    "id": f"ms-auto-{idx + 1}",
                    "title": f"Demonstrate practical mastery in {req}",
                    "completed": False,
                    "due_date": None,
                })

        completed_cnt = sum(1 for m in clean_milestones if m.get("completed"))
        progress = round((completed_cnt / len(clean_milestones)) * 100, 1) if clean_milestones else 0.0

        parsed_date = None
        if payload.get("target_date"):
            try:
                parsed_date = datetime.fromisoformat(str(payload["target_date"])[:10])
            except Exception:
                parsed_date = None

        goal = CareerGoal(
            user_id=user.id,
            title=title,
            description=str(payload.get("description") or "").strip()[:1000] or None,
            goal_type=str(payload.get("goal_type") or "career").strip()[:50],
            target_role=target_role,
            target_date=parsed_date,
            status="completed" if progress == 100 and clean_milestones else "active",
            progress_percent=progress,
            milestones=clean_milestones,
            required_skills=payload.get("required_skills") if isinstance(payload.get("required_skills"), list) else [],
        )
        db.add(goal)

        # Sync primary goal target_role into Master Profile if requested
        if payload.get("is_primary") and target_role:
            mp = db.query(UserMasterProfile).filter(UserMasterProfile.user_id == user.id).first()
            if mp:
                mp.primary_career_goal = target_role
            pref = db.query(UserPreference).filter(UserPreference.user_id == user.id).first()
            if pref:
                roles = list(pref.preferred_roles or [])
                if target_role not in roles:
                    pref.preferred_roles = [target_role] + roles[:4]
            db.flush()
            sync_to_career_profile(db, user)

        db.commit()
        db.refresh(goal)
        CareerOSService.record_activity(
            db,
            user_id=user.id,
            event_type="career_goal_changed",
            source_page="career",
            entity_type="goal",
            entity_id=str(goal.id),
            title=f"Added career goal: {goal.title}",
            summary=f"Target role: {target_role or 'General'} · {len(clean_milestones)} milestones",
        )
        return CareerOSService._serialize_goal(goal)

    @staticmethod
    def update_goal(db: Session, user: User, goal_id: int, payload: Dict[str, Any]) -> Dict[str, Any]:
        goal = db.query(CareerGoal).filter(CareerGoal.id == goal_id, CareerGoal.user_id == user.id).first()
        if not goal:
            raise ValueError("Career goal not found.")

        prev_done = sum(1 for m in (goal.milestones or []) if isinstance(m, dict) and m.get("completed"))

        if "title" in payload and str(payload["title"]).strip():
            goal.title = str(payload["title"]).strip()[:200]
        if "description" in payload:
            goal.description = str(payload["description"] or "").strip()[:1000] or None
        if "target_role" in payload:
            goal.target_role = str(payload["target_role"] or "").strip()[:150] or None
        if "target_date" in payload:
            try:
                goal.target_date = datetime.fromisoformat(str(payload["target_date"])[:10]) if payload["target_date"] else None
            except Exception:
                pass
        if "milestones" in payload and isinstance(payload["milestones"], list):
            clean = []
            for idx, m in enumerate(payload["milestones"][:20]):
                if isinstance(m, dict) and str(m.get("title") or "").strip():
                    clean.append({
                        "id": str(m.get("id") or f"ms-{idx + 1}"),
                        "title": str(m["title"]).strip()[:180],
                        "completed": bool(m.get("completed", False)),
                        "due_date": m.get("due_date"),
                    })
            goal.milestones = clean

        ms_list = goal.milestones if isinstance(goal.milestones, list) else []
        done_cnt = sum(1 for m in ms_list if isinstance(m, dict) and m.get("completed"))
        if ms_list:
            goal.progress_percent = round((done_cnt / len(ms_list)) * 100, 1)
            goal.status = payload.get("status") or ("completed" if done_cnt == len(ms_list) else "active")
        elif "progress_percent" in payload:
            goal.progress_percent = max(0.0, min(100.0, float(payload["progress_percent"])))
            if "status" in payload:
                goal.status = str(payload["status"])
        elif "status" in payload:
            goal.status = str(payload["status"])

        goal.updated_at = datetime.utcnow()
        db.commit()
        db.refresh(goal)

        evt_type = "milestone_completed" if done_cnt > prev_done else "career_goal_changed"
        CareerOSService.record_activity(
            db,
            user_id=user.id,
            event_type=evt_type,
            source_page="career",
            entity_type="goal",
            entity_id=str(goal.id),
            title=f"Updated goal: {goal.title} ({int(goal.progress_percent)}%)",
            summary=f"{done_cnt}/{len(ms_list)} milestones complete",
        )
        return CareerOSService._serialize_goal(goal)

    @staticmethod
    def delete_goal(db: Session, user_id: int, goal_id: int) -> bool:
        goal = db.query(CareerGoal).filter(CareerGoal.id == goal_id, CareerGoal.user_id == user_id).first()
        if not goal:
            return False
        db.delete(goal)
        db.commit()
        return True

    @staticmethod
    def confirm_user_skill(
        db: Session,
        user: User,
        skill_name: str,
        category: str = "technical",
        proficiency_level: str = "intermediate",
        years_of_experience: Optional[float] = None,
    ) -> Dict[str, Any]:
        clean_name = (skill_name or "").strip()[:140]
        if not clean_name:
            raise ValueError("Skill name is required.")

        existing = (
            db.query(UserSkill)
            .filter(UserSkill.user_id == user.id)
            .all()
        )
        matched = next((s for s in existing if s.skill_name.strip().lower() == clean_name.lower()), None)
        if matched:
            matched.confirmed = True
            if matched.verification_status == "ai_suggested":
                matched.verification_status = "self_reported"
            matched.proficiency_level = proficiency_level or matched.proficiency_level
            matched.skill_category = category or matched.skill_category
            if years_of_experience is not None:
                matched.years_of_experience = years_of_experience
        else:
            matched = UserSkill(
                user_id=user.id,
                skill_name=clean_name,
                skill_category=category or "technical",
                proficiency_level=proficiency_level or "intermediate",
                years_of_experience=years_of_experience,
                verification_status="self_reported",
                confirmed=True,
            )
            db.add(matched)
        db.flush()
        sync_to_career_profile(db, user)
        db.commit()
        db.refresh(matched)

        CareerOSService.record_activity(
            db,
            user_id=user.id,
            event_type="skill_confirmed",
            source_page="career",
            entity_type="skill",
            entity_id=clean_name.lower(),
            title=f"Confirmed skill: {clean_name} ({matched.proficiency_level})",
            summary="Verified by candidate in Master Career Profile",
        )
        return {
            "id": matched.id,
            "skill_name": matched.skill_name,
            "category": matched.skill_category,
            "proficiency_level": matched.proficiency_level,
            "verification_status": matched.verification_status,
            "confirmed": matched.confirmed,
        }

    @staticmethod
    def get_learning_state(db: Session, user: User) -> Dict[str, Any]:
        row = db.query(LearningRoadmapState).filter(LearningRoadmapState.user_id == user.id).first()
        if not row:
            # Determine initial active_path_id from target role without forcing static data
            mp = db.query(UserMasterProfile).filter(UserMasterProfile.user_id == user.id).first()
            target_role = (mp.primary_career_goal if mp and mp.primary_career_goal else "")
            _, fw = _match_framework_role(target_role)
            row = LearningRoadmapState(
                user_id=user.id,
                active_path_id=fw.get("learning_path_id", "ai-engineer"),
                status="active",
                enrolled_path_ids=[fw.get("learning_path_id", "ai-engineer")],
                enrolled_course_ids=[],
                completed_module_ids=[],
                completed_lesson_ids=[],
                completed_project_ids=[],
                saved_resource_ids=[],
                custom_goals=[],
                weekly_hours_target=8,
                logged_hours=0.0,
            )
            db.add(row)
            db.commit()
            db.refresh(row)

        return {
            "active_path_id": row.active_path_id or "ai-engineer",
            "status": row.status or "active",
            "enrolled_path_ids": row.enrolled_path_ids or [],
            "enrolled_course_ids": row.enrolled_course_ids or [],
            "completed_module_ids": row.completed_module_ids or [],
            "completed_lesson_ids": row.completed_lesson_ids or [],
            "completed_project_ids": row.completed_project_ids or [],
            "saved_resource_ids": row.saved_resource_ids or [],
            "custom_goals": row.custom_goals or [],
            "weekly_hours_target": row.weekly_hours_target or 8,
            "logged_hours": round(float(row.logged_hours or 0.0), 1),
            "updated_at": row.updated_at.isoformat() if row.updated_at else None,
        }

    @staticmethod
    def update_learning_state(db: Session, user: User, payload: Dict[str, Any]) -> Dict[str, Any]:
        row = db.query(LearningRoadmapState).filter(LearningRoadmapState.user_id == user.id).first()
        if not row:
            CareerOSService.get_learning_state(db, user)
            row = db.query(LearningRoadmapState).filter(LearningRoadmapState.user_id == user.id).first()

        prev_modules = set(row.completed_module_ids or [])
        prev_lessons = set(row.completed_lesson_ids or [])
        prev_projects = set(row.completed_project_ids or [])

        list_fields = (
            "enrolled_path_ids",
            "enrolled_course_ids",
            "completed_module_ids",
            "completed_lesson_ids",
            "completed_project_ids",
            "saved_resource_ids",
            "custom_goals",
        )
        for field in list_fields:
            if field in payload and isinstance(payload[field], list):
                setattr(row, field, payload[field])
        if "active_path_id" in payload and payload["active_path_id"]:
            row.active_path_id = str(payload["active_path_id"])[:120]
        if "status" in payload and payload["status"] in ("active", "paused", "completed"):
            row.status = payload["status"]
        if "weekly_hours_target" in payload and payload["weekly_hours_target"] is not None:
            row.weekly_hours_target = max(1, min(60, int(payload["weekly_hours_target"])))
        if "logged_hours" in payload and payload["logged_hours"] is not None:
            row.logged_hours = max(0.0, float(payload["logged_hours"]))

        row.updated_at = datetime.utcnow()
        db.commit()
        db.refresh(row)

        new_modules = set(row.completed_module_ids or []) - prev_modules
        new_lessons = set(row.completed_lesson_ids or []) - prev_lessons
        new_projects = set(row.completed_project_ids or []) - prev_projects

        for mid in new_modules:
            CareerOSService.record_activity(
                db,
                user_id=user.id,
                event_type="milestone_completed",
                source_page="learning",
                entity_type="module",
                entity_id=str(mid),
                title=f"Completed learning milestone: {mid}",
                summary="Recorded verified learning progression",
            )
        for lid in new_lessons:
            CareerOSService.record_activity(
                db,
                user_id=user.id,
                event_type="lesson_completed",
                source_page="learning",
                entity_type="lesson",
                entity_id=str(lid),
                title=f"Completed lesson / resource: {lid}",
                summary="Completed in Personalized Learning Hub",
            )
        for pid in new_projects:
            CareerOSService.record_activity(
                db,
                user_id=user.id,
                event_type="project_submitted",
                source_page="learning",
                entity_type="project",
                entity_id=str(pid),
                title=f"Completed hands-on learning project: {pid}",
                summary="Added practical build evidence to Learning & Career",
            )

        return CareerOSService.get_learning_state(db, user)

    @staticmethod
    def get_job_alerts(db: Session, user: User) -> Dict[str, Any]:
        row = db.query(JobAlertPreference).filter(JobAlertPreference.user_id == user.id).first()
        mp = db.query(UserMasterProfile).filter(UserMasterProfile.user_id == user.id).first()
        pref = db.query(UserPreference).filter(UserPreference.user_id == user.id).first()
        if not row:
            return {
                "enabled": False,
                "target_role": (mp.primary_career_goal if mp else None) or "",
                "keywords": [],
                "locations": list(pref.preferred_locations or []) if pref else [],
                "work_modes": list(pref.work_modes or []) if pref else [],
                "employment_types": list(pref.employment_types or []) if pref else [],
                "frequency": "daily",
                "updated_at": None,
            }
        return {
            "enabled": bool(row.enabled),
            "target_role": row.target_role or "",
            "keywords": row.keywords or [],
            "locations": row.locations or [],
            "work_modes": row.work_modes or [],
            "employment_types": row.employment_types or [],
            "frequency": row.frequency or "daily",
            "updated_at": row.updated_at.isoformat() if row.updated_at else None,
        }

    @staticmethod
    def update_job_alerts(db: Session, user: User, payload: Dict[str, Any]) -> Dict[str, Any]:
        row = db.query(JobAlertPreference).filter(JobAlertPreference.user_id == user.id).first()
        if not row:
            row = JobAlertPreference(user_id=user.id)
            db.add(row)
        if "enabled" in payload:
            row.enabled = bool(payload["enabled"])
        if "target_role" in payload:
            row.target_role = str(payload["target_role"] or "").strip()[:200] or None
        for lf in ("keywords", "locations", "work_modes", "employment_types"):
            if lf in payload and isinstance(payload[lf], list):
                setattr(row, lf, [str(x).strip() for x in payload[lf] if str(x).strip()][:12])
        if "frequency" in payload and payload["frequency"] in ("daily", "weekly"):
            row.frequency = payload["frequency"]
        row.updated_at = datetime.utcnow()
        db.commit()
        db.refresh(row)

        CareerOSService.record_activity(
            db,
            user_id=user.id,
            event_type="job_alert_updated",
            source_page="jobs",
            entity_type="job_alert",
            entity_id=str(user.id),
            title=f"{'Enabled' if row.enabled else 'Paused'} {row.frequency} job alerts",
            summary=f"Role: {row.target_role or 'Any'} · Locations: {', '.join(row.locations or ['Any'])}",
        )
        return CareerOSService.get_job_alerts(db, user)

    @staticmethod
    def get_unified_context(db: Session, user: User) -> Dict[str, Any]:
        """
        Single strict user-isolated Career Intelligence payload consumed across
        Career, Jobs, Interview, and Learning. Zero fabrication.
        """
        master_bundle = get_full_profile_bundle(db, user)
        personal = master_bundle.get("personal", {})
        preferences = master_bundle.get("preferences", {})
        education = master_bundle.get("education", [])
        experience = master_bundle.get("experience", [])
        projects = master_bundle.get("projects", [])
        certifications = master_bundle.get("certifications", [])
        master_skills = master_bundle.get("skills", [])
        profile_completion = float((master_bundle.get("completion") or {}).get("percentage") or 0.0)

        # Active Resume + ATS + Extracted Intelligence
        latest_resume = (
            db.query(Resume)
            .filter(Resume.user_id == user.id)
            .order_by(desc(Resume.updated_at), desc(Resume.id))
            .first()
        )
        resume_count = db.query(Resume).filter(Resume.user_id == user.id).count()
        latest_ats = None
        latest_analysis = None
        if latest_resume:
            latest_ats = (
                db.query(ATSResult)
                .filter(ATSResult.resume_id == latest_resume.id)
                .order_by(desc(ATSResult.created_at))
                .first()
            )
            latest_analysis = (
                db.query(ResumeAnalysis)
                .filter(ResumeAnalysis.resume_id == latest_resume.id)
                .order_by(desc(ResumeAnalysis.created_at))
                .first()
            )

        career_profile = (
            db.query(CareerProfile)
            .filter(CareerProfile.user_id == user.id)
            .order_by(desc(CareerProfile.updated_at))
            .first()
        )

        # Resolve target role truthfully
        target_role = (
            personal.get("primary_career_goal")
            or (preferences.get("preferred_roles") or [None])[0]
            or (career_profile.target_role if career_profile else None)
            or ""
        )
        canonical_role, framework = _match_framework_role(target_role) if target_role else ("", {})

        # Skill provenance merge (strictly real evidence)
        skill_records: Dict[str, Dict[str, Any]] = {}

        def _ensure_skill(name: str, category: str = "technical") -> Dict[str, Any]:
            k = name.strip().lower()
            if k not in skill_records:
                skill_records[k] = {
                    "skill_name": name.strip(),
                    "category": category or "technical",
                    "provenance": "resume_extracted",
                    "proficiency_level": "unverified",
                    "evidence_sources": [],
                    "interview_signal": "untested",
                    "related_projects": [],
                    "updated_at": None,
                }
            return skill_records[k]

        # 1. Resume-extracted skills
        resume_skills_pool: List[str] = []
        if latest_resume and isinstance(latest_resume.skills, list):
            resume_skills_pool.extend(str(s) for s in latest_resume.skills if s)
        if latest_analysis and isinstance(latest_analysis.skills_detected, list):
            resume_skills_pool.extend(str(s) for s in latest_analysis.skills_detected if s)
        if career_profile and isinstance(career_profile.core_skills, list):
            resume_skills_pool.extend(str(s) for s in career_profile.core_skills if s)

        for rs in resume_skills_pool:
            clean = rs.strip()
            if not clean:
                continue
            rec = _ensure_skill(clean, "technical")
            if "Active Resume" not in rec["evidence_sources"]:
                rec["evidence_sources"].append("Active Resume")

        # 2. User-confirmed Master Profile skills
        for ms in master_skills:
            sname = (ms.get("skill_name") or "").strip()
            if not sname:
                continue
            rec = _ensure_skill(sname, ms.get("skill_category") or "technical")
            rec["proficiency_level"] = ms.get("proficiency_level") or "intermediate"
            rec["updated_at"] = ms.get("updated_at")
            if ms.get("verification_status") == "verified":
                rec["provenance"] = "verified_activity"
                if "Verified Profile" not in rec["evidence_sources"]:
                    rec["evidence_sources"].append("Verified Profile")
            elif ms.get("confirmed", True):
                if rec["provenance"] != "verified_activity":
                    rec["provenance"] = "user_confirmed"
                if "Master Profile" not in rec["evidence_sources"]:
                    rec["evidence_sources"].append("Master Profile")

        # 3. PassportEvidence & Learning completions elevate to verified_activity
        passports = db.query(PassportEvidence).filter(PassportEvidence.user_id == user.id).all()
        for pev in passports:
            sname = (pev.skill_name or "").strip()
            if not sname:
                continue
            rec = _ensure_skill(sname, "technical")
            rec["provenance"] = "verified_activity"
            rec["proficiency_level"] = "verified"
            label = f"{pev.evidence_type.replace('_', ' ').title()}: {pev.title}"
            if label not in rec["evidence_sources"]:
                rec["evidence_sources"].append(label)

        learning_progress_rows = (
            db.query(UserLearningProgress)
            .filter(UserLearningProgress.user_id == user.id)
            .all()
        )
        for lp in learning_progress_rows:
            if lp.status in ("completed", "verified") and lp.skill_name:
                rec = _ensure_skill(lp.skill_name, "technical")
                rec["provenance"] = "verified_activity"
                if "Completed Learning" not in rec["evidence_sources"]:
                    rec["evidence_sources"].append("Completed Learning")

        # Match project titles per skill
        for proj in projects:
            techs = [str(t).lower() for t in (proj.get("technologies") or [])]
            p_title = proj.get("title") or ""
            for k, rec in skill_records.items():
                if any(k in t or t in k for t in techs) and p_title:
                    rec["related_projects"].append(p_title)
                    if rec["provenance"] == "resume_extracted":
                        rec["provenance"] = "user_confirmed"

        # Interview telemetry & weak topics
        interview_sessions = (
            db.query(InterviewSession)
            .filter(InterviewSession.user_id == user.id)
            .order_by(desc(InterviewSession.started_at))
            .all()
        )
        completed_interviews = [s for s in interview_sessions if s.status == "completed" or (s.overall_score or 0) > 0]
        weakness_rows = (
            db.query(InterviewWeakness)
            .filter(InterviewWeakness.user_id == user.id)
            .order_by(desc(InterviewWeakness.occurrence_count), desc(InterviewWeakness.updated_at))
            .all()
        )
        strength_rows = (
            db.query(InterviewStrength)
            .filter(InterviewStrength.user_id == user.id)
            .order_by(desc(InterviewStrength.updated_at))
            .all()
        )

        weak_topics = [w.topic for w in weakness_rows if w.topic][:10]
        strong_topics = [st.topic for st in strength_rows if st.topic][:10]

        for k, rec in skill_records.items():
            if any(k in w.lower() or w.lower() in k for w in weak_topics):
                rec["interview_signal"] = "needs_practice"
            elif any(k in s.lower() or s.lower() in k for s in strong_topics):
                rec["interview_signal"] = "strong"
                rec["provenance"] = "verified_activity"

        avg_interview_score = (
            round(
                sum(float(s.overall_score or 0) for s in completed_interviews) / len(completed_interviews),
                1,
            )
            if completed_interviews
            else 0.0
        )

        # Jobs & Applications state
        job_apps = (
            db.query(JobApplication)
            .filter(JobApplication.user_id == user.id)
            .order_by(desc(JobApplication.updated_at))
            .all()
        )
        saved_jobs = [j for j in job_apps if j.status == "Saved"]
        applied_jobs = [j for j in job_apps if j.status != "Saved"]
        pipeline_counts = Counter(j.status for j in job_apps)

        # Learning roadmap state & goals
        learning_state = CareerOSService.get_learning_state(db, user)
        goals = CareerOSService.list_goals(db, user.id)
        activities = CareerOSService.list_activities(db, user.id, limit=25)
        job_alerts = CareerOSService.get_job_alerts(db, user)

        # Role-specific Gap Analysis (evidence-based)
        all_skill_names = [v["skill_name"] for v in skill_records.values()]
        all_skill_lower = [s.lower() for s in all_skill_names]
        verified_skill_lower = [
            k for k, rec in skill_records.items() if rec["provenance"] in ("verified_activity", "user_confirmed")
        ]

        required_skills = framework.get("required_skills", []) if framework else []
        matched_required = [s for s in required_skills if _skill_matches(all_skill_lower, s)]
        verified_required = [s for s in required_skills if _skill_matches(verified_skill_lower, s)]
        missing_required = [s for s in required_skills if not _skill_matches(all_skill_lower, s)]
        resume_only_required = [
            s for s in matched_required if not _skill_matches(verified_skill_lower, s)
        ]

        experience_gap = None
        if len(experience) == 0:
            experience_gap = "No work or internship experience added yet. Highlight academic projects or complete capstone builds."
        project_gap = None
        if len(projects) < 2 and framework:
            project_gap = f"Add {2 - len(projects)} deployed project(s) demonstrating {', '.join(missing_required[:2] or required_skills[:2])}."
        cert_gap = None
        if len(certifications) == 0 and framework and framework.get("recommended_certs"):
            cert_gap = f"Optional credential to strengthen review: {framework['recommended_certs'][0]}."

        # Explainable Readiness Breakdown (zero hardcoded defaults)
        ats_val = float(latest_ats.overall_score) if latest_ats and latest_ats.overall_score is not None else 0.0
        skill_cov_val = round((len(matched_required) / len(required_skills)) * 100, 1) if required_skills else (
            min(100.0, len(all_skill_names) * 10.0) if all_skill_names else 0.0
        )
        verified_ratio_val = round((len(verified_required) / len(required_skills)) * 100, 1) if required_skills else (
            round((len(verified_skill_lower) / len(all_skill_names)) * 100, 1) if all_skill_names else 0.0
        )
        project_val = min(100.0, round(len(projects) * 28.0 + len(passports) * 16.0, 1))
        learning_count = (
            len(learning_state["completed_module_ids"])
            + len(learning_state["completed_lesson_ids"])
            + len(learning_state["completed_project_ids"])
        )
        learning_val = min(100.0, round(learning_count * 12.0 + float(learning_state["logged_hours"] or 0) * 3.0, 1))

        dimensions = [
            {
                "id": "profile_foundation",
                "label": "Profile & Education",
                "score": round(profile_completion, 1),
                "weight": 0.15,
                "basis": f"{int(profile_completion)}% Master Profile completion ({len(education)} education, {len(experience)} experience records)",
            },
            {
                "id": "resume_ats",
                "label": "Resume ATS Strength",
                "score": round(ats_val, 1),
                "weight": 0.25,
                "basis": f"Latest deterministic ATS score: {int(ats_val)}%" if latest_ats else "No resume analyzed yet",
            },
            {
                "id": "skill_coverage",
                "label": "Role Skill Coverage",
                "score": skill_cov_val,
                "weight": 0.25,
                "basis": (
                    f"{len(matched_required)}/{len(required_skills)} {canonical_role} skills present ({len(verified_required)} confirmed/verified)"
                    if required_skills
                    else f"{len(all_skill_names)} skills tracked (select target role for role-specific rubric)"
                ),
            },
            {
                "id": "project_evidence",
                "label": "Projects & Proof",
                "score": project_val,
                "weight": 0.15,
                "basis": f"{len(projects)} profile project(s) + {len(passports)} verified evidence artifact(s)",
            },
            {
                "id": "interview_readiness",
                "label": "Interview Performance",
                "score": avg_interview_score,
                "weight": 0.12,
                "basis": (
                    f"{len(completed_interviews)} completed session(s), avg {avg_interview_score}%"
                    if completed_interviews
                    else "0 completed interview sessions yet"
                ),
            },
            {
                "id": "learning_momentum",
                "label": "Learning & Upskilling",
                "score": learning_val,
                "weight": 0.08,
                "basis": f"{learning_count} completed learning items · {learning_state['logged_hours']}h logged",
            },
        ]
        composite_readiness = round(
            sum(d["score"] * d["weight"] for d in dimensions),
            1,
        )

        # Adaptive interview recommendation
        if not completed_interviews:
            adaptive_difficulty = "easy" if personal.get("experience_level") == "fresher" else "medium"
        elif avg_interview_score >= 82:
            adaptive_difficulty = "hard"
        elif avg_interview_score >= 62:
            adaptive_difficulty = "medium"
        else:
            adaptive_difficulty = "easy"

        # Recommended Next Best Actions strictly derived from missing evidence
        next_actions: List[Dict[str, Any]] = []
        if not latest_resume:
            next_actions.append({
                "id": "upload_resume",
                "priority": "high",
                "title": "Upload or create your active resume",
                "reason": "Needed so ATS checks, Career Gap Analysis, Jobs Matching, and Resume Interviews reflect your actual background.",
                "module": "resume",
                "href": "/resume/analyze",
                "cta": "Analyze Resume",
            })
        if not target_role:
            next_actions.append({
                "id": "set_target_role",
                "priority": "high",
                "title": "Select a primary target role",
                "reason": "Powers role-specific skill gaps, personalized job discovery, mock interview difficulty, and your learning roadmap.",
                "module": "career",
                "href": "/career?section=goals",
                "cta": "Set Target Role",
            })
        if missing_required:
            next_actions.append({
                "id": "close_top_gap",
                "priority": "high",
                "title": f"Build & learn {missing_required[0]}",
                "reason": f"Identified as missing against {canonical_role or 'your target role'} requirements.",
                "module": "learning",
                "href": f"/learning/courses?q={missing_required[0]}",
                "cta": "Open Learning Path",
            })
        if weak_topics:
            next_actions.append({
                "id": "fix_interview_weakness",
                "priority": "high",
                "title": f"Remediate weak interview topic: {weak_topics[0]}",
                "reason": "Detected in your completed interview evaluations; practice concepts then re-test in Interview Arena.",
                "module": "learning",
                "href": f"/learning/courses?q={weak_topics[0]}",
                "cta": "Review Topic Resources",
            })
        if saved_jobs:
            top_saved = saved_jobs[0]
            next_actions.append({
                "id": "prep_saved_job",
                "priority": "medium",
                "title": f"Prepare interview for {top_saved.role} at {top_saved.company}",
                "reason": "Tailor questions directly to this saved job's requirements.",
                "module": "interview",
                "href": f"/interview/job/{top_saved.job_id or top_saved.id}?role={top_saved.role}&company={top_saved.company}",
                "cta": "Launch Job Mock",
            })

        return {
            "user_id": user.id,
            "is_cold_start": (
                profile_completion < 20
                and len(all_skill_names) == 0
                and not latest_resume
                and len(completed_interviews) == 0
            ),
            "identity": {
                "full_name": personal.get("full_name") or user.name or "",
                "email": personal.get("email") or user.email,
                "city": personal.get("city") or "",
                "country": personal.get("country") or "",
                "headline": personal.get("headline") or "",
                "professional_summary": personal.get("professional_summary") or "",
                "education_status": personal.get("education_status") or "",
                "experience_level": personal.get("experience_level") or "",
                "target_role": target_role,
                "canonical_role": canonical_role,
                "profile_completion": round(profile_completion, 1),
            },
            "preferences": {
                "preferred_roles": preferences.get("preferred_roles") or [],
                "preferred_locations": preferences.get("preferred_locations") or [],
                "preferred_industries": preferences.get("preferred_industries") or [],
                "employment_types": preferences.get("employment_types") or [],
                "work_modes": preferences.get("work_modes") or [],
                "salary_expectation": preferences.get("salary_expectation"),
                "career_timeline": preferences.get("career_timeline"),
            },
            "resume": {
                "has_resume": latest_resume is not None,
                "resume_count": resume_count,
                "active_resume_id": latest_resume.id if latest_resume else None,
                "active_resume_title": latest_resume.title if latest_resume else None,
                "ats_score": round(ats_val, 1) if latest_ats else None,
                "missing_keywords": (latest_ats.missing_keywords[:10] if latest_ats and latest_ats.missing_keywords else []),
                "updated_at": latest_resume.updated_at.isoformat() if latest_resume and latest_resume.updated_at else None,
            },
            "education_count": len(education),
            "experience_count": len(experience),
            "project_count": len(projects),
            "certification_count": len(certifications),
            "skills_intelligence": sorted(
                list(skill_records.values()),
                key=lambda x: (
                    0 if x["provenance"] == "verified_activity" else 1 if x["provenance"] == "user_confirmed" else 2,
                    x["skill_name"].lower(),
                ),
            ),
            "readiness": {
                "composite_score": composite_readiness,
                "dimensions": dimensions,
                "formula_note": "Computed strictly from Master Profile completion, deterministic ATS score, role skill overlap, verified project evidence, completed interviews, and persisted learning actions.",
            },
            "gap_analysis": {
                "target_role": canonical_role or target_role,
                "role_framework_matched": bool(canonical_role),
                "required_skills": required_skills,
                "strong_verified_skills": verified_required,
                "resume_only_unverified": resume_only_required,
                "missing_skills": missing_required,
                "interview_weak_topics": weak_topics,
                "experience_gap": experience_gap,
                "project_gap": project_gap,
                "certification_gap": cert_gap,
                "recommended_projects": framework.get("recommended_projects", []) if framework else [],
                "recommended_certifications": framework.get("recommended_certs", []) if framework else [],
            },
            "goals": goals,
            "jobs_summary": {
                "saved_count": len(saved_jobs),
                "applied_count": len(applied_jobs),
                "pipeline_counts": dict(pipeline_counts),
                "recent_saved": [
                    {
                        "id": str(j.job_id or j.id),
                        "db_id": j.id,
                        "role": j.role,
                        "company": j.company,
                        "location": j.location,
                        "status": j.status,
                        "match_score": j.match_score,
                        "job_url": j.job_url,
                    }
                    for j in job_apps[:6]
                ],
                "alerts": job_alerts,
            },
            "interview_summary": {
                "total_sessions": len(interview_sessions),
                "completed_sessions": len(completed_interviews),
                "average_score": avg_interview_score,
                "recommended_difficulty": adaptive_difficulty,
                "weak_topics": weak_topics,
                "strong_topics": strong_topics,
                "recent_sessions": [
                    {
                        "id": s.id,
                        "mode": s.mode,
                        "target_role": s.target_role,
                        "target_company": s.target_company,
                        "difficulty": s.current_difficulty or s.difficulty,
                        "status": s.status,
                        "overall_score": round(float(s.overall_score or 0), 1),
                        "weak_topics": s.weak_topics or [],
                        "started_at": s.started_at.isoformat() if s.started_at else None,
                    }
                    for s in interview_sessions[:5]
                ],
            },
            "learning_summary": learning_state,
            "cross_page_loop": {
                "jobs_query": target_role or (preferences.get("preferred_roles") or [""])[0],
                "recommended_learning_path_id": framework.get("learning_path_id", "ai-engineer") if framework else learning_state["active_path_id"],
                "priority_learning_skills": list(dict.fromkeys(weak_topics[:3] + missing_required[:4])),
                "interview_focus_topics": list(dict.fromkeys(weak_topics[:3] + missing_required[:2] + verified_required[:2])),
                "next_actions": next_actions,
            },
            "recent_activities": activities,
        }

    @staticmethod
    async def ask_career_assistant(
        db: Session,
        user: User,
        question: str,
        target_role_override: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Contextual Career Intelligence Assistant powered by Hirevix AI Core (Gemini + Groq),
        grounded strictly in the user's real persisted CareerOS context.
        """
        q = (question or "").strip()
        if not q:
            raise ValueError("Please provide a question for the Career Intelligence Assistant.")

        ctx = CareerOSService.get_unified_context(db, user)
        if target_role_override:
            _, fw = _match_framework_role(target_role_override)
            req = fw.get("required_skills", [])
        else:
            req = ctx["gap_analysis"]["required_skills"]

        evidence_packet = {
            "target_role": target_role_override or ctx["identity"]["target_role"] or "Not specified yet",
            "experience_level": ctx["identity"]["experience_level"] or "Not specified",
            "profile_completion": ctx["identity"]["profile_completion"],
            "has_resume": ctx["resume"]["has_resume"],
            "resume_ats_score": ctx["resume"]["ats_score"],
            "verified_or_confirmed_skills": [
                s["skill_name"] for s in ctx["skills_intelligence"] if s["provenance"] != "resume_extracted"
            ][:20],
            "resume_only_skills": [
                s["skill_name"] for s in ctx["skills_intelligence"] if s["provenance"] == "resume_extracted"
            ][:20],
            "missing_role_skills": ctx["gap_analysis"]["missing_skills"][:10],
            "interview_completed_count": ctx["interview_summary"]["completed_sessions"],
            "interview_average_score": ctx["interview_summary"]["average_score"],
            "interview_weak_topics": ctx["interview_summary"]["weak_topics"][:6],
            "saved_jobs_count": ctx["jobs_summary"]["saved_count"],
            "applied_jobs_count": ctx["jobs_summary"]["applied_count"],
            "completed_learning_items": (
                len(ctx["learning_summary"]["completed_module_ids"])
                + len(ctx["learning_summary"]["completed_lesson_ids"])
                + len(ctx["learning_summary"]["completed_project_ids"])
            ),
            "readiness_score": ctx["readiness"]["composite_score"],
            "role_required_skills": req,
        }

        system_prompt = (
            "You are the Hirevix Career Intelligence Assistant. Answer the user's career question strictly using the "
            "verified candidate evidence provided. NEVER invent employers, degrees, certifications, job offers, or metrics "
            "not present in evidence. Distinguish clearly between confirmed skills, unverified resume mentions, and missing gaps. "
            "State limitations honestly when profile or interview evidence is missing. "
            "Respond ONLY with valid JSON containing keys: "
            "'answer' (concise, actionable guidance in markdown prose), "
            "'evidence_citations' (array of 2-4 exact facts from the provided context), "
            "'recommended_next_steps' (array of objects with 'title', 'module' [career|jobs|interview|learning|resume], 'href')."
        )
        user_prompt = (
            f"Candidate Question: {q}\n\n"
            f"Verified Candidate Evidence Context:\n{evidence_packet}"
        )

        try:
            res = await ai_core_gateway.execute(
                AIRequest(
                    task_id="career_intelligence",
                    prompt=user_prompt,
                    system_instruction=system_prompt,
                    user_id=str(user.id),
                    source_evidence_text=str(evidence_packet),
                    expect_json=True,
                    expected_keys=["answer"],
                    max_tokens=1600,
                    temperature=0.2,
                )
            )
            if res.success and isinstance(res.data, dict) and res.data.get("answer"):
                data = res.data
                return {
                    "success": True,
                    "source": "ai_core",
                    "provider": res.provider_used,
                    "answer": str(data.get("answer")),
                    "evidence_citations": data.get("evidence_citations") or [],
                    "recommended_next_steps": data.get("recommended_next_steps") or [],
                }
        except Exception as exc:
            logger.warning("Career assistant AI Core call failed, falling back deterministically: %s", exc)

        # Deterministic zero-fabrication fallback when AI providers are unavailable
        gaps = ctx["gap_analysis"]["missing_skills"]
        weak = ctx["interview_summary"]["weak_topics"]
        role = target_role_override or ctx["identity"]["target_role"] or "your target role"
        citations = [
            f"Readiness score: {ctx['readiness']['composite_score']}%",
            f"Active resume ATS: {ctx['resume']['ats_score']}%" if ctx["resume"]["ats_score"] is not None else "No resume analyzed yet",
            f"Completed interviews: {ctx['interview_summary']['completed_sessions']} (avg {ctx['interview_summary']['average_score']}%)",
            f"Missing {role} skills: {', '.join(gaps[:4])}" if gaps else f"All core listed skills for {role} are present",
        ]
        steps = ctx["cross_page_loop"]["next_actions"][:3]
        lines = [f"Based on your persisted Hirevix profile for **{role}** (current readiness **{ctx['readiness']['composite_score']}%**):"]
        if not ctx["resume"]["has_resume"]:
            lines.append("- **Upload or analyze a resume** first so skill coverage and ATS checks reflect your real history.")
        if gaps:
            lines.append(f"- **Priority skill gaps to close:** {', '.join(gaps[:4])}.")
        if weak:
            lines.append(f"- **Weak interview topics flagged:** {', '.join(weak[:3])} — practice targeted modules in Learning before retaking a mock.")
        if ctx["gap_analysis"]["resume_only_unverified"]:
            lines.append(f"- **Verify resume claims:** {', '.join(ctx['gap_analysis']['resume_only_unverified'][:3])} appear on your resume without attached projects or quiz verification yet.")
        lines.append("\n*(Generated via deterministic evidence fallback because external AI providers are currently unavailable.)*")

        return {
            "success": True,
            "source": "deterministic_fallback",
            "provider": None,
            "answer": "\n".join(lines),
            "evidence_citations": citations,
            "recommended_next_steps": [
                {"title": s["title"], "module": s["module"], "href": s["href"]}
                for s in steps
            ],
        }
