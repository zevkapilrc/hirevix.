"""
Hirevix Universal Career Profile V2.0 — The Career OS Data Model.

This is the central intelligence record that ALL Hirevix modules consume.
It represents a user's complete professional identity and is continuously
updated as they interact with Resume, Jobs, Learning, Interview, and
Career Intelligence modules.

Expansion of the existing career_profile.py model — fully backwards compatible.
"""

from datetime import datetime
from sqlalchemy import (
    Column, Integer, Float, String, Text, JSON, DateTime,
    ForeignKey, Boolean, Index
)
from sqlalchemy.orm import relationship
from ..database import Base


class CareerProfile(Base):
    """
    Universal Career Profile — single source of truth for a user's career data.
    Every Hirevix module reads from and writes to this profile.
    """
    __tablename__ = "career_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=True, index=True)
    analysis_id = Column(String(100), nullable=True, index=True)

    # ══════════════════════════════════════════════════════════════
    # 1. IDENTITY (from Resume Intelligence + User Input)
    # ══════════════════════════════════════════════════════════════
    candidate_name = Column(String(200), nullable=True)
    current_role = Column(String(150), nullable=True)
    career_level = Column(String(50), nullable=True)  # Fresher, Junior, Mid, Senior, Lead, Director, VP, C-Level
    experience_years = Column(Float, default=0)
    industry = Column(String(150), nullable=True)
    target_role = Column(String(150), nullable=True)

    # Personal identity (user-provided, not AI-inferred)
    headline = Column(String(300), nullable=True)  # Professional headline
    bio = Column(Text, nullable=True)  # Short professional bio
    location = Column(String(200), nullable=True)
    preferred_locations = Column(JSON, nullable=True)  # ["Remote", "San Francisco", "Bangalore"]
    work_preference = Column(String(50), nullable=True)  # remote, hybrid, onsite, flexible
    linkedin_url = Column(String(500), nullable=True)
    github_url = Column(String(500), nullable=True)
    portfolio_url = Column(String(500), nullable=True)

    # ══════════════════════════════════════════════════════════════
    # 2. EDUCATION INTELLIGENCE
    # ══════════════════════════════════════════════════════════════
    degree_family = Column(String(100), nullable=True)  # Engineering, Commerce, Science, Arts, etc.
    degree_discipline = Column(String(150), nullable=True)  # AI & Data Science, Accounting, etc.
    education_details = Column(JSON, nullable=True)  # Full education array
    # [{ "institution": "", "degree": "", "field": "", "year": "", "gpa": "" }]

    # ══════════════════════════════════════════════════════════════
    # 3. SKILLS INTELLIGENCE
    # ══════════════════════════════════════════════════════════════
    core_skills = Column(JSON, nullable=True)  # ["Python", "React", ...]
    weak_skills = Column(JSON, nullable=True)
    missing_skills = Column(JSON, nullable=True)
    future_skills = Column(JSON, nullable=True)
    skill_categories = Column(JSON, nullable=True)
    # { "Languages": [...], "Frameworks": [...], "Tools": [...], "Soft": [...] }

    skill_assessments = Column(JSON, nullable=True)
    # [{ "skill": "Python", "proficiency": 92, "evidence": [...], "confidence": 0.95 }]

    # ══════════════════════════════════════════════════════════════
    # 4. EXPERIENCE & PROJECTS
    # ══════════════════════════════════════════════════════════════
    experience_entries = Column(JSON, nullable=True)
    # [{ "title": "", "company": "", "duration": "", "bullets": [...] }]

    project_entries = Column(JSON, nullable=True)
    # [{ "title": "", "description": "", "technologies": [...], "url": "" }]

    achievements = Column(JSON, nullable=True)  # ["Won hackathon", "Published paper"]
    certifications = Column(JSON, nullable=True)  # [{ "name": "", "issuer": "", "year": "" }]
    courses_completed = Column(JSON, nullable=True)  # [{ "name": "", "provider": "", "year": "" }]
    languages_spoken = Column(JSON, nullable=True)  # ["English", "Hindi", "French"]

    # ══════════════════════════════════════════════════════════════
    # 5. CAREER GOALS & TARGETS
    # ══════════════════════════════════════════════════════════════
    career_goals = Column(JSON, nullable=True)
    # { "short_term": "", "mid_term": "", "long_term": "", "dream_role": "" }

    target_roles = Column(JSON, nullable=True)  # ["AI Engineer", "ML Engineer"]
    target_industries = Column(JSON, nullable=True)  # ["Technology", "Healthcare AI"]
    salary_expectations = Column(JSON, nullable=True)
    # { "minimum": 80000, "target": 120000, "currency": "USD" }

    # ══════════════════════════════════════════════════════════════
    # 6. INTELLIGENCE SCORES (Deterministic + AI)
    # ══════════════════════════════════════════════════════════════
    overall_score = Column(Float, default=0)
    ats_score = Column(Float, default=0)
    recruiter_score = Column(Float, default=0)
    career_readiness_score = Column(Float, default=0)
    skill_readiness_score = Column(Float, default=0)
    interview_readiness_score = Column(Float, default=0)
    project_score = Column(Float, default=0)
    portfolio_score = Column(Float, default=0)
    market_fit_score = Column(Float, default=0)
    communication_score = Column(Float, default=0)

    # Score metadata — explains HOW scores were calculated
    score_breakdown = Column(JSON, nullable=True)
    # { "resume": 91, "skills": 79, "projects": 84, "experience": 71, ... }

    score_factors = Column(JSON, nullable=True)
    # [{ "factor": "Missing Docker skill", "impact": -5, "category": "skills" }]

    career_readiness = Column(String(50), nullable=True)  # "High", "Moderate", "Low"
    interview_readiness = Column(String(50), nullable=True)
    promotion_readiness = Column(String(50), nullable=True)

    # ══════════════════════════════════════════════════════════════
    # 7. CAREER PATH INTELLIGENCE
    # ══════════════════════════════════════════════════════════════
    potential_domains = Column(JSON, nullable=True)
    career_signals = Column(JSON, nullable=True)
    transferable_skills = Column(JSON, nullable=True)
    career_directions = Column(JSON, nullable=True)

    best_career_path = Column(String(200), nullable=True)
    roadmap_3yr = Column(JSON, nullable=True)
    roadmap_5yr = Column(JSON, nullable=True)
    roadmap_10yr = Column(JSON, nullable=True)
    salary_range = Column(JSON, nullable=True)
    learning_roadmap = Column(JSON, nullable=True)
    action_plan = Column(JSON, nullable=True)

    # ══════════════════════════════════════════════════════════════
    # 8. JOB MATCH INTELLIGENCE
    # ══════════════════════════════════════════════════════════════
    top_job_matches = Column(JSON, nullable=True)
    matched_roles = Column(JSON, nullable=True)
    job_match_matrix = Column(JSON, nullable=True)

    # ══════════════════════════════════════════════════════════════
    # 9. INTERVIEW INTELLIGENCE
    # ══════════════════════════════════════════════════════════════
    readiness_scores = Column(JSON, nullable=True)
    interview_questions = Column(JSON, nullable=True)
    mock_session_history = Column(JSON, nullable=True)

    # ══════════════════════════════════════════════════════════════
    # 10. LEARNING PROGRESS
    # ══════════════════════════════════════════════════════════════
    learning_progress = Column(JSON, nullable=True)
    # { "completed": 12, "in_progress": 3, "total_hours": 45, "skills_learned": [...] }

    completed_resources = Column(JSON, nullable=True)
    # [{ "resource_id": "", "title": "", "completed_at": "", "skill": "" }]

    # ══════════════════════════════════════════════════════════════
    # 11. APPLICATION TRACKING (summary stats)
    # ══════════════════════════════════════════════════════════════
    total_applications = Column(Integer, default=0)
    total_interviews = Column(Integer, default=0)
    total_offers = Column(Integer, default=0)
    best_performing_resume_id = Column(Integer, nullable=True)

    # ══════════════════════════════════════════════════════════════
    # 12. FULL INTELLIGENCE BLOB (backward compat)
    # ══════════════════════════════════════════════════════════════
    full_intelligence = Column(JSON, nullable=True)  # Complete unified payload

    # ══════════════════════════════════════════════════════════════
    # METADATA
    # ══════════════════════════════════════════════════════════════
    is_active = Column(Boolean, default=True)
    version = Column(Integer, default=1)
    data_sources = Column(JSON, nullable=True)  # ["resume_upload", "manual_input", "interview_data"]
    last_resume_analysis_at = Column(DateTime, nullable=True)
    last_learning_update_at = Column(DateTime, nullable=True)
    last_interview_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_career_profiles_user_active", "user_id", "is_active"),
    )


