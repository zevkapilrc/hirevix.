/**
 * Hirevix. Job Applications Service - Client API Layer
 * Connects frontend to /api/v1/applications with JWT authentication.
 */

import { useAuthStore } from "@/src/store/useAuthStore";

export interface JobApplicationItem {
  id: number;
  user_id: number;
  job_id?: string | null;
  company: string;
  role: string;
  job_url?: string | null;
  source?: string | null;
  status: string; // Saved, Applied, Assessment, Interview, Offer, Rejected, Withdrawn
  date_found?: string | null;
  date_applied?: string | null;
  location?: string | null;
  salary?: string | null;
  match_score?: number | null;
  resume_version_id?: number | null;
  resume_version_name?: string | null;
  cover_letter_text?: string | null;
  interview_session_id?: number | null;
  job_description?: string | null;
  notes?: string | null;
  next_action?: string | null;
  deadline?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface ApplicationCreateParams {
  company: string;
  role: string;
  status?: string;
  job_id?: string;
  job_url?: string;
  source?: string;
  location?: string;
  salary?: string;
  match_score?: number;
  resume_version_id?: number;
  resume_version_name?: string;
  cover_letter_text?: string;
  job_description?: string;
  notes?: string;
  next_action?: string;
  deadline?: string;
  date_applied?: string;
}

export interface ApplicationUpdateParams {
  company?: string;
  role?: string;
  status?: string;
  job_url?: string;
  source?: string;
  location?: string;
  salary?: string;
  match_score?: number;
  resume_version_id?: number;
  resume_version_name?: string;
  cover_letter_text?: string;
  interview_session_id?: number;
  job_description?: string;
  notes?: string;
  next_action?: string;
  deadline?: string;
  date_applied?: string;
}

export interface ApplicationAnalytics {
  total_applications: number;
  active_pipeline: number;
  stage_breakdown: Record<string, number>;
  interview_rate_percent: number;
  offer_rate_percent: number;
  upcoming_deadlines_count: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "" : "http://localhost:8000");

function getAuthHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (typeof window !== "undefined") {
    const token =
      useAuthStore.getState().token ||
      localStorage.getItem("ciq-jwt") ||
      localStorage.getItem("token") ||
      localStorage.getItem("auth_token") ||
      localStorage.getItem("hv_token") ||
      sessionStorage.getItem("ciq-jwt");

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return headers;
}

export const applicationsService = {
  /**
   * Fetch all job applications for authenticated user
   */
  async listApplications(params?: { status?: string; search?: string }): Promise<JobApplicationItem[]> {
    const url = new URL(`${API_BASE}/api/v1/applications`, typeof window !== "undefined" ? window.location.origin : "http://localhost:8000");
    if (params?.status) url.searchParams.set("status", params.status);
    if (params?.search) url.searchParams.set("search", params.search);

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("UNAUTHORIZED");
      }
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to fetch applications");
    }

    return res.json();
  },

  /**
   * Get overall pipeline analytics
   */
  async getAnalytics(): Promise<ApplicationAnalytics> {
    const res = await fetch(`${API_BASE}/api/v1/applications/analytics/summary`, {
      method: "GET",
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("UNAUTHORIZED");
      }
      throw new Error("Failed to load application analytics");
    }

    return res.json();
  },

  /**
   * Create a new job application
   */
  async createApplication(data: ApplicationCreateParams): Promise<JobApplicationItem> {
    const res = await fetch(`${API_BASE}/api/v1/applications`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to create application");
    }

    return res.json();
  },

  /**
   * Update application fields (stage, notes, etc.)
   */
  async updateApplication(id: number, data: ApplicationUpdateParams): Promise<JobApplicationItem> {
    const res = await fetch(`${API_BASE}/api/v1/applications/${id}`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to update application");
    }

    return res.json();
  },

  /**
   * Delete an application
   */
  async deleteApplication(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/api/v1/applications/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to delete application");
    }
  },
};
