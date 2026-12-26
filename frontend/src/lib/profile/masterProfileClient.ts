"use client";

import { auth } from "@/src/lib/firebase";

export const MASTER_PROFILE_API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://127.0.0.1:8000");

export interface FieldProvenanceMeta {
  source: "manual" | "onboarding" | "builder" | "upload" | string;
  updated_at?: string | null;
  priority?: number;
}

export interface ProfileLanguageRecord {
  language: string;
  proficiency: string;
  source?: string;
  updated_at?: string | null;
}

export interface ProfileAchievementRecord {
  title: string;
  description?: string;
  date?: string;
  source?: string;
  updated_at?: string | null;
}

export interface ProfileMergeConflict {
  field: string;
  label: string;
  existing_value: string;
  existing_source: string;
  existing_updated_at?: string | null;
  incoming_value: string;
  incoming_source: string;
  recommended: "keep_existing" | "use_incoming";
}

export interface ProfileMergePreview {
  blocked_by_tailored_guard: boolean;
  reason?: string;
  source: string;
  auto_fill_fields: Array<{ field: string; label: string; value: string; source: string }>;
  conflicts: ProfileMergeConflict[];
  new_items: {
    education: Array<Record<string, any>>;
    experience: Array<Record<string, any>>;
    projects: Array<Record<string, any>>;
    skills: Array<Record<string, any>>;
    certifications: Array<Record<string, any>>;
    languages: Array<Record<string, any>>;
    achievements: Array<Record<string, any>>;
  };
  skipped_duplicates: number;
}

export interface MasterPersonalProfile {
  user_id: number;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  profile_photo_url: string;
  linkedin_url: string;
  github_url: string;
  portfolio_url: string;
  website_url: string;
  headline: string;
  professional_summary: string;
  education_status: string;
  experience_level: string;
  primary_career_goal: string;
  career_readiness_level: string;
  languages?: ProfileLanguageRecord[];
  achievements?: ProfileAchievementRecord[];
  field_metadata?: Record<string, FieldProvenanceMeta>;
  version: number;
  updated_at?: string | null;
}

export interface MasterEducationRecord {
  id: number;
  institution: string;
  degree: string;
  specialization?: string | null;
  education_level?: string | null;
  start_year?: string | null;
  graduation_year?: string | null;
  academic_status?: string | null;
  grade?: string | null;
  source?: string;
  updated_at?: string | null;
}

export interface MasterSkillRecord {
  id: number;
  skill_name: string;
  skill_category: string;
  proficiency_level: string;
  years_of_experience?: number | null;
  verification_status: string;
  confirmed: boolean;
  updated_at?: string | null;
}

export interface MasterExperienceRecord {
  id: number;
  company_name: string;
  job_title: string;
  employment_type: string;
  location?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  currently_working: boolean;
  responsibilities?: string | null;
  achievements?: string | null;
  is_fresher_record: boolean;
  updated_at?: string | null;
}

export interface MasterProjectRecord {
  id: number;
  project_name: string;
  description?: string | null;
  technologies: string[];
  project_url?: string | null;
  repository_url?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  project_type: string;
  updated_at?: string | null;
}

export interface MasterCertificationRecord {
  id: number;
  certification_name: string;
  issuing_organization?: string | null;
  issue_date?: string | null;
  expiry_date?: string | null;
  credential_url?: string | null;
  verification_status: string;
  updated_at?: string | null;
}

export interface MasterPreferences {
  preferred_roles: string[];
  secondary_roles: string[];
  preferred_industries: string[];
  target_companies: string[];
  preferred_locations: string[];
  work_modes: string[];
  employment_types: string[];
  salary_preferences: Record<string, any>;
  availability: string;
  relocation_preference: boolean;
  career_level: string;
  short_term_goal: string;
  long_term_goal: string;
  skills_to_develop: string[];
  learning_interests: string[];
  learning_formats: string[];
  interview_goals: string[];
  assistance_areas: string[];
  career_challenges: string;
  uploaded_resume_id?: number | null;
  privacy_settings: {
    public_profile?: boolean;
    share_with_recruiters?: boolean;
    allow_ai_personalization?: boolean;
  };
}

export interface CompletionSection {
  key: string;
  label: string;
  weight: number;
  score: number;
  completed: boolean;
  missing_fields: string[];
  edit_route: string;
}

export interface ProfileCompletionSummary {
  percentage: number;
  sections: CompletionSection[];
  incomplete_sections: CompletionSection[];
  completed_count: number;
  total_sections: number;
}

export interface MasterOnboardingState {
  onboarding_status: "not_started" | "in_progress" | "completed" | string;
  current_step: number;
  completed_steps: number[];
  skipped_steps: number[];
  step_drafts: Record<string, any>;
  onboarding_completed_at?: string | null;
  last_saved_at?: string | null;
}

