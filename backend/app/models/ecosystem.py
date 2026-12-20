"""
Hirevix Career Intelligence Ecosystem Models
Persistent storage for:
1. JobListing — Normalized, deduplicated, indexed marketplace jobs across providers
2. BackgroundTaskRun — Centralized scheduler execution logs & freshness telemetry
3. CareerRoleCatalog — Unified dynamic catalog of current & emerging career roles
4. AdminSetting — Persistent key-value system settings & provider configs
"""

from datetime import datetime, timezone
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Float,
    Boolean,
    DateTime,
    JSON,
    Index,
)
from app.database import Base


def _utcnow():
    return datetime.now(timezone.utc)


class JobListing(Base):
    __tablename__ = "job_listings"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    # Canonical provider-scoped ID (e.g. "adzuna-5123456789", "remotive-12345")
    job_id = Column(String(200), unique=True, nullable=False, index=True)
    content_hash = Column(String(64), nullable=False, index=True)
    source_provider = Column(String(64), nullable=False, index=True)
    sources_json = Column(JSON, default=list)

    title = Column(String(300), nullable=False, index=True)
    company = Column(String(250), nullable=False, index=True)
    description = Column(Text, default="")
    summary = Column(Text, default="")

    location = Column(String(250), default="India", index=True)
    city = Column(String(120), nullable=True, index=True)
    state = Column(String(120), nullable=True, index=True)
    country = Column(String(100), default="India", index=True)

    employment_type = Column(String(80), default="Full-time", index=True)
    experience_level = Column(String(80), default="Not specified", index=True)
    work_mode = Column(String(60), default="On-site", index=True)  # Remote / Hybrid / On-site

    salary_min = Column(Float, nullable=True)
    salary_max = Column(Float, nullable=True)
    salary_currency = Column(String(16), nullable=True)
    salary_display = Column(String(120), nullable=True)

    category = Column(String(160), default="General", index=True)
    industry = Column(String(160), default="Technology", index=True)
    required_skills = Column(JSON, default=list)
    company_logo = Column(Text, nullable=True)

    apply_url = Column(Text, nullable=False)
    is_direct_apply = Column(Boolean, default=True)
    posted_at = Column(String(80), nullable=True, index=True)
    retrieved_at = Column(DateTime(timezone=True), default=_utcnow, nullable=False)
    last_verified_at = Column(DateTime(timezone=True), default=_utcnow, nullable=False)
    expires_at = Column(DateTime(timezone=True), nullable=True, index=True)
    is_active = Column(Boolean, default=True, nullable=False, index=True)

    __table_args__ = (
        Index("ix_job_listings_active_country_mode", "is_active", "country", "work_mode"),
        Index("ix_job_listings_active_category", "is_active", "category"),
        Index("ix_job_listings_active_state", "is_active", "state"),
        Index("ix_job_listings_active_source", "is_active", "source_provider"),
    )

    def to_normalized_dict(self) -> dict:
        return {
            "id": self.job_id,
            "jobId": self.job_id,
            "title": self.title,
            "company": self.company,
            "companyLogo": self.company_logo,
            "location": self.location or self.country or "India",
            "city": self.city,
            "state": self.state,
            "country": self.country or "India",
            "workMode": self.work_mode or "On-site",
            "employmentType": self.employment_type or "Full-time",
            "experienceLevel": self.experience_level or "Not specified",
            "salary": self.salary_display or "Not Disclosed",
            "salaryMin": self.salary_min,
            "salaryMax": self.salary_max,
            "salaryCurrency": self.salary_currency,
            "industry": self.industry or "Technology",
            "category": self.category or "General",
            "requiredSkills": list(self.required_skills or []),
            "description": self.description or self.summary or "",
            "summary": self.summary or (self.description[:280] if self.description else ""),
            "applyUrl": self.apply_url,
            "source": self.source_provider,
            "sources": list(self.sources_json or [self.source_provider]),
            "postedAt": self.posted_at or (self.retrieved_at.isoformat() if self.retrieved_at else None),
            "retrievedAt": self.retrieved_at.isoformat() if self.retrieved_at else None,
            "lastVerifiedAt": self.last_verified_at.isoformat() if self.last_verified_at else None,
            "isActive": bool(self.is_active),
            "isDirectApply": bool(self.is_direct_apply),
        }


