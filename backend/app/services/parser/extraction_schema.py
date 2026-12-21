"""
HIREVIX Structured Extraction Schemas V1.0.
Strict Typed Pydantic Schema with Field Evidence, Calibration & Layout Disambiguation.
"""

from enum import Enum
from typing import Dict, List, Optional, Any, Generic, TypeVar
from pydantic import BaseModel, Field


T = TypeVar("T")


class ValidationStatus(str, Enum):
    """Evidence-First Classification Tiers.
    
    VERIFIED:        Exact text substring match in source document.
    FOUND:           Confirmed present with explicit source evidence.
    HIGH_CONFIDENCE: Clearly implied by adjacent/contextual text, not an exact match.
    INFERRED:        AI deduction based on context — never presented as confirmed resume fact.
    DERIVED:         Mathematically or logically derived from reliable dates/data.
    AMBIGUOUS:       Layout or text collision with multiple plausible interpretations.
    MISSING:         Expected field that was absent in the document.
    NOT_MENTIONED:   Explicitly checked and confirmed absent — never assume candidate lacks capability.
    CONFLICT:        Discrepancy detected between multimodal analysis and deterministic parser.
    """
    # Primary evidence-first labels (spec-required)
    VERIFIED = "VERIFIED"
    FOUND = "FOUND"
    HIGH_CONFIDENCE = "HIGH_CONFIDENCE"
    INFERRED = "INFERRED"
    DERIVED = "DERIVED"
    AMBIGUOUS = "AMBIGUOUS"
    MISSING = "MISSING"
    NOT_MENTIONED = "NOT_MENTIONED"
    CONFLICT = "CONFLICT"

    # Backward-compatible aliases
    VALID = "VERIFIED"
    PARTIAL = "HIGH_CONFIDENCE"
    UNVERIFIED = "INFERRED"
    NEEDS_CONFIRMATION = "INFERRED"
    NOT_FOUND = "NOT_MENTIONED"


class SourceSpan(BaseModel):
    """Exact grounding span in the original resume document."""
    start_char: int = Field(0, description="0-indexed start character offset in raw text stream")
    end_char: int = Field(0, description="0-indexed end character offset in raw text stream")
    page_number: Optional[int] = Field(1, description="1-indexed page number in document")
    line_number: Optional[int] = Field(None, description="1-indexed line number in raw text stream")
    bbox: Optional[List[float]] = Field(None, description="Optional [x0, y0, x1, y1] bounding box in document coordinates")
    extraction_method: Optional[str] = Field(None, description="Parser/OCR method that produced this span")
    exact_quote: str = Field(..., description="Verbatim quote from the resume")
    section: str = Field("general", description="Detected resume section containing this span")
    confidence: float = Field(1.0, ge=0.0, le=1.0, description="Span extraction confidence")


