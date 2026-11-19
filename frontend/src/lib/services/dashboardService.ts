"use client";

import { auth } from "@/src/lib/firebase";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export interface UserSummary {
  id: string;
  name: string;
  email: string;
  plan: string;
  plan_badge: "Free" | "Pro" | "Enterprise";
  is_verified: boolean;
  avatar_url?: string | null;
  joined_at?: string | null;
}

export interface ProfileCompletion {
  percent: number;
  completed_fields: string[];
  missing_fields: string[];
}

export interface ModuleCareerSummary {
  target_role: string;
  readiness_score: number;
  target_salary?: string | null;
  top_gap_skills: string[];
  active_milestones: number;
  total_milestones: number;
}

export interface ModuleResumeSummary {
  total_resumes: number;
  latest_ats_score: number;
  ats_breakdown: {
    format: number;
    impact: number;
    skills: number;
  };
  target_role: string;
  last_analyzed_at?: string | null;
}

export interface ModuleInterviewSummary {
  sessions_completed: number;
  average_score: number;
  latest_readiness: number;
  weaknesses_detected: number;
  top_weaknesses: string[];
}

export interface ModuleJobsSummary {
  saved_count: number;
  applications_count: number;
  active_interviews: number;
  application_statuses: Record<string, number>;
}

export interface ModuleLearningSummary {
  active_paths_count: number;
  courses_in_progress: number;
  hours_spent: number;
  verified_skills_count: number;
}

export interface DashboardModules {
  career: ModuleCareerSummary;
  resume: ModuleResumeSummary;
  interview: ModuleInterviewSummary;
  jobs: ModuleJobsSummary;
  learning: ModuleLearningSummary;
}

export interface JourneyStage {
  stage_key: string;
  title: string;
  description: string;
  status: "completed" | "in_progress" | "recommended" | "locked";
  progress_percent: number;
  action_href: string;
  action_label: string;
}

export interface NextAction {
  id: string;
  module: "career" | "resume" | "interview" | "jobs" | "learning";
  title: string;
  description: string;
  reason: string;
  cta_label: string;
  cta_url: string;
  priority: "high" | "medium" | "low";
  badge?: string;
}

export interface TimelineEvent {
  id: string;
  module: "career" | "resume" | "interview" | "jobs" | "learning" | "auth";
  action_type: string;
  title: string;
  description: string;
  timestamp: string;
  relative_time: string;
  status?: string;
  href?: string;
}

export interface WeeklyProgressDay {
  day: string;
  date: string;
  activities_count: number;
  minutes_spent: number;
}

export interface WeeklyProgress {
  days: WeeklyProgressDay[];
  current_streak: number;
  weekly_goal_hours: number;
  weekly_hours_completed: number;
  goal_progress_percent: number;
}

export interface SavedItem {
  id: string;
  type: "job" | "course" | "resource" | "role" | "question";
  title: string;
  subtitle?: string;
  saved_at: string;
  href: string;
}

export interface UpcomingEvent {
  id: string;
  type: "interview" | "assessment" | "deadline" | "review";
  title: string;
  scheduled_at: string;
  relative_time: string;
  href: string;
}

export interface SavedAndUpcoming {
  saved_items: SavedItem[];
  upcoming_events: UpcomingEvent[];
  summary: {
    saved_jobs_count: number;
    saved_learning_count: number;
    saved_roles_count: number;
    upcoming_events_count: number;
  };
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: string;
  created_at: string;
  read: boolean;
}

export interface DashboardOverviewResponse {
  user_summary: UserSummary;
  profile_completion: ProfileCompletion;
  modules: DashboardModules;
  journey_stages: JourneyStage[];
  next_actions: NextAction[];
  timeline: TimelineEvent[];
  weekly_progress: WeeklyProgress;
  saved_and_upcoming: SavedAndUpcoming;
  notifications: {
    unread_count: number;
    latest: NotificationItem[];
  };
  server_timestamp: string;
}

/**
 * Get async authorization headers with fresh Firebase ID token.
 */
async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (typeof window !== "undefined") {
    try {
      if (auth) {
        if (typeof (auth as any).authStateReady === "function") {
          await (auth as any).authStateReady();
        }
        if (auth.currentUser) {
          const idToken = await auth.currentUser.getIdToken();
          if (idToken && typeof idToken === "string" && idToken.split(".").length === 3) {
            headers["Authorization"] = `Bearer ${idToken.trim()}`;
          }
        }
      }
    } catch (e) {
      console.warn("[dashboardService] Firebase auth token lookup fallback:", e);
    }

    if (!headers["Authorization"]) {
      const candidates = [
        localStorage.getItem("token"),
        localStorage.getItem("ciq-jwt"),
        localStorage.getItem("auth_token"),
        sessionStorage.getItem("ciq-jwt"),
      ];
      for (const raw of candidates) {
        if (!raw || typeof raw !== "string") continue;
        let clean = raw.trim();
        while (
          (clean.startsWith('"') && clean.endsWith('"')) ||
          (clean.startsWith("'") && clean.endsWith("'"))
        ) {
          clean = clean.slice(1, -1).trim();
        }
        while (clean.toLowerCase().startsWith("bearer ")) {
          clean = clean.slice(7).trim();
        }
        if (
          clean.toLowerCase() === "null" ||
          clean.toLowerCase() === "undefined" ||
          clean.toLowerCase() === "mock-admin-token" ||
          clean.length < 15
        ) {
          continue;
        }
        if (clean.split(".").length === 3) {
          headers["Authorization"] = `Bearer ${clean}`;
          break;
        }
      }
    }
  }

  return headers;
}

export const dashboardService = {
  /**
   * Fetch complete unified dashboard overview for the authenticated user.
   */
  async getOverview(): Promise<DashboardOverviewResponse> {
    const headers = await getAuthHeaders();
    const res = await fetch(`${BACKEND_URL}/api/v1/dashboard/overview`, {
      method: "GET",
      headers,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      if (res.status === 401) {
        throw new Error(err.detail || "Authentication required. Please sign in.");
      }
      throw new Error(err.detail || "Failed to load dashboard overview.");
    }

    return res.json();
  },

  /**
   * Fetch paginated chronological user activity timeline.
   */
  async getActivityTimeline(limit: number = 20): Promise<{ timeline: TimelineEvent[]; total_events: number }> {
    const headers = await getAuthHeaders();
    const res = await fetch(`${BACKEND_URL}/api/v1/dashboard/activity?limit=${limit}`, {
      method: "GET",
      headers,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to load activity timeline.");
    }

    return res.json();
  },

  /**
   * Fetch organized saved items (jobs, courses, resources, roles, questions).
   */
  async getSavedItems(): Promise<SavedAndUpcoming> {
    const headers = await getAuthHeaders();
    const res = await fetch(`${BACKEND_URL}/api/v1/dashboard/saved-items`, {
      method: "GET",
      headers,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to load saved items.");
    }

    return res.json();
  },
};
