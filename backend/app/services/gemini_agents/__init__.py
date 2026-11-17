"""
Modular Gemini 8-Agent System for Hirevix Resume Intelligence.
Contains 8 specialized agents:
1. ResumeValidationAgent
2. ATSIntelligenceAgent
3. SeniorRecruiterAgent
4. ProjectIntelligenceAgent
5. CareerIntelligenceAgent
6. JobMatchAgent
7. InterviewGeneratorAgent
8. ResumeOptimizerAgent
9. ExecutiveReportGenerator
"""

from .validation_agent import ResumeValidationAgent
from .ats_agent import ATSIntelligenceAgent
from .recruiter_agent import SeniorRecruiterAgent
from .project_agent import ProjectIntelligenceAgent
from .career_agent import CareerIntelligenceAgent
from .job_agent import JobMatchAgent
from .interview_agent import InterviewGeneratorAgent
from .optimizer_agent import ResumeOptimizerAgent
from .report_generator import ExecutiveReportGenerator

__all__ = [
    "ResumeValidationAgent",
    "ATSIntelligenceAgent",
    "SeniorRecruiterAgent",
    "ProjectIntelligenceAgent",
    "CareerIntelligenceAgent",
    "JobMatchAgent",
    "InterviewGeneratorAgent",
    "ResumeOptimizerAgent",
    "ExecutiveReportGenerator",
]
