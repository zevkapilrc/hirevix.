"use client";

import { auth } from "@/src/lib/firebase";

const BACKEND_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://127.0.0.1:8000")
).replace(/\/+$/, "");

export interface PaymentOrderResponse {
  payment_id: string;
  order_id: string;
  plan_id: string;
  plan_name: string;
  amount: number;
  seats?: number;
  currency: string;
  upi_id: string;
  business_name: string;
  upi_uri: string;
  qr_image_url?: string;
  instructions?: string;
  screenshot_url?: string;
  payment_status: string;
  verification_status: string;
  expiry_at?: string;
  action_required_note?: string;
  created_at: string;
}

export interface PaymentRecord {
  id: string;
  internal_id?: number;
  payment_id: string;
  order_id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  plan_id: string;
  plan: string;
  selected_plan: string;
  amount: number;
  seats?: number;
  currency: string;
  payment_method: string;
  upi_id?: string;
  transaction_reference?: string;
  utr?: string;
  screenshot_url?: string;
  payment_status: "pending" | "submitted" | "action_required" | "verified" | "rejected" | "expired" | "cancelled";
  verification_status: "pending" | "action_required" | "approved" | "rejected";
  status: "PENDING" | "SUBMITTED" | "UNDER_REVIEW" | "ACTION_REQUIRED" | "VERIFIED" | "APPROVED" | "REJECTED" | "EXPIRED" | "CANCELLED";
  admin_note?: string;
  action_required_note?: string;
  expiry_at?: string;
  verified_by?: string;
  verified_at?: string;
  created_at?: string;
  submitted_at?: string;
  updated_at?: string;
}

export interface PaymentSubmissionResult {
  success: boolean;
  message: string;
  sub_message?: string;
  payment: PaymentRecord;
}

export interface SubscriptionStatusResult {
  status: string;
  state: string;
  is_pro: boolean;
  plan_id: string;
  subscription: Record<string, any>;
  quotas: {
    resume_scans: Record<string, any>;
    interview_attempts: Record<string, any>;
    job_match_depth: Record<string, any>;
  };
}

/**
 * Authoritative async auth header builder.
 * Resolves verified Bearer token from active Firebase session,
 * falling back to local storage tokens if present and structurally valid.
 */
async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {};

  if (typeof window !== "undefined") {
    // 1. Primary: Obtain fresh Firebase ID token if user is signed in
    try {
      if (auth) {
        if (typeof (auth as any).authStateReady === "function") {
          await (auth as any).authStateReady();
        }
        if (auth.currentUser) {
          // getIdToken() automatically refreshes expired tokens
          const idToken = await auth.currentUser.getIdToken();
          if (idToken && typeof idToken === "string" && idToken.split(".").length === 3) {
            headers["Authorization"] = `Bearer ${idToken.trim()}`;
          }
        }
      }
    } catch (firebaseErr) {
      console.warn("[paymentService] Firebase auth token retrieval fallback:", firebaseErr);
    }

    // 2. Fallback to localStorage tokens ONLY IF they are valid 3-part JWTs
    if (!headers["Authorization"]) {
      // Discard legacy poison strings
      if (localStorage.getItem("ciq-jwt") === "mock-admin-token") {
        localStorage.removeItem("ciq-jwt");
      }

      const candidates = [
        localStorage.getItem("token"),
        localStorage.getItem("ciq-jwt"),
        localStorage.getItem("auth_token"),
        localStorage.getItem("hv_admin_jwt"),
        sessionStorage.getItem("ciq-jwt"),
        sessionStorage.getItem("hv_admin_jwt"),
      ];

      for (const raw of candidates) {
        if (!raw || typeof raw !== "string") continue;
        let clean = raw.trim();
        while ((clean.startsWith('"') && clean.endsWith('"')) || (clean.startsWith("'") && clean.endsWith("'"))) {
          clean = clean.slice(1, -1).trim();
        }
        while (clean.toLowerCase().startsWith("bearer ")) {
          clean = clean.slice(7).trim();
        }
        if (
          clean.toLowerCase() === "null" ||
          clean.toLowerCase() === "undefined" ||
          clean.toLowerCase() === "mock-admin-token" ||
          clean.length < 15
        ) {
          continue;
        }
        const parts = clean.split(".");
        if (parts.length === 3) {
          headers["Authorization"] = `Bearer ${clean}`;
          break;
        }
      }
    }

    // 3. User metadata hints for request correlation
    try {
      const stored = localStorage.getItem("auth-storage");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.state?.user?.email) {
          headers["x-user-email"] = parsed.state.user.email;
        }
        if (parsed?.state?.user?.name || parsed?.state?.user?.displayName) {
          headers["x-user-name"] = parsed.state.user.name || parsed.state.user.displayName;
        }
      }
    } catch {}
  }

  return headers;
}

