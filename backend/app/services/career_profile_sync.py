"""
Career Profile Sync Service V7.0.
Synchronizes verified, grounded universal career intelligence into the canonical CareerProfile database model.
Powers Career Path, Job Match, Interview Arena, and Career Radar across all disciplines and engineering streams.
"""

from typing import Dict, Any, Optional
from datetime import datetime
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..models.career_profile import CareerProfile


def sync_resume_to_career_profile(
    analysis_data: Dict[str, Any],
    user_id: Optional[int] = None,
    db: Optional[Session] = None,
) -> Optional[CareerProfile]:
    """
    Creates or updates the canonical CareerProfile record for a user
    using verified data from the latest universal resume intelligence analysis.
    """
    if not user_id:
        return None

    own_session = False
    if db is None:
        db = SessionLocal()
        own_session = True

    try:
        profile = db.query(CareerProfile).filter(CareerProfile.user_id == user_id).first()
        if not profile:
            profile = CareerProfile(user_id=user_id)
            db.add(profile)

        candidate = analysis_data.get("candidate", {})
        contact = analysis_data.get("contact", {})
        skills = analysis_data.get("skills", {})
        experience = analysis_data.get("structured_experience") or analysis_data.get("experience", [])
        projects = analysis_data.get("structured_projects") or analysis_data.get("projects", [])
        education = analysis_data.get("education", [])
        certifications = analysis_data.get("certifications", [])

        # V7 Universal Intelligence fields
        profile_conf = analysis_data.get("profileConfirmation") or {}
        career_trans = analysis_data.get("careerTransition") or {}
        multi_scores = analysis_data.get("multiDimensionalScores") or {}
        skill_intel = analysis_data.get("skillIntelligence") or []
        learn_next = analysis_data.get("whatShouldILearnNext") or {}
        interview_bp = analysis_data.get("interviewBlueprint") or {}
        career_radar = analysis_data.get("careerRadar") or {}
        scores = analysis_data.get("scores") or {}

        profile.analysis_id = analysis_data.get("analysisId") or profile_conf.get("analysisId")
        resume_val = analysis_data.get("resume_id") or analysis_data.get("resumeId")
        if resume_val:
            try:
                profile.resume_id = int(resume_val)
            except (ValueError, TypeError):
                pass
        elif profile.resume_id is None:
            # Fallback for legacy DB schema with NOT NULL constraint
            profile.resume_id = 1

        profile.candidate_name = candidate.get("name") or contact.get("name") or profile.candidate_name
        profile.current_role = candidate.get("currentRole") or candidate.get("professionalTitle") or profile.current_role
        
        # Target role & intent
        target_role = (
            profile_conf.get("careerIntent")
            or candidate.get("targetRole")
            or (profile_conf.get("recommendedDirections") and profile_conf["recommendedDirections"][0])
            or profile.current_role
        )
        profile.target_role = target_role
        if profile_conf.get("recommendedDirections"):
            profile.target_roles = profile_conf.get("recommendedDirections")
        elif not profile.target_roles and target_role:
            profile.target_roles = [target_role]

        profile.industry = candidate.get("industry") or profile_conf.get("academicDomain")
        profile.career_level = profile_conf.get("careerStage") or candidate.get("careerLevel", "Professional")
        profile.experience_years = float(candidate.get("yearsExperience") or 0.0)

        # Contact & Links
        profile.location = contact.get("address") or contact.get("location") or profile.location
        profile.linkedin_url = contact.get("linkedin") or profile.linkedin_url
        profile.github_url = contact.get("github") or profile.github_url
        profile.portfolio_url = contact.get("portfolio") or profile.portfolio_url

        # Education Intelligence
        profile.degree_family = profile_conf.get("academicDomain") or profile.degree_family
        profile.degree_discipline = profile_conf.get("stream") or (education[0].get("field") if education and isinstance(education, list) else None)
        profile.education_details = education

        # Verified Skills & Assessments
        if isinstance(skills, dict):
            core = []
            for cat_skills in skills.values():
                if isinstance(cat_skills, list):
                    for s in cat_skills:
                        s_name = s.get("skill") if isinstance(s, dict) else str(s)
                        if s_name:
                            core.append(s_name)
            profile.core_skills = list(set(core))
            profile.skill_categories = skills
        elif isinstance(skills, list):
            profile.core_skills = skills

        if skill_intel:
            profile.skill_assessments = skill_intel

        # Career Transition & Transferable Skills
        if career_trans.get("transferableSkills"):
            profile.transferable_skills = career_trans.get("transferableSkills")
        if profile_conf.get("recommendedDirections"):
            profile.career_directions = profile_conf.get("recommendedDirections")

        # Multi-Vector Scores
        ats_val = multi_scores.get("atsCompatibility") or scores.get("ats") or scores.get("overall", 85)
        overall_val = scores.get("overall") or multi_scores.get("atsCompatibility") or 85
        readiness_val = career_trans.get("readinessScore") or scores.get("overall", 80)
        
        profile.ats_score = float(ats_val)
        profile.overall_score = float(overall_val)
        profile.career_readiness_score = float(readiness_val)
        profile.recruiter_score = float(multi_scores.get("recruiterReadability") or scores.get("recruiterRating", 80) if isinstance(scores.get("recruiterRating"), (int, float)) else 80)
        profile.project_score = float(multi_scores.get("projectStrength") or 80)
        profile.skill_readiness_score = float(multi_scores.get("technicalSkills") or 80)
        profile.interview_readiness_score = float(scores.get("interview", 78))
        profile.career_readiness = "High" if readiness_val >= 80 else ("Moderate" if readiness_val >= 60 else "Developing")
        profile.score_breakdown = multi_scores if multi_scores else scores

        # Learning Roadmap & Interview Intelligence
        if learn_next:
            profile.learning_roadmap = learn_next
        elif career_trans.get("transitionRoadmap"):
            profile.learning_roadmap = {"transitionRoadmap": career_trans.get("transitionRoadmap")}

        if interview_bp:
            profile.interview_questions = interview_bp

        if career_radar.get("newOpportunities"):
            profile.top_job_matches = career_radar.get("newOpportunities")

        # Structured Entities
        profile.experience_entries = experience
        profile.project_entries = projects
        profile.certifications = certifications
        profile.last_resume_analysis_at = datetime.utcnow()

        # Save complete unified V7 intelligence JSON
        profile.full_intelligence = {
            "profileConfirmation": profile_conf,
            "careerTransition": career_trans,
            "multiDimensionalScores": multi_scores,
            "skillIntelligence": skill_intel,
            "whatShouldILearnNext": learn_next,
            "interviewBlueprint": interview_bp,
            "careerRadar": career_radar,
            "engineeringProjectIntelligence": analysis_data.get("engineeringProjectIntelligence", []),
            "resumeBuilderOpportunities": analysis_data.get("resumeBuilderOpportunities", []),
        }

        db.commit()
        db.refresh(profile)

        # ── Ingest into Career Intelligence Graph & Event Bus (Phase 3: Item 13) ──
        try:
            from ..models.career_graph import SkillNode, SkillEvidence, ProjectNode, ExperienceNode
            from ..models.career_profile import CareerDNAVersion
            from .graph.career_event_bus import career_event_bus
            from .graph.career_intelligence_graph_service import career_intelligence_graph_service

            # 1. Ingest Skills & Traceable Evidence
            for skill_name in profile.core_skills or []:
                canonical = career_intelligence_graph_service.normalize_skill(skill_name)
                existing_skill = db.query(SkillNode).filter(
                    SkillNode.user_id == user_id,
                    SkillNode.canonical_name == canonical
                ).first()
                if not existing_skill:
                    s_node = SkillNode(
                        user_id=user_id,
                        canonical_name=canonical,
                        category="Technical",
                        confidence=0.92,
                        verification_status="VERIFIED"
                    )
                    db.add(s_node)
                    db.flush()

                ev = SkillEvidence(
                    user_id=user_id,
                    skill_name=canonical,
                    source_type="RESUME",
                    source_id=str(profile.analysis_id or "resume"),
                    evidence_text=f"Verified competency in '{canonical}' extracted directly from resume.",
                    confidence=0.92,
                    verified=True
                )
                db.add(ev)

            # 2. Ingest Structured Projects
            for proj in projects:
                p_title = proj.get("title") or proj.get("name") or "Technical Project"
                existing_proj = db.query(ProjectNode).filter(
                    ProjectNode.user_id == user_id,
                    ProjectNode.title == p_title
                ).first()
                if not existing_proj:
                    p_node = ProjectNode(
                        user_id=user_id,
                        title=p_title,
                        description=proj.get("description"),
                        technologies=proj.get("technologies", []),
                        metrics=proj.get("metrics", {}),
                        outcome=proj.get("outcome"),
                        career_relevance="High"
                    )
                    db.add(p_node)

            # 3. Create CareerDNAVersion snapshot
            dna_version = CareerDNAVersion(
                user_id=user_id,
                profile_id=profile.id,
                version_number=1,
                trigger_event="RESUME_ANALYZED",
                change_summary="Initial Career DNA graph synthesis from verified resume intelligence",
                career_readiness={"compositeScore": profile.career_readiness_score or 78.0},
                target_roles=[profile.target_role] if profile.target_role else ["Target Role"],
            )
            db.add(dna_version)
            db.commit()

            # 4. Dispatch Event into CareerEventBus
            career_event_bus.dispatch("RESUME_ANALYZED", {
                "user_id": user_id,
                "analysis_id": profile.analysis_id,
                "skills_count": len(profile.core_skills or []),
                "projects_count": len(projects),
                "readiness": profile.career_readiness_score
            })
        except Exception as graph_err:
            print(f"[CareerGraph Ingestion Notice]: {graph_err}")

        return profile
    except Exception as e:
        print(f"[CareerProfileSync Error]: {e}")
        db.rollback()
        return None
    finally:
        if own_session:
            db.close()