class BackgroundTaskRun(Base):
    __tablename__ = "background_task_runs"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    task_id = Column(String(120), unique=True, nullable=False, index=True)
    task_name = Column(String(120), nullable=False, index=True)
    trigger = Column(String(40), default="scheduler")  # scheduler / manual / startup
    status = Column(String(40), default="running", index=True)  # running / completed / failed / skipped
    started_at = Column(DateTime(timezone=True), default=_utcnow, nullable=False, index=True)
    completed_at = Column(DateTime(timezone=True), nullable=True)
    duration_ms = Column(Integer, default=0)

    items_discovered = Column(Integer, default=0)
    items_added = Column(Integer, default=0)
    items_updated = Column(Integer, default=0)
    items_expired = Column(Integer, default=0)
    items_rejected = Column(Integer, default=0)

    errors_json = Column(JSON, default=list)
    meta_json = Column(JSON, default=dict)
    next_scheduled_at = Column(DateTime(timezone=True), nullable=True)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "taskId": self.task_id,
            "taskName": self.task_name,
            "trigger": self.trigger,
            "status": self.status,
            "startedAt": self.started_at.isoformat() if self.started_at else None,
            "completedAt": self.completed_at.isoformat() if self.completed_at else None,
            "durationMs": self.duration_ms,
            "itemsDiscovered": self.items_discovered,
            "itemsAdded": self.items_added,
            "itemsUpdated": self.items_updated,
            "itemsExpired": self.items_expired,
            "itemsRejected": self.items_rejected,
            "errors": list(self.errors_json or []),
            "meta": dict(self.meta_json or {}),
            "nextScheduledAt": self.next_scheduled_at.isoformat() if self.next_scheduled_at else None,
        }


class CareerRoleCatalog(Base):
    __tablename__ = "career_roles_catalog"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    role_id = Column(String(140), unique=True, nullable=False, index=True)
    title = Column(String(200), nullable=False, index=True)
    domain = Column(String(120), nullable=False, index=True)
    category = Column(String(120), nullable=False, index=True)
    market_status = Column(String(40), default="Established", index=True)  # Established / Growing / Emerging / Experimental
    description = Column(Text, default="")
    responsibilities = Column(JSON, default=list)
    required_skills = Column(JSON, default=list)
    preferred_skills = Column(JSON, default=list)
    tools_and_technologies = Column(JSON, default=list)
    education_requirements = Column(String(300), nullable=True)
    experience_levels = Column(JSON, default=list)
    related_roles = Column(JSON, default=list)
    career_progression = Column(JSON, default=list)
    learning_paths = Column(JSON, default=list)
    interview_topics = Column(JSON, default=list)
    roadmap_stages = Column(JSON, default=list)
    source_info = Column(String(300), default="Hirevix Curated Career Taxonomy")
    is_active = Column(Boolean, default=True, nullable=False, index=True)
    updated_at = Column(DateTime(timezone=True), default=_utcnow, onupdate=_utcnow)

    def to_dict(self) -> dict:
        return {
            "roleId": self.role_id,
            "title": self.title,
            "domain": self.domain,
            "category": self.category,
            "marketStatus": self.market_status,
            "description": self.description,
            "responsibilities": list(self.responsibilities or []),
            "requiredSkills": list(self.required_skills or []),
            "preferredSkills": list(self.preferred_skills or []),
            "toolsAndTechnologies": list(self.tools_and_technologies or []),
            "educationRequirements": self.education_requirements,
            "experienceLevels": list(self.experience_levels or []),
            "relatedRoles": list(self.related_roles or []),
            "careerProgression": list(self.career_progression or []),
            "learningPaths": list(self.learning_paths or []),
            "interviewTopics": list(self.interview_topics or []),
            "roadmapStages": list(self.roadmap_stages or []),
            "sourceInfo": self.source_info,
            "isActive": bool(self.is_active),
            "updatedAt": self.updated_at.isoformat() if self.updated_at else None,
        }


class AdminSetting(Base):
    __tablename__ = "admin_settings"

    key = Column(String(120), primary_key=True, index=True)
    value_json = Column(JSON, default=dict)
    description = Column(String(300), default="")
    updated_by = Column(String(180), nullable=True)
    updated_at = Column(DateTime(timezone=True), default=_utcnow, onupdate=_utcnow)
