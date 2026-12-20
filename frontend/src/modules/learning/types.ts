export type ResourceAccessType =
  | "free"
  | "free_with_account"
  | "free_audit"
  | "free_section"
  | "freemium"
  | "paid"
  | "free_trial";

export type ResourceType =
  | "course"
  | "documentation"
  | "video"
  | "article"
  | "book"
  | "practice"
  | "project"
  | "quiz";

export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

export interface LearningResource {
  id: string;
  title: string;
  description: string;
  provider: string;
  providerUrl?: string;
  provider_url?: string;
  url: string;
  isExternal?: boolean;
  resourceType?: ResourceType;
  accessType?: ResourceAccessType;
  access_type?: string;
  price?: string;
  skills: string[];
  careerPaths?: string[];
  difficulty: DifficultyLevel;
  duration: string;
  language: string;
  verifiedAt?: string;
  verified_at?: string;
  topics?: string[];
  prerequisites?: string[];
  rating?: number;
  students_count?: string;
  studentsCount?: string;
  category?: string;
  sub_category?: string;
  format?: string;
  has_first_party_player?: boolean;
  objectives?: string[];
  certificateAvailability?: string;
  curriculum?: Array<{
    section: string;
    lessons: Array<{
      id?: string;
      title: string;
      duration: string;
      type?: string;
      video_id?: string;
      content?: string;
    }>;
  }>;
}

export interface LearningLesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  order: number;
  resources: LearningResource[];
  practicePrompt?: string;
  miniProjectPrompt?: string;
}

export interface SkillModule {
  id: string;
  skill: string;
  title: string;
  whyLearn: string;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  careerRelevance: string;
  whatYoullLearn: string[];
  lessons: LearningLesson[];
  relatedJobCount?: number;
}

export interface LearningPathStep {
  stepNumber: number;
  skill: string;
  title: string;
  description: string;
  estimatedHours: number;
  level: "foundation" | "core" | "practical" | "advanced" | "project" | "production";
  prerequisiteSkill?: string;
  resourcesCount: number;
  moduleId: string;
}

export interface CareerLearningPath {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  totalEstimatedHours: number;
  difficulty: DifficultyLevel;
  skillsCovered: string[];
  steps: LearningPathStep[];
  recommendedProjects: string[];
  targetRoles: string[];
  jobMarketDemandNote: string;
}

export interface ProjectBrief {
  id: string;
  title: string;
  tagline: string;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  skills: string[];
  careerPaths: string[];
  objective: string;
  requirements: string[];
  suggestedArchitecture: string[];
  implementationStages: { stage: string; tasks: string[] }[];
  suggestedTechStack: string[];
  learningPrerequisites: string[];
  relatedJobsQuery: string;
}

export interface PracticeDrill {
  id: string;
  title: string;
  category: "coding" | "sql" | "data_science" | "machine_learning" | "system_design" | "interview";
  difficulty: DifficultyLevel;
  skill: string;
  problemStatement: string;
  starterCode?: string;
  solutionExplanation?: string;
  hints: string[];
  practicePlatform: string;
  practiceUrl?: string;
}

export interface UserLearningProgress {
  currentPathId?: string;
  currentModuleId?: string;
  currentLessonId?: string;
  completedLessons: string[];
  completedModules: string[];
  completedProjects: string[];
  savedResourceIds: string[];
  savedProjectIds: string[];
  skillDevelopment: Record<string, "not_started" | "learning" | "completed">;
  lastActivityAt: string;
}

export interface StudyPlanWeek {
  week: number;
  focusSkill: string;
  objective: string;
  suggestedModules: string[];
  estimatedHours: number;
}

export interface StudyPlan {
  careerGoal: string;
  targetHoursPerWeek: number;
  targetWeeks: number;
  createdAt: string;
  weeks: StudyPlanWeek[];
}
