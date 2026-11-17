export type SkillStatus = "strong" | "developing" | "needs_development" | "missing";

export type SkillPriority = "critical" | "high" | "medium" | "low";

export type SkillCategory =
  | "Foundation"
  | "Data & Analytics"
  | "Machine Learning"
  | "Deep Learning"
  | "Generative AI"
  | "Engineering & APIs"
  | "Cloud & MLOps";

export interface SkillEvidenceItem {
  sourceType: "resume" | "project" | "learning" | "interview" | "self_assessed";
  sourceName: string;
  detail: string;
  verified: boolean;
}

export interface AnalyzedSkill {
  id: string;
  name: string;
  category: SkillCategory;
  currentLevel: "Advanced" | "Intermediate" | "Beginner" | "No Evidence";
  targetRequirement: "Required" | "Strongly Recommended" | "Optional";
  status: SkillStatus;
  priority: SkillPriority;
  priorityRationale: string;
  whyItMatters: string;
  whereItIsUsed: string;
  gapMagnitude: "None" | "Low" | "Moderate" | "Large";
  confidence: "High" | "Medium" | "Low";
  evidence: SkillEvidenceItem[];
  suggestedLearning?: {
    title: string;
    provider: string;
    url: string;
    isFree: boolean;
    duration: string;
  };
  suggestedProject?: {
    id: string;
    title: string;
    estimatedHours: number;
  };
  marketDemandNote?: string;
  relevantJobsCount?: number;
}

export interface ReadinessBreakdown {
  overallScore: number;
  technicalFoundation: number;
  coreRoleSkills: number;
  advancedSkills: number;
  productionSkills: number;
  practicalEvidence: number;
}

export interface SkillGapAnalysisResult {
  targetRole: string;
  analyzedAt: string;
  sourcesUsed: {
    hasResume: boolean;
    hasProfile: boolean;
    hasLearning: boolean;
    hasProjects: boolean;
  };
  counts: {
    strong: number;
    developing: number;
    needsDevelopment: number;
    missing: number;
    total: number;
  };
  readiness: ReadinessBreakdown;
  skills: AnalyzedSkill[];
  topPriorityGaps: AnalyzedSkill[];
}
