# RESUME ECOSYSTEM ARCHITECTURE
## Bi-Directional Engineering Architecture: Studio ↔ Intelligence

**System:** Hirevix Complete Resume Platform  
**Version:** 3.0  
**Target Flow:** Discover → Create → Customize → Edit → Analyze → Improve → Compare → Tailor → Export → Reanalyse

---

## 1. Architectural Philosophy

The Hirevix Resume Ecosystem couples two major capabilities through a **Single Canonical Resume Data Contract**:
1. **Resume Studio & Builder**: Visual document editing, live layout switching, fine-grained typographic controls, drag-and-drop section rearrangement, and pixel-perfect A4 PDF generation.
2. **Resume Intelligence & Checker**: Document extraction, 28-point deterministic ATS rule engine, evidence mapping, repetition analysis, job description matching, and candidate guidance.

Rather than maintaining separate data structures for parsed resumes, builder templates, and analysis reports, every subsystem communicates through `ResumeData`.

```
               ┌──────────────────────────────────────────────┐
               │              Uploaded Document               │
               │               (PDF / DOCX)                   │
               └──────────────────────┬───────────────────────┘
                                      │
                                      ▼
               ┌──────────────────────────────────────────────┐
               │        FastAPI Document Extractor            │
               │         pypdf / pdfplumber / OCR             │
               └──────────────────────┬───────────────────────┘
                                      │
                                      ▼
               ┌──────────────────────────────────────────────┐
               │          Structured Resume Parser            │
               │        (Sections, Bullets, Metrics)          │
               └──────────────────────┬───────────────────────┘
                                      │
                        ┌─────────────┴─────────────┐
                        ▼                           ▼
         ┌─────────────────────────────┐ ┌─────────────────────────────┐
         │     Resume Intelligence     │ │       Resume Studio         │
         │   • 28-Point ATS Engine     │ │   • Live Canvas Editing     │
         │   • Repetition & Grammar    │ │   • 15 Template Registry    │
         │   • Original vs Optimized   │ │   • Design & Font System    │
         │   • Template Recommendation │ │   • High-Fidelity PDF Export│
         └──────────────┬──────────────┘ └──────────────┬──────────────┘
                        │                               │
                        └─────────────►◄────────────────┘
                         Bi-Directional Deep Linking
                         & Canonical Store Synchronization
```

---

## 2. Canonical Data Model (`ResumeData`)

The canonical schema encapsulates all 14 recognized resume sections, formatting metadata, custom design overrides, and versioning attributes:

```typescript
export interface ResumeData {
  id?: string;
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    jobTitle?: string;
    portfolioUrl?: string;
    linkedinUrl?: string;
    githubUrl?: string;
    avatarUrl?: string;
    signatureUrl?: string; // Digital signature
  };
  summary: string;
  experience: Array<{
    id: string;
    company: string;
    position: string;
    location?: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description?: string;
    achievements: string[];
    technologies?: string[];
  }>;
  education: Array<{
    id: string;
    institution: string;
    degree: string;
    fieldOfStudy: string;
    startDate: string;
    endDate: string;
    gpa?: string;
    honors?: string[];
  }>;
  skills: {
    technical: string[];
    soft: string[];
    tools?: string[];
    languages?: string[];
  };
  projects: Array<{
    id: string;
    title: string;
    description: string;
    role?: string;
    url?: string;
    technologies: string[];
    highlights: string[];
  }>;
  certifications?: Array<{
    id: string;
    name: string;
    issuer: string;
    date: string;
    url?: string;
  }>;
  achievements?: Array<{
    id: string;
    title: string;
    description: string;
    date?: string;
  }>;
  languages?: Array<{
    language: string;
    proficiency: "Native" | "Fluent" | "Proficient" | "Intermediate" | "Basic";
  }>;
  volunteer?: Array<{
    id: string;
    organization: string;
    role: string;
    startDate: string;
    endDate: string;
    highlights: string[];
  }>;
  publications?: Array<{
    id: string;
    title: string;
    publisher: string;
    date: string;
    url?: string;
  }>;
  customSections?: Array<{
    id: string;
    heading: string;
    items: Array<{ title: string; subtitle?: string; date?: string; description?: string }>;
  }>;

  // Design & Layout Overrides
  designConfig?: {
    margins: "narrow" | "balanced" | "wide";
    sectionSpacing: "compact" | "normal" | "spacious";
    fontFamily: string;
    fontSize: "small" | "medium" | "standard" | "large";
    lineHeight: "condensed" | "normal" | "spacious";
    columnLayout: "single" | "two-col-left" | "two-col-balanced" | "two-col-right";
    primaryColor: string;
    customColor?: string;
    backgroundPattern: string;
    showWatermark: boolean;
    signatureType?: "drawn" | "typed" | "uploaded" | "none";
  };
}
```

---

## 3. Bi-Directional State Synchronization

1. **Upload → Report**:
   When a user uploads a resume via `/resume/analyze`, the backend extracts and analyzes the content. The resulting `analysisId` points to the complete evaluation.
2. **Report → Studio**:
   Clicking `[Edit & Fix Resume in Studio]` or `[Use This Template]` converts the parsed resume lines and entities into `ResumeData` via `convertAnalysisResultToResumeData()` and loads it into `useTemplateEngineStore`. The user is navigated to `/resume/builder?fromAnalysis=${analysisId}`.
3. **Studio → Report / Tailor**:
   Clicking `Check & Tailor` or `ATS Score` in the Studio workspace evaluates the current `resumeData` against the 28 ATS checks and optionally queries the backend `/api/v1/resume/tailor` endpoint with a specific job description.

---

## 4. Design & Font System Specifications

Derived from Reference Video 1:
- **Margins**: Narrow (0.5in / 24px), Balanced (0.75in / 36px), Wide (1.0in / 48px).
- **Section Spacing**: Compact (12px), Normal (20px), Spacious (28px).
- **Colors**: 10 pre-curated color swatches + custom Hex color picker.
- **Font Styles**: 8 curated professional font families (Satoshi, Inter, Roboto, Merriweather, Playfair Display, Outfit, Plus Jakarta Sans, Newsreader).
- **Font Size**: `-A` to `+A` continuous or 4-tier scaling.
- **Line Height**: Condensed (1.2), Normal (1.45), Spacious (1.7).
- **Column Layouts**: 4 layouts (1-col, 65/35 left-heavy, 50/50 balanced, 35/65 right-heavy).
- **Backgrounds**: 16 textures including plain white, micro-dot grid, subtle diagonal hatch, soft corporate gradient, and header tints.
- **Signature**: Digital signature input with cursive typed font or drawn stroke canvas.
- **Branding**: Watermark footer toggleable by user (watermarked for Free, unbranded for Pro).
