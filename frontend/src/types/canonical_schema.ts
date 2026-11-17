/**
 * Hirevix Career Platform - Unified Canonical Data Model V2.0
 * Single Source of Truth for Resume, Career Intelligence, Jobs, Interviews, and Multi-Tenant RBAC.
 */

export type UserRole =
  | "USER"
  | "ORG_MEMBER"
  | "ORG_ADMIN"
  | "RECRUITER"
  | "HIRING_MANAGER"
  | "UNIVERSITY_DEAN"
  | "SUPPORT"
  | "SUPER_ADMIN";

export type TenantType = "INDIVIDUAL" | "ORGANIZATION" | "UNIVERSITY" | "ENTERPRISE";

export interface TenantOrganization {
  id: string;
  name: string;
  type: TenantType;
  domain?: string;
  logoUrl?: string;
  subscriptionPlan: "FREE" | "PRO" | "INSTITUTION" | "ENTERPRISE";
  totalMembers: number;
  monthlyAiTokenQuota: number;
  tokensUsedThisMonth: number;
  createdAt: string;
}

/* ═══════════════════════════════════════════════════════════════
   1. CANONICAL RESUME SCHEMA
   ═══════════════════════════════════════════════════════════════ */
export interface ResumePersonal {
  fullName: string;
  email: string;
  phone?: string;
  location?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  headline?: string;
}

export interface ResumeExperience {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  bullets: string[];
  starScores?: number[];
  verifiedMetrics?: string[];
}

export interface ResumeEducation {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  graduationYear?: string;
  gpa?: string;
}

export interface ResumeProject {
  id: string;
  title: string;
  role?: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  bullets: string[];
  depthScore?: number;
}

export interface ResumeSkillCategory {
  categoryName: string;
  skills: string[];
}

export interface CanonicalResume {
  id: string;
  userId: string;
  title: string;
  updatedAt: string;
  personal: ResumePersonal;
  summary: string;
  experience: ResumeExperience[];
  education: ResumeEducation[];
  projects: ResumeProject[];
  skillCategories: ResumeSkillCategory[];
  allSkills: string[];
  certifications?: string[];
  achievements?: string[];
  languages?: string[];
  atsScore?: number;
  recruiterScore?: number;
  ocrReadability?: number;
}

/* ═══════════════════════════════════════════════════════════════
   2. CANONICAL CAREER PROFILE SCHEMA
   ═══════════════════════════════════════════════════════════════ */
export interface CareerRoadmapPhase {
  phaseNumber: number;
  title: string;
  timeline: string;
  milestones: string[];
  targetSkills: string[];
  recommendedCertifications?: string[];
}

export interface CareerDirection {
  directionType: "PRIMARY" | "ALTERNATIVE" | "ADJACENT" | "SWITCHER";
  roleTitle: string;
  fitPercentage: number;
  salaryBand: { starting: string; median: string; staff: string };
  timeline: string;
  marketDemand: "VERY_HIGH" | "HIGH" | "MODERATE";
  transitionFeasibility: number;
  transferableSkills: string[];
  bridgeSkills: string[];
}

export interface CanonicalCareerProfile {
  id: string;
  userId: string;
  candidateName: string;
  currentRole: string;
  targetRole: string;
  careerLevel: "Fresher" | "Junior" | "Mid" | "Senior" | "Lead" | "Director" | "Executive";
  yearsOfExperience: number;
  
  // Universal Domain Classification
  degreeFamily: string;
  degreeDiscipline: string;
  potentialDomains: string[];

  // Readiness Metrics (0 - 100)
  overallReadinessScore: number;
  resumeAtsScore: number;
  recruiterImpressionScore: number;
  interviewReadinessScore: number;
  skillReadinessScore: number;
  marketDemandScore: number;

  // Skills Gap Intelligence
  coreSkills: string[];
  missingSkills: string[];
  futureSkills: string[];
  transferableSkills: string[];

  // Trajectory & Roadmaps
  careerDirections: CareerDirection[];
  roadmap5Year: CareerRoadmapPhase[];
  salaryProjection: { currentMedian: number; projectedOptimized: number; expectedLiftUsd: number };

  lastAnalyzedAt: string;
}

/* ═══════════════════════════════════════════════════════════════
   3. CANONICAL JOB INTELLIGENCE SCHEMA
   ═══════════════════════════════════════════════════════════════ */
export interface CanonicalJob {
  id: string;
  title: string;
  company: string;
  companyLogoUrl?: string;
  location: string;
  isRemote: boolean;
  salaryRange?: string;
  experienceLevel: string;
  requiredSkills: string[];
  description: string;
  applyUrl: string;
  source: "Adzuna" | "JSearch" | "EnterprisePartner" | "Direct";
  postedAt: string;

  // Semantic Match Intelligence (calculated against active CareerProfile)
  matchPercentage: number;
  interviewReadinessPercentage: number;
  matchingSkills: string[];
  missingCriticalSkills: string[];
  tailoringRecommendations: string[];
  isSaved?: boolean;
}

/* ═══════════════════════════════════════════════════════════════
   4. CANONICAL INTERVIEW INTELLIGENCE SCHEMA
   ═══════════════════════════════════════════════════════════════ */
export interface RubricEvidenceCriterion {
  criterion: string;
  score: number; // 0 - 100
  weight: number;
  feedback: string;
  strengths: string[];
  weaknesses: string[];
}

export interface CanonicalInterviewReport {
  sessionId: string;
  arenaType: "SystemDesign" | "Coding" | "Behavioral" | "ProductArchitecture" | "MLData" | "HRFit";
  targetRole: string;
  completedAt: string;
  overallScore: number;
  durationMinutes: number;
  rubricCriteria: RubricEvidenceCriterion[];
  executiveSummary: string;
  recommendedPracticeAreas: string[];
}

/* ═══════════════════════════════════════════════════════════════
   5. HELIX AI COPILOT CONTEXT & ACTIONS
   ═══════════════════════════════════════════════════════════════ */
export interface HelixActionItem {
  title: string;
  impact: string;
  priority: "HIGH" | "MEDIUM" | "RECOMMENDED";
  details: string;
  actionHref?: string;
}

export interface HelixCopilotResponse {
  headline: string;
  primaryRecommendation: string;
  actionItems: HelixActionItem[];
  skillBridge: string[];
  encouragement: string;
}
