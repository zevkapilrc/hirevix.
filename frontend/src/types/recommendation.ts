/**
 * Hirevix. Universal Recommendation Intelligence Engine Types
 */

export type RecommendationCategory =
  | "all"
  | "career"
  | "skills"
  | "learning"
  | "projects"
  | "resume"
  | "interview"
  | "jobs"
  | "tools"
  | "next_action"
  | "saved";

export type RecommendationPriority = "critical" | "high" | "medium" | "low";

export type RecommendationLifecycleState =
  | "active"
  | "viewed"
  | "saved"
  | "dismissed"
  | "completed"
  | "expired";

export interface RecommendationItemDTO {
  id: number;
  candidate_id: string;
  category: RecommendationCategory;
  source_module: string;
  source_record_id?: string;
  title: string;
  subtitle?: string;
  description: string;
  relevance_score: number;
  confidence_score: number;
  priority: RecommendationPriority;
  explanation: string;
  explanation_signals: string[];
  action_label: string;
  action_url: string;
  action_type: string;
  metadata: Record<string, any>;
  lifecycle_state: RecommendationLifecycleState;
  saved_at?: string;
  created_at?: string;
}

export interface RecommendationResponseDTO {
  userId: number | string;
  nextBestAction?: RecommendationItemDTO | null;
  items: RecommendationItemDTO[];
  total: number;
  limit?: number;
}

export interface RecommendationPreferencesDTO {
  target_role_override?: string;
  preferred_categories: string[];
  preferred_learning_formats: string[];
  preferred_difficulty: string;
  weekly_learning_hours: number;
  exploration_rate: number;
  suppress_dismissed_days: number;
}

export type RecommendationFeedbackType =
  | "save"
  | "dismiss"
  | "complete"
  | "not_relevant"
  | "already_completed"
  | "not_interested"
  | "more_like_this"
  | "fewer_like_this"
  | "report_inaccurate";
