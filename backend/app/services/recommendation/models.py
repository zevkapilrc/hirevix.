"""
Hirevix Recommendation Intelligence Engine — Core Data Types & Schemas
"""

from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field
from datetime import datetime


class CandidateItem(BaseModel):
    """Normalized candidate item emitted by a domain generator."""
    candidate_id: str
    category: str  # career, skills, learning, projects, resume, interview, jobs, tools, next_action
    source_module: str  # career, learning, jobs, resume, interview, system
    source_record_id: Optional[str] = None
    title: str
    subtitle: Optional[str] = None
    description: str
    action_label: str
    action_url: str
    action_type: str = "internal_route"  # internal_route, external_url, modal_trigger
    metadata: Dict[str, Any] = Field(default_factory=dict)
    required_skills: List[str] = Field(default_factory=list)
    prerequisite_skills: List[str] = Field(default_factory=list)
    difficulty: Optional[str] = None  # beginner, intermediate, advanced
    estimated_hours: Optional[float] = None


class UserSkillSignal(BaseModel):
    skill: str
    provenance: str = "self_reported"  # self_reported, resume_extracted, assessment_validated, project_demonstrated, externally_certified
    proficiency: int = 50  # 0 to 100
    confidence: float = 0.5


class UserRecommendationContext(BaseModel):
    """Normalized, authorized user context used across all candidate generators and ranking."""
    user_id: int
    name: str = "Candidate"
    target_role: str = "Software Engineer"
    career_level: str = "Mid"
    experience_years: float = 1.0
    location: Optional[str] = None
    preferred_locations: List[str] = Field(default_factory=list)
    work_preference: str = "flexible"

    # Skills with provenance
    skills: List[UserSkillSignal] = Field(default_factory=list)
    core_skills: List[str] = Field(default_factory=list)
    missing_skills: List[str] = Field(default_factory=list)
    weak_skills: List[str] = Field(default_factory=list)

    # Domain states
    has_resume: bool = False
    latest_resume_score: Optional[int] = None
    resume_needs_improvement: bool = False
    resume_improvement_notes: List[str] = Field(default_factory=list)

    completed_course_ids: List[str] = Field(default_factory=list)
    in_progress_course_ids: List[str] = Field(default_factory=list)

    interview_weakness_topics: List[str] = Field(default_factory=list)
    total_interviews_completed: int = 0

    saved_job_ids: List[str] = Field(default_factory=list)
    applied_job_ids: List[str] = Field(default_factory=list)

    completed_mission_ids: List[int] = Field(default_factory=list)
    dismissed_candidate_ids: List[str] = Field(default_factory=list)

    preferences: Dict[str, Any] = Field(default_factory=dict)
    context_hash: str = ""
    is_cold_start: bool = False


class ScoredRecommendation(BaseModel):
    """Candidate after eligibility checks, relevance scoring, and explanation generation."""
    id: Optional[int] = None
    candidate_id: str
    category: str
    source_module: str
    source_record_id: Optional[str] = None
    title: str
    subtitle: Optional[str] = None
    description: str
    relevance_score: float = 0.0  # 0.0 - 100.0
    confidence_score: float = 0.0  # 0.0 - 1.0
    priority: str = "medium"  # critical, high, medium, low
    explanation: str
    explanation_signals: List[str] = Field(default_factory=list)
    action_label: str
    action_url: str
    action_type: str = "internal_route"
    metadata: Dict[str, Any] = Field(default_factory=dict)
    lifecycle_state: str = "active"
    saved_at: Optional[datetime] = None
    created_at: Optional[datetime] = None


class RecommendationFeedbackRequest(BaseModel):
    feedback_type: str  # save, dismiss, complete, not_relevant, already_completed, not_interested, report_inaccurate
    user_comment: Optional[str] = None
    metadata: Optional[Dict[str, Any]] = None


class RecommendationPreferencesUpdate(BaseModel):
    target_role_override: Optional[str] = None
    preferred_categories: Optional[List[str]] = None
    preferred_learning_formats: Optional[List[str]] = None
    preferred_difficulty: Optional[str] = None
    weekly_learning_hours: Optional[int] = None
    exploration_rate: Optional[float] = None
    suppress_dismissed_days: Optional[int] = None