export interface MasterProfileBundle {
  personal: MasterPersonalProfile;
  education: MasterEducationRecord[];
  skills: MasterSkillRecord[];
  experience: MasterExperienceRecord[];
  projects: MasterProjectRecord[];
  certifications: MasterCertificationRecord[];
  languages?: ProfileLanguageRecord[];
  achievements?: ProfileAchievementRecord[];
  field_metadata?: Record<string, FieldProvenanceMeta>;
  preferences: MasterPreferences;
  onboarding: MasterOnboardingState;
  completion: ProfileCompletionSummary;
}

export interface OnboardingStatusResponse {
  status: string;
  onboarding_status: string;
  is_completed: boolean;
  current_step: number;
  completed_steps: number[];
  skipped_steps: number[];
  completion_percentage: number;
}

async function resolveAuthToken(explicitToken?: string | null): Promise<string | null> {
  if (explicitToken) return explicitToken;
  try {
    if (auth?.currentUser) {
      return await auth.currentUser.getIdToken();
    }
  } catch {
    // Fallback to browser tokens if Firebase user unavailable
  }
  if (typeof window !== "undefined") {
    const lsToken = localStorage.getItem("ciq-jwt");
    if (lsToken) return lsToken;
    const store = (window as any).__useAuthStore;
    if (store?.getState?.().token) {
      return store.getState().token;
    }
  }
  return null;
}

async function apiRequest<T = any>(
  path: string,
  options: {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    body?: any;
    token?: string | null;
    isFormData?: boolean;
  } = {}
): Promise<T> {
  const token = await resolveAuthToken(options.token);
  const headers: Record<string, string> = {};
  if (!options.isFormData) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${MASTER_PROFILE_API_BASE}${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body
      ? options.isFormData
        ? options.body
        : JSON.stringify(options.body)
      : undefined,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errJson = await res.json();
      message = errJson.detail || errJson.message || message;
    } catch {
      // ignore non-json error body
    }
    const err = new Error(message) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }

  return (await res.json()) as T;
}

