/**
 * Hirevix. LinkedIn Optimizer Service
 * Client-side API wrapper for LinkedIn section optimization.
 */

import { useAuthStore } from "@/src/store/useAuthStore";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "" : "http://localhost:8000");

export type LinkedInSection = "headline" | "about" | "experience" | "skills" | "featured" | "seo";

export interface LinkedInOptimizeRequest {
  section: LinkedInSection;
  current_content?: string;
  target_role?: string;
  target_industry?: string;
  resume_data?: Record<string, unknown>;
}

export interface LinkedInOptimizeResponse {
  section: string;
  score_before: number;
  score_after: number;
  optimized_content: string;
  rationale: string;
  keywords_added: string[];
  estimated_search_boost: string;
}

export interface SectionScore {
  section: string;
  score: number;
  label: string;
  issues: string[];
}

export interface LinkedInProfileScoreResponse {
  overall_score: number;
  sections: SectionScore[];
  top_missing_keywords: string[];
  profile_strength: string;
}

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

export const linkedInService = {
  async optimizeSection(
    payload: LinkedInOptimizeRequest
  ): Promise<LinkedInOptimizeResponse> {
    const headers = getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/v1/linkedin/optimize`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error((err as { detail?: string }).detail || `LinkedIn optimize failed: ${res.status}`);
    }
    return res.json();
  },

  async getProfileScore(
    sections: Partial<Record<LinkedInSection, string>>,
    resume_data?: Record<string, unknown>
  ): Promise<LinkedInProfileScoreResponse> {
    const headers = getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/v1/linkedin/profile-score`, {
      method: "POST",
      headers,
      body: JSON.stringify({ sections, resume_data }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error((err as { detail?: string }).detail || `Profile score failed: ${res.status}`);
    }
    return res.json();
  },

  async getKeywords(role?: string): Promise<{ keywords: string[]; role: string; count: number }> {
    const headers = getAuthHeaders();
    const url = role
      ? `${API_BASE}/api/v1/linkedin/keywords?role=${encodeURIComponent(role)}`
      : `${API_BASE}/api/v1/linkedin/keywords`;
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error("Failed to fetch keywords");
    return res.json();
  },
};