class FieldEvidence(BaseModel, Generic[T]):
    """Every extracted field carries calibrated confidence, provenance, and validation status."""
    value: Optional[T] = Field(None, description="Extracted typed value or None if missing")
    confidence: float = Field(0.0, ge=0.0, le=1.0, description="Calibrated confidence score 0.0 to 1.0")
    validation_status: ValidationStatus = Field(ValidationStatus.NOT_MENTIONED, description="Evidence-first grounding status")
    source_span: Optional[SourceSpan] = Field(None, description="Grounding span in raw text")
    candidate_options: Optional[List[str]] = Field(None, description="Candidate interpretations when layout is ambiguous")
    resolution_note: Optional[str] = Field(None, description="Audit rationale when an ambiguous layout entity was resolved")

    @classmethod
    def not_found(cls, field_name: str = "") -> "FieldEvidence[T]":
        """Field was expected but not present in the document."""
        return cls(
            value=None,
            confidence=0.0,
            validation_status=ValidationStatus.NOT_MENTIONED,
            source_span=None,
            resolution_note=f"{field_name} evidence not found in resume text stream" if field_name else None,
        )

    @classmethod
    def not_mentioned(cls, field_name: str = "") -> "FieldEvidence[T]":
        """Explicitly checked and confirmed absent — never claim candidate lacks capability."""
        return cls(
            value=None,
            confidence=0.0,
            validation_status=ValidationStatus.NOT_MENTIONED,
            source_span=None,
            resolution_note=f"{field_name} evidence was not found in the uploaded resume." if field_name else None,
        )

    @classmethod
    def verified(
        cls,
        value: T,
        confidence: float,
        span: Optional[SourceSpan] = None,
        status: Optional[ValidationStatus] = None,
        note: Optional[str] = None,
    ) -> "FieldEvidence[T]":
        """Field found with evidence grounding."""
        if status is None:
            if span and span.confidence >= 0.90 and confidence >= 0.85:
                status = ValidationStatus.VERIFIED
            elif span and confidence >= 0.70:
                status = ValidationStatus.HIGH_CONFIDENCE
            else:
                status = ValidationStatus.INFERRED

        return cls(
            value=value,
            confidence=round(confidence, 3),
            validation_status=status,
            source_span=span,
            resolution_note=note,
        )

    @classmethod
    def inferred(
        cls,
        value: T,
        confidence: float,
        note: str = "AI-inferred — not directly grounded in source text",
    ) -> "FieldEvidence[T]":
        """AI suggestion — never displayed as confirmed resume fact."""
        return cls(
            value=value,
            confidence=round(min(confidence, 0.65), 3),
            validation_status=ValidationStatus.INFERRED,
            source_span=None,
            resolution_note=note,
        )

    @classmethod
    def derived(
        cls,
        value: T,
        confidence: float = 0.95,
        note: str = "Derived mathematically from verified dates",
    ) -> "FieldEvidence[T]":
        """Logically/mathematically calculated from reliable facts."""
        return cls(
            value=value,
            confidence=round(confidence, 3),
            validation_status=ValidationStatus.DERIVED,
            source_span=None,
            resolution_note=note,
        )


class CandidateContact(BaseModel):
    name: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("name"))
    email: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("email"))
    phone: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("phone"))
    location: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("location"))
    title: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("title"))
    linkedin: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("linkedin"))
    github: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("github"))
    portfolio: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("portfolio"))
    website: Optional[FieldEvidence[str]] = None
    additional_links: Dict[str, FieldEvidence[str]] = Field(default_factory=dict)


class ExperienceEntry(BaseModel):
    company: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("company"))
    title: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("title"))
    role: Optional[FieldEvidence[str]] = None
    organization: Optional[FieldEvidence[str]] = None
    location: Optional[FieldEvidence[str]] = None
    start_date: Optional[FieldEvidence[str]] = None
    end_date: Optional[FieldEvidence[str]] = None
    is_current: bool = False
    duration: Optional[str] = None
    responsibilities: List[FieldEvidence[str]] = Field(default_factory=list)
    achievements: List[FieldEvidence[str]] = Field(default_factory=list)
    bullets: List[FieldEvidence[str]] = Field(default_factory=list)
    technologies_used: List[FieldEvidence[str]] = Field(default_factory=list)
    tools: List[str] = Field(default_factory=list)
    metrics_found: List[str] = Field(default_factory=list)
    business_impact: Optional[str] = None
    leadership: Optional[str] = None
    ambiguity_resolved: bool = False
    resolution_details: Optional[str] = None
    source_span: Optional[SourceSpan] = None


class ProjectEntry(BaseModel):
    name: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("project_name"))
    description: Optional[FieldEvidence[str]] = None
    role: Optional[FieldEvidence[str]] = None
    tech_stack: List[str] = Field(default_factory=list)
    tools: List[str] = Field(default_factory=list)
    architecture: Optional[str] = None
    responsibilities: List[str] = Field(default_factory=list)
    outcome: Optional[str] = None
    bullets: List[FieldEvidence[str]] = Field(default_factory=list)
    metrics_found: List[str] = Field(default_factory=list)
    url: Optional[str] = None
    repository_url: Optional[str] = None
    source_span: Optional[SourceSpan] = None


