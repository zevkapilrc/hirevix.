# RESUME CANONICAL SCHEMA SPECIFICATION
## Hirevix Universal Resume Data Model (v4.0)

---

## 1. Schema Objectives

The canonical schema standardizes resume representation across all Hirevix modules:
- Document Extraction (PDF, DOCX, OCR)
- Resume Intelligence & ATS Scoring (28-Point Deterministic Engine)
- Resume Studio & Live Canvas Customization
- High-Fidelity PDF and Plain-Text ATS Export

Every section is strictly typed, supports zero-data-loss transitions across templates, and preserves custom user formatting.

---

## 2. Full Canonical Schema Definition

```typescript
export interface PersonalInfo {
  fullName: string;
  professionalTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  profileImage?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description?: string;
  achievements: string[];
  technologies?: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  grade?: string;
  honors?: string[];
}

export interface SkillCategoryMap {
  technical: string[];
  soft: string[];
  tools: string[];
  languages: string[];
  frameworks: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  github?: string;
  achievements: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  date?: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  publisher: string;
  date: string;
  url?: string;
}

export interface VolunteerItem {
  id: string;
  role: string;
  organization: string;
  date?: string;
  description?: string;
}

export interface CustomSectionItem {
  id: string;
  title: string;
  content: string;
  items?: string[];
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  objective?: string;
  experience: WorkExperience[];
  education: Education[];
  skills: SkillCategoryMap;
  projects: ProjectItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  publications?: PublicationItem[];
  languages?: string[];
  volunteer?: VolunteerItem[];
  customSections?: CustomSectionItem[];
  preferences?: Record<string, any>;
}
```

---

## 3. Schema Transformation Pipeline

1. **Raw Document → Structured Entities**:
   `pypdf` extracts UTF-8 text stream -> `resume_parser.py` decomposes headers, dates, and bullet blocks -> outputs validated JSON conforming to `ResumeData`.
2. **Analysis Result → Canonical Studio State**:
   `convertAnalysisResultToResumeData()` translates diagnostic reports into `ResumeData`, mapping detected bullet fixes and skills without mutating original user intent.
3. **Canonical State → Template Rendering**:
   Every template renderer receives `ResumeData` directly, ensuring instant switching with zero data degradation.
