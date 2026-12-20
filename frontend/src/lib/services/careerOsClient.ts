"use client";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "/api" : "http://127.0.0.1:8000");

function buildUrl(path: string): string {
  const base = API_BASE.replace(/\/+$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (base.endsWith("/api") && clean.startsWith("/api/")) {
    return `${base}${clean.slice(4)}`;
  }
  return `${base}${clean}`;
}

export async function getCareerOSAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (typeof window === "undefined") return headers;
  try {
    const { auth } = await import("@/src/lib/firebase");
    const firebaseToken = await auth?.currentUser?.getIdToken();
    const jwt = localStorage.getItem("ciq-jwt") || localStorage.getItem("hirevix_auth_token");
    const token = firebaseToken || jwt;
    if (token) headers.Authorization = `Bearer ${token}`;
  } catch {
    // Guest / unauthenticated
  }
  return headers;
}

export interface CareerOSSkillItem {
  skill_name: string;
  category: string;
  provenance: "verified_activity" | "user_confirmed" | "resume_extracted";
  proficiency_level: string;
  evidence_sources: string[];
  interview_signal: "strong" | "needs_practice" | "untested";
  related_projects: string[];
  updated_at: string | null;
}

export interface CareerOSReadinessDimension {
  id: string;
  label: string;
  score: number;
  weight: number;
  basis: string;
}

export interface CareerOSGoalMilestone {
  id: string;
  title: string;
  completed: boolean;
  due_date?: string | null;
}

export interface CareerOSGoal {
  id: number;
  title: string;
  description: string;
  goal_type: string;
  target_role: string;
  target_date: string | null;
  status: string;
  progress_percent: number;
  milestones: CareerOSGoalMilestone[];
  required_skills: string[];
  created_at: string | null;
  updated_at: string | null;
}

export interface CareerOSActivityItem {
  id: number;
  event_type: string;
  source_page: string;
  entity_type: string | null;
  entity_id: string | null;
  title: string;
  summary: string | null;
  metadata: Record<string, unknown>;
  created_at: string | null;
}

export interface CareerOSJobAlertPreference {
  enabled: boolean;
  target_role: string;
  keywords: string[];
  locations: string[];
  work_modes: string[];
  employment_types: string[];
  frequency: "daily" | "weekly";
  updated_at: string | null;
}

export interface CareerOSLearningState {
  active_path_id: string;
  status: "active" | "paused" | "completed";
  enrolled_path_ids: string[];
  enrolled_course_ids: string[];
  completed_module_ids: string[];
  completed_lesson_ids: string[];
  completed_project_ids: string[];
  saved_resource_ids: string[];
  custom_goals: Array<{ id: string; title: string; skill?: string; target_date?: string; completed: boolean }>;
  weekly_hours_target: number;
  logged_hours: number;
  updated_at: string | null;
}

export interface CareerOSContext {
  user_id: number;
  is_cold_start: boolean;
  identity: {
    full_name: string;
    email: string;
    city: string;
    country: string;
    headline: string;
    professional_summary: string;
    education_status: string;
    experience_level: string;
    target_role: string;
    canonical_role: string;
    profile_completion: number;
  };
  preferences: {
    preferred_roles: string[];
    preferred_locations: string[];
    preferred_industries: string[];
    employment_types: string[];
    work_modes: string[];
    salary_expectation: Record<string, unknown> | null;
    career_timeline: string | null;
  };
  resume: {
    has_resume: boolean;
    resume_count: number;
    active_resume_id: number | null;
    active_resume_title: string | null;
    ats_score: number | null;
    missing_keywords: string[];
    updated_at: string | null;
  };
  education_count: number;
  experience_count: number;
  project_count: number;
  certification_count: number;
  skills_intelligence: CareerOSSkillItem[];
  readiness: {
    composite_score: number;
    dimensions: CareerOSReadinessDimension[];
    formula_note: string;
  };
  gap_analysis: {
    target_role: string;
    role_framework_matched: boolean;
    required_skills: string[];
    strong_verified_skills: string[];
    resume_only_unverified: string[];
    missing_skills: string[];
    interview_weak_topics: string[];
    experience_gap: string | null;
    project_gap: string | null;
    certification_gap: string | null;
    recommended_projects: string[];
    recommended_certifications: string[];
  };
  goals: CareerOSGoal[];
  jobs_summary: {
    saved_count: number;
    applied_count: number;
    pipeline_counts: Record<string, number>;
    recent_saved: Array<{
      id: string;
      db_id: number;
      role: string;
      company: string;
      location: string | null;
      status: string;
      match_score: number | null;
      job_url: string | null;
    }>;
    alerts: CareerOSJobAlertPreference;
  };
  interview_summary: {
    total_sessions: number;
    completed_sessions: number;
    average_score: number;
    recommended_difficulty: "easy" | "medium" | "hard";
    weak_topics: string[];
    strong_topics: string[];
    recent_sessions: Array<{
      id: string;
      mode: string;
      target_role: string | null;
      target_company: string | null;
      difficulty: string;
      status: string;
      overall_score: number;
      weak_topics: string[];
      started_at: string | null;
    }>;
  };
  learning_summary: CareerOSLearningState;
  cross_page_loop: {
    jobs_query: string;
    recommended_learning_path_id: string;
    priority_learning_skills: string[];
    interview_focus_topics: string[];
    next_actions: Array<{
      id: string;
      priority: string;
      title: string;
      reason: string;
      module: string;
      href: string;
      cta: string;
    }>;
  };
  recent_activities: CareerOSActivityItem[];
}

