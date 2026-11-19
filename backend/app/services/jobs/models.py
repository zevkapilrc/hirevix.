"""
Universal Job Match Models & Schemas V3.0
Defines the unified NormalizedJob schema, match breakdown structures,
recommendation responses, and search filters.
"""

from typing import Dict, List, Any, Optional
from pydantic import BaseModel, Field
from datetime import datetime


class NormalizedJob(BaseModel):
    id: str
    source: str  # "jsearch", "adzuna", "multiple", "curated"
    sources: List[str] = ["jsearch"]
    sourceJobId: Optional[str] = None

    title: str
    company: str
    companyLogo: Optional[str] = None

    description: str
    summary: Optional[str] = None

    location: str
    country: str = "US"
    city: Optional[str] = None
    state: Optional[str] = None

    workMode: str = "On-site"  # "Remote", "Hybrid", "On-site"
    employmentType: str = "Full-time"  # "Full-time", "Part-time", "Contract", "Internship"

    salaryMin: Optional[float] = None
    salaryMax: Optional[float] = None
    salaryCurrency: str = "USD"
    salaryDisplay: str = "Competitive"

    requiredSkills: List[str] = []
    preferredSkills: List[str] = []

    experienceLevel: str = "Mid-Level"  # "Entry-Level", "Junior", "Mid-Level", "Senior", "Lead", "Executive"
    minYearsExperience: Optional[int] = None

    postedAt: Optional[str] = None
    postedDateFormatted: str = "Recently"

    applicationUrl: str = "#"
    sourceUrl: Optional[str] = None

    # Universal Apply Resolution Fields
    applyUrl: Optional[str] = None
    directApplyUrl: Optional[str] = None
    employerUrl: Optional[str] = None
    atsProvider: Optional[str] = None
    atsJobId: Optional[str] = None
    applicationType: str = "unknown"  # "direct_employer", "ats", "company_careers", "aggregator", "unknown"
    isDirectApply: bool = False
    applyUrlVerified: bool = True
    lastVerifiedAt: Optional[str] = None

    category: str = "General"
    industry: str = "Cross-Functional"

    rawMetadata: Optional[Dict[str, Any]] = None


class JobMatchScoreBreakdown(BaseModel):
    overall: float  # 0-100 compatibility score
    skillScore: float  # 0-100
    roleScore: float  # 0-100
    experienceScore: float  # 0-100
    educationScore: float  # 0-100
    domainScore: float  # 0-100
    seniorityScore: float  # 0-100
    locationScore: float  # 0-100
    careerAlignmentScore: float  # 0-100

    suitabilityTier: str  # "Top Match", "Strong Match", "Potential Match", "Exploratory"
    matchedSkills: List[str] = []
    partialSkills: List[str] = []
    missingSkills: List[str] = []

    whyYouMatch: List[str] = []
    keyGaps: List[str] = []
    transferableAdvantage: List[str] = []
    confidence: float = 90.0


class MatchedJobItem(BaseModel):
    job: NormalizedJob
    match: JobMatchScoreBreakdown


class CareerAlignedGroup(BaseModel):
    careerRole: str
    domain: str
    fitReason: str
    jobs: List[MatchedJobItem] = []


class JobRecommendationResponse(BaseModel):
    success: bool = True
    candidateTargetRole: str
    candidateDegreeFamily: str
    careerReadinessScore: float
    candidateCoreSkills: List[str] = []

    recommendedJobs: List[MatchedJobItem] = []  # 6-10 top matches
    careerAlignedOpportunities: List[CareerAlignedGroup] = []  # Grouped by career pathways
    allJobs: List[NormalizedJob] = []  # Marketplace listings
    totalAllJobs: int = 0
    sourcesActive: List[str] = []
    isPersonalized: bool = True


class JobSearchParams(BaseModel):
    q: Optional[str] = None
    location: Optional[str] = None
    country: Optional[str] = None
    remote: Optional[bool] = None
    workMode: Optional[str] = None  # "All", "Remote", "Hybrid", "On-site"
    employmentType: Optional[str] = None
    experienceLevel: Optional[str] = None
    salaryMin: Optional[float] = None
    industry: Optional[str] = None
    category: Optional[str] = None
    source: Optional[str] = None
    sort: str = "best_match"  # "best_match", "newest", "salary_high", "salary_low", "relevance"
    page: int = 1
    limit: int = 20


class JobExplanationRequest(BaseModel):
    job: NormalizedJob
    candidateProfile: Dict[str, Any]
    question: Optional[str] = None  # e.g., "Why is this job suitable for me?", "What should I learn?"


class CustomJDScoreRequest(BaseModel):
    jobDescription: str
    jobTitle: Optional[str] = None
    candidateProfile: Dict[str, Any]
