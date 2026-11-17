"""
Hirevix Career Intelligence Graph Data Models V1.0.
Implements normalized relational & knowledge graph entities:
- SkillNode, SkillEvidence, SkillRelationship, TransferableSkillMapping
- ProjectNode, ExperienceNode, CareerIntentNode, TargetRoleKnowledge, NextBestActionRecord.
"""

from datetime import datetime
from sqlalchemy import (
    Column, Integer, Float, String, Text, JSON, DateTime,
    ForeignKey, Boolean, Index
)
from sqlalchemy.orm import relationship
from ..database import Base


class SkillNode(Base):
    """
    Canonical skill representation with alias mapping and proficiency metadata.
    Avoids duplicate skills (e.g. JS -> JavaScript, ML -> Machine Learning).
    """
    __tablename__ = "graph_skills"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    canonical_name = Column(String(100), nullable=False, index=True)
    category = Column(String(50), nullable=False, default="Technical")  # Technical, Domain, Tool, Analytical, Soft
    domain = Column(String(100), nullable=True, index=True)
    aliases = Column(JSON, nullable=True)  # ["JS", "ECMAScript"]
    proficiency = Column(String(50), default="Intermediate")  # Beginner, Intermediate, Advanced, Expert
    confidence = Column(Float, default=0.85)
    career_relevance = Column(String(50), default="High")  # High, Medium, Low, Critical
    verification_status = Column(String(50), default="VERIFIED")  # VERIFIED, INFERRED, UNVERIFIED, NOT_MENTIONED
    last_used = Column(String(50), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (
        Index("ix_graph_skills_user_canonical", "user_id", "canonical_name"),
    )


class SkillEvidence(Base):
    """
    Traceable, zero-hallucination ground truth linking a skill to its source.
    Source types: RESUME, PROJECT, EXPERIENCE, CERTIFICATION, INTERVIEW, USER_INPUT, PORTFOLIO.
    """
    __tablename__ = "graph_skill_evidence"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    skill_id = Column(Integer, ForeignKey("graph_skills.id"), nullable=True, index=True)
    skill_name = Column(String(100), nullable=False, index=True)
    source_type = Column(String(50), nullable=False)  # RESUME, PROJECT, EXPERIENCE, CERTIFICATION, INTERVIEW
    source_id = Column(String(100), nullable=True)  # Project ID, Job ID, or Analysis ID
    evidence_text = Column(Text, nullable=False)  # Verbatim sentence or metric
    confidence = Column(Float, default=0.90)
    verified = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (
        Index("ix_skill_evidence_user_skill", "user_id", "skill_name"),
    )


class SkillRelationship(Base):
    """
    Directed relationship between two skills in the knowledge graph.
    Types: RELATED_TO, REQUIRES, ENABLES, PREREQUISITE, ALTERNATIVE, TRANSFERABLE_TO, USED_WITH.
    """
    __tablename__ = "graph_skill_relationships"

    id = Column(Integer, primary_key=True, index=True)
    source_skill = Column(String(100), nullable=False, index=True)
    target_skill = Column(String(100), nullable=False, index=True)
    relationship_type = Column(String(50), nullable=False)  # ENABLES, REQUIRES, RELATED_TO, PREREQUISITE
    strength = Column(Float, default=1.0)
    reasoning = Column(String(300), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class TransferableSkillMapping(Base):
    """
    Defines cross-domain skill bridges enabling non-linear career transitions
    (e.g., Mechanical -> Data Analytics, Commerce -> Business Analytics, Nursing -> Healthcare Operations).
    """
    __tablename__ = "graph_transferable_skills"

    id = Column(Integer, primary_key=True, index=True)
    source_domain = Column(String(100), nullable=False, index=True)
    source_skill = Column(String(100), nullable=False)
    target_domain = Column(String(100), nullable=False, index=True)
    target_skill = Column(String(100), nullable=False)
    relationship_strength = Column(Float, default=0.85)
    evidence = Column(Text, nullable=True)
    bridge_projects = Column(JSON, nullable=True)
    confidence = Column(Float, default=0.90)


class ProjectNode(Base):
    """
    Normalized project intelligence node with verified architecture, scale, and outcomes.
    """
    __tablename__ = "graph_projects"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    title = Column(String(250), nullable=False)
    description = Column(Text, nullable=True)
    domain = Column(String(100), nullable=True)
    problem = Column(Text, nullable=True)
    solution = Column(Text, nullable=True)
    technologies = Column(JSON, nullable=True)  # ["Python", "FastAPI", "SQL"]
    skills = Column(JSON, nullable=True)
    role = Column(String(100), nullable=True)
    duration = Column(String(50), nullable=True)
    architecture = Column(String(300), nullable=True)
    deployment = Column(String(200), nullable=True)
    metrics = Column(JSON, nullable=True)  # {"accuracy": "88%", "latency": "45ms"}
    outcome = Column(Text, nullable=True)
    impact = Column(Text, nullable=True)
    links = Column(JSON, nullable=True)
    confidence = Column(Float, default=0.90)
    career_relevance = Column(String(50), default="High")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class ExperienceNode(Base):
    """
    Normalized experience record strictly separating responsibilities from achievements and evidence.
    """
    __tablename__ = "graph_experiences"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    organization = Column(String(200), nullable=False)
    role = Column(String(150), nullable=False)
    industry = Column(String(100), nullable=True)
    employment_type = Column(String(50), nullable=True)  # Full-time, Internship, Freelance
    start_date = Column(String(50), nullable=True)
    end_date = Column(String(50), nullable=True)
    responsibilities = Column(JSON, nullable=True)  # List of daily responsibilities
    achievements = Column(JSON, nullable=True)  # Verifiable accomplishments
    technologies = Column(JSON, nullable=True)
    skills = Column(JSON, nullable=True)
    measurable_impact = Column(Text, nullable=True)
    evidence = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class CareerIntentNode(Base):
    """
    Represents candidate career intent across multiple directions.
    Intent types: PRIMARY, SECONDARY, EXPLORATORY, TRANSITION, LONG_TERM.
    """
    __tablename__ = "graph_career_intents"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    role = Column(String(150), nullable=False)
    domain = Column(String(100), nullable=True)
    industry = Column(String(100), nullable=True)
    intent_type = Column(String(50), default="PRIMARY")  # PRIMARY, SECONDARY, EXPLORATORY, TRANSITION, LONG_TERM
    confidence = Column(Float, default=0.85)
    evidence = Column(Text, nullable=True)
    priority = Column(Integer, default=1)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class TargetRoleKnowledge(Base):
    """
    Admin-managed knowledge base defining role requirements, interview topics, and typical projects.
    """
    __tablename__ = "graph_target_role_knowledge"

    id = Column(Integer, primary_key=True, index=True)
    role_name = Column(String(150), nullable=False, unique=True, index=True)
    domain = Column(String(100), nullable=False, index=True)
    industry = Column(String(100), nullable=True)
    required_skills = Column(JSON, nullable=False)  # ["Python", "SQL", "APIs"]
    preferred_skills = Column(JSON, nullable=True)  # ["Docker", "Cloud", "PyTorch"]
    education_expectation = Column(String(200), nullable=True)
    experience_level = Column(String(50), default="Entry to Mid")
    interview_topics = Column(JSON, nullable=True)  # ["Data Structures", "System Design", "SQL Joins"]
    typical_projects = Column(JSON, nullable=True)
    career_progression = Column(JSON, nullable=True)  # ["Junior SWE", "Senior SWE", "Tech Lead"]
    related_roles = Column(JSON, nullable=True)
    market_demand = Column(String(50), default="High")
    salary_range = Column(String(100), nullable=True)


class NextBestActionRecord(Base):
    """
    Prioritized next best action recommendations computed dynamically from graph gaps.
    """
    __tablename__ = "graph_next_best_actions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    type = Column(String(50), default="SKILL_GAP")  # RESUME, SKILL_GAP, PROJECT, INTERVIEW, JOB
    title = Column(String(250), nullable=False)
    reason = Column(Text, nullable=False)
    priority = Column(String(20), default="HIGH")  # CRITICAL, HIGH, MEDIUM, LOW
    expected_impact = Column(String(100), nullable=True)
    estimated_effort = Column(String(50), nullable=True)  # e.g. "20 mins", "3 days"
    module = Column(String(50), default="Resume Forge")  # Resume Forge, Interview Arena, Jobs, Learning Path
    related_entity = Column(String(100), nullable=True)  # e.g. "Docker", "Project #12"
    status = Column(String(30), default="ACTIVE")  # ACTIVE, COMPLETED, DISMISSED
    cta_text = Column(String(100), default="Execute Action")
    cta_link = Column(String(250), default="/resume-ai")
    created_at = Column(DateTime, default=datetime.utcnow)
