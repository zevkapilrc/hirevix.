"""
Hirevix Career Intelligence Service Engine
Unified business logic for:
1. Career Digital Twin (readiness calculation, multi-target roles, gap detection, explainable rubric)
2. Proof-of-Skill Passport (evidence CRUD, trust verification, privacy sanitization, shareable slug)
3. Adaptive Career Missions (gap-driven generation, state transitions, evidence verification)
4. Persistent Tailoring Engine (session storage, version preservation without master CV overwrite)
"""

import secrets
from datetime import datetime
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import desc

from ..models.career_intelligence_system import (
    PassportEvidence,
    CareerPassportConfig,
    CareerMission,
    CareerTwinTarget,
    TailoringSessionRecord,
)
from ..models.career_profile import CareerProfile, SkillAssessment, LearningResource
from ..models.resume import Resume, ResumeVersion, ResumeAnalysis
from ..models.interview import InterviewSession
from ..models.user import User
from ..models.application import JobApplication


# ── Canonical Role Competency Matrix (Ground Truth Archetypes) ────────────────

ROLE_COMPETENCY_BLUEPRINTS: Dict[str, List[Dict[str, Any]]] = {
    "Software Engineer": [
        {"name": "Core Programming (Python / TS / Java)", "weight": 0.25, "required_level": 80, "category": "Languages"},
        {"name": "Backend APIs & Microservices", "weight": 0.25, "required_level": 75, "category": "Backend"},
        {"name": "Relational Databases & Data Modeling", "weight": 0.20, "required_level": 75, "category": "Databases"},
        {"name": "Cloud Deployment & Containers (Docker/AWS)", "weight": 0.15, "required_level": 70, "category": "DevOps"},
        {"name": "System Architecture & Quality Engineering", "weight": 0.15, "required_level": 70, "category": "Architecture"},
    ],
    "Full-Stack Engineer": [
        {"name": "Modern Frontend (React / Next.js / TypeScript)", "weight": 0.25, "required_level": 80, "category": "Frontend"},
        {"name": "Server-side APIs & Node.js / Python", "weight": 0.25, "required_level": 80, "category": "Backend"},
        {"name": "Database Design (PostgreSQL / Redis)", "weight": 0.20, "required_level": 75, "category": "Databases"},
        {"name": "Cloud Hosting & CI/CD Pipelines", "weight": 0.15, "required_level": 70, "category": "DevOps"},
        {"name": "Web Performance & Responsive UI Design", "weight": 0.15, "required_level": 75, "category": "Frontend"},
    ],
    "AI Systems Engineer": [
        {"name": "Python & Async Systems Programming", "weight": 0.25, "required_level": 85, "category": "Languages"},
        {"name": "LLM Orchestration & RAG Architectures", "weight": 0.25, "required_level": 80, "category": "AI/ML"},
        {"name": "Vector Databases & Embeddings (pgvector/Pinecone)", "weight": 0.20, "required_level": 75, "category": "Data"},
        {"name": "API Service Delivery & Latency Optimization", "weight": 0.15, "required_level": 75, "category": "Backend"},
        {"name": "Model Evaluation, Guardrails & Testing", "weight": 0.15, "required_level": 70, "category": "AI/ML"},
    ],
    "Data Scientist": [
        {"name": "Statistical Analysis & Hypothesis Testing", "weight": 0.25, "required_level": 80, "category": "Analytics"},
        {"name": "Machine Learning & Scikit-Learn", "weight": 0.25, "required_level": 80, "category": "AI/ML"},
        {"name": "Advanced SQL & Data Wrangling", "weight": 0.25, "required_level": 80, "category": "Data"},
        {"name": "Data Visualization & Executive Storytelling", "weight": 0.15, "required_level": 75, "category": "BI"},
        {"name": "Model Deployment & Pipelines", "weight": 0.10, "required_level": 65, "category": "Engineering"},
    ],
    "Product Manager": [
        {"name": "Product Strategy & Market Discovery", "weight": 0.30, "required_level": 85, "category": "Strategy"},
        {"name": "User Research & Feature Prioritization", "weight": 0.25, "required_level": 80, "category": "UX"},
        {"name": "Data-Driven Metrics & Funnel Analysis", "weight": 0.20, "required_level": 75, "category": "Analytics"},
        {"name": "Agile Sprint Execution & Cross-Team Leadership", "weight": 0.15, "required_level": 80, "category": "Execution"},
        {"name": "Technical Communication with Engineers", "weight": 0.10, "required_level": 70, "category": "Leadership"},
    ],
}

