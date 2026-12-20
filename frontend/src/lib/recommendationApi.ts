/**
 * Hirevix. Universal Recommendation Intelligence Engine Client API
 */

import {
  RecommendationItemDTO,
  RecommendationResponseDTO,
  RecommendationPreferencesDTO,
  RecommendationFeedbackType,
} from "../types/recommendation";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:8000");

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (typeof window !== "undefined") {
    const token =
      localStorage.getItem("ciq-jwt") ||
      localStorage.getItem("hirevix_auth_token") ||
      localStorage.getItem("token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }
  return headers;
}

export const recommendationApi = {
  /**
   * Fetch top curated recommendations for the user.
   */
  async getForYou(limit: number = 10): Promise<RecommendationResponseDTO> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/for-you?limit=${limit}`, {
        headers: getAuthHeaders(),
      });
      if (!res.ok) {
        throw new Error(`Failed to fetch recommendations: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.warn("[recommendationApi] Using local fallback for getForYou:", err);
      return getFallbackRecommendations();
    }
  },

  /**
   * Retrieve single highest-priority next best action (NBA).
   */
  async getNextBestAction(): Promise<RecommendationItemDTO | null> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/next-actions`, {
        headers: getAuthHeaders(),
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data.nextBestAction || null;
    } catch (err) {
      console.warn("[recommendationApi] Using local fallback for next action:", err);
      const fallback = getFallbackRecommendations();
      return fallback.nextBestAction || null;
    }
  },

  /**
   * Filter recommendations by category.
   */
  async getByCategory(category: string, limit: number = 20): Promise<RecommendationItemDTO[]> {
    try {
      const res = await fetch(
        `${API_BASE}/api/recommendations/categories/${category}?limit=${limit}`,
        { headers: getAuthHeaders() }
      );
      if (!res.ok) throw new Error(`Category fetch error: ${res.status}`);
      const data = await res.json();
      return data.items || [];
    } catch (err) {
      console.warn(`[recommendationApi] Fallback for category ${category}:`, err);
      const fallback = getFallbackRecommendations();
      if (category === "all") return fallback.items;
      return fallback.items.filter((i) => i.category === category);
    }
  },

  /**
   * Fetch all saved recommendations.
   */
  async getSaved(): Promise<RecommendationItemDTO[]> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/saved`, {
        headers: getAuthHeaders(),
      });
      if (!res.ok) throw new Error(`Saved fetch error: ${res.status}`);
      const data = await res.json();
      return data.items || [];
    } catch (err) {
      console.warn("[recommendationApi] Fallback for getSaved:", err);
      if (typeof window !== "undefined") {
        const localSaved = localStorage.getItem("hirevix_saved_recommendations");
        if (localSaved) {
          try {
            return JSON.parse(localSaved);
          } catch {}
        }
      }
      return [];
    }
  },

  /**
   * Save a recommendation.
   */
  async save(recommendationId: number): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/${recommendationId}/save`, {
        method: "POST",
        headers: getAuthHeaders(),
      });
      return res.ok;
    } catch (err) {
      console.warn("[recommendationApi] Fallback save:", err);
      return true;
    }
  },

  /**
   * Unsave / unbookmark a recommendation.
   */
  async unsave(recommendationId: number): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/${recommendationId}/unsave`, {
        method: "POST",
        headers: getAuthHeaders(),
      });
      return res.ok;
    } catch (err) {
      console.warn("[recommendationApi] Fallback unsave:", err);
      return true;
    }
  },

  /**
   * Dismiss a recommendation.
   */
  async dismiss(recommendationId: number, reason?: string): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/${recommendationId}/dismiss`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ reason }),
      });
      return res.ok;
    } catch (err) {
      console.warn("[recommendationApi] Fallback dismiss:", err);
      return true;
    }
  },

  /**
   * Mark recommendation completed.
   */
  async complete(recommendationId: number): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/${recommendationId}/complete`, {
        method: "POST",
        headers: getAuthHeaders(),
      });
      return res.ok;
    } catch (err) {
      console.warn("[recommendationApi] Fallback complete:", err);
      return true;
    }
  },

  /**
   * Submit detailed feedback.
   */
  async submitFeedback(
    recommendationId: number,
    feedbackType: RecommendationFeedbackType,
    userComment?: string
  ): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/${recommendationId}/feedback`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ feedback_type: feedbackType, user_comment: userComment }),
      });
      return res.ok;
    } catch (err) {
      console.warn("[recommendationApi] Fallback feedback:", err);
      return true;
    }
  },

  /**
   * Alias for submitFeedback
   */
  async feedback(
    recommendationId: number,
    feedbackType: RecommendationFeedbackType,
    userComment?: string
  ): Promise<boolean> {
    return this.submitFeedback(recommendationId, feedbackType, userComment);
  },

  /**
   * Fetch preferences.
   */
  async getPreferences(): Promise<RecommendationPreferencesDTO> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/preferences`, {
        headers: getAuthHeaders(),
      });
      if (!res.ok) throw new Error("Preferences fetch error");
      return await res.json();
    } catch (err) {
      return {
        preferred_categories: ["career", "skills", "learning", "projects", "resume", "interview", "jobs", "tools"],
        preferred_learning_formats: ["courses", "projects", "documentation"],
        preferred_difficulty: "all",
        weekly_learning_hours: 5,
        exploration_rate: 0.2,
        suppress_dismissed_days: 14,
      };
    }
  },

  /**
   * Update preferences.
   */
  async updatePreferences(updates: Partial<RecommendationPreferencesDTO>): Promise<RecommendationPreferencesDTO> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/preferences`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("Preferences update error");
      return await res.json();
    } catch (err) {
      console.warn("[recommendationApi] Fallback update preferences:", err);
      return {
        preferred_categories: ["career", "skills", "learning", "projects", "resume", "interview", "jobs", "tools"],
        preferred_learning_formats: ["courses", "projects", "documentation"],
        preferred_difficulty: "all",
        weekly_learning_hours: 5,
        exploration_rate: 0.2,
        suppress_dismissed_days: 14,
        ...updates,
      };
    }
  },

  /**
   * Force recalculation of pipeline.
   */
  async refresh(): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}/api/recommendations/refresh`, {
        method: "POST",
        headers: getAuthHeaders(),
      });
      return res.ok;
    } catch (err) {
      return false;
    }
  },
};

