/**
 * Hirevix. Job Tailoring Client Service
 * Calls /api/v1/tailor and /api/v1/tailor/session for truth-preserved resume optimization,
 * structured requirement extraction, transparent rubric scoring, and version preservation.
 */

import { useAuthStore } from "@/src/store/useAuthStore";

export interface BulletProvenance {
  original: string;
  tailored: string;
  reason: string;
  impact?: string;
}

export interface RequirementMatchItem {
  requirement: string;
  importance: "required" | "preferred";
  match_status: "supported" | "partially_supported" | "missing" | "uncertain";
  supporting_evidence: string;
  improvement: string;
}

export interface ScoringRubricBreakdown {
  required_coverage: number;
  preferred_coverage: number;
  experience_alignment: number;
  evidence_strength: number;
  readability: number;
  overall_score: number;
  rubric_version: string;
  limitations_notice: string;
}

export interface TailorVersionStrategy {
  label: string;
  target_ats: number;
  ats_boost: string;
  color: string;
  description: string;
  tailored_summary: string;
  bullet_changes: BulletProvenance[];
  skills_injected: string[];
}

export interface TailorResponse {
  company: string;
  role: string;
  baseline_ats: number;
  found_keywords: string[];
  missing_keywords: string[];
  critical_skills: string[];
  versions: {
    safe: TailorVersionStrategy;
    balanced: TailorVersionStrategy;
    aggressive: TailorVersionStrategy;
  };
  role_alignment_notes: string;
  recommendations: string[];
  parsed_requirements?: RequirementMatchItem[];
  rubric?: ScoringRubricBreakdown;
  session_id?: number | null;
}

export interface SampleJD {
  id: string;
  company: string;
  role: string;
  jd: string;
}

export interface TailoringSessionSummary {
  id: number;
  company: string;
  role: string;
  baseline_match_score: number;
  approved_strategy: string | null;
  saved_resume_id: number | null;
  created_at: string;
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
      localStorage.getItem("hv_token");

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return headers;
}

export const tailoringService = {
  /**
   * Request multi-strategy resume tailoring for a job description
   */
  async tailorResume(params: {
    job_description: string;
    company?: string;
    role?: string;
    resume_text?: string;
    resume_data?: any;
    resume_id?: number;
    save_as_version?: boolean;
  }): Promise<TailorResponse> {
    const res = await fetch(`${API_BASE}/api/v1/tailor`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(params),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to tailor resume for this job description.");
    }

    return res.json();
  },

  /**
   * Fetch realistic curated sample job descriptions
   */
  async getSampleJDs(): Promise<SampleJD[]> {
    try {
      const res = await fetch(`${API_BASE}/api/v1/tailor/sample-jd`, {
        headers: getAuthHeaders(),
      });
      if (!res.ok) return [];
      return res.json();
    } catch {
      return [];
    }
  },

  /**
   * Persist a tailoring session and optionally save a distinct tailored resume
   * without overwriting the master resume.
   */
  async saveSession(payload: {
    company: string;
    role: string;
    job_description: string;
    resume_id?: number;
    baseline_match_score?: number;
    rubric_breakdown?: any;
    parsed_requirements?: any[];
    versions_data?: any;
    approved_strategy?: string;
    approved_content?: {
      summary?: string;
      bullets?: string[];
    };
    save_as_distinct_resume?: boolean;
  }): Promise<{ session_id: number; saved_resume_id: number | null }> {
    const res = await fetch(`${API_BASE}/api/v1/tailor/session`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to save tailoring session.");
    }

    const json = await res.json();
    return json.data;
  },

  /**
   * Lists previous tailoring sessions
   */
  async listSessions(): Promise<TailoringSessionSummary[]> {
    try {
      const res = await fetch(`${API_BASE}/api/v1/tailor/sessions`, {
        headers: getAuthHeaders(),
      });
      if (!res.ok) return [];
      const json = await res.json();
      return json.data || [];
    } catch {
      return [];
    }
  },

  /**
   * Recovers a saved tailoring session
   */
  async getSession(sessionId: number): Promise<any> {
    const res = await fetch(`${API_BASE}/api/v1/tailor/sessions/${sessionId}`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      throw new Error("Failed to load saved session.");
    }
    const json = await res.json();
    return json.data;
  },
};
