"""
Resume database models — normalized production schema.
"""

from datetime import datetime
from sqlalchemy import (
    Column, Integer, String, Text, Float, Boolean, DateTime, JSON, ForeignKey, Index
)
from sqlalchemy.orm import relationship
from ..database import Base


class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    filename = Column(String(255), nullable=False)
    original_filename = Column(String(255), nullable=False)
    file_hash = Column(String(64), index=True, nullable=False)
    file_size = Column(Integer, nullable=False)
    file_type = Column(String(10), nullable=False)  # pdf, docx, doc
    status = Column(String(20), default="uploaded")  # uploaded, parsing, parsed, analyzing, analyzed, failed
    raw_text = Column(Text, nullable=True)
    parsed_data = Column(JSON, nullable=True)
    contact_info = Column(JSON, nullable=True)
    meta_data = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Pipeline State Machine columns
    pipeline_status = Column(String(30), default="UPLOADED", nullable=False)
    pipeline_stage_history = Column(JSON, nullable=True)  # List of StageRecord dicts
    pipeline_error_reason = Column(Text, nullable=True)
    extraction_confidence = Column(Float, nullable=True)
    pipeline_completed_at = Column(DateTime, nullable=True)

    # Structured extraction output
    structured_extraction = Column(JSON, nullable=True)

    # Relationships
    user = relationship("User", backref="resumes")
    versions = relationship("ResumeVersion", back_populates="resume", cascade="all, delete-orphan")
    analyses = relationship("ResumeAnalysis", back_populates="resume", cascade="all, delete-orphan")

    __table_args__ = (
        Index("ix_resumes_user_created", "user_id", "created_at"),
        Index("ix_resumes_user_file_hash", "user_id", "file_hash"),
        Index("ix_resumes_pipeline_status", "pipeline_status"),
    )


class ResumeVersion(Base):
    __tablename__ = "resume_versions"

    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False, index=True)
    version_number = Column(Integer, nullable=False, default=1)
    raw_text = Column(Text, nullable=True)
    parsed_data = Column(JSON, nullable=True)
    changes_summary = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    resume = relationship("Resume", back_populates="versions")


class ResumeAnalysis(Base):
    __tablename__ = "resume_analyses"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False, index=True)
    analysis_type = Column(String(30), default="comprehensive")  # comprehensive, quick, ats_only

    # Session tracking
    analysis_id = Column(String(64), unique=True, nullable=True, index=True)
    request_id = Column(String(64), nullable=True, index=True)
    upload_session_id = Column(String(64), nullable=True)
    text_hash = Column(String(64), nullable=True)
    file_hash = Column(String(64), nullable=True)
    
    # Overall scores
    overall_score = Column(Float, default=0)
    ats_score = Column(Float, default=0)
    recruiter_score = Column(Float, default=0)
    grammar_score = Column(Float, default=0)
    formatting_score = Column(Float, default=0)
    keyword_score = Column(Float, default=0)
    experience_score = Column(Float, default=0)
    skills_score = Column(Float, default=0)
    education_score = Column(Float, default=0)
    projects_score = Column(Float, default=0)
    impact_score = Column(Float, default=0)
    
    # Detailed results
    section_scores = Column(JSON, nullable=True)
    strengths = Column(JSON, nullable=True)
    weaknesses = Column(JSON, nullable=True)
    improvements = Column(JSON, nullable=True)
    skills_detected = Column(JSON, nullable=True)
    missing_skills = Column(JSON, nullable=True)
    grammar_issues = Column(JSON, nullable=True)
    formatting_issues = Column(JSON, nullable=True)
    keyword_analysis = Column(JSON, nullable=True)
    
    # 28-point ATS checks (deterministic)
    checks_28 = Column(JSON, nullable=True)

    # AI interpretation layer
    interpretation = Column(JSON, nullable=True)
    
    # Full analysis payload (complete response for re-hydration)
    full_payload = Column(JSON, nullable=True)

    # Pipeline execution telemetry
    pipeline_stages = Column(JSON, nullable=True)

    # AI-generated insights
    ai_summary = Column(Text, nullable=True)
    ai_suggestions = Column(JSON, nullable=True)
    role_fit = Column(String(100), nullable=True)
    experience_level = Column(String(50), nullable=True)
    resume_grade = Column(String(5), nullable=True)  # A+, A, B+, B, C+, C, D, F
    
    # Metadata
    processing_time_ms = Column(Integer, nullable=True)
    ai_model_used = Column(String(50), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    resume = relationship("Resume", back_populates="analyses")


class ResumePolishHistory(Base):
    """Persists AI Polish requests, original snapshots, validated rewrites & accept/reject decisions."""
    __tablename__ = "resume_polish_history"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String(64), unique=True, nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=True, index=True)
    scope = Column(String(30), nullable=False, default="field")  # field | section | full_resume
    mode = Column(String(40), nullable=False, default="professional")
    section_key = Column(String(64), nullable=True)
    custom_instruction = Column(Text, nullable=True)
    original_snapshot_json = Column(JSON, nullable=True)
    polished_items_json = Column(JSON, nullable=True)
    accepted_changes_json = Column(JSON, nullable=True)
    rejected_changes_json = Column(JSON, nullable=True)
    unsupported_warnings_json = Column(JSON, nullable=True)
    ai_provider = Column(String(40), nullable=True)
    ai_model = Column(String(80), nullable=True)
    status = Column(String(30), nullable=False, default="generated")  # generated | partial | accepted | rejected | fallback
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class BuilderATSReportHistory(Base):
    """Persists Resume Builder ATS audits, score history, JD matching, and applied fixes."""
    __tablename__ = "builder_ats_report_history"

    id = Column(Integer, primary_key=True, index=True)
    report_id = Column(String(64), unique=True, nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=True, index=True)
    template_id = Column(String(80), nullable=True)
    analysis_type = Column(String(30), nullable=False, default="general")  # general | job_specific
    overall_score = Column(Float, nullable=False, default=0.0)
    job_match_score = Column(Float, nullable=True)
    job_title = Column(String(180), nullable=True)
    job_description_excerpt = Column(Text, nullable=True)
    categories_json = Column(JSON, nullable=True)
    critical_issues_json = Column(JSON, nullable=True)
    opportunities_json = Column(JSON, nullable=True)
    job_match_json = Column(JSON, nullable=True)
    recommendations_json = Column(JSON, nullable=True)
    applied_fixes_json = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)



