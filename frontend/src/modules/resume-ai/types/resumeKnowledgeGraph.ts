/**
 * UNIVERSAL RESUME KNOWLEDGE GRAPH & EVIDENCE-GROUNDED SCHEMA V14.0
 * Guarantees zero-hallucination tracking where every extracted entity points back to verifiable evidence.
 */

export interface FieldExtraction<T> {
  value: T;
  sourceSection: string;
  evidenceSnippet: string;
  confidence: number; // 0.0 to 1.0
  verified: boolean;
  page?: number;
}

export type CareerSeniorityLevel =
  | "Student / Intern"
  | "Fresher / Graduate"
  | "Entry Level (0-2 Years)"
  | "Mid Level (3-5 Years)"
  | "Senior Professional (6-9 Years)"
  | "Lead / Principal (10+ Years)"
  | "Executive / Director";

export interface GraphEducation {
  institution: FieldExtraction<string>;
  degree: FieldExtraction<string>;
  fieldOfStudy?: FieldExtraction<string>;
  year?: FieldExtraction<string>;
  gpa?: FieldExtraction<string>;
  honors?: FieldExtraction<string>;
}

export interface GraphExperience {
  company: FieldExtraction<string>;
  role: FieldExtraction<string>;
  duration?: FieldExtraction<string>;
  startDate?: string;
  endDate?: string;
  location?: FieldExtraction<string>;
  bullets: Array<{
    text: string;
    actionVerb?: string;
    hasMetric: boolean;
    quantifierEvidence?: string;
  }>;
}

export interface GraphProject {
  title: FieldExtraction<string>;
  description?: FieldExtraction<string>;
  domain?: string;
  toolsUsed: string[];
  outcomes?: string[];
  url?: string;
  evidence: string;
}

export interface GraphSkill {
  name: string;
  category: "Domain Specific" | "Technical Tools" | "Analytical & Core" | "Methodologies" | "Soft & Professional" | "Languages";
  evidenceCount: number; // How many times referenced in context
  hasProjectOrWorkEvidence: boolean; // Backed by experiential bullet vs just in skills list
  evidenceSnippets: string[];
  confidence: number;
}

export interface GraphCertification {
  name: FieldExtraction<string>;
  issuer?: FieldExtraction<string>;
  year?: FieldExtraction<string>;
  credentialId?: string;
}

export interface UniversalResumeKnowledgeGraph {
  metadata: {
    resumeId: string;
    requestId: string;
    pipelineVersion: string;
    analysisTimestamp: string;
    fileFormat: "PDF" | "DOCX" | "IMAGE_SCAN" | "TEXT";
    fileName: string;
    fileSizeBytes: number;
    textHashSha256: string;
  };

  identity: {
    fullName: FieldExtraction<string>;
    professionalTitle: FieldExtraction<string>;
    headline?: FieldExtraction<string>;
  };

  contact: {
    email: FieldExtraction<string>;
    phone: FieldExtraction<string>;
    location: FieldExtraction<string>;
    linkedin: FieldExtraction<string>;
    github: FieldExtraction<string>;
    portfolio: FieldExtraction<string>;
    allLinks: string[];
  };

  domainProfile: {
    primaryDomainId: string;
    primaryDomainName: string;
    secondaryDomainName?: string;
    specialization: string;
    careerLevel: CareerSeniorityLevel;
    estimatedExperienceYears: number;
    degreeLevel: "Bachelor's" | "Master's" | "Doctorate / PhD" | "Diploma / Certificate" | "High School" | "Unspecified";
    domainConfidenceScore: number;
  };

  summary: {
    rawText: string;
    hasSummary: boolean;
    positioningStrength: "Strong" | "Moderate" | "Needs Improvement";
  };

  education: GraphEducation[];
  experience: GraphExperience[];
  projects: GraphProject[];
  skills: {
    categorized: GraphSkill[];
    topStrengths: string[];
    skillsWithEvidence: string[];
    isolatedSkills: string[]; // Mentioned only in a list without context
  };
  certifications: GraphCertification[];
  achievements: string[];
  publications: string[];
  volunteer: string[];
  awards: string[];

  visualAndLayout: {
    columnLayout: "Single Column (ATS Optimal)" | "Two Column (Parsable)" | "Complex Grid (Risk)";
    readingOrderRisk: "None" | "Low" | "Moderate" | "High";
    isScannedImage: boolean;
    imageQualityScore?: number;
    parseabilityRate: number; // 0 to 100
    textDensityScore: number; // 0 to 100
    pageCount: number;
  };
}
