"""
Hirevix Career Operating System Persistence Models:
- CareerActivityEvent: Unified chronological activity stream across Career, Jobs, Interview, Learning & Resume
- JobAlertPreference: Persistent job discovery alert preferences per user
- LearningRoadmapState: Persistent learning paths, enrollments, milestones, lessons & weekly hours per user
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
from ..database import Base


class CareerActivityEvent(Base):
    """
    Unified, user-isolated activity event log driving cross-page metrics & timeline.
    Supported event_type values:
      job_viewed, job_saved, application_submitted, application_updated,
      interview_started, interview_completed, course_started, course_completed,
      lesson_completed, milestone_completed, project_submitted, skill_practiced,
      skill_confirmed, resume_analyzed, career_goal_changed
    """

    __tablename__ = "career_activity_events"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    event_type = Column(String(64), nullable=False, index=True)
    source_page = Column(String(32), nullable=False, index=True)  # career | jobs | interview | learning | resume
    entity_type = Column(String(64), nullable=True)  # job | application | interview_session | course | goal | skill | resume
    entity_id = Column(String(160), nullable=True, index=True)
    title = Column(String(250), nullable=False)
    summary = Column(Text, nullable=True)
    metadata_json = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)

    __table_args__ = (
        Index("ix_career_activity_user_created", "user_id", "created_at"),
        Index("ix_career_activity_user_type", "user_id", "event_type"),
    )


class JobAlertPreference(Base):
    """Persistent personalized job alert settings per authenticated user."""

    __tablename__ = "job_alert_preferences"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False, index=True)
    enabled = Column(Boolean, default=True, nullable=False)
    target_role = Column(String(200), nullable=True)
    keywords = Column(JSON, nullable=True)
    locations = Column(JSON, nullable=True)
    work_modes = Column(JSON, nullable=True)
    employment_types = Column(JSON, nullable=True)
    frequency = Column(String(30), default="daily", nullable=False)  # daily | weekly
    last_checked_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class LearningRoadmapState(Base):
    """
    Persistent cross-session state for Personalized Learning Paths, courses,
    lessons, capstone projects, custom goals, and manual hours logged.
    """

    __tablename__ = "learning_roadmap_states"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False, index=True)
    active_path_id = Column(String(120), nullable=True)
    status = Column(String(32), default="active", nullable=False)  # active | paused | completed
    enrolled_path_ids = Column(JSON, nullable=True)
    enrolled_course_ids = Column(JSON, nullable=True)
    completed_module_ids = Column(JSON, nullable=True)
    completed_lesson_ids = Column(JSON, nullable=True)
    completed_project_ids = Column(JSON, nullable=True)
    saved_resource_ids = Column(JSON, nullable=True)
    custom_goals = Column(JSON, nullable=True)  # [{id, title, skill, target_date, completed}]
    weekly_hours_target = Column(Integer, default=8, nullable=False)
    logged_hours = Column(Float, default=0.0, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