class CareerGoal(Base):
    """
    Tracks individual career goals with progress.
    Users can have multiple active goals.
    """
    __tablename__ = "career_goals"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    profile_id = Column(Integer, ForeignKey("career_profiles.id"), nullable=True, index=True)

    title = Column(String(200), nullable=False)  # "Become an AI Engineer"
    description = Column(Text, nullable=True)
    goal_type = Column(String(50), default="career")  # career, skill, project, learning, interview
    target_role = Column(String(150), nullable=True)
    target_date = Column(DateTime, nullable=True)

    status = Column(String(30), default="active")  # active, completed, paused, abandoned
    progress_percent = Column(Float, default=0)

    milestones = Column(JSON, nullable=True)
    # [{ "title": "", "completed": false, "due_date": "" }]

    required_skills = Column(JSON, nullable=True)
    required_projects = Column(JSON, nullable=True)
    required_certifications = Column(JSON, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class SkillAssessment(Base):
    """
    Individual skill assessment records.
    Built from resume analysis, interview performance, project completion, and self-assessment.
    """
    __tablename__ = "skill_assessments"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    profile_id = Column(Integer, ForeignKey("career_profiles.id"), nullable=True, index=True)

    skill_name = Column(String(100), nullable=False, index=True)
    category = Column(String(50), nullable=True)  # technical, soft, tool, framework, language
    proficiency = Column(Float, default=0)  # 0-100

    # Evidence tracking — how we know this skill level
    evidence_type = Column(String(50), nullable=True)  # resume, project, interview, self_assessment, certification
    evidence = Column(JSON, nullable=True)
    # [{ "source": "resume", "detail": "Used in 3 projects", "confidence": 0.85 }]

    confidence = Column(Float, default=0.5)  # 0-1 how confident we are in the assessment
    last_demonstrated_at = Column(DateTime, nullable=True)
    market_demand = Column(String(30), nullable=True)  # very_high, high, moderate, low, declining

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_skill_assessments_user_skill", "user_id", "skill_name"),
    )


