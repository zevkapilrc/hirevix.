"""
Hirevix Centralized Master User Profile & Onboarding ORM Models.

Single relational source of truth for user-provided personal and career data,
keeping generated resumes, AI suggestions, and billing separated from verified
or user-entered career identity.
"""

from datetime import datetime
from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Index,
    Integer,
    JSON,
    String,
    Text,
)
from sqlalchemy.orm import relationship
from ..database import Base


class UserMasterProfile(Base):
    __tablename__ = "user_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
        index=True,
    )

    # Personal Information
    full_name = Column(String(200), nullable=True)
    email = Column(String(255), nullable=True, index=True)
    phone = Column(String(40), nullable=True)
    country = Column(String(120), nullable=True)
    city = Column(String(120), nullable=True)
    profile_photo_url = Column(String(600), nullable=True)
    linkedin_url = Column(String(500), nullable=True)
    github_url = Column(String(500), nullable=True)
    portfolio_url = Column(String(500), nullable=True)
    website_url = Column(String(500), nullable=True)
    headline = Column(String(300), nullable=True)
    professional_summary = Column(Text, nullable=True)

    # Status & Classification
    education_status = Column(String(60), nullable=True)  # currently_studying, graduated, postgraduate, diploma, other
    experience_level = Column(String(40), nullable=True)  # fresher, experienced
    primary_career_goal = Column(String(200), nullable=True)
    career_readiness_level = Column(String(60), nullable=True)

    # Onboarding & Completion State
    onboarding_status = Column(String(32), default="not_started", nullable=False)  # not_started, in_progress, completed
    onboarding_completed_at = Column(DateTime, nullable=True)
    profile_completion_percentage = Column(Float, default=0.0, nullable=False)

    # Additional Structured Sections & Field-Level Provenance
    languages = Column(JSON, default=list, nullable=True)  # [{language, proficiency, source, updated_at}]
    achievements = Column(JSON, default=list, nullable=True)  # [{title, description, date, source, updated_at}]
    field_metadata = Column(JSON, default=dict, nullable=True)  # {field_key: {source, updated_at, priority}}

    # Sync & Optimistic Concurrency
    version = Column(Integer, default=1, nullable=False)
    last_synced_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class UserEducation(Base):
    __tablename__ = "user_education"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    institution = Column(String(255), nullable=False)
    degree = Column(String(180), nullable=False)
    specialization = Column(String(180), nullable=True)
    education_level = Column(String(80), nullable=True)
    start_year = Column(String(20), nullable=True)
    graduation_year = Column(String(20), nullable=True)
    academic_status = Column(String(60), nullable=True)  # currently_studying, graduated, completed
    grade = Column(String(40), nullable=True)
    source = Column(String(32), default="user", nullable=False)  # user, resume_import, ai_suggested
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class UserSkill(Base):
    __tablename__ = "user_skills"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    skill_name = Column(String(140), nullable=False)
    skill_category = Column(String(60), default="technical", nullable=False)
    proficiency_level = Column(String(40), default="intermediate", nullable=False)  # beginner, intermediate, advanced, expert
    years_of_experience = Column(Float, nullable=True)
    verification_status = Column(String(32), default="self_reported", nullable=False)  # self_reported, verified, ai_suggested
    confirmed = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    __table_args__ = (
        Index("ix_user_skills_user_name", "user_id", "skill_name"),
    )


class UserExperience(Base):
    __tablename__ = "user_experiences"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    company_name = Column(String(220), nullable=False)
    job_title = Column(String(200), nullable=False)
    employment_type = Column(String(60), default="full_time", nullable=False)  # full_time, part_time, internship, freelance, contract
    location = Column(String(160), nullable=True)
    start_date = Column(String(40), nullable=True)
    end_date = Column(String(40), nullable=True)
    currently_working = Column(Boolean, default=False, nullable=False)
    responsibilities = Column(Text, nullable=True)
    achievements = Column(Text, nullable=True)
    is_fresher_record = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class UserProject(Base):
    __tablename__ = "user_projects"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    project_name = Column(String(220), nullable=False)
    description = Column(Text, nullable=True)
    technologies = Column(JSON, default=list)
    project_url = Column(String(500), nullable=True)
    repository_url = Column(String(500), nullable=True)
    start_date = Column(String(40), nullable=True)
    end_date = Column(String(40), nullable=True)
    project_type = Column(String(50), default="personal", nullable=False)  # academic, personal, open_source, hackathon, work
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class UserCertification(Base):
    __tablename__ = "user_certifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    certification_name = Column(String(220), nullable=False)
    issuing_organization = Column(String(200), nullable=True)
    issue_date = Column(String(40), nullable=True)
    expiry_date = Column(String(40), nullable=True)
    credential_url = Column(String(500), nullable=True)
    verification_status = Column(String(32), default="self_reported", nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class UserPreference(Base):
    __tablename__ = "user_preferences"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
        index=True,
    )
    preferred_roles = Column(JSON, default=list)
    secondary_roles = Column(JSON, default=list)
    preferred_industries = Column(JSON, default=list)
    target_companies = Column(JSON, default=list)
    preferred_locations = Column(JSON, default=list)
    work_modes = Column(JSON, default=list)  # ["remote", "hybrid", "onsite"]
    employment_types = Column(JSON, default=list)  # ["full_time", "part_time", "internship"]
    salary_preferences = Column(JSON, default=dict)  # {"min": 0, "max": 0, "currency": "USD"}
    availability = Column(String(80), nullable=True)
    relocation_preference = Column(Boolean, default=False, nullable=False)
    career_level = Column(String(60), nullable=True)
    short_term_goal = Column(Text, nullable=True)
    long_term_goal = Column(Text, nullable=True)
    skills_to_develop = Column(JSON, default=list)
    learning_interests = Column(JSON, default=list)
    learning_formats = Column(JSON, default=list)
    interview_goals = Column(JSON, default=list)
    assistance_areas = Column(JSON, default=list)
    career_challenges = Column(Text, nullable=True)
    uploaded_resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=True)
    privacy_settings = Column(
        JSON,
        default=lambda: {
            "public_profile": False,
            "share_with_recruiters": False,
            "allow_ai_personalization": True,
        },
    )
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class OnboardingProgress(Base):
    __tablename__ = "onboarding_progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
        index=True,
    )
    current_step = Column(Integer, default=0, nullable=False)  # 0=Welcome, 1..7=Steps, 8=Review, 9=Complete
    completed_steps = Column(JSON, default=list)
    skipped_steps = Column(JSON, default=list)
    step_drafts = Column(JSON, default=dict)
    onboarding_status = Column(String(32), default="not_started", nullable=False)
    last_saved_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class ProfileChangeLog(Base):
    __tablename__ = "profile_change_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    section = Column(String(60), nullable=False)
    action = Column(String(40), nullable=False)
    changed_fields = Column(JSON, default=list)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
