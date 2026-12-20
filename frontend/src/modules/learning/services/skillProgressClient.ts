"use client";

import { getCareerOSAuthHeaders } from "@/src/lib/services/careerOsClient";

export type SkillProgressStatus = "not_started" | "in_progress" | "completed";

export interface SkillProgressRecord {
  slug: string;
  skill_name: string;
  status: SkillProgressStatus;
  progress_percent: number;
  completed_at: string | null;
  notes?: string | null;
  created_at: string | null;
  updated_at: string | null;
}

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://127.0.0.1:8000"
).replace(/\/$/, "");

export const skillProgressClient = {
  async list(): Promise<{
    authenticated: boolean;
    items: SkillProgressRecord[];
    error?: string;
  }> {
    try {
      const headers = await getCareerOSAuthHeaders();
      if (!headers.Authorization) {
        return { authenticated: false, items: [] };
      }
      const res = await fetch(`${API_BASE}/api/v1/learning/skills/progress`, {
        method: "GET",
        headers,
        cache: "no-store",
      });
      if (res.status === 401) {
        return { authenticated: false, items: [] };
      }
      if (!res.ok) {
        return {
          authenticated: true,
          items: [],
          error: `Could not load skill progress (HTTP ${res.status}).`,
        };
      }
      const data = await res.json();
      return {
        authenticated: true,
        items: Array.isArray(data?.items) ? data.items : [],
      };
    } catch {
      return {
        authenticated: false,
        items: [],
        error: "Unable to reach the learning progress service right now.",
      };
    }
  },

  async upsert(
    slug: string,
    status: SkillProgressStatus,
    skillName?: string
  ): Promise<{
    ok: boolean;
    unauthorized?: boolean;
    item?: SkillProgressRecord;
    error?: string;
  }> {
    try {
      const headers = await getCareerOSAuthHeaders();
      if (!headers.Authorization) {
        return {
          ok: false,
          unauthorized: true,
          error: "Please sign in to save your skill progress.",
        };
      }
      const res = await fetch(
        `${API_BASE}/api/v1/learning/skills/${encodeURIComponent(slug)}/progress`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({ status, skill_name: skillName }),
        }
      );
      if (res.status === 401) {
        return {
          ok: false,
          unauthorized: true,
          error: "Please sign in to save your skill progress.",
        };
      }
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        return {
          ok: false,
          error: body?.detail || `Failed to save progress (HTTP ${res.status}).`,
        };
      }
      const data = await res.json();
      return { ok: true, item: data.item };
    } catch {
      return {
        ok: false,
        error: "Network error while saving progress. Please try again.",
      };
    }
  },

  async remove(slug: string): Promise<{
    ok: boolean;
    unauthorized?: boolean;
    error?: string;
  }> {
    try {
      const headers = await getCareerOSAuthHeaders();
      if (!headers.Authorization) {
        return {
          ok: false,
          unauthorized: true,
          error: "Please sign in to manage your learning list.",
        };
      }
      const res = await fetch(
        `${API_BASE}/api/v1/learning/skills/${encodeURIComponent(slug)}/progress`,
        {
          method: "DELETE",
          headers,
        }
      );
      if (res.status === 401) {
        return {
          ok: false,
          unauthorized: true,
          error: "Please sign in to manage your learning list.",
        };
      }
      if (!res.ok) {
        return {
          ok: false,
          error: `Failed to remove skill (HTTP ${res.status}).`,
        };
      }
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: "Network error while removing skill. Please try again.",
      };
    }
  },
};
