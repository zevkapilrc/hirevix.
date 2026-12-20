const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "/api" : "http://localhost:8000");

function buildApiUrl(path: string): string {
  const cleanBase = API_BASE.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (cleanBase.endsWith("/api") && cleanPath.startsWith("/api/")) {
    return `${cleanBase}${cleanPath.slice(4)}`;
  }
  return `${cleanBase}${cleanPath}`;
}

export interface BackendTemplateFavoriteResponse {
  favorite_ids: string[];
}

export interface BackendTemplatePersonalizeRequest {
  action: "cover_letter" | "linkedin_headline" | "bio" | "portfolio_intro" | "job_description" | "recommend";
  template_id: string;
  target_role?: string;
  company_name?: string;
  tone?: string;
  custom_notes?: string;
  job_description?: string;
  profile_context?: Record<string, any>;
}

export interface BackendTemplatePersonalizeResponse {
  source: "ai_core" | "deterministic_fallback" | string;
  provider?: string | null;
  headline: string;
  generated_content: string;
  rationale: string;
}

async function authHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (typeof window === "undefined") return headers;
  try {
    const { auth } = await import("@/src/lib/firebase");
    const firebaseToken = await auth?.currentUser?.getIdToken();
    const fallbackJwt = localStorage.getItem("ciq-jwt");
    const token = firebaseToken || fallbackJwt;
    if (token) headers.Authorization = `Bearer ${token}`;
  } catch {
    // Unauthenticated guest access
  }
  return headers;
}

export async function fetchBackendFavorites(): Promise<string[]> {
  try {
    const headers = await authHeaders();
    if (!headers.Authorization) return [];
    const res = await fetch(buildApiUrl("/api/v1/templates/favorites"), { headers });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.favorite_ids) ? data.favorite_ids : [];
  } catch {
    return [];
  }
}

export async function toggleBackendFavorite(templateId: string): Promise<boolean | null> {
  try {
    const headers = await authHeaders();
    if (!headers.Authorization) return null;
    const res = await fetch(buildApiUrl(`/api/v1/templates/favorites/${encodeURIComponent(templateId)}`), {
      method: "POST",
      headers,
    });
    if (!res.ok) return null;
    const data = await res.json();
    return Boolean(data?.favorited);
  } catch {
    return null;
  }
}

export async function fetchBackendRecentTemplates(): Promise<string[]> {
  try {
    const headers = await authHeaders();
    if (!headers.Authorization) return [];
    const res = await fetch(buildApiUrl("/api/v1/templates/recent"), { headers });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.recent_ids) ? data.recent_ids : [];
  } catch {
    return [];
  }
}

export async function recordBackendRecentTemplate(templateId: string): Promise<void> {
  try {
    const headers = await authHeaders();
    if (!headers.Authorization) return;
    await fetch(buildApiUrl(`/api/v1/templates/recent/${encodeURIComponent(templateId)}`), {
      method: "POST",
      headers,
    });
  } catch {
    // Non-blocking telemetry
  }
}

export async function saveTemplateDocumentToBackend(payload: {
  id?: string;
  template_id: string;
  category: string;
  title: string;
  content_json: Record<string, any>;
  style_json?: Record<string, any>;
}): Promise<{ ok: boolean; error?: string; doc?: any }> {
  try {
    const headers = await authHeaders();
    if (!headers.Authorization) {
      return { ok: false, error: "Sign in to save documents to cloud workspace." };
    }
    const res = await fetch(buildApiUrl("/api/v1/templates/documents"), {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return { ok: false, error: err?.detail || `Save failed (${res.status})` };
    }
    return { ok: true, doc: await res.json() };
  } catch (e: any) {
    return { ok: false, error: e?.message || "Network error" };
  }
}

export async function personalizeTemplateWithAI(
  payload: BackendTemplatePersonalizeRequest
): Promise<BackendTemplatePersonalizeResponse> {
  try {
    const headers = await authHeaders();
    if (headers.Authorization) {
      const res = await fetch(buildApiUrl("/api/v1/templates/ai/personalize"), {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        return await res.json();
      }
    }
  } catch {
    // Graceful client fallback below
  }

  const name = payload.profile_context?.full_name || "Candidate";
  const role = payload.target_role || payload.profile_context?.target_role || "Software Engineer";
  const skills = Array.isArray(payload.profile_context?.skills) && payload.profile_context.skills.length
    ? payload.profile_context.skills.slice(0, 6).join(", ")
    : "system design and full-stack delivery";

  return {
    source: "client_fallback",
    provider: null,
    headline: `${name} | ${role}`,
    generated_content:
      payload.action === "linkedin_headline"
        ? `${role} | Specializing in ${skills}`
        : `${name} is a ${role} focused on ${skills}, delivering verified outcomes without inflated claims.`,
    rationale: "Generated locally from confirmed profile details while offline or signed out.",
  };
}
