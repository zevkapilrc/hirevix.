"""
Career-related models: Career Reports, Job Matches, Skill Gaps.
"""

from datetime import datetime
from sqlalchemy import Column, Integer, Float, String, Text, JSON, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from ..database import Base


class CareerReport(Base):
    __tablename__ = "career_reports"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False, index=True)
    
    career_level = Column(String(50), nullable=True)  # Fresher, Junior, Mid, Senior, Lead, Director, VP, C-Level
    industry = Column(String(100), nullable=True)
    current_role = Column(String(100), nullable=True)
    experience_years = Column(Float, default=0)
    
    growth_analysis = Column(JSON, nullable=True)
    career_path = Column(JSON, nullable=True)  # List of career nodes with timeline
    five_year_roadmap = Column(JSON, nullable=True)
    ten_year_roadmap = Column(JSON, nullable=True)
    transition_suggestions = Column(JSON, nullable=True)
    promotion_readiness = Column(JSON, nullable=True)
    salary_prediction = Column(JSON, nullable=True)
    learning_roadmap = Column(JSON, nullable=True)
    
    ai_explanation = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class JobMatch(Base):
    __tablename__ = "job_matches"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False, index=True)
    
    jobs = Column(JSON, nullable=True)  # List of matched jobs with scores
    total_matches = Column(Integer, default=0)
    search_query = Column(String(255), nullable=True)
    filters_applied = Column(JSON, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)


class SkillGapReport(Base):
    __tablename__ = "skill_gap_reports"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False, index=True)
    
    current_skills = Column(JSON, nullable=True)
    required_skills = Column(JSON, nullable=True)
    missing_skills = Column(JSON, nullable=True)
    skill_gaps = Column(JSON, nullable=True)  # Each with importance, learning_time, priority
    learning_path = Column(JSON, nullable=True)
    recommended_courses = Column(JSON, nullable=True)
    recommended_certifications = Column(JSON, nullable=True)
    recommended_projects = Column(JSON, nullable=True)
    
    target_role = Column(String(100), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