export const masterProfileClient = {
  async getOnboardingStatus(token?: string | null): Promise<OnboardingStatusResponse> {
    return apiRequest<OnboardingStatusResponse>("/api/v1/onboarding/status", { token });
  },

  async getFullProfile(token?: string | null): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>("/api/v1/profile", {
      token,
    });
    return res.data;
  },

  async getFeatureProjection<T = Record<string, any>>(
    scope:
      | "resume_builder"
      | "templates"
      | "jobs"
      | "interview"
      | "learning"
      | "career"
      | "ats_analyzer"
      | "copilot",
    token?: string | null
  ): Promise<T> {
    const res = await apiRequest<{ status: string; data: T }>(
      `/api/v1/profile?projection=${encodeURIComponent(scope)}`,
      { token }
    );
    return res.data;
  },

  async updatePersonal(
    payload: Partial<MasterPersonalProfile> & { expected_version?: number },
    token?: string | null
  ): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      "/api/v1/profile/personal",
      { method: "PUT", body: payload, token }
    );
    return res.data;
  },

  async updatePreferences(
    payload: Partial<MasterPreferences> & {
      primary_career_goal?: string;
      career_readiness_level?: string;
    },
    token?: string | null
  ): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      "/api/v1/profile/preferences",
      { method: "PUT", body: payload, token }
    );
    return res.data;
  },

  async upsertEducation(
    payload: Partial<MasterEducationRecord>,
    itemId?: number,
    token?: string | null
  ): Promise<MasterProfileBundle> {
    const path = itemId ? `/api/v1/profile/education/${itemId}` : "/api/v1/profile/education";
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(path, {
      method: itemId ? "PUT" : "POST",
      body: payload,
      token,
    });
    return res.data;
  },

  async deleteEducation(itemId: number, token?: string | null): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      `/api/v1/profile/education/${itemId}`,
      { method: "DELETE", token }
    );
    return res.data;
  },

  async upsertSkill(
    payload: Partial<MasterSkillRecord>,
    itemId?: number,
    token?: string | null
  ): Promise<MasterProfileBundle> {
    const path = itemId ? `/api/v1/profile/skills/${itemId}` : "/api/v1/profile/skills";
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(path, {
      method: itemId ? "PUT" : "POST",
      body: payload,
      token,
    });
    return res.data;
  },

  async deleteSkill(itemId: number, token?: string | null): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      `/api/v1/profile/skills/${itemId}`,
      { method: "DELETE", token }
    );
    return res.data;
  },

  async upsertExperience(
    payload: Partial<MasterExperienceRecord>,
    itemId?: number,
    token?: string | null
  ): Promise<MasterProfileBundle> {
    const path = itemId ? `/api/v1/profile/experience/${itemId}` : "/api/v1/profile/experience";
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(path, {
      method: itemId ? "PUT" : "POST",
      body: payload,
      token,
    });
    return res.data;
  },

  async deleteExperience(itemId: number, token?: string | null): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      `/api/v1/profile/experience/${itemId}`,
      { method: "DELETE", token }
    );
    return res.data;
  },

  async upsertProject(
    payload: Partial<MasterProjectRecord>,
    itemId?: number,
    token?: string | null
  ): Promise<MasterProfileBundle> {
    const path = itemId ? `/api/v1/profile/projects/${itemId}` : "/api/v1/profile/projects";
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(path, {
      method: itemId ? "PUT" : "POST",
      body: payload,
      token,
    });
    return res.data;
  },

  async deleteProject(itemId: number, token?: string | null): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      `/api/v1/profile/projects/${itemId}`,
      { method: "DELETE", token }
    );
    return res.data;
  },

  async upsertCertification(
    payload: Partial<MasterCertificationRecord>,
    itemId?: number,
    token?: string | null
  ): Promise<MasterProfileBundle> {
    const path = itemId
      ? `/api/v1/profile/certifications/${itemId}`
      : "/api/v1/profile/certifications";
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(path, {
      method: itemId ? "PUT" : "POST",
      body: payload,
      token,
    });
    return res.data;
  },

  async deleteCertification(itemId: number, token?: string | null): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      `/api/v1/profile/certifications/${itemId}`,
      { method: "DELETE", token }
    );
    return res.data;
  },

  async saveOnboardingStep(
    step: number,
    data: Record<string, any>,
    options: { markCompleted?: boolean; skipped?: boolean; token?: string | null } = {}
  ): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      "/api/v1/onboarding/step",
      {
        method: "PUT",
        body: {
          step,
          data,
          mark_completed: options.markCompleted ?? true,
          skipped: options.skipped ?? false,
        },
        token: options.token,
      }
    );
    return res.data;
  },

  async completeOnboarding(token?: string | null): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      "/api/v1/onboarding/complete",
      { method: "POST", token }
    );
    return res.data;
  },

  async parseOnboardingResume(file: File, token?: string | null, consent = true) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("consent", String(consent));
    return apiRequest<{
      status: string;
      requires_confirmation: boolean;
      uploaded_resume_id: number;
      filename: string;
      extraction_confidence: number;
      preview: {
        full_name: string;
        email: string;
        phone: string;
        skills: Array<{ skill_name: string; skill_category: string; proficiency_level: string }>;
        summary_snippet: string;
        detected_sections: string[];
      };
    }>("/api/v1/onboarding/parse-resume", {
      method: "POST",
      body: formData,
      isFormData: true,
      token,
    });
  },

  async progressivePatch(
    patch: Record<string, any>,
    token?: string | null
  ): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      "/api/v1/profile/progressive",
      { method: "PATCH", body: patch, token }
    );
    return res.data;
  },

  async generateAiSuggestions(token?: string | null) {
    const res = await apiRequest<{
      status: string;
      data: {
        requires_confirmation: boolean;
        status: string;
        provider: string;
        suggestions: {
          suggested_skills?: Array<{ skill_name: string; skill_category: string; reason: string }>;
          suggested_projects?: Array<{
            project_name: string;
            description: string;
            technologies: string[];
          }>;
          suggested_learning?: string[];
          incomplete_guidance?: string;
        };
      };
    }>("/api/v1/profile/ai-suggestions", { method: "POST", token });
    return res.data;
  },

  async confirmAiSuggestions(
    payload: {
      skills?: Array<{ skill_name: string; skill_category?: string }>;
      learning_interests?: string[];
    },
    token?: string | null
  ): Promise<MasterProfileBundle> {
    const res = await apiRequest<{ status: string; data: MasterProfileBundle }>(
      "/api/v1/profile/ai-suggestions/confirm",
      { method: "POST", body: payload, token }
    );
    return res.data;
  },

  async previewMerge(
    payload: {
      source: "upload" | "builder" | "manual";
      data: Record<string, any>;
      is_tailored?: boolean;
      allow_tailored_sync?: boolean;
    },
    token?: string | null
  ): Promise<ProfileMergePreview> {
    const res = await apiRequest<{ status: string; data: ProfileMergePreview }>(
      "/api/v1/profile/merge-preview",
      { method: "POST", body: payload, token }
    );
    return res.data;
  },

  async applyMerge(
    payload: {
      source: "upload" | "builder" | "manual";
      data: Record<string, any>;
      resolutions?: Record<string, "keep_existing" | "use_incoming">;
      include_sections?: string[];
      is_tailored?: boolean;
      allow_tailored_sync?: boolean;
    },
    token?: string | null
  ): Promise<{
    applied: boolean;
    blocked_by_tailored_guard: boolean;
    reason?: string;
    source: string;
    applied_fields: string[];
    skipped_duplicates: number;
    bundle: MasterProfileBundle;
  }> {
    const res = await apiRequest<{
      status: string;
      data: {
        applied: boolean;
        blocked_by_tailored_guard: boolean;
        reason?: string;
        source: string;
        applied_fields: string[];
        skipped_duplicates: number;
        bundle: MasterProfileBundle;
      };
    }>("/api/v1/profile/merge-apply", { method: "POST", body: payload, token });
    return res.data;
  },

  async deleteAllData(token?: string | null): Promise<{
    deleted: boolean;
    deleted_resumes: number;
    deleted_files: number;
  }> {
    const res = await apiRequest<{
      status: string;
      data: { deleted: boolean; deleted_resumes: number; deleted_files: number };
    }>("/api/v1/profile/data", { method: "DELETE", token });
    return res.data;
  },
};
