// ═══════════════════════════════════════════════════════════════
// HireVix - Service Layer Types
// Single source of truth for all cross-module data shapes.
// ═══════════════════════════════════════════════════════════════

// ── Resume Analysis ──────────────────────────────────────────────

export interface ResumeSubScores {
  impact: number;            // 0-100 - quantification, achievements
  clarity: number;           // 0-100 - readability, conciseness
  ats: number;               // 0-100 - ATS-compatibility & parse rate
  structure: number;         // 0-100 - format, sections, hierarchy
  keywords: number;          // 0-100 - keyword relevance to target role
  repetition?: number;        // 0-100 - word variety and repetition check
  spellingGrammar?: number;   // 0-100 - spelling and grammar accuracy
  hrRedFlags?: number;        // 0-100 - red flag absence score
  discrimination?: number;    // 0-100 - bias/discrimination risk check
  seniority?: number;         // 0-100 - seniority level positioning
  tailoring?: number;         // 0-100 - job description tailoring fit
  content?: number;
  projects?: number;
  experience?: number;
  skills?: number;
  grammar?: number;
  design?: number;
  achievements?: number;
}

export interface SectionSuggestion {
  section: string;       // "Experience - Role at Company"
  original: string;      // original bullet/text
  improved: string;      // AI-improved rewrite
  reason: string;        // why this is better
}

export interface SkillGap {
  skill: string;
  status: "present" | "partial" | "missing";
  importance: "critical" | "high" | "medium" | "low";
  yourLevel: number;     // 0-100
  requiredLevel: number; // 0-100
  priority?: "High" | "Medium" | "Low";
  difficulty?: "Easy" | "Medium" | "Hard";
  learningTime?: string;
}

export interface CareerPathSuggestion {
  role: string;
  timeframe: string;     // e.g. "1-2 years"
  reasoning: string;
  requiredSkills: string[];
  salaryRange?: string;
  confidence: number;    // 0-100
}

export interface InterviewQuestionItem {
  type: "HR" | "Technical" | "Behavioral" | "Project" | "Coding" | "Company-Specific";
  question: string;
  difficulty: "Easy" | "Medium" | "Hard";
  modelAnswerHint?: string;
}

export interface CompanyMatchItem {
  company: string;
  matchPercent: number;
}

export interface ResumeAnalysisResult {
  // Composite & Health Breakdown (Phase 3 & 4)
  overallScore: number;
  atsScore?: number;
  recruiterScore?: number;
  hiringProbability?: number;
  interviewProbability?: number;
  careerReadiness?: number;
  parsingAccuracy?: number;
  subScores: ResumeSubScores;
  semanticJdMatchScore?: number;
  careerTrajectoryFit?: number;

  // Extracted info (Phase 2)
  detectedRole: string;
  detectedIndustry: string;
  yearsOfExperience: number;
  extractedSkills: string[];
  parsedProfile?: {
    name?: string;
    email?: string;
    phone?: string;
    linkedIn?: string;
    gitHub?: string;
    portfolio?: string;
    address?: string;
    summary?: string;
    experienceCount?: number;
    educationDegree?: string;
    projectsCount?: number;
  };

  // Phase 5 - AI Writing Analysis
  writingAnalysis?: {
    grammarScore: number;
    spellingErrors: number;
    passiveVoiceCount: number;
    weakVerbs: string[];
    repeatedWords: string[];
    aiWrittenDetectionPercent: number;
    tone: string;
  };

  // Phase 6 - Achievement Analyzer
  achievementAnalysis?: {
    impactScore: number;
    quality: string;
    recruiterAppeal: string;
    sampleWeak: string;
    sampleQuantified: string;
  };

  // Phase 8 - Skills Categorization
  skillsCategorization?: {
    programming: string[];
    frameworks: string[];
    databases: string[];
    cloud: string[];
    ai: string[];
    softSkills: string[];
    tools: string[];
    missingSkills: string[];
    trendingSkills: string[];
  };

  // Phase 9 - Keyword Intelligence
  keywordIntelligence?: {
    densityPercent: number;
    atsKeywordsFound: string[];
    missingKeywords: string[];
    optimizationPercent: number;
  };

  // Phase 12 - Career DNA
  careerDNA?: {
    personality: string;
    strengths: string[];
    weaknesses: string[];
    workStyle: string;
    leadershipStyle: string;
    learningAbility: string;
  };

  // Phase 13 - Salary Prediction
  salaryPrediction?: {
    currentRange: string;
    twoYearPrediction: string;
    fiveYearPrediction: string;
    expectedPackage: string;
    topTargetCompanies: string[];
  };

  // Phase 14 - Career Path AI
  recommendedRoles?: string[];

  // Phase 16 - Interview Questions
  interviewQuestions?: InterviewQuestionItem[];

  // Phase 20 - Recruiter Simulation
  recruiterSimulation?: {
    likes: string[];
    rejects: string[];
    hiringProbability: number;
    interviewChance: number;
    recruiterNotes: string;
  };

  // Phase 21 - Company Match
  companyMatches?: CompanyMatchItem[];

  // Phase 22 - Learning Roadmap
  learningRoadmap?: {
    plan30Days: string;
    plan60Days: string;
    plan90Days: string;
    recommendedCourses: string[];
  };

  // Hirevix. Unique Features
  uniqueFeatures?: {
    eyeTrackingHeatmapZones: string[];
    atsRawTextPreview: string;
    aiStatementConfidenceScore: number;
  };

  // Priority Improvements & One-Click Actions
  priorityImprovements?: string[];

  // AI Outputs
  professionalSummaryRewrite: string;
  careerPathSuggestions: CareerPathSuggestion[];
  sectionSuggestions: SectionSuggestion[];
  skillGapList: SkillGap[];

  // Meta
  analyzedAt: string;
  resumeFileName?: string;
}

// ── Jobs ─────────────────────────────────────────────────────────

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  country?: string;
  countryFlag?: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryDisplay?: string;
  type: "Full-time" | "Part-time" | "Contract" | "Remote" | "Hybrid";
  postedDate: string;
  url: string;
  description: string;
  requiredSkills: string[];
  source: "adzuna" | "jsearch" | "mock";

  // Computed after ranking
  matchPercent?: number;
  missingSkills?: string[];
  isGhostJob?: boolean;
}

export interface JobSearchQuery {
  role?: string;
  location?: string;
  skills?: string[];
  remote?: boolean;
  page?: number;
}

// ── Learning ─────────────────────────────────────────────────────

export interface LearningResource {
  id: string;
  title: string;
  channelName: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  skill: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  viewCount?: number;
  publishedAt?: string;
}

// ── Auth ─────────────────────────────────────────────────────────

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}
