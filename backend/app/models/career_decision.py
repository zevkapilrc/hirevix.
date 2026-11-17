"""
Hirevix Career Decision Engine Data Models V1.0.
Implements:
- CareerDecisionAction (Prioritized action object with deterministic scores, effort, impact, module CTAs, and status)
- CareerBottleneckRecord (Diagnosed bottleneck stopping candidate progress)
- RecommendationHistoryRecord (Recommendation memory, tracking clicks, dismissals, completions, and feedback)
- CareerStateSnapshot (Synthesized career state with target roles, readiness, strengths, gaps, and time horizons)
"""

from datetime import datetime
from sqlalchemy import (
    Column, Integer, Float, String, Text, JSON, DateTime,
    ForeignKey, Boolean, Index
)
from ..database import Base


class CareerDecisionAction(Base):
    """
    Standardized, prioritized Next Best Action object.
    Computed via deterministic scoring formula and grounded in graph gaps.
    """
    __tablename__ = "decision_actions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    action_id = Column(String(100), unique=True, index=True, nullable=False)
    type = Column(String(50), nullable=False, index=True)  # IMPROVE_RESUME, BUILD_PROJECT, LEARN_SKILL, PRACTICE_INTERVIEW, APPLY_TO_JOB, etc.
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    reason = Column(Text, nullable=False)
    priority = Column(String(20), default="HIGH")  # CRITICAL, HIGH, MEDIUM, LOW
    
    # Deterministic scoring metrics (0 - 100)
    impact_score = Column(Float, default=85.0)
    urgency_score = Column(Float, default=80.0)
    effort_score = Column(Float, default=30.0)  # Lower is less effort, used negatively in formula
    confidence_score = Column(Float, default=90.0)
    career_alignment_score = Column(Float, default=92.0)
    priority_score = Column(Float, default=85.0, index=True)  # Composite normalized score
    
    # Counterfactual impact & execution estimates
    readiness_impact = Column(String(100), default="+6% Target Readiness")
    readiness_delta = Column(Float, default=6.0)
    estimated_minutes = Column(Integer, default=30)
    estimated_effort_label = Column(String(50), default="20–30 mins")
    
    # Operational module linking
    related_module = Column(String(50), default="Resume Forge")  # Resume Forge, Interview Arena, Jobs, Career Path
    related_entity_type = Column(String(50), nullable=True)  # SKILL, PROJECT, INTERVIEW_TOPIC, JOB
    related_entity_id = Column(String(100), nullable=True)
    cta_label = Column(String(100), default="Execute Action")
    cta_url = Column(String(255), default="/resume-ai")
    
    # Lifecycle status
    status = Column(String(30), default="NEW", index=True)  # NEW, SEEN, STARTED, COMPLETED, DISMISSED, SNOOZED, EXPIRED
    is_primary = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    expires_at = Column(DateTime, nullable=True)

    __table_args__ = (
        Index("ix_decision_actions_user_status", "user_id", "status"),
    )


class CareerBottleneckRecord(Base):
    """
    Identifies the single primary bottleneck currently restricting candidate progress.
    Types: RESUME_POSITIONING, SKILL_DEPTH, PROJECT_EVIDENCE, INTERVIEW_PERFORMANCE, APPLICATION_ACTIVITY, CAREER_CLARITY.
    """
    __tablename__ = "decision_bottlenecks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    type = Column(String(50), nullable=False, index=True)
    severity = Column(String(20), default="HIGH")  # CRITICAL, HIGH, MODERATE
    title = Column(String(255), nullable=False)
    evidence = Column(Text, nullable=False)
    impact = Column(String(255), nullable=False)
    confidence = Column(Float, default=0.92)
    recommended_action = Column(String(255), nullable=False)
    cta_label = Column(String(100), default="Resolve Blocker")
    cta_url = Column(String(255), default="/interview")
    status = Column(String(30), default="ACTIVE")
    created_at = Column(DateTime, default=datetime.utcnow)


class RecommendationHistoryRecord(Base):
    """
    Maintains recommendation memory. If a user repeatedly dismisses an action,
    its priority score decays. If completed, triggers Career DNA mutation.
    """
    __tablename__ = "decision_recommendation_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    recommendation_id = Column(String(100), nullable=False, index=True)
    action = Column(String(50), nullable=False)  # CLICKED, COMPLETED, DISMISSED, SNOOZED, WRONG_GOAL, USEFUL
    reason = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (
        Index("ix_rec_history_user_rec", "user_id", "recommendation_id"),
    )


class CareerStateSnapshot(Base):
    """
    Current synthesized state of the candidate's career progression and active goals.
    """
    __tablename__ = "decision_career_states"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    career_stage = Column(String(50), default="Student / Early Career")
    primary_goal = Column(String(150), nullable=False)
    target_roles = Column(JSON, nullable=True)
    readiness = Column(Float, default=78.0)
    major_strengths = Column(JSON, nullable=True)
    major_gaps = Column(JSON, nullable=True)
    current_blocker = Column(String(255), nullable=True)
    recommended_focus = Column(Text, nullable=True)
    time_horizon = Column(String(20), default="90d")  # 30d, 90d, 6m, 1y
    confidence = Column(Float, default=0.90)
    created_at = Column(DateTime, default=datetime.utcnow)