DEFAULT_COMPETENCIES: List[Dict[str, Any]] = [
    {"name": "Technical Core & Practical Competence", "weight": 0.35, "required_level": 80, "category": "Technical"},
    {"name": "Industry Tools & Technology Stack", "weight": 0.25, "required_level": 75, "category": "Tools"},
    {"name": "Portfolio & Practical Project Evidence", "weight": 0.20, "required_level": 75, "category": "Portfolio"},
    {"name": "Professional Communication & Collaboration", "weight": 0.20, "required_level": 75, "category": "Soft Skills"},
]


class CareerIntelligenceService:
    """Service handling Career Digital Twin, Skill Passport, Missions, and Tailoring sessions."""

    # ══════════════════════════════════════════════════════════════════════════
    # 1. CAREER DIGITAL TWIN
    # ══════════════════════════════════════════════════════════════════════════

    @staticmethod
    def get_or_create_twin(db: Session, user: User, target_role_override: Optional[str] = None) -> Dict[str, Any]:
        """
        Calculates and returns the user's Career Digital Twin.
        Aggregates profile, resumes, evidence, and missions into an explainable role-readiness rubric.
        """
        user_id = user.id

        # 1. Fetch user targets
        targets = db.query(CareerTwinTarget).filter_by(user_id=user_id).order_by(desc(CareerTwinTarget.is_primary)).all()
        
        # Primary target role resolution
        primary_target = None
        if target_role_override:
            primary_target = db.query(CareerTwinTarget).filter_by(user_id=user_id, target_role=target_role_override).first()
            if not primary_target:
                primary_target = CareerTwinTarget(
                    user_id=user_id,
                    target_role=target_role_override,
                    is_primary=True,
                    rubric_version="v1.0"
                )
                db.add(primary_target)
                db.commit()
                db.refresh(primary_target)
        else:
            primary_target = targets[0] if targets else None

        if not primary_target:
            # Check user's career profile or default
            profile = db.query(CareerProfile).filter_by(user_id=user_id, is_active=True).first()
            default_role = (profile.target_role if profile and profile.target_role else "Full-Stack Engineer")
            primary_target = CareerTwinTarget(
                user_id=user_id,
                target_role=default_role,
                is_primary=True,
                rubric_version="v1.0"
            )
            db.add(primary_target)
            db.commit()
            db.refresh(primary_target)

        active_role = primary_target.target_role

        # 2. Collect ground truth candidate data
        evidence_list = db.query(PassportEvidence).filter_by(user_id=user_id).all()
        completed_missions = db.query(CareerMission).filter_by(user_id=user_id, status="completed").all()
        active_missions = db.query(CareerMission).filter_by(user_id=user_id).filter(CareerMission.status.in_(["recommended", "planned", "in_progress"])).all()
        
        latest_resume = db.query(Resume).filter_by(user_id=user_id).order_by(desc(Resume.created_at)).first()
        resume_analysis = None
        if latest_resume:
            resume_analysis = db.query(ResumeAnalysis).filter_by(resume_id=latest_resume.id).order_by(desc(ResumeAnalysis.created_at)).first()

        profile = db.query(CareerProfile).filter_by(user_id=user_id, is_active=True).first()

        # 3. Determine competency blueprint for target role
        blueprints = ROLE_COMPETENCY_BLUEPRINTS.get(active_role)
        if not blueprints:
            # Try fuzzy matching
            for known_role, comps in ROLE_COMPETENCY_BLUEPRINTS.items():
                if known_role.lower() in active_role.lower() or active_role.lower() in known_role.lower():
                    blueprints = comps
                    break
        if not blueprints:
            blueprints = DEFAULT_COMPETENCIES

        # 4. Evaluate each competency based on genuine evidence
        competency_evaluations = []
        total_weighted_score = 0.0
        total_weight = 0.0
        priority_gaps = []

        all_evidence_skills = {e.skill_name.lower(): e for e in evidence_list}
        all_detected_skills = []
        if resume_analysis and resume_analysis.skills_detected:
            if isinstance(resume_analysis.skills_detected, list):
                all_detected_skills = [s.lower() for s in resume_analysis.skills_detected if isinstance(s, str)]
            elif isinstance(resume_analysis.skills_detected, dict):
                for v in resume_analysis.skills_detected.values():
                    if isinstance(v, list):
                        all_detected_skills.extend([s.lower() for s in v if isinstance(s, str)])

        if profile and profile.core_skills and isinstance(profile.core_skills, list):
            all_detected_skills.extend([s.lower() for s in profile.core_skills if isinstance(s, str)])

        try:
            from .master_profile_service import get_feature_projection
            mp_career = get_feature_projection(db, user, "career")
            if isinstance(mp_career, dict):
                for sk in mp_career.get("skills") or []:
                    name = sk.get("skill_name") if isinstance(sk, dict) else sk
                    if isinstance(name, str) and name.strip():
                        all_detected_skills.append(name.strip().lower())
                if not primary_target and mp_career.get("primary_career_goal"):
                    active_role = str(mp_career["primary_career_goal"])
        except Exception:
            pass

        for comp in blueprints:
            comp_name = comp["name"]
            weight = comp["weight"]
            req_level = comp["required_level"]

            # Check matching evidence
            matched_evidence = [
                e for e in evidence_list
                if e.skill_name.lower() in comp_name.lower() or any(w in comp_name.lower() for w in e.skill_name.lower().split())
            ]

            # Check matching detected skills
            matched_detected = [
                s for s in all_detected_skills
                if s in comp_name.lower() or any(w in comp_name.lower() for w in s.split())
            ]

            # Calculate estimated level honestly:
            # Trust levels:
            # externally_verified -> 90 base
            # assessment_completed -> 80 base
            # evidence_attached -> 70 base
            # self_reported -> 50 base
            # detected in resume only -> 45 base
            if matched_evidence:
                top_trust = max([
                    (4 if e.trust_level == "externally_verified" else
                     3 if e.trust_level == "assessment_completed" else
                     2 if e.trust_level == "evidence_attached" else 1)
                    for e in matched_evidence
                ])
                if top_trust == 4:
                    estimated_level = 92.0
                    confidence = 0.95
                    confidence_label = "Externally Verified"
                elif top_trust == 3:
                    estimated_level = 84.0
                    confidence = 0.85
                    confidence_label = "Assessment Completed"
                elif top_trust == 2:
                    estimated_level = 74.0
                    confidence = 0.75
                    confidence_label = "Evidence Attached"
                else:
                    estimated_level = 55.0
                    confidence = 0.50
                    confidence_label = "Self-Reported Only"
            elif matched_detected:
                estimated_level = 45.0
                confidence = 0.40
                confidence_label = "Extracted from Resume (Unverified)"
            else:
                estimated_level = 0.0
                confidence = 0.10
                confidence_label = "No Verified Evidence Yet"

            # Gap calculation
            gap = max(0.0, req_level - estimated_level)
            status = "Strong" if gap == 0 else ("Developing" if gap < 25 else "Critical Gap")

            if status == "Critical Gap" or gap >= 20:
                priority_gaps.append({
                    "competency": comp_name,
                    "gap_points": round(gap, 1),
                    "required_level": req_level,
                    "estimated_level": round(estimated_level, 1),
                    "recommended_action": f"Complete a practical mission or add repository evidence for {comp_name.split('(')[0].strip()}.",
                })

            total_weighted_score += (estimated_level * weight)
            total_weight += weight

            competency_evaluations.append({
                "name": comp_name,
                "category": comp.get("category", "Core"),
                "weight": weight,
                "required_level": req_level,
                "estimated_level": round(estimated_level, 1),
                "confidence": confidence,
                "confidence_label": confidence_label,
                "gap": round(gap, 1),
                "status": status,
                "evidence_count": len(matched_evidence),
                "evidence_ids": [e.id for e in matched_evidence],
            })

        overall_readiness = round(total_weighted_score / (total_weight or 1.0), 1)

        # 5. Next Best Action determination
        next_action = None
        if active_missions:
            top_mission = active_missions[0]
            next_action = {
                "title": top_mission.title,
                "reason": f"Directly targets priority gap in {top_mission.competency}",
                "destination": top_mission.internal_route or "/career-intelligence/missions",
                "estimated_hours": top_mission.estimated_hours,
                "action_type": "mission",
                "id": top_mission.id
            }
        elif priority_gaps:
            top_gap = priority_gaps[0]
            next_action = {
                "title": f"Close Competency Gap: {top_gap['competency'].split('(')[0].strip()}",
                "reason": f"Target role requires {top_gap['required_level']}% proficiency, current evidence indicates {top_gap['estimated_level']}%.",
                "destination": "/career-intelligence/missions",
                "estimated_hours": 2.5,
                "action_type": "gap",
            }
        else:
            next_action = {
                "title": "Tailor Resume for a High-Match Job Opening",
                "reason": "Competency evidence is strong. Apply verified skills directly to an active opening.",
                "destination": "/job-tailoring",
                "estimated_hours": 0.5,
                "action_type": "tailoring",
            }

        # Update primary target record in DB
        primary_target.readiness_score = overall_readiness
        primary_target.competency_breakdown = competency_evaluations
        primary_target.priority_gaps = priority_gaps
        primary_target.next_best_action = next_action
        primary_target.last_calculated_at = datetime.utcnow()
        db.commit()

        # All targets for the user
        target_summary = [
            {
                "id": t.id,
                "target_role": t.target_role,
                "is_primary": t.is_primary,
                "readiness_score": t.readiness_score,
                "last_calculated": t.last_calculated_at.isoformat() if t.last_calculated_at else None
            }
            for t in db.query(CareerTwinTarget).filter_by(user_id=user_id).all()
        ]

        has_enough_evidence = len(evidence_list) > 0 or len(all_detected_skills) > 0

        return {
            "target_role": active_role,
            "is_primary": primary_target.is_primary,
            "overall_readiness": overall_readiness,
            "has_enough_evidence": has_enough_evidence,
            "status_label": "High Readiness" if overall_readiness >= 75 else ("Moderate Readiness" if overall_readiness >= 50 else "Developing Foundations"),
            "rubric_version": "v1.0 (Deterministic Ground Truth)",
            "rubric_explanation": (
                "Role readiness is calculated deterministically from verified evidence in your Proof-of-Skill Passport "
                "and extracted resume credentials. Trust weighting strictly separates self-reported claims from "
                "inspectable artifacts and completed practical assessments. No simulated metrics or fake ATS passage guarantees."
            ),
            "competency_breakdown": competency_evaluations,
            "priority_gaps": priority_gaps,
            "next_best_action": next_action,
            "evidence_count": len(evidence_list),
            "completed_missions_count": len(completed_missions),
            "active_missions_count": len(active_missions),
            "all_targets": target_summary,
            "last_calculated_at": primary_target.last_calculated_at.isoformat() if primary_target.last_calculated_at else None,
        }

    # ══════════════════════════════════════════════════════════════════════════
    # 2. PROOF-OF-SKILL PASSPORT
    # ══════════════════════════════════════════════════════════════════════════

    @staticmethod
    def get_or_create_passport_config(db: Session, user: User) -> CareerPassportConfig:
        """Retrieves or creates a secure Passport configuration with a non-guessable slug."""
        cfg = db.query(CareerPassportConfig).filter_by(user_id=user.id).first()
        if not cfg:
            slug = secrets.token_urlsafe(16)
            cfg = CareerPassportConfig(
                user_id=user.id,
                share_slug=slug,
                is_public=False,
                display_name=user.name or (user.email.split("@")[0] if user.email else "Candidate"),
                headline="Software Engineer & Career Explorer",
                bio="Building verified proof-of-skill portfolio on Hirevix.",
                visible_sections={"skills": True, "projects": True, "certificates": True, "assessments": True},
                selected_skills=[],
                custom_links=[]
            )
            db.add(cfg)
            db.commit()
            db.refresh(cfg)
        return cfg

    @staticmethod
    def list_evidence(db: Session, user_id: int) -> List[Dict[str, Any]]:
        """Returns all evidence items owned by user."""
        items = db.query(PassportEvidence).filter_by(user_id=user_id).order_by(desc(PassportEvidence.created_at)).all()
        return [
            {
                "id": e.id,
                "skill_name": e.skill_name,
                "evidence_type": e.evidence_type,
                "title": e.title,
                "description": e.description,
                "url": e.url,
                "trust_level": e.trust_level,
                "verification_source": e.verification_source,
                "is_public": e.is_public,
                "created_at": e.created_at.isoformat() if e.created_at else None,
            }
            for e in items
        ]

    @staticmethod
    def create_evidence(db: Session, user: User, payload: Dict[str, Any]) -> Dict[str, Any]:
        """Creates an evidence record with honest trust level resolution."""
        skill_name = payload.get("skill_name", "").strip()
        title = payload.get("title", "").strip()
        if not skill_name or not title:
            raise ValueError("Skill name and evidence title are required.")

        url = payload.get("url", "").strip() if payload.get("url") else None
        evidence_type = payload.get("evidence_type", "project")

        # Determine honest trust level
        requested_trust = payload.get("trust_level", "self_reported")
        trust_level = "self_reported"
        if url and requested_trust in ["evidence_attached", "self_reported"]:
            trust_level = "evidence_attached"
        elif requested_trust == "assessment_completed" and payload.get("verification_source"):
            trust_level = "assessment_completed"
        elif requested_trust == "externally_verified" and payload.get("verification_source"):
            trust_level = "externally_verified"
        elif url:
            trust_level = "evidence_attached"

        record = PassportEvidence(
            user_id=user.id,
            skill_name=skill_name,
            evidence_type=evidence_type,
            title=title,
            description=payload.get("description"),
            url=url,
            trust_level=trust_level,
            verification_source=payload.get("verification_source") or ("Attached Link" if url else "User Self-Declaration"),
            verification_metadata=payload.get("verification_metadata"),
            is_public=payload.get("is_public", True),
        )
        db.add(record)
        db.commit()
        db.refresh(record)

        # Trigger Twin recalculation
        CareerIntelligenceService.get_or_create_twin(db, user)

        return {
            "id": record.id,
            "skill_name": record.skill_name,
            "evidence_type": record.evidence_type,
            "title": record.title,
            "description": record.description,
            "url": record.url,
            "trust_level": record.trust_level,
            "verification_source": record.verification_source,
            "is_public": record.is_public,
            "created_at": record.created_at.isoformat(),
        }

    @staticmethod
    def delete_evidence(db: Session, user_id: int, evidence_id: int) -> bool:
        """Deletes an evidence record with strict ownership enforcement."""
        item = db.query(PassportEvidence).filter_by(id=evidence_id, user_id=user_id).first()
        if not item:
            return False
        db.delete(item)
        db.commit()
        return True

    @staticmethod
    def regenerate_slug(db: Session, user_id: int) -> str:
        """Generates a new secure share slug and invalidates the prior link."""
        cfg = db.query(CareerPassportConfig).filter_by(user_id=user_id).first()
        if not cfg:
            raise ValueError("Passport configuration not found.")
        new_slug = secrets.token_urlsafe(16)
        cfg.share_slug = new_slug
        db.commit()
        return new_slug

    @staticmethod
    def get_public_passport(db: Session, slug: str) -> Optional[Dict[str, Any]]:
        """
        Unauthenticated public view of a candidate's Proof-of-Skill Passport.
        STRICT PRIVACY ENFORCEMENT: Never exposes user ID, email address,
        internal paths, application records, or private resumes.
        """
        cfg = db.query(CareerPassportConfig).filter_by(share_slug=slug, is_public=True).first()
        if not cfg:
            return None

        # Fetch only public evidence items
        public_evidence = db.query(PassportEvidence).filter_by(user_id=cfg.user_id, is_public=True).order_by(desc(PassportEvidence.created_at)).all()

        # Group evidence by skill
        skill_groups: Dict[str, List[Dict[str, Any]]] = {}
        for e in public_evidence:
            if e.skill_name not in skill_groups:
                skill_groups[e.skill_name] = []
            skill_groups[e.skill_name].append({
                "title": e.title,
                "evidence_type": e.evidence_type,
                "description": e.description,
                "url": e.url,
                "trust_level": e.trust_level,
                "verification_source": e.verification_source,
                "created_at": e.created_at.strftime("%b %Y") if e.created_at else None,
            })

        return {
            "display_name": cfg.display_name or "Verified Candidate",
            "headline": cfg.headline or "Professional Portfolio",
            "bio": cfg.bio or "",
            "target_role": cfg.target_role or "",
            "custom_links": cfg.custom_links or [],
            "verified_skills": list(skill_groups.keys()),
            "evidence_by_skill": skill_groups,
            "total_evidence_count": len(public_evidence),
            "updated_at": cfg.updated_at.strftime("%B %d, %Y") if cfg.updated_at else datetime.utcnow().strftime("%B %d, %Y"),
        }

    @staticmethod
    def list_public_profiles(db: Session, limit: int = 9) -> List[Dict[str, Any]]:
        """
        Lists opt-in public candidate Proof-of-Skill Passports ordered by most recently updated.
        STRICT PRIVACY ENFORCEMENT: Never returns user_id, email, phone, internal file paths, or unconsented profiles.
        """
        safe_limit = max(1, min(limit, 18))
        configs = (
            db.query(CareerPassportConfig)
            .filter(CareerPassportConfig.is_public.is_(True))
            .order_by(desc(CareerPassportConfig.updated_at))
            .limit(safe_limit)
            .all()
        )
        results: List[Dict[str, Any]] = []
        for cfg in configs:
            profile = (
                db.query(CareerProfile)
                .filter(CareerProfile.user_id == cfg.user_id)
                .order_by(desc(CareerProfile.id))
                .first()
            )
            public_evidence = (
                db.query(PassportEvidence)
                .filter(PassportEvidence.user_id == cfg.user_id, PassportEvidence.is_public.is_(True))
                .order_by(desc(PassportEvidence.created_at))
                .all()
            )
            evidence_skills = list(dict.fromkeys([e.skill_name for e in public_evidence if e.skill_name]))
            if not evidence_skills and isinstance(cfg.selected_skills, list):
                evidence_skills = [str(s) for s in cfg.selected_skills if s]
            if not evidence_skills and profile and isinstance(profile.core_skills, list):
                evidence_skills = [str(s) for s in profile.core_skills[:5] if s]

            display_name = cfg.display_name or (profile.candidate_name if profile else None)
            if not display_name:
                continue

            results.append({
                "share_slug": cfg.share_slug,
                "display_name": display_name,
                "headline": cfg.headline or (profile.headline if profile else None) or (profile.current_role if profile else None) or "Verified Member",
                "bio": cfg.bio or (profile.bio if profile else None) or "",
                "target_role": cfg.target_role or (profile.target_role if profile else None) or "",
                "industry": (profile.industry if profile and profile.industry else None) or "Member Profile",
                "experience_years": float(profile.experience_years) if (profile and profile.experience_years) else None,
                "verified_skills": evidence_skills[:6],
                "evidence_count": len(public_evidence),
                "updated_at": cfg.updated_at.isoformat() if cfg.updated_at else None,
            })
        return results

    # ══════════════════════════════════════════════════════════════════════════
    # 3. ADAPTIVE CAREER MISSIONS
    # ══════════════════════════════════════════════════════════════════════════

    @staticmethod
    def list_or_seed_missions(db: Session, user: User, target_role: Optional[str] = None) -> List[Dict[str, Any]]:
        """Returns active and completed missions for the candidate, seeding from gaps if empty."""
        user_id = user.id
        twin = CareerIntelligenceService.get_or_create_twin(db, user, target_role_override=target_role)
        role = twin["target_role"]

        existing = db.query(CareerMission).filter_by(user_id=user_id, target_role=role).all()
        if not existing:
            # Seed 3-4 structured missions directly addressing priority gaps
            gaps = twin.get("priority_gaps", [])
            missions_to_add = []

            if gaps:
                for idx, g in enumerate(gaps[:3]):
                    c_name = g["competency"].split("(")[0].strip()
                    m = CareerMission(
                        user_id=user_id,
                        target_role=role,
                        competency=c_name,
                        title=f"Build Proof of Practical Competence: {c_name}",
                        description=(
                            f"Create a standalone project or interactive demo demonstrating {c_name}. "
                            f"Publish the code to GitHub and attach the verifiable repository URL to your Skill Passport."
                        ),
                        reason=f"Addresses detected readiness gap ({g['estimated_level']}% vs {g['required_level']}% required for {role}).",
                        gap_type="missing_competency",
                        priority="high" if idx == 0 else "medium",
                        estimated_hours=3.5 if idx == 0 else 2.0,
                        status="recommended" if idx > 0 else "in_progress",
                        completion_criteria="Attach a public GitHub repository link or live portfolio demo URL.",
                        completion_type="evidence_submission",
                        internal_route="/career-intelligence/passport",
                    )
                    missions_to_add.append(m)

            # Always add a resume tailoring mission for the role
            tailor_m = CareerMission(
                user_id=user_id,
                target_role=role,
                competency="Resume Alignment",
                title=f"Tailor Your Master CV for a {role} Opportunity",
                description="Extract job requirements from a live job opening and produce a truth-preserved tailored resume version.",
                reason="Connects existing verified achievements directly to employer job specifications.",
                gap_type="application_readiness",
                priority="high",
                estimated_hours=0.5,
                status="recommended",
                completion_criteria="Generate and save an approved tailored resume version in the Job Tailoring Studio.",
                completion_type="tailoring_session",
                internal_route="/job-tailoring",
            )
            missions_to_add.append(tailor_m)

            for m in missions_to_add:
                db.add(m)
            db.commit()
            existing = db.query(CareerMission).filter_by(user_id=user_id, target_role=role).all()

        return [
            {
                "id": m.id,
                "target_role": m.target_role,
                "competency": m.competency,
                "title": m.title,
                "description": m.description,
                "reason": m.reason,
                "gap_type": m.gap_type,
                "priority": m.priority,
                "estimated_hours": m.estimated_hours,
                "status": m.status,
                "completion_criteria": m.completion_criteria,
                "completion_type": m.completion_type,
                "internal_route": m.internal_route,
                "linked_resource_url": m.linked_resource_url,
                "user_notes": m.user_notes,
                "created_at": m.created_at.isoformat() if m.created_at else None,
                "completed_at": m.completed_at.isoformat() if m.completed_at else None,
            }
            for m in existing
        ]

    @staticmethod
    def update_mission_status(
        db: Session,
        user: User,
        mission_id: int,
        new_status: str,
        user_notes: Optional[str] = None,
        proof_url: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Transitions mission state. When completing, optionally creates an evidence record and refreshes the Twin."""
        mission = db.query(CareerMission).filter_by(id=mission_id, user_id=user.id).first()
        if not mission:
            raise ValueError("Mission not found or unauthorized.")

        valid_statuses = ["recommended", "planned", "in_progress", "blocked", "completed", "skipped"]
        if new_status not in valid_statuses:
            raise ValueError(f"Invalid mission status: {new_status}")

        mission.status = new_status
        if user_notes:
            mission.user_notes = user_notes

        if new_status == "completed":
            mission.completed_at = datetime.utcnow()
            # If a proof URL was provided, automatically create a PassportEvidence record!
            if proof_url:
                evidence = PassportEvidence(
                    user_id=user.id,
                    skill_name=mission.competency,
                    evidence_type="github_repo" if "github.com" in proof_url else "project",
                    title=f"Completed Mission: {mission.title}",
                    description=user_notes or mission.description,
                    url=proof_url,
                    trust_level="evidence_attached",
                    verification_source="Career Mission Completion",
                    is_public=True,
                )
                db.add(evidence)
                db.flush()
                mission.evidence_id = evidence.id

        db.commit()
        db.refresh(mission)

        # Trigger Twin recalculation
        CareerIntelligenceService.get_or_create_twin(db, user, target_role_override=mission.target_role)

        return {
            "id": mission.id,
            "status": mission.status,
            "competency": mission.competency,
            "completed_at": mission.completed_at.isoformat() if mission.completed_at else None,
        }

    # ══════════════════════════════════════════════════════════════════════════
    # 4. RESUME TAILORING SESSIONS & VERSION PRESERVATION
    # ══════════════════════════════════════════════════════════════════════════

    @staticmethod
    def save_tailoring_session(
        db: Session,
        user: User,
        payload: Dict[str, Any]
    ) -> Dict[str, Any]:
        """
        Saves or updates a tailoring session.
        Never overwrites master resume! If approved_strategy is provided, saves a distinct tailored resume record.
        """
        user_id = user.id
        company = payload.get("company", "Target Company").strip()
        role = payload.get("role", "Target Role").strip()
        jd = payload.get("job_description", "").strip()

        session_record = TailoringSessionRecord(
            user_id=user_id,
            resume_id=payload.get("resume_id"),
            company=company,
            role=role,
            job_description=jd,
            baseline_match_score=payload.get("baseline_match_score", 65.0),
            rubric_breakdown=payload.get("rubric_breakdown"),
            parsed_requirements=payload.get("parsed_requirements"),
            versions_data=payload.get("versions_data"),
            approved_strategy=payload.get("approved_strategy"),
            approved_content=payload.get("approved_content"),
        )
        db.add(session_record)
        db.commit()
        db.refresh(session_record)

        saved_resume_id = None
        # If user explicitly approves a tailored strategy to save as a distinct resume:
        if payload.get("save_as_distinct_resume") and payload.get("approved_content"):
            content = payload.get("approved_content")
            # Create a distinct Resume document preserving version history
            tailored_resume = Resume(
                user_id=user_id,
                filename=f"Tailored_{company.replace(' ', '_')}_{role.replace(' ', '_')}.pdf",
                original_filename=f"Tailored for {company} ({role})",
                file_hash=secrets.token_hex(16),
                file_size=len(str(content)),
                file_type="pdf",
                status="analyzed",
                raw_text=content.get("summary", "") + "\n\n" + "\n".join(content.get("bullets", [])),
                parsed_data={"tailored_for": {"company": company, "role": role}, "content": content},
                meta_data={"tailored_from_session_id": session_record.id, "strategy": payload.get("approved_strategy")},
            )
            db.add(tailored_resume)
            db.commit()
            db.refresh(tailored_resume)
            saved_resume_id = tailored_resume.id
            session_record.saved_resume_id = saved_resume_id
            db.commit()

        return {
            "session_id": session_record.id,
            "company": session_record.company,
            "role": session_record.role,
            "saved_resume_id": saved_resume_id,
            "created_at": session_record.created_at.isoformat(),
        }

    @staticmethod
    def list_tailoring_sessions(db: Session, user_id: int) -> List[Dict[str, Any]]:
        """Lists recent tailoring sessions for the user to recover previous work."""
        sessions = db.query(TailoringSessionRecord).filter_by(user_id=user_id).order_by(desc(TailoringSessionRecord.created_at)).limit(20).all()
        return [
            {
                "id": s.id,
                "company": s.company,
                "role": s.role,
                "baseline_match_score": s.baseline_match_score,
                "approved_strategy": s.approved_strategy,
                "saved_resume_id": s.saved_resume_id,
                "created_at": s.created_at.isoformat(),
            }
            for s in sessions
        ]

    @staticmethod
    def get_tailoring_session(db: Session, user_id: int, session_id: int) -> Optional[Dict[str, Any]]:
        """Loads a specific saved tailoring session for recovery."""
        s = db.query(TailoringSessionRecord).filter_by(id=session_id, user_id=user_id).first()
        if not s:
            return None
        return {
            "id": s.id,
            "company": s.company,
            "role": s.role,
            "job_description": s.job_description,
            "baseline_match_score": s.baseline_match_score,
            "rubric_breakdown": s.rubric_breakdown,
            "parsed_requirements": s.parsed_requirements,
            "versions_data": s.versions_data,
            "approved_strategy": s.approved_strategy,
            "approved_content": s.approved_content,
            "saved_resume_id": s.saved_resume_id,
            "created_at": s.created_at.isoformat(),
        }

    @staticmethod
    def get_platform_growth_stats(db: Session) -> Dict[str, Any]:
        """
        Aggregates genuine database row counts by year and calendar month (Jan-Dec)
        across users, ATS resume analyses, and mock interview sessions.
        Zero synthetic multipliers or fabricated metrics.
        """
        now_year = datetime.utcnow().year

        user_dates = [row[0] for row in db.query(User.created_at).all() if row[0] is not None]
        analysis_rows = db.query(ResumeAnalysis.created_at, ResumeAnalysis.ats_score).all()
        analysis_dates = [row[0] for row in analysis_rows if row[0] is not None]
        valid_scores = [
            float(row[1]) for row in analysis_rows if row[1] is not None and float(row[1]) > 0
        ]
        interview_dates = [
            row[0] for row in db.query(InterviewSession.started_at).all() if row[0] is not None
        ]
        resume_dates = [row[0] for row in db.query(Resume.created_at).all() if row[0] is not None]
        public_profiles_count = (
            db.query(CareerPassportConfig)
            .filter(CareerPassportConfig.is_public.is_(True))
            .count()
        )
        evidence_count = db.query(PassportEvidence).count()

        all_dates = user_dates + analysis_dates + interview_dates + resume_dates
        earliest_db_year = min((dt.year for dt in all_dates), default=now_year)
        start_year = max(now_year - 4, min(earliest_db_year, now_year - 2))
        years = list(range(start_year, now_year + 1))

        yearly_data: Dict[int, Dict[str, Any]] = {
            y: {
                "year": y,
                "label": f"Recorded Activity ({y})",
                "ats_analyses": 0,
                "interviews_completed": 0,
                "registered_members": 0,
                "resumes_uploaded": 0,
                "monthly_activity": [0] * 12,
                "monthly_breakdown": [
                    {"analyses": 0, "interviews": 0, "members": 0, "total": 0}
                    for _ in range(12)
                ],
            }
            for y in years
        }

        for dt in analysis_dates:
            if dt.year in yearly_data:
                m = max(0, min(11, dt.month - 1))
                yearly_data[dt.year]["ats_analyses"] += 1
                yearly_data[dt.year]["monthly_activity"][m] += 1
                yearly_data[dt.year]["monthly_breakdown"][m]["analyses"] += 1
                yearly_data[dt.year]["monthly_breakdown"][m]["total"] += 1

        for dt in interview_dates:
            if dt.year in yearly_data:
                m = max(0, min(11, dt.month - 1))
                yearly_data[dt.year]["interviews_completed"] += 1
                yearly_data[dt.year]["monthly_activity"][m] += 1
                yearly_data[dt.year]["monthly_breakdown"][m]["interviews"] += 1
                yearly_data[dt.year]["monthly_breakdown"][m]["total"] += 1

        for dt in user_dates:
            if dt.year in yearly_data:
                m = max(0, min(11, dt.month - 1))
                yearly_data[dt.year]["registered_members"] += 1
                yearly_data[dt.year]["monthly_activity"][m] += 1
                yearly_data[dt.year]["monthly_breakdown"][m]["members"] += 1
                yearly_data[dt.year]["monthly_breakdown"][m]["total"] += 1

        for dt in resume_dates:
            if dt.year in yearly_data:
                yearly_data[dt.year]["resumes_uploaded"] += 1

        avg_ats = round(sum(valid_scores) / len(valid_scores), 1) if valid_scores else None

        return {
            "source": "live_db",
            "generated_at": datetime.utcnow().isoformat() + "Z",
            "totals": {
                "users": len(user_dates),
                "resumes": len(resume_dates),
                "analyses": len(analysis_dates),
                "interviews": len(interview_dates),
                "public_profiles": public_profiles_count,
                "evidence_records": evidence_count,
                "avg_ats_score": avg_ats,
            },
            "years": [yearly_data[y] for y in years],
        }
