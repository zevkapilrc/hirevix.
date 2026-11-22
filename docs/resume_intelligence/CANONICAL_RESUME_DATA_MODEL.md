# HIREVIX — CANONICAL RESUME DATA MODEL SPECIFICATION
## The Single Unified Source of Truth Across Parsing, Analysis, Templates & Studio

**Schema Version:** 4.0  
**Status:** Production Standard  

---

## 1. Architectural Philosophy

A single canonical resume data model (`ResumeData`) forms the central contract across every layer of the Hirevix ecosystem:
- **Extraction Engine:** PyMuPDF / PDFPlumber / Vision OCR extracts raw text.
- **Structured Section Parser:** Transforms raw section text into typed arrays.
- **Orchestration Layer:** Enriches parsed data with multi-agent intelligence and ATS scoring.
- **Template Engine:** Hydrates any of the 15 Hirevix resume templates directly without data loss.
- **Resume Studio Workspace:** Provides two-way reactive state binding for real-time user editing.
- **PDF Export Engine:** Generates pixel-perfect, ATS-compliant multi-page documents.

---

## 2. Complete Canonical TypeScript Schema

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

export interface TrainingItem {
  id: string;
  name: string;
  institution: string;
  date?: string;
  description?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer?: string;
  date?: string;
  description?: string;
}

export interface VolunteerItem {
  id: string;
  role: string;
  organization: string;
  date?: string;
  description?: string;
}

export interface ReferenceItem {
  id: string;
  name: string;
  title: string;
  company: string;
  contact?: string;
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
  training?: TrainingItem[];
  awards?: AwardItem[];
  volunteer?: VolunteerItem[];
  references?: ReferenceItem[];
  customSections?: CustomSectionItem[];
  languages?: string[];
  preferences?: {
    isPro?: boolean;
    showWatermark?: boolean;
    themeId?: string;
    font?: string;
    spacing?: "compact" | "normal" | "relaxed";
  };
}
```

---

## 3. Strict Normalization Guarantees

1. **Zero Hallucination:** If a field is omitted from the uploaded resume (e.g., GPA or dates), it defaults to `""` or `undefined`. The system NEVER fabricates mock or placeholder values.
2. **Deterministic Typing:** Lists are always initialized as arrays (`[]`), preventing undefined reference errors across frontend renderers.
3. **Idempotent Identifiers:** Every array entry (`WorkExperience`, `Education`, `ProjectItem`, etc.) is assigned a deterministic or stable unique ID (`id: "exp-0-..."`).
4. **Custom Section Extensibility:** Any non-standard resume section (e.g. Clinical Rotations, Patents, Moot Court, Leadership) is captured as a `CustomSectionItem` with preserved title, raw text, and parsed bullet items.
