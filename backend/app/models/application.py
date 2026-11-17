"""
Hirevix Job Application Tracker — Database Model
Persists every user job application with full lifecycle data.
"""

from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Float, DateTime, ForeignKey, Boolean, Index
from ..database import Base


class JobApplication(Base):
    """
    Persisted job application — links to jobs, resumes, cover letters, interviews.
    User isolation enforced at the route layer via JWT.
    """
    __tablename__ = "job_applications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)

    # Job info (may come from job discovery or manual entry)
    job_id = Column(String(100), nullable=True, index=True)  # ID from job aggregation
    company = Column(String(200), nullable=False)
    role = Column(String(200), nullable=False)
    job_url = Column(Text, nullable=True)
    source = Column(String(100), nullable=True)  # e.g. "LinkedIn", "Adzuna", "Manual"

    # Dates
    date_found = Column(DateTime, nullable=True)
    date_applied = Column(DateTime, nullable=True)

    # Status lifecycle
    # Saved → Applied → Assessment → Interview → Offer → Rejected / Withdrawn
    status = Column(String(30), default="Saved", nullable=False)

    # Linked resources
    resume_version_id = Column(Integer, ForeignKey("resume_versions.id"), nullable=True)
    resume_version_name = Column(String(255), nullable=True)  # Human-friendly label
    cover_letter_text = Column(Text, nullable=True)
    interview_session_id = Column(Integer, nullable=True)  # FK to InterviewSession

    # Match + scoring
    match_score = Column(Float, nullable=True)

    # Rich context
    job_description = Column(Text, nullable=True)
    notes = Column(Text, nullable=True)
    next_action = Column(String(500), nullable=True)
    deadline = Column(DateTime, nullable=True)

    # Location & salary (from job listing)
    location = Column(String(200), nullable=True)
    salary = Column(String(100), nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_job_applications_user_status", "user_id", "status"),
        Index("ix_job_applications_user_created", "user_id", "created_at"),
    )
