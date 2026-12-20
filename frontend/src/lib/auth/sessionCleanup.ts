/**
 * Hirevix. Production Session & Cache Cleanup Utility
 * 
 * Ensures strict multi-user data isolation on logout and account switching.
 * Wipes in-memory Zustand stores, user-specific localStorage entries, and
 * session caches to guarantee that a new user session never inherits or
 * briefly displays another user's private data, analyses, jobs, or activities.
 */

import { useAuthStore } from "@/src/store/useAuthStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";

export function purgeClientSessionData(): void {
  // 1. Reset all in-memory client stores
  try {
    useAuthStore.getState().clearAuth();
  } catch (err) {
    console.warn("[SessionCleanup] Failed to clear auth store:", err);
  }

  try {
    useCareerProfileStore.getState().resetForNewResume();
  } catch (err) {
    console.warn("[SessionCleanup] Failed to reset career profile store:", err);
  }

  try {
    useSavedJobsStore.getState().clearAllSavedJobs();
  } catch (err) {
    console.warn("[SessionCleanup] Failed to clear saved jobs store:", err);
  }

  try {
    const notifStore = useNotificationStore.getState();
    if (typeof (notifStore as any).clearNotifications === "function") {
      (notifStore as any).clearNotifications();
    }
  } catch (err) {
    console.warn("[SessionCleanup] Failed to clear notifications store:", err);
  }

  // 2. Clear browser storage
  if (typeof window !== "undefined") {
    try {
      // Keys to explicitly remove
      const explicitKeys = [
        "hirevix_unified_career_profile",
        "hirevix_career_dna_active",
        "hirevix_analysis_latest",
        "hirevix_analysis_history",
        "hirevix_analyzed_resume_data",
        "hirevix_resume_last_synced",
        "hirevix_template_engine_v4",
        "hirevix-saved-jobs-store",
        "ciq-jwt",
        "mock-supabase-session",
        "token",
        "auth_token",
        "hv_token",
        "hv_user",
        "user",
        "user_id",
        "admin_auth_token",
        "admin_refresh_token",
        "hv_redirect_after_login",
        "hv_auth_redirect",
      ];

      for (const key of explicitKeys) {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
      }

      // Dynamically remove user-scoped analysis caches only.
      // Privacy & cookie consent (`hirevix_consent_preferences_v1`, `hirevix_cookie_consent`)
      // are intentionally preserved across login/logout per DPDPA / ePrivacy continuity rules.
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (
          k &&
          k !== "hirevix_consent_preferences_v1" &&
          (k.startsWith("hirevix_analysis_") || k.startsWith("hv_") || k.includes("user_profile"))
        ) {
          keysToRemove.push(k);
        }
      }
      for (const k of keysToRemove) {
        localStorage.removeItem(k);
      }
    } catch (err) {
      console.warn("[SessionCleanup] Storage purge error:", err);
    }
  }
}
