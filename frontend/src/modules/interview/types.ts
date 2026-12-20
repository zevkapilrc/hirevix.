export type InterviewTab =
  | "overview"
  | "plan"
  | "coding"
  | "technical"
  | "system_design"
  | "behavioral"
  | "mock"
  | "questions"
  | "company"
  | "resources"
  | "history";

export interface InterviewTarget {
  role: string;
  jobDescription?: string;
  experienceLevel: "Student" | "Fresher" | "Entry Level" | "Mid Level" | "Senior" | "Lead / Staff";
  domain?: string;
  relevantSkills?: string[];
  interviewRound?: "HR & Culture" | "Technical Fundamentals" | "Behavioral (STAR)" | "System Design" | "Coding & Problem Solving" | "Resume Defense" | "Comprehensive Mixed";
  difficulty?: "Adaptive" | "Easy" | "Medium" | "Hard" | "Expert";
  durationMinutes?: number;
  questionCount?: number;
  mode?: "voice" | "text";
  language?: string;
  resumeId?: number;
  targetCompanies: string[];
  prepTimelineDays: number;
  targetDate?: string;
}

export interface QuestionProvenance {
  source_title: string;
  source_url: string;
  publisher: string;
  retrieval_date: string;
  license: string;
  verification_status: string;
}

export interface ProvenanceQuestion {
  id: string;
  question_hash?: string;
  question_text: string;
  ideal_answer_hint: string;
  expected_concepts: string[];
  ideal_answer_points?: string[];
  evaluation_criteria?: string[];
  common_mistakes?: string[];
  domain: string;
  topic: string;
  subtopic: string;
  question_type: string;
  difficulty: string;
  category: string;
  skill_ids?: string[];
  role_ids?: string[];
  candidate_levels?: string[];
  company_tags?: string[];
  is_curated: boolean;
  is_ai_generated: boolean;
  verified: boolean;
  upvotes: number;
  provenance: QuestionProvenance;
  follow_up_candidates?: string[];
  rubric?: Record<string, string>;
}


export interface DomainReadiness {
  name: string;
  score: number;
  weight: number;
  status: "Strong" | "Proficient" | "Developing" | "Needs Focus";
  explanation: string;
}

export interface InterviewReadiness {
  overallScore: number;
  monthlyDelta: number;
  hasSufficientData: boolean;
  technicalKnowledge: number;
  problemSolving: number;
  communication: number;
  behavioralPreparation: number;
  practicalExperience: number;
  // Backward compatibility fields
  coding: number;
  technical: number;
  systemDesign: number;
  behavioral: number;
  roleKnowledge: number;
  explainableWhy: string;
}

export interface PreparationPlanDay {
  id: string;
  dayNumber: number;
  weekNumber: 1 | 2 | 3;
  title: string;
  focusArea: "Coding & DSA" | "Technical Knowledge" | "System Design" | "Behavioral & STAR" | "Mock Interview";
  estimatedMinutes: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  topics: string[];
  recommendedResourceTitle: string;
  recommendedResourceUrl?: string;
  isFreeResource: boolean;
  status: "completed" | "in_progress" | "up_next" | "locked";
}

export interface DsaTopic {
  id: string;
  name: string;
  category: string;
  progressPercent: number;
  difficulty: "Easy" | "Medium" | "Hard";
  estimatedHours: number;
  questionsCount: number;
  overview: string;
  whyItMatters: string;
  coreConcepts: string[];
  patterns: string[];
  commonMistakes: string[];
  complexity: {
    time: string;
    space: string;
    notes: string;
  };
  interviewTips: string[];
  practiceQuestions: Array<{
    title: string;
    difficulty: "Easy" | "Medium" | "Hard";
    frequency: "High" | "Medium";
  }>;
  freeResource?: {
    title: string;
    source: string;
    url: string;
  };
}

export interface InterviewQuestion {
  id: string;
  title: string;
  category:
    | "Coding"
    | "Technical"
    | "System Design"
    | "Behavioral"
    | "AI Engineering"
    | "Programming & OOP"
    | "AI & GenAI"
    | "Databases & SQL"
    | "Cloud & DevOps"
    | "HR & Culture"
    | string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  estimatedMinutes: number;
  companyTags: string[];
  roleTags: string[];
  whyAsked: string;
  expectedSkills: string[];
  hints: string[];
  approach: string;
  timeComplexity?: string;
  spaceComplexity?: string;
  codeSnippet?: string;
  questionPrompt?: string;
  sourceType?: "online-github" | "online-stackexchange" | "backend-ai" | "curated";
  provenanceLabel?:
    | "Verified Interview Experience"
    | "Publicly Sourced Question"
    | "Original Hirevix Question"
    | "AI-Generated Practice Question";
  sourceName?: string;
  sourceUrl?: string;
  fetchedAt?: string;
  isSolved?: boolean;
  isBookmarked?: boolean;
}

export interface SystemDesignScenario {
  id: string;
  title: string;
  subtitle: string;
  level: "Intermediate" | "Advanced";
  estimatedMinutes: number;
  description: string;
  functionalRequirements: string[];
  nonFunctionalRequirements: string[];
  capacityEstimations: {
    trafficQPS: string;
    storagePerDay: string;
    bandwidth: string;
  };
  keyComponents: Array<{
    name: string;
    role: string;
  }>;
  tradeoffsAndBottlenecks: string[];
  scalingStrategies: string[];
}

export interface BehavioralStarQuestion {
  id: string;
  question: string;
  competency: "Leadership" | "Conflict Resolution" | "Failure & Resilience" | "Teamwork" | "Ownership" | "Adaptability";
  whyInterviewersAsk: string;
  whatStrongAnswerContains: string[];
  starPrompts: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  sampleAnswer?: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  potentialFollowUps: string[];
}

export interface CompanyInterviewProfile {
  id: string;
  company: string;
  logoInitial: string;
  difficulty: "High" | "Very High" | "Rigorous";
  roundsCount: number;
  interviewStages: Array<{
    stageNumber: number;
    title: string;
    duration: string;
    description: string;
  }>;
  technicalTopics: string[];
  behavioralThemes: string[];
  roleExpectations: string;
  verifiedSource: string;
  lastUpdated: string;
}

export interface TechInterviewHandbookResource {
  id: string;
  title: string;
  category:
    | "Coding Interview Preparation"
    | "Coding Cheatsheets"
    | "Algorithm Study Guides"
    | "Behavioral Interview Prep"
    | "Interview Best Practices"
    | "Frontend Interview"
    | "System Design Reference";
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  source: string;
  url: string;
  isFree: boolean;
  attribution: string;
  whyHirevixRecommends: string;
  whatYouWillLearn: string[];
  tags: string[];
}

export interface MockInterviewSession {
  id: string;
  role: string;
  type: "Coding" | "Technical" | "Behavioral" | "System Design" | "Mixed";
  durationMinutes: number;
  startedAt: string;
  completedAt?: string;
  questions: Array<{
    id: string;
    prompt: string;
    category: string;
    userAnswerText?: string;
    aiFollowUp?: string;
  }>;
  evaluation?: {
    overallReadiness: number;
    communicationScore: number;
    technicalAccuracyScore: number;
    problemSolvingScore: number;
    structureScore: number;
    strengths: string[];
    improvements: string[];
    nextRecommendation: string;
  };
}

export interface ResumeDefenseQuestion {
  id: string;
  projectOrExperience: string;
  question: string;
  whyAsked: string;
  expectedConcepts: string[];
}