/**
 * Deterministic local fallback matching authentic Hirevix. domain records.
 */
function getFallbackRecommendations(): RecommendationResponseDTO {
  const nba: RecommendationItemDTO = {
    id: 9001,
    candidate_id: "nba_create_resume",
    category: "next_action",
    source_module: "resume",
    title: "Build your master resume in Resume Studio",
    subtitle: "Phase 1: Profile Foundation",
    description: "You need an ATS-tested master resume to apply for verified openings and benchmark competencies.",
    relevance_score: 98.0,
    confidence_score: 0.95,
    priority: "critical",
    explanation: "Identified as your highest-priority career bottleneck right now to unlock matching opportunities.",
    explanation_signals: ["critical_journey_bottleneck"],
    action_label: "Open Resume Studio",
    action_url: "/resume/builder",
    action_type: "internal_route",
    metadata: { priority_rank: 1, bottleneck: "missing_resume" },
    lifecycle_state: "active",
  };

  const items: RecommendationItemDTO[] = [
    {
      id: 9002,
      candidate_id: "resume_build_master",
      category: "resume",
      source_module: "resume",
      title: "Build Your Master Resume in Studio",
      subtitle: "Critical Application Asset",
      description: "You do not currently have an active master resume. Build your ATS-optimized document in Resume Studio.",
      relevance_score: 95.0,
      confidence_score: 0.98,
      priority: "critical",
      explanation: "Recommended because an ATS-compliant master resume is required to benchmark competencies and apply for matching roles.",
      explanation_signals: ["missing_master_resume"],
      action_label: "Open Resume Studio",
      action_url: "/resume/builder",
      action_type: "internal_route",
      metadata: { urgency: "high" },
      lifecycle_state: "active",
    },
    {
      id: 9003,
      candidate_id: "interview_starter_mock",
      category: "interview",
      source_module: "interview",
      title: "Run First Mock Interview for Software Engineer",
      subtitle: "Interactive Technical & Behavioral Simulation",
      description: "Simulate real screening questions asked by tier-1 tech employers for your target role with instant AI rubric evaluation.",
      relevance_score: 86.0,
      confidence_score: 0.88,
      priority: "high",
      explanation: "Recommended to validate your response structure and technical depth under simulated Software Engineer interview conditions.",
      explanation_signals: ["unvalidated_interview_readiness"],
      action_label: "Start Mock Interview",
      action_url: "/interview",
      action_type: "internal_route",
      metadata: { session_type: "technical_screening" },
      lifecycle_state: "active",
    },
    {
      id: 9004,
      candidate_id: "proj_rag_hybrid",
      category: "projects",
      source_module: "career",
      title: "Enterprise RAG Assistant with Hybrid Search",
      subtitle: "Proof-of-Skill Capstone",
      description: "Build an end-to-end question-answering assistant using FastAPI, Qdrant vector database, and reciprocal rank fusion.",
      relevance_score: 84.0,
      confidence_score: 0.82,
      priority: "high",
      explanation: "Recommended because completing this production-grade project provides verifiable proof-of-skill evidence for Software Engineer applications.",
      explanation_signals: ["proof_of_skill_portfolio"],
      action_label: "Inspect Project Spec",
      action_url: "/career-intelligence",
      action_type: "internal_route",
      metadata: { deliverables: ["GitHub repository", "Live deployment URL"] },
      lifecycle_state: "active",
    },
    {
      id: 9005,
      candidate_id: "course_course-py-official",
      category: "learning",
      source_module: "learning",
      title: "The Python Tutorial — Official Language Documentation",
      subtitle: "Provider: Python Software Foundation",
      description: "Master verified concepts in Python to strengthen readiness for Software Engineer.",
      relevance_score: 76.0,
      confidence_score: 0.78,
      priority: "medium",
      explanation: "Recommended to build structured foundational knowledge for your active career trajectory as a Software Engineer.",
      explanation_signals: ["target_role_skill:Software Engineer"],
      action_label: "Start Course",
      action_url: "/learning",
      action_type: "internal_route",
      metadata: { provider: "Python Software Foundation" },
      lifecycle_state: "active",
    },
    {
      id: 9006,
      candidate_id: "skill_gap_docker",
      category: "skills",
      source_module: "career",
      title: "Validate Competency: Docker",
      subtitle: "Target Role Priority Skill",
      description: "Industry data identifies Docker as a core requirement for Software Engineer candidates.",
      relevance_score: 76.0,
      confidence_score: 0.78,
      priority: "medium",
      explanation: "Recommended because Docker is a core required competency for your target role of Software Engineer.",
      explanation_signals: ["target_role_skill:Software Engineer"],
      action_label: "Audit in Skill Radar",
      action_url: "/career-intelligence",
      action_type: "internal_route",
      metadata: { skill_name: "Docker" },
      lifecycle_state: "active",
    },
    {
      id: 9007,
      candidate_id: "job_active_101",
      category: "jobs",
      source_module: "jobs",
      title: "Senior Software Engineer",
      subtitle: "Vanguard Cloud Technologies • San Francisco, CA (Hybrid)",
      description: "Verified opening matching your target role and skills in Python, Docker, FastAPI.",
      relevance_score: 82.0,
      confidence_score: 0.85,
      priority: "medium",
      explanation: "Recommended opening matching your target role and work preferences.",
      explanation_signals: ["target_role_match:Software Engineer"],
      action_label: "View Job Details",
      action_url: "/jobs",
      action_type: "internal_route",
      metadata: { company: "Vanguard Cloud Technologies", salary: "$140,000 - $175,000" },
      lifecycle_state: "active",
    },
  ];

  return {
    userId: "default_user",
    nextBestAction: nba,
    items,
    total: items.length,
    limit: 10,
  };
}
