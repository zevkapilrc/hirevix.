# CANONICAL JOB SCHEMA
**Hirevix AI Career Operating System — Unified Data Model**

---

## 1. Schema Definition (`NormalizedJob`)

Every job listing fetched from any provider is normalized into a strict canonical Pydantic model (`backend/app/services/jobs/models.py`) and TypeScript interface (`frontend/src/lib/services/universalJobService.ts`):

```python
class NormalizedJob(BaseModel):
    id: str                          # Canonical ID (e.g. adzuna-5971915105, arbeitnow-senior-dev)
    source: str                      # Primary provider identifier (adzuna, arbeitnow, remotive, jobicy)
    sources: List[str]               # All providers indexing this listing
    sourceJobId: Optional[str]       # Native provider job ID
    
    title: str                       # Clean job title
    company: str                     # Employer name
    companyLogo: Optional[str]       # Company logo image URL
    
    description: str                 # Full job description text
    summary: Optional[str]           # 240-character clean preview
    
    location: str                    # Formatted location display
    country: str                     # Canonical country (India, United States, Germany, Worldwide)
    city: Optional[str]              # City name
    state: Optional[str]             # State / Province name
    
    workMode: str                    # "Remote" | "Hybrid" | "On-site"
    employmentType: str              # "Full-time" | "Part-time" | "Contract" | "Internship"
    
    salaryMin: Optional[float]       # Minimum annual compensation
    salaryMax: Optional[float]       # Maximum annual compensation
    salaryCurrency: str              # "INR" | "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "SGD"
    salaryDisplay: str               # Human-readable formatted salary (e.g. "₹18.0L – ₹28.0L / yr")
    
    requiredSkills: List[str]        # Top 5 core technical competencies
    preferredSkills: List[str]       # Secondary / preferred skills
    
    experienceLevel: str             # "Entry-Level" | "Junior" | "Mid-Level" | "Senior" | "Lead"
    minYearsExperience: Optional[int]# Explicit years required if declared
    
    postedAt: Optional[str]          # ISO 8601 publication timestamp
    postedDateFormatted: str         # Human-friendly relative time ("Today", "2 days ago")
    
    applicationUrl: str              # Direct destination apply URL
    applyUrl: Optional[str]          # Canonical application URL
    directApplyUrl: Optional[str]    # Direct ATS URL if resolved
    
    category: str                    # Discipline category (e.g. "Software Engineering", "AI & ML")
    industry: str                    # Sector (e.g. "Technology & Software", "Finance")
```
