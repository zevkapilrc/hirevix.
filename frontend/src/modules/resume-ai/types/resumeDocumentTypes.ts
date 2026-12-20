/**
 * Hirevix. RESUME INTELLIGENCE DATA ARCHITECTURE V5.0
 * Strict Separation: Raw Document -> Immutable Original -> Validation -> Derived Optimized -> Traceable Diff
 */

export interface SourceProvenance {
  page: number;
  textSnippet: string;
  confidence: number;
  charOffset?: number;
  blockIndex?: number;
}

export interface DateRangeField {
  originalValue: string;
  normalizedValue: {
    start: string | null;
    end: string | null;
    current: boolean;
  };
}

export interface ProvenanceField<T> {
  value: T;
  source?: SourceProvenance;
}

export interface BulletPointItem {
  id: string;
  originalText: string;
  source?: SourceProvenance;
}

export interface OriginalContact {
  fullName: ProvenanceField<string>;
  professionalHeadline?: ProvenanceField<string>;
  email?: ProvenanceField<string>;
  phone?: ProvenanceField<string>;
  location?: ProvenanceField<string>;
  linkedIn?: ProvenanceField<string>;
  gitHub?: ProvenanceField<string>;
  portfolio?: ProvenanceField<string>;
  website?: ProvenanceField<string>;
}

export interface OriginalEducation {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  location?: string;
  dates: DateRangeField;
  gpa?: string;
  percentage?: string;
  coursework?: string[];
  honors?: string[];
  source?: SourceProvenance;
}

export interface OriginalExperience {
  id: string;
  company: string;
  role: string;
  location?: string;
  dates: DateRangeField;
  current: boolean;
  responsibilities?: string[];
  achievements?: string[];
  metrics?: string[];
  technologies?: string[];
  bullets: BulletPointItem[];
  source?: SourceProvenance;
}

export interface OriginalProject {
  id: string;
  title: string;
  description: string;
  role?: string;
  dates?: DateRangeField;
  technologies: string[];
  tools?: string[];
  urls?: string[];
  achievements?: string[];
  metrics?: string[];
  bullets: BulletPointItem[];
  source?: SourceProvenance;
}

export interface OriginalSkills {
  languages: string[];
  frameworks: string[];
  libraries: string[];
  databases: string[];
  cloud: string[];
  devops: string[];
  aiml: string[];
  tools: string[];
  softSkills: string[];
  allDetected: string[];
  source?: SourceProvenance;
}

export interface OriginalCertification {
  id: string;
  name: string;
  issuer: string;
  certificateId?: string;
  url?: string;
  dates?: DateRangeField;
  source?: SourceProvenance;
}

export interface CustomSectionItem {
  id: string;
  title: string;
  content: string;
  bullets?: string[];
  sourceLocation?: {
    page: number;
    text: string;
  };
  confidence: number;
}

export interface OriginalResume {
  contact: OriginalContact;
  summary?: ProvenanceField<string>;
  objective?: ProvenanceField<string>;
  education: OriginalEducation[];
  experience: OriginalExperience[];
  projects: OriginalProject[];
  skills: OriginalSkills;
  certifications: OriginalCertification[];
  awards?: string[];
  publications?: string[];
  research?: string[];
  internships?: string[];
  volunteering?: string[];
  leadership?: string[];
  extracurricular?: string[];
  languages?: string[];
  interests?: string[];
  references?: string[];
  customSections: CustomSectionItem[];
}

export interface ExtractionValidation {
  textCoveragePercentage: number;
  structuredFieldCoverage: number;
  sourceVerificationPercentage: number;
  completenessScore: number;
  missingItems: string[];
  conflicts: string[];
  needsVerification: boolean;
  isComplete: boolean;
  totalCharacters: number;
  extractedCharacters: number;
}

export type ChangeType =
  | "UNCHANGED"
  | "ADDED"
  | "REMOVED"
  | "REWRITTEN"
  | "REORDERED"
  | "FORMATTED"
  | "KEYWORD_OPTIMIZED"
  | "STAR_METRIC"
  | "ACTION_VERB";

export interface DiffChangeItem {
  id: string;
  section: "summary" | "experience" | "projects" | "skills" | "education" | "certifications" | "contact";
  field: string;
  originalText: string;
  optimizedText: string;
  changeType: ChangeType;
  reason: string;
  sourceEvidence?: string;
}

export interface OptimizedResume {
  contact: OriginalContact;
  summary: string;
  education: OriginalEducation[];
  experience: OriginalExperience[];
  projects: OriginalProject[];
  skills: OriginalSkills;
  certifications: OriginalCertification[];
  customSections: CustomSectionItem[];
  changes: DiffChangeItem[];
  changeLogSummary: {
    totalChanges: number;
    starOptimizedCount: number;
    actionVerbsEnhanced: number;
    keywordsAligned: number;
    clarityImprovements: number;
  };
}

export interface RawDocumentPage {
  pageNumber: number;
  text: string;
  lineCount: number;
  blocks?: Array<{
    id: string;
    text: string;
    type?: "heading" | "paragraph" | "bullet" | "table" | "header";
  }>;
}

export interface RawDocumentMeta {
  fileName: string;
  fileType: string;
  fileSize: number;
  pageCount: number;
  isScanned: boolean;
  rawText: string;
  pages: RawDocumentPage[];
  extractedAt: string;
}

export interface ResumeDocument {
  id: string;
  rawDocument: RawDocumentMeta;
  originalResume: OriginalResume;
  validation: ExtractionValidation;
  optimizedResume: OptimizedResume;
  auditTrail: {
    stagesCompleted: string[];
    parserUsed: string;
    ocrTriggered: boolean;
    validationIterations: number;
  };
}