class EducationEntry(BaseModel):
    degree: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("degree"))
    field_of_study: Optional[FieldEvidence[str]] = None
    discipline: Optional[FieldEvidence[str]] = None
    institution: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("institution"))
    location: Optional[FieldEvidence[str]] = None
    start_date: Optional[FieldEvidence[str]] = None
    end_date: Optional[FieldEvidence[str]] = None
    graduation_year: Optional[FieldEvidence[str]] = None
    gpa_or_grade: Optional[FieldEvidence[str]] = None
    cgpa: Optional[str] = None
    percentage: Optional[str] = None
    rank: Optional[str] = None
    relevant_coursework: List[str] = Field(default_factory=list)
    academic_achievements: List[str] = Field(default_factory=list)
    source_span: Optional[SourceSpan] = None


class CertificationEntry(BaseModel):
    name: FieldEvidence[str] = Field(default_factory=lambda: FieldEvidence.not_found("certification_name"))
    issuer: Optional[FieldEvidence[str]] = None
    issuing_organization: Optional[FieldEvidence[str]] = None
    credential_id: Optional[str] = None
    issue_year: Optional[FieldEvidence[str]] = None
    issue_date: Optional[str] = None
    expiration_date: Optional[str] = None
    verification_url: Optional[str] = None
    source_span: Optional[SourceSpan] = None


class SkillTaxonomyCategory(str, Enum):
    PROGRAMMING = "Programming"
    FRONTEND = "Frontend"
    BACKEND = "Backend"
    MOBILE = "Mobile"
    AI_ML = "AI/ML"
    DATA_SCIENCE = "Data Science"
    CLOUD = "Cloud"
    DEVOPS = "DevOps"
    DATABASES = "Databases"
    SECURITY = "Security"
    TESTING = "Testing"
    TOOLS = "Tools"
    DESIGN = "Design"
    BUSINESS = "Business"
    DOMAIN_SPECIFIC = "Domain-specific"
    SOFT_SKILLS = "Soft Skills"
    OTHER = "Other"


class SkillItem(BaseModel):
    name: str = Field(..., description="Canonical skill name")
    original_skill_text: Optional[str] = Field(None, description="Original resume wording")
    category: str = Field("Other", description="Taxonomy category")
    confidence: float = Field(1.0, ge=0.0, le=1.0)
    validation_status: ValidationStatus = Field(ValidationStatus.FOUND)
    source_span: Optional[SourceSpan] = None
    occurrences_count: int = 1
    raw_match: str = Field(..., description="Exact token matched in text")
    evidence_text: Optional[str] = None


class PublicationEntry(BaseModel):
    title: str = Field(..., description="Title of publication, paper or patent")
    authors: Optional[List[str]] = None
    publisher_or_venue: Optional[str] = None
    date: Optional[str] = None
    url: Optional[str] = None
    publication_type: str = Field("paper", description="paper, patent, article, presentation")
    source_span: Optional[SourceSpan] = None


class LanguageEntry(BaseModel):
    language: str
    proficiency: Optional[str] = Field(None, description="Only if explicitly provided in resume")
    source_span: Optional[SourceSpan] = None


class CustomSection(BaseModel):
    section_name: str = Field(..., description="Original name from resume e.g. Clinical Experience, Selected Impact, Patents")
    section_type: str = Field("custom", description="custom section type identifier")
    raw_content: str = Field("", description="Verbatim preserved content")
    bullets: List[str] = Field(default_factory=list)
    extracted_entities: List[str] = Field(default_factory=list)


class DocumentStructure(BaseModel):
    page_count: int = 1
    is_multi_column: bool = False
    section_hierarchy: List[str] = Field(default_factory=list)
    heading_consistency: str = "High"
    font_hierarchy_detected: bool = True
    tables_detected: bool = False
    headers_footers_detected: bool = False
    bullet_consistency: str = "Consistent"
    date_consistency: str = "Consistent"
    readability_score: float = 85.0
    potential_ats_risks: List[str] = Field(default_factory=list)


