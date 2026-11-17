export type CareerDomain =
  | "ai_data"
  | "software_engineering"
  | "healthcare_nursing"
  | "mechanical_core"
  | "civil_architecture"
  | "electrical_electronics"
  | "finance_commerce"
  | "law_legal"
  | "agriculture_food"
  | "business_management"
  | "general";

export type CareerMode = "standard" | "switch" | "student" | "experienced";

export type GapCategory =
  | "Knowledge Gap"
  | "Skill Gap"
  | "Experience Gap"
  | "Project Gap"
  | "Resume Gap"
  | "Portfolio Gap"
  | "Interview Gap"
  | "Job Alignment Gap"
  | "Professional Presence Gap";

export type PriorityTier = "DO NEXT" | "DO SOON" | "DO LATER" | "OPTIONAL";

export interface EvidenceRecord {
  item?: string;
  source: "Resume" | "Verified Assessment" | "Completed Project" | "User Verified";
  page?: number;
  section: string;
  originalText: string;
  confidenceScore?: number;
  verifiedAt?: string;
}

export interface GrowthDimension {
  id: string;
  name: string;
  score: number; // 0 - 100
  level: string;
  evidenceCount: number;
  summary: string;
  keyStrength: string;
  priorityToImprove: string;
}

export interface CareerGap {
  id: string;
  title: string;
  category: GapCategory;
  priority: PriorityTier;
  whyItMatters: string;
  evidence: string;
  recommendedAction: string;
  actionCta: string;
  targetSkill?: string;
  effortHours?: number;
}

export interface VerifiedFreeCourse {
  id: string;
  skill: string;
  domain: CareerDomain;
  title: string;
  provider: string; // "MIT OpenCourseWare" | "SWAYAM / NPTEL" | "Kaggle Learn" | "Harvard edX" | "Official Documentation" | "Fast.ai"
  providerType: "university" | "government" | "official_docs" | "recognized_platform";
  url: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  language: string;
  freeStatus: "100% Free Course" | "Free to Learn (Audit)" | "Free Educational Resource";
  certificateStatus: "Free Certificate Included" | "Optional Paid Exam/Cert" | "Certificate on Completion" | "Pure Knowledge (No Certificate)";
  lastVerified: string;
  prerequisites: string[];
  learningOutcomes: string[];
  lessons: Array<{ title: string; duration: string }>;
  practiceExercise: { title: string; prompt: string };
  capstoneProject: { title: string; description: string; deliverables: string[] };
  careerImpact: string;
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  domain: CareerDomain;
  targetRole: string;
  difficulty: "Foundational" | "Intermediate" | "Production-Grade" | "Enterprise / Lead";
  status: "Not Started" | "Planning" | "Building" | "Testing" | "Completed & Verified";
  skillsRequired: string[];
  description: string;
  deliverables: {
    githubRepo?: string;
    readmeTemplate: string;
    architectureDescription: string;
    resumeBulletPoint: string;
    portfolioEntry: string;
  };
  metricsExpected: string;
  interviewDiscussionPoints: string[];
}

export interface RoadmapStage {
  id: string;
  stageNumber: string;
  name: string;
  type:
    | "YOU ARE HERE"
    | "FOUNDATION"
    | "CORE DOMAIN"
    | "SPECIALIZATION"
    | "ADVANCED SKILLS"
    | "PRODUCTION / CLINICAL PRACTICE"
    | "PORTFOLIO"
    | "JOB READINESS"
    | "TARGET CAREER";
  status: "Completed" | "In Progress" | "Up Next" | "Target Objective";
  readinessScore: number;
  description: string;
  skillsInFocus: string[];
  gapsToClose: string[];
  recommendedCourses: string[];
  suggestedProjects: Array<{ title: string; description: string }>;
  evidenceBasis: string;
}

export interface JobMarketStat {
  role: string;
  sampleSize: number;
  lastUpdated: string;
  topSkills: Array<{
    name: string;
    frequencyPercent: number;
    userStatus: "verified" | "developing" | "gap";
  }>;
  commonSalaryRange: string;
  demandTrend: "High Growth" | "Stable High" | "Emerging";
}

export interface QuizQuestion {
  id: string;
  question: string;
  scenarioContext?: string;
  codeSnippet?: string;
  codeLanguage?: string;
  category?: string;
  difficulty?: "Foundational" | "Production-Grade" | "Architecture Lead";
  options: string[];
  correctAnswer: number;
  explanation: string;
  practicalHint: string;
}

export interface WeeklyTask {
  id: string;
  title: string;
  day: string;
  type: "Learn" | "Practice" | "Build" | "Apply" | "Career";
  durationMinutes: number;
  completed: boolean;
  link?: string;
}
