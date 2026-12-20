"use client";

export const GUEST_WEEKLY_LIMIT = 5;
const GUEST_ID_KEY = "hirevix_guest_id_v1";

export interface GuestActivityStatus {
  limit: number;
  used: number;
  remaining: number;
  week_key: string;
  login_required: boolean;
}

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://127.0.0.1:8000"
).replace(/\/$/, "");

export function getOrCreateGuestId(): string {
  if (typeof window === "undefined") return "";
  let gid = window.localStorage.getItem(GUEST_ID_KEY) || "";
  if (!gid) {
    gid =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `gx-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
    window.localStorage.setItem(GUEST_ID_KEY, gid);
  }
  return gid;
}

export function openLoginRequiredModal(nextPath: string, reason?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("hirevix-open-login-gate", {
      detail: { nextPath: nextPath || "/dashboard", reason },
    })
  );
}

export async function fetchGuestStatus(): Promise<GuestActivityStatus | null> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/guest/status`, {
      method: "GET",
      headers: { "x-guest-id": getOrCreateGuestId() },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function consumeGuestActivity(
  activity:
    | "resume_analysis"
    | "ai_writing"
    | "resume_export"
    | "template_customize"
    | "interview_preview",
  nextPath: string = "/dashboard"
): Promise<{ allowed: boolean; status?: GuestActivityStatus }> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/guest/consume`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-guest-id": getOrCreateGuestId(),
      },
      body: JSON.stringify({ activity }),
    });
    if (res.status === 401) {
      openLoginRequiredModal(
        nextPath,
        "You've used all 5 free guest activities this week. Sign in to continue."
      );
      return { allowed: false };
    }
    if (!res.ok) return { allowed: false };
    const data = await res.json();
    return { allowed: true, status: data };
  } catch {
    openLoginRequiredModal(nextPath);
    return { allowed: false };
  }
}