class CanonicalResumeProfile(BaseModel):
    """
    HIREVIX Canonical Resume Profile Schema (Section 05 & 06).
    Preserves all standard sections and custom/unknown sections.
    Every claimed entity maintains traceable evidence and validation tier.
    """
    candidate_id: Optional[str] = None
    document_id: Optional[str] = None
    original_filename: str = "resume.pdf"
    file_type: str = "pdf"
    page_count: int = 1
    analysis_version: str = "hirevix_v3.0_gemini"

    # Contact & Identity
    contact: CandidateContact = Field(default_factory=CandidateContact)
    professional_summary: Optional[FieldEvidence[str]] = None
    career_objective: Optional[FieldEvidence[str]] = None

    # Core Sections
    experience: List[ExperienceEntry] = Field(default_factory=list)
    education: List[EducationEntry] = Field(default_factory=list)
    projects: List[ProjectEntry] = Field(default_factory=list)
    skills_by_category: Dict[str, List[SkillItem]] = Field(default_factory=dict)
    all_skills: List[SkillItem] = Field(default_factory=list)
    certifications: List[CertificationEntry] = Field(default_factory=list)
    achievements: List[FieldEvidence[str]] = Field(default_factory=list)
    awards: List[FieldEvidence[str]] = Field(default_factory=list)
    publications: List[PublicationEntry] = Field(default_factory=list)
    languages: List[LanguageEntry] = Field(default_factory=list)
    volunteer_work: List[FieldEvidence[str]] = Field(default_factory=list)

    # Custom / Unknown Sections (Section 05, 67 - NEVER DROPPED)
    custom_sections: Dict[str, CustomSection] = Field(default_factory=dict)

    # Document & Layout Understanding
    document_structure: DocumentStructure = Field(default_factory=DocumentStructure)

    # Deterministic Scoring & Telemetry
    ats_score: float = 75.0
    ats_dimension_scores: Dict[str, float] = Field(default_factory=dict)
    ats_issues: List[Dict[str, Any]] = Field(default_factory=list)
    missing_information: List[str] = Field(default_factory=list)
    ambiguities: List[str] = Field(default_factory=list)
    warnings: List[str] = Field(default_factory=list)
    not_mentioned_list: List[str] = Field(default_factory=list)

    # Metadata & Provenance
    raw_text: str = ""
    normalized_text: str = ""
    overall_extraction_confidence: float = 85.0
    extraction_metadata: Dict[str, Any] = Field(default_factory=dict)


class StructuredResumeExtraction(BaseModel):
    """
    Backwards-compatible wrapper that aliases CanonicalResumeProfile.
    """
    raw_text: str = Field(..., description="Raw text extracted from document")
    normalized_text: str = Field(..., description="Cleaned text stream")
    contact: CandidateContact = Field(default_factory=CandidateContact)
    summary: Optional[FieldEvidence[str]] = None
    work_experience: List[ExperienceEntry] = Field(default_factory=list)
    projects: List[ProjectEntry] = Field(default_factory=list)
    education: List[EducationEntry] = Field(default_factory=list)
    skills: List[SkillItem] = Field(default_factory=list)
    certifications: List[CertificationEntry] = Field(default_factory=list)
    achievements: List[FieldEvidence[str]] = Field(default_factory=list)
    publications: List[FieldEvidence[str]] = Field(default_factory=list)
    languages: List[FieldEvidence[str]] = Field(default_factory=list)
    volunteer_work: List[FieldEvidence[str]] = Field(default_factory=list)
    custom_sections: Dict[str, Any] = Field(default_factory=dict)

    # Calibration & Disambiguation Telemetry
    low_confidence_fields: List[str] = Field(default_factory=list)
    ambiguous_fields_resolved: int = 0
    ocr_invoked: bool = False
    overall_extraction_confidence: float = 0.0
    extraction_metadata: Dict[str, Any] = Field(default_factory=dict)

