/**
 * Hirevix. Career Intelligence Client Service
 * Interacts with:
 * 1. Career Digital Twin (/api/career-intelligence/twin)
 * 2. Proof-of-Skill Passport (/api/career-intelligence/passport)
 * 3. Adaptive Career Missions (/api/career-intelligence/missions)
 */

import { useAuthStore } from "@/src/store/useAuthStore";

export interface CompetencyEvaluation {
  name: string;
  category: string;
  weight: number;
  required_level: number;
  estimated_level: number;
  confidence: number;
  confidence_label: string;
  gap: number;
  status: "Strong" | "Developing" | "Critical Gap";
  evidence_count: number;
  evidence_ids?: number[];
}

export interface PriorityGap {
  competency: string;
  gap_points: number;
  required_level: number;
  estimated_level: number;
  recommended_action: string;
}

export interface NextBestAction {
  title: string;
  reason: string;
  destination: string;
  estimated_hours: number;
  action_type: string;
  id?: number;
}

export interface TargetRoleSummary {
  id: number;
  target_role: string;
  is_primary: boolean;
  readiness_score: number;
  last_calculated: string | null;
}

export interface CareerTwinData {
  target_role: string;
  is_primary: boolean;
  overall_readiness: number;
  has_enough_evidence: boolean;
  status_label: string;
  rubric_version: string;
  rubric_explanation: string;
  competency_breakdown: CompetencyEvaluation[];
  priority_gaps: PriorityGap[];
  next_best_action: NextBestAction | null;
  evidence_count: number;
  completed_missions_count: number;
  active_missions_count: number;
  all_targets: TargetRoleSummary[];
  last_calculated_at: string | null;
}

export interface PassportConfig {
  share_slug: string;
  is_public: boolean;
  display_name: string;
  headline: string;
  bio: string;
  target_role: string;
  visible_sections: Record<string, boolean>;
  custom_links: Array<{ title: string; url: string }>;
  updated_at: string | null;
}

export interface PassportEvidenceItem {
  id: number;
  skill_name: string;
  evidence_type: string;
  title: string;
  description: string | null;
  url: string | null;
  trust_level: "self_reported" | "evidence_attached" | "assessment_completed" | "externally_verified";
  verification_source: string | null;
  is_public: boolean;
  created_at: string;
}

export interface CareerMissionItem {
  id: number;
  target_role: string;
  competency: string;
  title: string;
  description: string;
  reason: string;
  gap_type: string;
  priority: "high" | "medium" | "low";
  estimated_hours: number;
  status: "recommended" | "planned" | "in_progress" | "blocked" | "completed" | "skipped";
  completion_criteria: string;
  completion_type: string;
  internal_route: string | null;
  linked_resource_url: string | null;
  user_notes: string | null;
  created_at: string | null;
  completed_at: string | null;
}

export interface PublicPassportData {
  display_name: string;
  headline: string;
  bio: string;
  target_role: string;
  custom_links: Array<{ title: string; url: string }>;
  verified_skills: string[];
  evidence_by_skill: Record<string, Array<{
    title: string;
    evidence_type: string;
    description: string | null;
    url: string | null;
    trust_level: string;
    verification_source: string | null;
    created_at: string | null;
  }>>;
  total_evidence_count: number;
  updated_at: string;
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

function hasClientAuth(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(
    useAuthStore.getState().token ||
      localStorage.getItem("ciq-jwt") ||
      localStorage.getItem("token") ||
      localStorage.getItem("auth_token") ||
      localStorage.getItem("hv_token")
  );
}

export const careerIntelligenceService = {
  // ── 1. Career Digital Twin ────────────────────────────────────────────────
  async getTwin(targetRole?: string): Promise<CareerTwinData> {
    if (!hasClientAuth()) {
      throw new Error("Guest session");
    }
    const query = targetRole ? `?target_role=${encodeURIComponent(targetRole)}` : "";
    const res = await fetch(`${API_BASE}/api/career-intelligence/twin${query}`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to retrieve Career Digital Twin.");
    }
    const json = await res.json();
    return json.data;
  },

  async setTwinTargetRole(targetRole: string, setPrimary = true): Promise<CareerTwinData> {
    const res = await fetch(`${API_BASE}/api/career-intelligence/twin/target-role`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ target_role: targetRole, set_primary: setPrimary }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to set target role.");
    }
    const json = await res.json();
    return json.data;
  },

  // ── 2. Proof-of-Skill Passport ────────────────────────────────────────────
  async getPassport(): Promise<{ config: PassportConfig; evidence: PassportEvidenceItem[]; total_evidence: number }> {
    if (!hasClientAuth()) {
      throw new Error("Guest session");
    }
    const res = await fetch(`${API_BASE}/api/career-intelligence/passport`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to retrieve Skill Passport.");
    }
    const json = await res.json();
    return json.data;
  },

  async updatePassportConfig(config: Partial<PassportConfig>): Promise<void> {
    const res = await fetch(`${API_BASE}/api/career-intelligence/passport/config`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(config),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to update passport configuration.");
    }
  },

  async regeneratePassportSlug(): Promise<string> {
    const res = await fetch(`${API_BASE}/api/career-intelligence/passport/regenerate-slug`, {
      method: "POST",
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to regenerate share slug.");
    }
    const json = await res.json();
    return json.share_slug;
  },

  async addEvidence(payload: {
    skill_name: string;
    title: string;
    evidence_type?: string;
    description?: string;
    url?: string;
    trust_level?: string;
    is_public?: boolean;
  }): Promise<PassportEvidenceItem> {
    const res = await fetch(`${API_BASE}/api/career-intelligence/passport/evidence`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to add evidence.");
    }
    const json = await res.json();
    return json.data;
  },

  async deleteEvidence(evidenceId: number): Promise<void> {
    const res = await fetch(`${API_BASE}/api/career-intelligence/passport/evidence/${evidenceId}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to delete evidence.");
    }
  },

  async getPublicPassport(slug: string): Promise<PublicPassportData> {
    const res = await fetch(`${API_BASE}/api/career-intelligence/passport/public/${encodeURIComponent(slug)}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "This Proof-of-Skill Passport is private or does not exist.");
    }
    const json = await res.json();
    return json.data;
  },

  // ── 3. Adaptive Career Missions ───────────────────────────────────────────
  async getMissions(targetRole?: string): Promise<CareerMissionItem[]> {
    if (!hasClientAuth()) {
      throw new Error("Guest session");
    }
    const query = targetRole ? `?target_role=${encodeURIComponent(targetRole)}` : "";
    const res = await fetch(`${API_BASE}/api/career-intelligence/missions${query}`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to retrieve missions.");
    }
    const json = await res.json();
    return json.data;
  },

  async updateMissionStatus(params: {
    missionId: number;
    status: string;
    user_notes?: string;
    proof_url?: string;
  }): Promise<void> {
    const res = await fetch(`${API_BASE}/api/career-intelligence/missions/${params.missionId}/status`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        status: params.status,
        user_notes: params.user_notes,
        proof_url: params.proof_url,
      }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to update mission status.");
    }
  },

  async createCustomMission(payload: {
    title: string;
    competency: string;
    target_role?: string;
    description?: string;
    estimated_hours?: number;
    completion_criteria?: string;
  }): Promise<CareerMissionItem> {
    const res = await fetch(`${API_BASE}/api/career-intelligence/missions/create`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to create mission.");
    }
    const json = await res.json();
    return json.data;
  },
};