export const paymentService = {
  /**
   * Initialize payment order and generate UPI QR parameters.
   * Plan price and seat multipliers are computed strictly on the backend.
   */
  async createPaymentOrder(planId: string, seats?: number): Promise<PaymentOrderResponse> {
    if (!BACKEND_URL) {
      throw new Error(
        "Payment backend URL is not configured. Set NEXT_PUBLIC_API_URL or NEXT_PUBLIC_BACKEND_URL."
      );
    }
    const authHeaders = await getAuthHeaders();
    if (!authHeaders["Authorization"]) {
      throw new Error("Authentication required. Please sign in to proceed.");
    }
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...authHeaders,
    };

    const res = await fetch(`${BACKEND_URL}/api/payments/create`, {
      method: "POST",
      headers,
      body: JSON.stringify({ plan_id: planId, seats: seats || 1 }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      if (res.status === 401) {
        throw new Error(err.detail || "Your session has expired. Please sign in again.");
      }
      throw new Error(err.detail || "Failed to initialize payment order.");
    }

    return res.json();
  },

  /**
   * Submit transaction reference (UTR) and optional proof image.
   * Enforces duplicate UTR validation on the server.
   */
  async submitPaymentProof(
    paymentId: string,
    transactionReference: string,
    screenshotFile?: File | null
  ): Promise<PaymentSubmissionResult> {
    const authHeaders = await getAuthHeaders();
    const formData = new FormData();

    formData.append("payment_id", paymentId);
    formData.append("transaction_reference", transactionReference.trim());

    if (screenshotFile) {
      formData.append("proof", screenshotFile);
    }

    const res = await fetch(`${BACKEND_URL}/api/payments/submit`, {
      method: "POST",
      headers: authHeaders, // Do NOT set Content-Type so browser sets multipart boundary
      body: formData,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      if (res.status === 401) {
        throw new Error(err.detail || "Your session has expired. Please sign in again.");
      }
      throw new Error(err.detail || "Payment submission failed.");
    }

    return res.json();
  },

  /**
   * Retrieve all payment submissions made by the logged-in candidate.
   */
  async getMyPayments(): Promise<PaymentRecord[]> {
    const authHeaders = await getAuthHeaders();
    const res = await fetch(`${BACKEND_URL}/api/payments/my`, {
      method: "GET",
      headers: authHeaders,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      if (res.status === 401) {
        throw new Error(err.detail || "Your session has expired. Please sign in again.");
      }
      throw new Error(err.detail || "Failed to load candidate payments.");
    }

    return res.json();
  },

  /**
   * Lookup single payment details.
   */
  async getPaymentDetails(paymentId: string): Promise<PaymentRecord> {
    const authHeaders = await getAuthHeaders();
    const res = await fetch(`${BACKEND_URL}/api/payments/${encodeURIComponent(paymentId)}`, {
      method: "GET",
      headers: authHeaders,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      if (res.status === 401) {
        throw new Error(err.detail || "Your session has expired. Please sign in again.");
      }
      throw new Error(err.detail || "Payment record not found.");
    }

    return res.json();
  },

  /**
   * Fetch subscription & daily entitlement status for the active user.
   */
  async getSubscriptionStatus(): Promise<SubscriptionStatusResult> {
    const authHeaders = await getAuthHeaders();
    if (!authHeaders["Authorization"]) {
      return {
        status: "free",
        state: "FREE",
        is_pro: false,
        plan_id: "FREE",
        subscription: {},
        quotas: {
          resume_scans: {},
          interview_attempts: {},
          job_match_depth: {},
        },
      };
    }

    const res = await fetch(`${BACKEND_URL}/api/payments/subscription-status`, {
      method: "GET",
      headers: authHeaders,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to fetch subscription status.");
    }

    return res.json();
  },

  /**
   * URL for streaming screenshot proof.
   */
  getProofUrl(paymentId: string): string {
    return `${BACKEND_URL}/api/payments/${encodeURIComponent(paymentId)}/proof`;
  },

  /**
   * Fetch official merchant payment destination config and server plan prices.
   */
  async getPaymentConfig(): Promise<{
    payee_name: string;
    upi_id: string;
    is_active: boolean;
    currency: string;
    instructions: string;
    support_email: string;
    qr_image_url?: string;
    plans?: Record<string, any>;
  }> {
    const res = await fetch(`${BACKEND_URL}/api/payments/config`);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to load payment configuration.");
    }
    return res.json();
  },
};
