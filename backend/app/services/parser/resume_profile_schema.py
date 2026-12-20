"""
Unified Typed Pydantic ResumeProfile Schema (HIREVIX Resume Intelligence Engine).

Follows strict non-fabrication principles:
- Uses None (JSON null) whenever a field is not evidenced in the document.
- Retains explicit source evidence, page provenance, and validation warnings.
"""

from __future__ import annotations

from typing import Any, Dict, List, Literal, Optional
from pydantic import BaseModel, Field


SkillValidationStatus = Literal[
    "explicitly_mentioned",
    "demonstrated",
    "contextually_inferred",
    "unverified",
]


class CandidateIdentity(BaseModel):
    full_name: Optional[str] = None
    headline: Optional[str] = None
    location: Optional[str] = None


class ContactProfile(BaseModel):
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None
    portfolio: Optional[str] = None
    other_links: List[str] = Field(default_factory=list)


class SkillEvidenceItem(BaseModel):
    normalized_name: str
    original_text: str
    category: str
    source_section: str = "general"
    evidence_sentence: Optional[str] = None
    detection_method: str = "exact_match"
    validation_status: SkillValidationStatus = "explicitly_mentioned"
    confidence: float = Field(default=0.85, ge=0.0, le=1.0)


class NormalizedDateRange(BaseModel):
    raw_text: Optional[str] = None
    start_date: Optional[str] = None  # YYYY-MM
    end_date: Optional[str] = None    # YYYY-MM
    is_current: bool = False
    duration_months: int = 0
    is_valid: bool = True
    uncertainty_flag: Optional[str] = None


class ExperienceRecord(BaseModel):
    organization: Optional[str] = None
    job_title: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    is_current: bool = False
    duration_months: int = 0
    entry_type: Literal["professional", "internship", "unclear"] = "professional"
    responsibilities: List[str] = Field(default_factory=list)
    achievements: List[str] = Field(default_factory=list)
    technologies: List[str] = Field(default_factory=list)
    supporting_evidence: Optional[str] = None
    date_info: Optional[NormalizedDateRange] = None


class EducationRecord(BaseModel):
    institution: Optional[str] = None
    degree: Optional[str] = None
    field_of_study: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    grade_or_gpa: Optional[str] = None
    supporting_evidence: Optional[str] = None


class ProjectRecord(BaseModel):
    project_title: Optional[str] = None
    description: Optional[str] = None
    technologies: List[str] = Field(default_factory=list)
    contributions: List[str] = Field(default_factory=list)
    outcomes: List[str] = Field(default_factory=list)
    duration_text: Optional[str] = None
    supporting_evidence: Optional[str] = None


class SectionEvidenceRecord(BaseModel):
    canonical_name: str
    heading_text: str
    page: int = 1
    content: str = ""
    word_count: int = 0


class ExperienceMetrics(BaseModel):
    total_professional_months: int = 0
    total_professional_years: float = 0.0
    internship_months: int = 0
    project_count: int = 0
    overlapping_periods: List[Dict[str, Any]] = Field(default_factory=list)
    invalid_date_flags: List[str] = Field(default_factory=list)
    uncertain_date_flags: List[str] = Field(default_factory=list)
    calculated_from_entries: int = 0


class ExtractionMetadata(BaseModel):
    file_name: Optional[str] = None
    file_format: Optional[str] = None
    file_hash: Optional[str] = None
    page_count: int = 1
    word_count: int = 0
    character_count: int = 0
    parser_pipeline: List[str] = Field(default_factory=list)
    docling_used: bool = False
    spacy_model_loaded: bool = False
    ocr_used: bool = False
    ocr_engine: Optional[str] = None
    ocr_pages: List[int] = Field(default_factory=list)
    ocr_confidence: Optional[float] = None
    quality_score: float = 1.0
    tables_extracted: int = 0
    processing_ms: float = 0.0
    environment_notes: List[str] = Field(default_factory=list)


class ResumeProfile(BaseModel):
    candidate: CandidateIdentity = Field(default_factory=CandidateIdentity)
    contact: ContactProfile = Field(default_factory=ContactProfile)
    professional_summary: Optional[str] = None
    skills: List[SkillEvidenceItem] = Field(default_factory=list)
    experience: List[ExperienceRecord] = Field(default_factory=list)
    education: List[EducationRecord] = Field(default_factory=list)
    projects: List[ProjectRecord] = Field(default_factory=list)
    certifications: List[str] = Field(default_factory=list)
    achievements: List[str] = Field(default_factory=list)
    languages: List[str] = Field(default_factory=list)
    publications: List[str] = Field(default_factory=list)
    sections: Dict[str, SectionEvidenceRecord] = Field(default_factory=dict)
    experience_metrics: ExperienceMetrics = Field(default_factory=ExperienceMetrics)
    extraction_metadata: ExtractionMetadata = Field(default_factory=ExtractionMetadata)
    validation_warnings: List[str] = Field(default_factory=list)
