"use client";

import { useState, useEffect, useCallback } from "react";
import { auth } from "@/src/lib/firebase";
import { paymentService } from "@/src/lib/services/paymentService";
import {
  HIREVIX_STUDIO_WATERMARK_TEXT,
  computeEffectiveShowWatermark,
  resolveWatermarkText,
  sanitizeWatermarkPreference,
} from "../watermarkPolicy";

export {
  HIREVIX_STUDIO_WATERMARK_TEXT,
  computeEffectiveShowWatermark,
  resolveWatermarkText,
  sanitizeWatermarkPreference,
};

const API_BASE =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export interface StudioEntitlementState {
  isPro: boolean;
  planId: string;
  subscriptionState: string;
  watermarkText: string;
  isLoading: boolean;
  refreshEntitlement: () => Promise<void>;
}

interface CachedEntitlement {
  isPro: boolean;
  planId: string;
  subscriptionState: string;
  watermarkText: string;
  fetchedAt: number;
  tokenSignature: string;
}

const CACHE_TTL_MS = 30_000;
let cachedSnapshot: CachedEntitlement | null = null;
let inFlightFetch: Promise<CachedEntitlement> | null = null;
const subscribers = new Set<(snap: CachedEntitlement) => void>();

function notifySubscribers(snap: CachedEntitlement) {
  subscribers.forEach((cb) => {
    try {
      cb(snap);
    } catch {
      // Ignore unmounted listener errors
    }
  });
}

async function resolveBearerHeaders(): Promise<{
  headers: Record<string, string>;
  tokenSignature: string;
}> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  let token = "";

  if (typeof window !== "undefined") {
    try {
      if (auth) {
        if (typeof (auth as any).authStateReady === "function") {
          await (auth as any).authStateReady();
        }
        if (auth.currentUser) {
          const idToken = await auth.currentUser.getIdToken();
          if (idToken && typeof idToken === "string" && idToken.split(".").length === 3) {
            token = idToken.trim();
          }
        }
      }
    } catch {
      // Fallback safely to stored tokens below
    }

    if (!token) {
      token = (
        localStorage.getItem("ciq-jwt") ||
        localStorage.getItem("hirevix_auth_token") ||
        localStorage.getItem("token") ||
        localStorage.getItem("access_token") ||
        ""
      ).trim();
    }

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return { headers, tokenSignature: token.slice(-16) || "anon" };
}

/**
 * Fetches server-authoritative watermark & subscription entitlement.
 * Fails closed (`isPro = false`) on unauthenticated, invalid, or offline states.
 */
export async function fetchAuthoritativeStudioEntitlement(
  forceRefresh: boolean = false
): Promise<CachedEntitlement> {
  const { headers, tokenSignature } = await resolveBearerHeaders();
  const now = Date.now();

  if (
    !forceRefresh &&
    cachedSnapshot &&
    cachedSnapshot.tokenSignature === tokenSignature &&
    now - cachedSnapshot.fetchedAt < CACHE_TTL_MS
  ) {
    return cachedSnapshot;
  }

  if (!forceRefresh && inFlightFetch) {
    return inFlightFetch;
  }

  inFlightFetch = (async (): Promise<CachedEntitlement> => {
    // 1. Primary: server-authoritative resume watermark-entitlement endpoint
    try {
      const res = await fetch(`${API_BASE}/api/v1/resume/watermark-entitlement`, {
        headers,
      });
      if (res.ok) {
        const ent = await res.json();
        const eligible = Boolean(ent?.eligible_for_watermark_removal);
        const snap: CachedEntitlement = {
          isPro: eligible,
          planId: ent?.plan_id || (eligible ? "PRO_99" : "FREE"),
          subscriptionState: ent?.subscription_state || (eligible ? "PRO_ACTIVE" : "FREE"),
          watermarkText: resolveWatermarkText(ent?.watermark_text),
          fetchedAt: Date.now(),
          tokenSignature,
        };
        cachedSnapshot = snap;
        notifySubscribers(snap);
        return snap;
      }
    } catch {
      // Fallback below if authenticated
    }

    // 2. Fallback ONLY if user has an authenticated bearer token: cross-verify subscription-status
    if (headers["Authorization"]) {
      try {
        const sub = await paymentService.getSubscriptionStatus();
        const eligible = Boolean(sub?.is_pro && sub?.state === "PRO_ACTIVE");
        const snap: CachedEntitlement = {
          isPro: eligible,
          planId: sub?.plan_id || (eligible ? "PRO_99" : "FREE"),
          subscriptionState: sub?.state || (eligible ? "PRO_ACTIVE" : "FREE"),
          watermarkText: HIREVIX_STUDIO_WATERMARK_TEXT,
          fetchedAt: Date.now(),
          tokenSignature,
        };
        cachedSnapshot = snap;
        notifySubscribers(snap);
        return snap;
      } catch {
        // Fail closed
      }
    }

    // 3. Fail-safe FREE state (Watermark permanently enabled)
    const fallbackSnap: CachedEntitlement = {
      isPro: false,
      planId: "FREE",
      subscriptionState: "FREE",
      watermarkText: HIREVIX_STUDIO_WATERMARK_TEXT,
      fetchedAt: Date.now(),
      tokenSignature,
    };
    cachedSnapshot = fallbackSnap;
    notifySubscribers(fallbackSnap);
    return fallbackSnap;
  })().finally(() => {
    inFlightFetch = null;
  });

  return inFlightFetch;
}

/**
 * Queries the authoritative Hirevix subscription & watermark entitlement APIs.
 * Shares cached authoritative state across DesignPanel, LiveDocumentPreview, DownloadShareModal,
 * and PDF exporter. Never trusts localStorage overrides for Pro status.
 */
export function useStudioEntitlement(): StudioEntitlementState {
  const [snap, setSnap] = useState<CachedEntitlement>(
    () =>
      cachedSnapshot || {
        isPro: false,
        planId: "FREE",
        subscriptionState: "FREE",
        watermarkText: HIREVIX_STUDIO_WATERMARK_TEXT,
        fetchedAt: 0,
        tokenSignature: "anon",
      }
  );
  const [isLoading, setIsLoading] = useState<boolean>(!cachedSnapshot);

  const refreshEntitlement = useCallback(async () => {
    setIsLoading(true);
    try {
      const next = await fetchAuthoritativeStudioEntitlement(true);
      setSnap(next);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const listener = (next: CachedEntitlement) => {
      if (active) setSnap(next);
    };
    subscribers.add(listener);

    fetchAuthoritativeStudioEntitlement(false)
      .then((next) => {
        if (active) {
          setSnap(next);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
      subscribers.delete(listener);
    };
  }, []);

  return {
    isPro: snap.isPro,
    planId: snap.planId,
    subscriptionState: snap.subscriptionState,
    watermarkText: snap.watermarkText,
    isLoading,
    refreshEntitlement,
  };
}
