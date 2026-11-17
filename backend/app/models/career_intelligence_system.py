"""
Hirevix Career Intelligence System Data Models V1.0
Core persistence for:
1. Proof-of-Skill Passport (evidence, trust levels, shareable slug configuration)
2. Adaptive Career Missions (gap-driven missions, completion tracking, dependencies)
3. Career Digital Twin (multi-target role readiness, competency breakdowns, explainable rubrics)
4. Persistent Resume Tailoring Sessions (session recovery, version preservation without overwriting master resume)
"""

from datetime import datetime
from sqlalchemy import (
    Column, Integer, Float, String, Text, JSON, DateTime,
    ForeignKey, Boolean, Index
)
from sqlalchemy.orm import relationship
from ..database import Base


class PassportEvidence(Base):
    """
    Portable, verifiable proof-of-skill records connecting declared skills to inspectable evidence.
    Trust levels:
      - self_reported: Declared by user without attached link/file
      - evidence_attached: Supported by inspectable project, code repo, or artifact link
      - assessment_completed: Verified by completing an interactive platform assessment or quiz
      - externally_verified: Confirmed via third-party integration or authorized credential
    """
    __tablename__ = "passport_evidence"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    skill_name = Column(String(100), nullable=False, index=True)
    evidence_type = Column(String(50), nullable=False, default="project")  # project, github_repo, certificate, course, practical_assessment, work_sample, internship
    title = Column(String(250), nullable=False)
    description = Column(Text, nullable=True)
    url = Column(String(1000), nullable=True)
    file_path = Column(String(500), nullable=True)
    trust_level = Column(String(50), nullable=False, default="self_reported")
    verification_source = Column(String(150), nullable=True)
    verification_metadata = Column(JSON, nullable=True)
    is_public = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_passport_evidence_user_skill", "user_id", "skill_name"),
        Index("ix_passport_evidence_user_public", "user_id", "is_public"),
    )


class CareerPassportConfig(Base):
    """
    User configuration for the shareable public Proof-of-Skill Passport.
    Provides non-guessable slug, privacy controls, and selective section visibility.
    """
    __tablename__ = "career_passport_configs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False, index=True)
    share_slug = Column(String(64), unique=True, nullable=False, index=True)
    is_public = Column(Boolean, default=False)
    display_name = Column(String(150), nullable=True)
    headline = Column(String(250), nullable=True)
    bio = Column(Text, nullable=True)
    target_role = Column(String(150), nullable=True)
    visible_sections = Column(JSON, nullable=True)  # {"skills": true, "projects": true, "certificates": true, "assessments": true}
    selected_skills = Column(JSON, nullable=True)  # list of skill names to highlight
    custom_links = Column(JSON, nullable=True)  # [{"title": "GitHub", "url": "..."}]
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class CareerMission(Base):
    """
    Actionable career gap-closing tasks generated from the Career Digital Twin.
    Statuses: recommended, planned, in_progress, blocked, completed, skipped.
    """
    __tablename__ = "career_missions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    target_role = Column(String(150), nullable=False, index=True)
    competency = Column(String(100), nullable=False, index=True)
    title = Column(String(250), nullable=False)
    description = Column(Text, nullable=False)
    reason = Column(Text, nullable=False)
    gap_type = Column(String(50), default="missing_competency")  # missing_competency, low_evidence, outdated_skill, interview_readiness
    priority = Column(String(20), default="high")  # high, medium, low
    estimated_hours = Column(Float, default=2.0)
    status = Column(String(30), default="recommended", index=True)
    completion_criteria = Column(Text, nullable=False)
    completion_type = Column(String(50), default="evidence_submission")  # evidence_submission, quiz, learning_confirmation, tailoring_session, application_recorded
    dependencies = Column(JSON, nullable=True)  # list of prerequisite mission ids
    linked_resource_title = Column(String(250), nullable=True)
    linked_resource_url = Column(String(1000), nullable=True)
    internal_route = Column(String(200), nullable=True)
    evidence_id = Column(Integer, ForeignKey("passport_evidence.id"), nullable=True)
    user_notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    completed_at = Column(DateTime, nullable=True)

    __table_args__ = (
        Index("ix_career_missions_user_status", "user_id", "status"),
        Index("ix_career_missions_user_role", "user_id", "target_role"),
    )


class CareerTwinTarget(Base):
    """
    Individual target role tracking for a user within the Career Digital Twin.
    Allows candidates to maintain multiple target roles with isolated readiness evaluations.
    """
    __tablename__ = "career_twin_targets"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    target_role = Column(String(150), nullable=False, index=True)
    is_primary = Column(Boolean, default=False)
    readiness_score = Column(Float, default=0.0)
    rubric_version = Column(String(20), default="v1.0")
    competency_breakdown = Column(JSON, nullable=True)
    priority_gaps = Column(JSON, nullable=True)
    next_best_action = Column(JSON, nullable=True)
    data_freshness = Column(String(50), default="fresh")
    last_calculated_at = Column(DateTime, default=datetime.utcnow)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_career_twin_targets_user_primary", "user_id", "is_primary"),
    )


class TailoringSessionRecord(Base):
    """
    Persistent resume tailoring sessions linked to target job descriptions.
    Preserves original master resume, tracks versions, and links to applications.
    """
    __tablename__ = "tailoring_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=True, index=True)
    company = Column(String(200), nullable=False)
    role = Column(String(200), nullable=False)
    job_description = Column(Text, nullable=False)
    baseline_match_score = Column(Float, default=0.0)
    rubric_breakdown = Column(JSON, nullable=True)
    parsed_requirements = Column(JSON, nullable=True)
    versions_data = Column(JSON, nullable=True)
    approved_strategy = Column(String(30), nullable=True)
    approved_content = Column(JSON, nullable=True)
    saved_resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_tailoring_sessions_user_date", "user_id", "created_at"),
    )