class LearningResource(Base):
    """
    Curated learning resource metadata.
    Free resources from official docs, NPTEL, freeCodeCamp, MIT OCW, etc.
    NEVER stores copyrighted content — only metadata and links.
    """
    __tablename__ = "learning_resources"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(300), nullable=False)
    provider = Column(String(150), nullable=True)  # "freeCodeCamp", "MIT OCW", "Google"
    url = Column(String(1000), nullable=False)
    resource_type = Column(String(50), nullable=True)  # video, documentation, course, tutorial, practice, project
    difficulty = Column(String(30), nullable=True)  # beginner, intermediate, advanced
    estimated_hours = Column(Float, nullable=True)
    skills_taught = Column(JSON, nullable=True)  # ["Python", "ML"]
    target_roles = Column(JSON, nullable=True)  # ["Data Scientist", "ML Engineer"]
    is_free = Column(Boolean, default=True)
    has_certificate = Column(Boolean, default=False)
    language = Column(String(50), default="English")
    prerequisites = Column(JSON, nullable=True)
    quality_score = Column(Float, nullable=True)  # 0-100 (based on signals, not fabricated)
    is_verified = Column(Boolean, default=False)  # Manually verified by team

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_learning_resources_skills", "resource_type", "difficulty"),
    )


class UserLearningProgress(Base):
    """
    Tracks a user's progress through learning resources.
    Links resources to skill assessments for readiness recalculation.
    """
    __tablename__ = "user_learning_progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    resource_id = Column(Integer, ForeignKey("learning_resources.id"), nullable=True, index=True)
    profile_id = Column(Integer, ForeignKey("career_profiles.id"), nullable=True)

    resource_title = Column(String(300), nullable=True)  # Denormalized for quick access
    resource_url = Column(String(1000), nullable=True)
    skill_name = Column(String(100), nullable=True, index=True)

    status = Column(String(30), default="not_started")  # not_started, in_progress, completed
    progress_percent = Column(Float, default=0)
    completed_at = Column(DateTime, nullable=True)
    notes = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_user_learning_user_status", "user_id", "status"),
    )


