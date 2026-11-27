"use client";

import { useState, useEffect, useCallback } from "react";
import { paymentService } from "@/src/lib/services/paymentService";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:8000");

export interface StudioEntitlementState {
  isPro: boolean;
  planId: string;
  subscriptionState: string;
  isLoading: boolean;
  refreshEntitlement: () => Promise<void>;
}

const PRO_PLAN_PATTERNS = /PRO|ENTERPRISE|CREATOR|ANNUAL|TEAM/i;

/**
 * Queries the authoritative Hyrevix subscription & watermark entitlement APIs.
 * Never hardcodes Pro status.
 */
export function useStudioEntitlement(): StudioEntitlementState {
  const [isPro, setIsPro] = useState<boolean>(false);
  const [planId, setPlanId] = useState<string>("FREE");
  const [subscriptionState, setSubscriptionState] = useState<string>("FREE");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshEntitlement = useCallback(async () => {
    setIsLoading(true);
    try {
      // 1. Check primary subscription status endpoint when auth token exists
      const hasToken =
        typeof window !== "undefined" &&
        Boolean(
          localStorage.getItem("ciq-jwt") ||
            localStorage.getItem("hirevix_auth_token") ||
            localStorage.getItem("token") ||
            localStorage.getItem("access_token")
        );

      if (hasToken) {
        try {
          const sub = await paymentService.getSubscriptionStatus();
          const authorized =
            Boolean(sub?.is_pro) ||
            PRO_PLAN_PATTERNS.test(sub?.plan_id || "") ||
            PRO_PLAN_PATTERNS.test(sub?.state || "");
          setIsPro(authorized);
          setPlanId(sub?.plan_id || (authorized ? "PRO_99" : "FREE"));
          setSubscriptionState(sub?.state || (authorized ? "ACTIVE" : "FREE"));
          setIsLoading(false);
          return;
        } catch {
          // Fall through cleanly to resume watermark entitlement endpoint
        }
      }

      // 2. Cross-check resume watermark-entitlement endpoint
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (typeof window !== "undefined") {
        const token =
          localStorage.getItem("ciq-jwt") ||
          localStorage.getItem("hirevix_auth_token") ||
          localStorage.getItem("token") ||
          localStorage.getItem("access_token");
        if (token) headers["Authorization"] = `Bearer ${token}`;
      }

      const res = await fetch(`${API_BASE}/api/v1/resume/watermark-entitlement`, {
        headers,
      });
      if (res.ok) {
        const ent = await res.json();
        const authorized =
          Boolean(ent?.eligible_for_watermark_removal) ||
          PRO_PLAN_PATTERNS.test(ent?.plan_id || "") ||
          PRO_PLAN_PATTERNS.test(ent?.subscription_state || "");
        setIsPro(authorized);
        setPlanId(ent?.plan_id || "FREE");
        setSubscriptionState(ent?.subscription_state || "FREE");
      } else {
        setIsPro(false);
        setPlanId("FREE");
        setSubscriptionState("FREE");
      }
    } catch {
      setIsPro(false);
      setPlanId("FREE");
      setSubscriptionState("FREE");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshEntitlement();
  }, [refreshEntitlement]);

  return { isPro, planId, subscriptionState, isLoading, refreshEntitlement };
}
