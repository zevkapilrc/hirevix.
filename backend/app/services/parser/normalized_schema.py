"""
Canonical Normalized Resume Schema V2.0 — Enterprise Multi-Domain Representation.
Provides typed, evidence-backed representation of resumes across ALL professions
(Engineering, Healthcare, Law, Arts, Commerce, Agriculture, Management, etc.).
"""

from typing import List, Dict, Any, Optional, Union, Literal
from pydantic import BaseModel, Field


class EvidenceItem(BaseModel):
    """Verbatim document evidence backing an extracted field."""
    source_section: str = Field(default="general", description="Section where evidence was discovered")
    page: int = Field(default=1, description="1-indexed page number in the original document")
    verbatim_text: str = Field(default="", description="Exact matching snippet from the document")
    confidence: float = Field(default=1.0, description="Extraction confidence score (0.0 to 1.0)")
    char_offset: int = Field(default=-1, description="Character offset in raw text if known")


class PersonalContact(BaseModel):
    """Personal and contact coordinates with document evidence."""
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None
    portfolio: Optional[str] = None
    evidence: Dict[str, EvidenceItem] = Field(default_factory=dict)


class EducationEntry(BaseModel):
    """Structured education item."""
    degree: str
    institution: str
    field_of_study: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    gpa_or_grade: Optional[str] = None
    honors: List[str] = Field(default_factory=list)
    evidence: Optional[EvidenceItem] = None


class ExperienceEntry(BaseModel):
    """Structured professional work experience."""
    role: str
    company: str
    location: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    is_current: bool = False
    bullets: List[str] = Field(default_factory=list)
    evidence: Optional[EvidenceItem] = None


class InternshipEntry(BaseModel):
    """Structured internship experience."""
    role: str
    organization: str
    location: Optional[str] = None
    duration: Optional[str] = None
    bullets: List[str] = Field(default_factory=list)
    evidence: Optional[EvidenceItem] = None


class ProjectEntry(BaseModel):
    """Structured project entry."""
    name: str
    technologies: List[str] = Field(default_factory=list)
    description: Optional[str] = None
    impact: Optional[str] = None
    url: Optional[str] = None
    bullets: List[str] = Field(default_factory=list)
    evidence: Optional[EvidenceItem] = None


class CategorizedSkills(BaseModel):
    """Broad skills taxonomy spanning technical, tools, soft, and domain-specific skills."""
    technical: List[str] = Field(default_factory=list)
    soft: List[str] = Field(default_factory=list)
    tools: List[str] = Field(default_factory=list)
    languages: List[str] = Field(default_factory=list)
    frameworks: List[str] = Field(default_factory=list)
    databases: List[str] = Field(default_factory=list)
    cloud: List[str] = Field(default_factory=list)
    domain_specific: List[str] = Field(default_factory=list)
    evidence: Dict[str, EvidenceItem] = Field(default_factory=dict)


class CertificationEntry(BaseModel):
    """Professional certification or license."""
    name: str
    issuer: Optional[str] = None
    issue_date: Optional[str] = None
    credential_id: Optional[str] = None
    evidence: Optional[EvidenceItem] = None


class AchievementEntry(BaseModel):
    """Honors, awards, or quantifiable achievements."""
    title: str
    description: Optional[str] = None
    date: Optional[str] = None
    evidence: Optional[EvidenceItem] = None


class PublicationEntry(BaseModel):
    """Research papers, articles, patents, or publications."""
    title: str
    publisher_or_journal: Optional[str] = None
    year: Optional[str] = None
    doi_or_url: Optional[str] = None
    evidence: Optional[EvidenceItem] = None


class SourceMetadata(BaseModel):
    """Ingestion and parser execution metadata."""
    file_name: str = "resume.pdf"
    file_type: str = "pdf"  # pdf, docx, doc, png, jpg, jpeg
    file_size_bytes: int = 0
    page_count: int = 1
    ocr_used: bool = False
    ocr_engine: Optional[str] = None
    ocr_confidence: float = 0.0
    extraction_confidence: float = 100.0
    total_words: int = 0
    total_characters: int = 0
    tables_found: int = 0
    detected_domain: str = "General Professional"


import uuid

class NormalizedResume(BaseModel):
    """
    The Single Canonical Normalized Resume Schema.
    All AI models and deterministic engines receive and return against this contract.
    Never hallucinates: missing items are omitted or represented as empty lists.
    """
    analysis_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    resume_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: Optional[str] = None

    personal: PersonalContact = Field(default_factory=PersonalContact)
    summary: Optional[str] = None
    summary_evidence: Optional[EvidenceItem] = None

    objective: Optional[str] = None
    objective_evidence: Optional[EvidenceItem] = None

    education: List[EducationEntry] = Field(default_factory=list)
    experience: List[ExperienceEntry] = Field(default_factory=list)
    internships: List[InternshipEntry] = Field(default_factory=list)
    projects: List[ProjectEntry] = Field(default_factory=list)
    skills: CategorizedSkills = Field(default_factory=CategorizedSkills)
    certifications: List[CertificationEntry] = Field(default_factory=list)
    achievements: List[AchievementEntry] = Field(default_factory=list)
    publications: List[PublicationEntry] = Field(default_factory=list)
    awards: List[AchievementEntry] = Field(default_factory=list)
    volunteering: List[ExperienceEntry] = Field(default_factory=list)
    leadership: List[ExperienceEntry] = Field(default_factory=list)
    languages_spoken: List[str] = Field(default_factory=list)
    interests: List[str] = Field(default_factory=list)
    references: List[str] = Field(default_factory=list)

    # Explicit list of standard sections/attributes that are NOT present in the resume
    not_mentioned: List[str] = Field(default_factory=list)

    raw_text: str = ""
    page_texts: Dict[str, str] = Field(default_factory=dict)
    source_metadata: SourceMetadata = Field(default_factory=lambda: SourceMetadata(file_type="pdf", file_size_bytes=0))
