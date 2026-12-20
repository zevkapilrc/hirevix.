/**
 * Hirevix. Resume Intelligence Types - V4.0 Strict Isolation Schema.
 * 100% typed matching backend outputs with immutable session identifiers & provenance tracking.
 */

export type AnalysisSessionState =
  | "IDLE"
  | "FILE_SELECTED"
  | "STATE_RESET"
  | "UPLOADING"
  | "TEXT_EXTRACTING"
  | "TEXT_VALIDATING"
  | "AI_ANALYZING"
  | "RESPONSE_VALIDATING"
  | "SAVING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export interface MetadataEnvelope {
  userId?: string;
  uploadSessionId: string;
  resumeId: string;
  analysisId: string;
  requestId: string;
  textHash: string;
  createdAt: string;
}

export interface ResumeAnalysisSession extends MetadataEnvelope {
  status: AnalysisSessionState;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  errorMessage?: string;
}

export interface ProvenanceField<T = string> {
  value: T;
  source: string;
  type: "resumeExtracted" | "derivedAnalysis";
  confidence: number;
}

export interface FileInfo {
  filename: string;
  file_hash: string;
  file_size: number;
  file_type: string;
}

export interface UploadState {
  status: "idle" | "uploading" | "parsing" | "analyzing" | "completed" | "error";
  progress: number;
  error?: string;
  file?: File;
}

export interface AnalysisPipelineStep {
  id: string;
  name: string;
  description: string;
  status: "pending" | "active" | "completed" | "error";
}

export interface ContactInfo {
  name?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  address?: string;
  location?: string;
}

export interface ScoreExplanation {
  score: number;
  status: "excellent" | "good" | "needs_improvement" | "critical";
  positives: string[];
  negatives: string[];
  evidence: string[];
  recommendations: string[];
}

export interface ProjectAnalysis {
  projectName: string;
  score: number;
  detectedEvidence: string[];
  strengths: string[];
  weaknesses: string[];
  missingDetails: string[];
  originalDescription: string;
  improvedDescription: string;
}

export interface FinalVerdict {
  grade: "A+" | "A" | "B+" | "B" | "C+" | "C" | "D" | "F";
  atsStatus: "ATS Ready" | "Mostly ATS Compatible" | "Needs Improvement" | "ATS Risk";
  careerReadiness: "Advanced" | "Competitive" | "Entry-Level Ready" | "Internship Ready" | "Developing" | "Early Beginner";
  shortlistReadiness: "strong" | "moderate" | "low";
  overallScore: number;
  recommendedNextAction: string;
}

export interface PriorityActions {
  high: string[];
  medium: string[];
  low: string[];
}

export interface ResumeScores {
  overall: number;
  ats: number;
  atsCompatibility: number;
  contactInformation: number;
  professionalSummary: number;
  education: number;
  experience: number;
  projects: number;
  technicalSkills: number;
  certifications: number;
  keywordStrength: number;
  contentImpact: number;
  grammarClarity: number;
  formatting: number;
  completeness: number;
  confidence?: number;
}

export interface SkillsData {
  all_detected: string[];
  total_count: number;
  by_category: Record<string, string[]>;
  rankings?: Array<{ name: string; category: string; rank: string }>;
}

export interface RecruiterAssessment {
  overallRecruiterRating?: string;
  first_impression?: string;
  shortlistDecision?: { decision?: string; verdict?: string; reason?: string };
  technicalEvaluation?: { strength?: string };
  recruiterSummary?: { communication?: string; technicalStrength?: string };
  heatmap_zones?: Array<{ section: string; gaze_intensity: number; snippet: string; recruiter_focus: string }>;
  positiveSignals?: string[];
  hiringConcerns?: string[];
}

export interface GrammarData {
  grammar_score: number;
  tone: string;
  passive_voice_count: number;
  passive_instances?: string[];
  weak_words?: Array<{ phrase: string; count: number }>;
  buzzwords?: Array<{ word: string; count: number }>;
  typos?: Array<{ found: string; suggested: string }>;
  sentence_quality: string;
}

export interface FormattingData {
  formatting_score: number;
  page_count: number;
  word_count: number;
  length_status: string;
  font_status: string;
  bullet_status: string;
  table_status: string;
  white_space: string;
  visual_balance: string;
  heading_hierarchy: string;
}

export interface JobMatchItem {
  role: string;
  percentage: number;
  missing_key_skills?: string[];
}

export interface JobMatchData {
  best_matching_role: string;
  best_match_percentage: number;
  all_roles: JobMatchItem[];
  matched_skills: string[];
}

export interface CareerData {
  career_level: string;
  experience_years: number;
  best_role: string;
  promotion_readiness_score: number;
  promotion_timeline: string;
  salary_range?: {
    india_lpa?: string;
    us_usd?: string;
    note?: string;
  };
  topRoleRecommendations?: Array<{ role: string; matchPercentage: number; reason: string; priority: string }>;
  actionPlan?: {
    topPriority?: string[];
    quickWins?: string[];
    highImpact?: string[];
  };
}

export interface ImprovementsData {
  critical_fixes?: Array<{ title: string; detail: string; impact: string }>;
  quick_wins?: Array<{ title: string; detail: string; impact: string }>;
  important_improvements?: Array<{ title: string; detail: string; impact: string }>;
  optional_improvements?: Array<{ title: string; detail: string; impact: string }>;
  high_impact_changes?: string[];
  rewrites?: Record<string, { original: string; rewritten: string; reason: string }>;
  organizedSkills?: Record<string, string[]>;
}

export interface FullAnalysisResult {
  // Immutable Metadata Envelope
  analysisId: string;
  resumeId: string;
  requestId: string;
  uploadSessionId?: string;
  textHash: string;
  createdAt?: string;
  userId?: string;

  // Analysis Content
  candidateName?: string;
  candidateEmail?: string;
  candidatePhone?: string;
  candidateLocation?: string;
  detectedRole?: string;
  careerLevel?: string;
  primaryDomain?: string;
  executiveSummary?: string;
  professionalSummaryRewrite?: string;
  extractedSkills?: string[];
  structured_education?: any[];
  structured_experience?: any[];
  structured_projects?: any[];
  education?: any[];
  experience?: any[];
  projects?: any[];
  certifications?: any[];
  achievements?: any[];
  customSections?: any[];
  optimizedResume?: any;
  originalResume?: any;
  strict_analysis?: any;
  careerPaths?: any[];

  // Scores & Diagnostics
  overallScore?: number;
  overallATSScore?: number;
  atsScore?: number;
  scores?: ResumeScores;
  subScores?: any;
  scoreExplanations?: Record<string, ScoreExplanation>;
  projectAnalysis?: ProjectAnalysis[];
  finalVerdict?: FinalVerdict;
  priorityActions?: PriorityActions;
  missingSections?: string[];
  strengths?: string[];
  weaknesses?: string[];
  isFresher?: boolean;
  contact?: ContactInfo;
  sections?: Record<string, string>;
  skills?: SkillsData | any;
  recruiter?: RecruiterAssessment | any;
  grammar?: GrammarData;
  formatting?: FormattingData;
  job_match?: JobMatchData;
  career?: CareerData;
  improvements?: ImprovementsData;
  file_info?: FileInfo;
  processing_time_ms?: number;
  resumeFileName?: string;
  rawText?: string;
}