export const careerOsClient = {
  async fetchContext(): Promise<{ authenticated: boolean; data: CareerOSContext | null }> {
    try {
      const headers = await getCareerOSAuthHeaders();
      if (!headers.Authorization) {
        return { authenticated: false, data: null };
      }
      const res = await fetch(buildUrl("/api/v1/career-os/context"), { headers });
      if (res.status === 401) return { authenticated: false, data: null };
      if (!res.ok) return { authenticated: true, data: null };
      const json = await res.json();
      return { authenticated: true, data: json?.data || null };
    } catch {
      return { authenticated: false, data: null };
    }
  },

  async recordActivity(payload: {
    event_type: string;
    source_page: "career" | "jobs" | "interview" | "learning" | "resume";
    title: string;
    summary?: string;
    entity_type?: string;
    entity_id?: string;
    metadata?: Record<string, unknown>;
  }): Promise<boolean> {
    try {
      const headers = await getCareerOSAuthHeaders();
      if (!headers.Authorization) return false;
      const res = await fetch(buildUrl("/api/v1/career-os/activity"), {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async listActivities(params?: {
    source_page?: string;
    event_type?: string;
    limit?: number;
  }): Promise<CareerOSActivityItem[]> {
    try {
      const headers = await getCareerOSAuthHeaders();
      if (!headers.Authorization) return [];
      const qs = new URLSearchParams();
      if (params?.source_page && params.source_page !== "all") qs.set("source_page", params.source_page);
      if (params?.event_type && params.event_type !== "all") qs.set("event_type", params.event_type);
      if (params?.limit) qs.set("limit", String(params.limit));
      const res = await fetch(buildUrl(`/api/v1/career-os/activity?${qs.toString()}`), { headers });
      if (!res.ok) return [];
      const json = await res.json();
      return Array.isArray(json?.items) ? json.items : [];
    } catch {
      return [];
    }
  },

  async createGoal(payload: {
    title: string;
    description?: string;
    goal_type?: string;
    target_role?: string;
    target_date?: string;
    is_primary?: boolean;
    milestones?: Array<{ id?: string; title: string; completed?: boolean; due_date?: string }>;
  }): Promise<CareerOSGoal | null> {
    const headers = await getCareerOSAuthHeaders();
    const res = await fetch(buildUrl("/api/v1/career-os/goals"), {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to save career goal");
    const json = await res.json();
    return json?.goal || null;
  },

  async updateGoal(
    goalId: number,
    payload: Partial<{
      title: string;
      description: string;
      target_role: string;
      target_date: string | null;
      status: string;
      milestones: CareerOSGoalMilestone[];
    }>
  ): Promise<CareerOSGoal | null> {
    const headers = await getCareerOSAuthHeaders();
    const res = await fetch(buildUrl(`/api/v1/career-os/goals/${goalId}`), {
      method: "PATCH",
      headers,
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to update career goal");
    const json = await res.json();
    return json?.goal || null;
  },

  async deleteGoal(goalId: number): Promise<boolean> {
    const headers = await getCareerOSAuthHeaders();
    const res = await fetch(buildUrl(`/api/v1/career-os/goals/${goalId}`), {
      method: "DELETE",
      headers,
    });
    return res.ok;
  },

  async confirmSkill(payload: {
    skill_name: string;
    category?: string;
    proficiency_level?: string;
    years_of_experience?: number;
  }): Promise<boolean> {
    const headers = await getCareerOSAuthHeaders();
    const res = await fetch(buildUrl("/api/v1/career-os/skills/confirm"), {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    return res.ok;
  },

  async askAssistant(
    question: string,
    target_role?: string
  ): Promise<{
    success: boolean;
    source: string;
    provider?: string | null;
    answer: string;
    evidence_citations: string[];
    recommended_next_steps: Array<{ title: string; module: string; href: string }>;
  } | null> {
    const headers = await getCareerOSAuthHeaders();
    if (!headers.Authorization) return null;
    const res = await fetch(buildUrl("/api/v1/career-os/assistant"), {
      method: "POST",
      headers,
      body: JSON.stringify({ question, target_role }),
    });
    if (!res.ok) return null;
    return await res.json();
  },

  async updateLearningState(payload: Partial<CareerOSLearningState>): Promise<CareerOSLearningState | null> {
    try {
      const headers = await getCareerOSAuthHeaders();
      if (!headers.Authorization) return null;
      const res = await fetch(buildUrl("/api/v1/career-os/learning-state"), {
        method: "PUT",
        headers,
        body: JSON.stringify(payload),
      });
      if (!res.ok) return null;
      const json = await res.json();
      return json?.state || null;
    } catch {
      return null;
    }
  },

  async updateJobAlerts(payload: Partial<CareerOSJobAlertPreference>): Promise<CareerOSJobAlertPreference | null> {
    const headers = await getCareerOSAuthHeaders();
    const res = await fetch(buildUrl("/api/v1/career-os/job-alerts"), {
      method: "PUT",
      headers,
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to save job alerts");
    const json = await res.json();
    return json?.alerts || null;
  },
};