class Application(Base):
    """
    Job application tracker — full lifecycle from saved to outcome.
    Links to resume version, job data, and interview records.
    """
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    profile_id = Column(Integer, ForeignKey("career_profiles.id"), nullable=True)

    # Job details
    company = Column(String(200), nullable=False)
    role = Column(String(200), nullable=False)
    job_url = Column(String(1000), nullable=True)
    job_description = Column(Text, nullable=True)
    job_source = Column(String(50), nullable=True)  # adzuna, jsearch, manual, etc.

    # Application details
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=True)
    cover_letter = Column(Text, nullable=True)
    match_score = Column(Float, nullable=True)  # 0-100

    # Status lifecycle
    status = Column(String(30), default="saved")
    # saved, applied, assessment, interview, technical_round, hr_round, final_round, offer, rejected, withdrawn

    applied_at = Column(DateTime, nullable=True)
    interview_date = Column(DateTime, nullable=True)
    outcome_date = Column(DateTime, nullable=True)

    # Metadata
    notes = Column(Text, nullable=True)
    recruiter_name = Column(String(200), nullable=True)
    recruiter_contact = Column(String(300), nullable=True)
    salary_offered = Column(JSON, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_applications_user_status", "user_id", "status"),
        Index("ix_applications_user_company", "user_id", "company"),
    )


class CareerDNAVersion(Base):
    """
    Historical version snapshots of a user's 10-facet Career DNA.
    Stored every time a meaningful career event occurs.
    """
    __tablename__ = "career_dna_versions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    profile_id = Column(Integer, ForeignKey("career_profiles.id"), nullable=True, index=True)
    version_number = Column(Integer, default=1)
    trigger_event = Column(String(100), nullable=False)
    change_summary = Column(String(500), nullable=True)

    # 10 Core Facets of Career DNA
    academic_identity = Column(JSON, nullable=True)
    professional_identity = Column(JSON, nullable=True)
    skill_identity = Column(JSON, nullable=True)
    project_identity = Column(JSON, nullable=True)
    career_intent = Column(JSON, nullable=True)
    career_readiness = Column(JSON, nullable=True)
    target_roles = Column(JSON, nullable=True)
    skill_gaps = Column(JSON, nullable=True)
    career_trajectory = Column(JSON, nullable=True)
    evidence_confidence = Column(JSON, nullable=True)

    next_best_action = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (
        Index("ix_career_dna_versions_user_ver", "user_id", "version_number"),
    )


class CareerEventLog(Base):
    """
    Event bus log tracking all career mutations across all Hirevix modules:
    RESUME_UPLOADED, PROJECT_ADDED, CERTIFICATION_ADDED, INTERVIEW_PRACTICED,
    JOB_SAVED, JOB_APPLIED, TARGET_ROLE_CHANGED, SKILL_COMPLETED.
    """
    __tablename__ = "career_event_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    profile_id = Column(Integer, ForeignKey("career_profiles.id"), nullable=True, index=True)

    event_type = Column(String(100), nullable=False, index=True)
    event_title = Column(String(300), nullable=False)
    event_payload = Column(JSON, nullable=True)
    impact_summary = Column(String(500), nullable=True)
    readiness_delta = Column(Float, default=0.0)

    created_at = Column(DateTime, default=datetime.utcnow, index=True)

