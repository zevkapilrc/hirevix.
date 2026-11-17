"""
ATS result models.
"""

from datetime import datetime
from sqlalchemy import Column, Integer, Float, String, Text, JSON, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from ..database import Base


class ATSResult(Base):
    __tablename__ = "ats_results"

    id = Column(Integer, primary_key=True, index=True)
    analysis_id = Column(Integer, ForeignKey("resume_analyses.id"), nullable=False, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False, index=True)
    
    overall_score = Column(Float, default=0)
    
    # Section-level ATS scores
    contact_score = Column(Float, default=0)
    summary_score = Column(Float, default=0)
    experience_score = Column(Float, default=0)
    education_score = Column(Float, default=0)
    skills_score = Column(Float, default=0)
    projects_score = Column(Float, default=0)
    certifications_score = Column(Float, default=0)
    formatting_score = Column(Float, default=0)
    keyword_score = Column(Float, default=0)
    length_score = Column(Float, default=0)
    
    # Detailed data
    keyword_matches = Column(JSON, nullable=True)
    missing_keywords = Column(JSON, nullable=True)
    formatting_issues = Column(JSON, nullable=True)
    section_details = Column(JSON, nullable=True)
    recommendations = Column(JSON, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    analysis = relationship("ResumeAnalysis", backref="ats_result")
