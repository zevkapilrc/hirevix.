"""
Hirevix Multi-Tenant Organization & RBAC Models.
Supports Individuals, University Cohorts, Recruiters, and Enterprise Workspaces.
"""

from datetime import datetime
from sqlalchemy import (
    Column, Integer, String, Text, Boolean, DateTime, ForeignKey, Float, JSON
)
from sqlalchemy.orm import relationship

from ..database import Base


class Organization(Base):
    __tablename__ = "organizations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    type = Column(String(50), default="INDIVIDUAL")  # INDIVIDUAL, UNIVERSITY, RECRUITER, ENTERPRISE
    domain = Column(String(150), nullable=True)
    logo_url = Column(String(500), nullable=True)
    subscription_tier = Column(String(50), default="FREE")  # FREE, PRO, INSTITUTION, ENTERPRISE
    monthly_token_quota = Column(Integer, default=1000000)
    tokens_used_this_month = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

    memberships = relationship("OrganizationMembership", back_populates="organization", cascade="all, delete-orphan")
    usage_records = relationship("UsageRecord", back_populates="organization", cascade="all, delete-orphan")


class OrganizationMembership(Base):
    __tablename__ = "organization_memberships"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"), nullable=False, index=True)
    role = Column(String(50), default="ORG_MEMBER")  # USER, ORG_MEMBER, ORG_ADMIN, RECRUITER, UNIVERSITY_DEAN, SUPER_ADMIN
    department = Column(String(100), nullable=True)  # e.g., CSE, AI&DS, ECE, Commerce, HR
    joined_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", backref="memberships")
    organization = relationship("Organization", back_populates="memberships")


class UsageRecord(Base):
    __tablename__ = "usage_records"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"), nullable=True, index=True)
    feature = Column(String(100), nullable=False, index=True)  # resume_analysis, interview_arena, helix_copilot, job_match
    provider = Column(String(50), default="Gemini")
    model = Column(String(100), default="gemini-2.0-flash")
    tokens_used = Column(Integer, default=0)
    cost_usd = Column(Float, default=0.0)
    latency_ms = Column(Float, default=0.0)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)

    organization = relationship("Organization", back_populates="usage_records")


class AuditEvent(Base):
    __tablename__ = "audit_events"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=True, index=True)
    organization_id = Column(Integer, nullable=True, index=True)
    action = Column(String(100), nullable=False)  # RESUME_UPLOAD, ATS_AUDIT, INTERVIEW_START, EXPORT_REPORT, ROLE_CHANGE
    resource_type = Column(String(100), nullable=False)
    resource_id = Column(String(100), nullable=True)
    details = Column(JSON, nullable=True)
    ip_address = Column(String(50), nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
