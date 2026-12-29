"use client";

const BACKEND_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://127.0.0.1:8000")
).replace(/\/+$/, "");

const ADMIN_TOKEN_KEY = "hv_admin_jwt";
const ADMIN_REFRESH_KEY = "hv_admin_refresh";
const ADMIN_USER_KEY = "hv_admin_user";
const LAST_ACTIVITY_KEY = "hv_admin_last_activity";
const INACTIVITY_TIMEOUT_MS = 20 * 60 * 1000; // 20 minutes

export type AdminRole = "SUPER_ADMIN" | "FINANCE_ADMIN";

export interface AdminUserSession {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  permissions?: string[];
  redirect_url?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  domain: string;
  degree?: string;
  institution?: string;
  plan: "FREE" | "PRO" | "PRO_PLUS";
  status: "ACTIVE" | "SUSPENDED";
  created_at: string;
  last_active: string;
  resumes_count: number;
  ats_score?: number;
  career_score?: number;
}

export interface AdminPayment {
  id: string;
  payment_id?: string;
  order_id?: string;
  user_id: string;
  user_name: string;
  user_email: string;
  plan: string;
  selected_plan?: string;
  plan_id?: string;
  amount: number;
  seats?: number;
  currency: string;
  upi_id?: string;
  utr?: string;
  transaction_reference?: string;
  screenshot_url?: string;
  payment_date: string;
  status: "PENDING" | "SUBMITTED" | "UNDER_REVIEW" | "ACTION_REQUIRED" | "VERIFIED" | "APPROVED" | "REJECTED" | "EXPIRED" | "CANCELLED";
  payment_status?: string;
  verification_status?: string;
  submitted_at: string;
  verified_at?: string;
  verified_by?: string;
  admin_note?: string;
  action_required_note?: string;
  expiry_at?: string;
  rejection_reason?: string;
}

export interface AdminSubscription {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  plan: string;
  amount: number;
  start_date: string;
  end_date: string;
  status: "ACTIVE" | "EXPIRED" | "CANCELLED";
  payment_id?: string;
}

export interface AdminDashboardData {
  metrics: {
    total_users: number;
    active_users: number;
    new_registrations_7d?: number;
    new_registrations_30d?: number;
    free_users?: number;
    pro_users: number;
    pro_plus_users: number;
    total_paid_users?: number;
    resumes_analyzed: number;
    total_payments?: number;
    pending_payments: number;
    verified_payments_count: number;
    approved_payments?: number;
    rejected_payments?: number;
    refunded_payments?: number;
    total_revenue_inr: number;
    today_revenue_inr: number;
    monthly_revenue_inr?: number;
    mrr_inr?: number;
    jobs_indexed: number;
    open_support_tickets: number;
    ai_total_requests?: number;
    ai_total_tokens?: number;
    ai_gemini_requests?: number;
    ai_groq_requests?: number;
    ai_error_rate_pct?: number;
    ai_cost_usd?: number;
    plan_breakdown_revenue?: Record<string, number>;
  };
  trends?: {
    user_growth: Array<{ date: string; new_users: number; total_users: number }>;
    revenue_trend: Array<{ date: string; revenue_inr: number; transactions: number }>;
    ai_usage_trend: Array<{ date: string; gemini: number; groq: number; total: number }>;
    subscription_distribution: Array<{ label: string; count: number; color?: string }>;
    payment_status_distribution: Array<{ label: string; count: number; color?: string }>;
  };
  ai_providers?: Record<string, {
    provider?: string;
    configured?: boolean;
    enabled?: boolean;
    available?: boolean;
    default_model?: string;
    failures?: number;
    circuit_open?: boolean;
  }>;
  system_health_summary?: {
    overall_status?: string;
    database?: string;
    gemini_configured?: boolean;
    groq_configured?: boolean;
  };
  recent_payments: AdminPayment[];
  recent_audit_logs: Array<{
    id: string;
    admin: string;
    action: string;
    target_type: string;
    target_id: string;
    details: string;
    timestamp: string;
    before_state?: any;
    after_state?: any;
  }>;
  job_providers: Record<string, {
    name: string;
    enabled: boolean;
    type: string;
    last_synced: string;
    jobs_count: number;
  }>;
  maintenance_mode: boolean;
}

function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  
  // Check inactivity timeout
  const lastActive = sessionStorage.getItem(LAST_ACTIVITY_KEY);
  if (lastActive) {
    const elapsed = Date.now() - parseInt(lastActive, 10);
    if (elapsed > INACTIVITY_TIMEOUT_MS) {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      sessionStorage.removeItem(ADMIN_REFRESH_KEY);
      sessionStorage.removeItem(ADMIN_USER_KEY);
      return null;
    }
  }
  
  sessionStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString());
  return sessionStorage.getItem(ADMIN_TOKEN_KEY);
}

function getAdminHeaders(): HeadersInit {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

async function authenticatedFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const headers = { ...getAdminHeaders(), ...(options.headers as any) };
  let res = await fetch(url, { ...options, headers });

  // Token expired: attempt automatic refresh once
  if (res.status === 401 && typeof window !== "undefined") {
    const refreshToken = sessionStorage.getItem(ADMIN_REFRESH_KEY);
    if (refreshToken) {
      try {
        const refreshRes = await fetch(`${BACKEND_URL}/api/admin/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refresh_token: refreshToken }),
        });
        if (refreshRes.ok) {
          const data = await refreshRes.json();
          sessionStorage.setItem(ADMIN_TOKEN_KEY, data.access_token);
          sessionStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString());
          // Retry request with fresh token
          headers["Authorization"] = `Bearer ${data.access_token}`;
          res = await fetch(url, { ...options, headers });
        } else {
          sessionStorage.removeItem(ADMIN_TOKEN_KEY);
          sessionStorage.removeItem(ADMIN_REFRESH_KEY);
          window.location.href = "/admin/login?expired=1";
        }
      } catch {
        sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      }
    }
  }

  return res;
}

export const adminService = {
  // ── AUTH & 2FA ──
  async loginStep1(email: string, password: string): Promise<{
    status: string;
    message: string;
    temp_token: string;
    email: string;
    dev_code_hint?: string;
    access_token?: string;
    refresh_token?: string;
    admin?: any;
    role?: AdminRole;
    redirect_url?: string;
  }> {
    const res = await fetch(`${BACKEND_URL}/api/admin/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), password }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Login failed" }));
      throw new Error(err.detail || `Login error (${res.status})`);
    }
    const data = await res.json();
    if (data.access_token && typeof window !== "undefined") {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, data.access_token);
      if (data.refresh_token) sessionStorage.setItem(ADMIN_REFRESH_KEY, data.refresh_token);
      if (data.admin) sessionStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.admin));
      sessionStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString());
      const isSecure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `hv_admin_jwt=${data.access_token}; path=/; max-age=900; SameSite=Lax${isSecure}`;
    }
    return data;
  },

  async loginWithGoogle(idToken: string): Promise<any> {
    const res = await fetch(`${BACKEND_URL}/api/admin/auth/google`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_token: idToken }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Google administrator sign-in denied" }));
      throw new Error(err.detail || `Google sign-in failed (${res.status})`);
    }
    const data = await res.json();
    if (typeof window !== "undefined" && data.access_token) {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, data.access_token);
      if (data.refresh_token) sessionStorage.setItem(ADMIN_REFRESH_KEY, data.refresh_token);
      if (data.admin) sessionStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.admin));
      sessionStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString());
      const isSecure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `hv_admin_jwt=${data.access_token}; path=/; max-age=900; SameSite=Lax${isSecure}`;
    }
    return data;
  },

  async verify2FA(email: string, code: string, tempToken: string): Promise<any> {
    const res = await fetch(`${BACKEND_URL}/api/admin/auth/verify-2fa`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), code: code.trim(), temp_token: tempToken }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "2FA Verification failed" }));
      throw new Error(err.detail || "Invalid 2FA verification code");
    }
    const data = await res.json();
    if (typeof window !== "undefined") {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, data.access_token);
      sessionStorage.setItem(ADMIN_REFRESH_KEY, data.refresh_token);
      sessionStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.admin));
      sessionStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString());
      // Set secure session cookie for Edge Middleware route guarding (BLK-03)
      const isSecure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `hv_admin_jwt=${data.access_token}; path=/; max-age=900; SameSite=Lax${isSecure}`;
    }
    return data;
  },

  async verifyAdmin(): Promise<{ authenticated: boolean; admin: any; role: AdminRole; permissions: string[]; redirect_url: string }> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/auth/verify`);
    if (!res.ok) {
      throw new Error(`Admin session expired or unauthorized (Status: ${res.status})`);
    }
    const data = await res.json();
    if (typeof window !== "undefined" && data.admin) {
      sessionStorage.setItem(ADMIN_USER_KEY, JSON.stringify({
        ...data.admin,
        role: data.role || data.admin.role,
        permissions: data.permissions || [],
        redirect_url: data.redirect_url
      }));
    }
    return data;
  },

  getStoredUser(): AdminUserSession | null {
    if (typeof window === "undefined") return null;
    const raw = sessionStorage.getItem(ADMIN_USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  isSuperAdmin(): boolean {
    const user = this.getStoredUser();
    return user?.role === "SUPER_ADMIN";
  },

  isFinanceAdmin(): boolean {
    const user = this.getStoredUser();
    return user?.role === "FINANCE_ADMIN";
  },

  hasPermission(permission: string): boolean {
    const user = this.getStoredUser();
    if (!user) return false;
    if (user.role === "SUPER_ADMIN") return true;
    if (!user.permissions) return false;
    return user.permissions.includes(permission) || user.permissions.includes("admin.full_access");
  },

  async logout(): Promise<void> {
    try {
      await authenticatedFetch(`${BACKEND_URL}/api/admin/auth/logout`, { method: "POST" });
    } catch {}
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      sessionStorage.removeItem(ADMIN_REFRESH_KEY);
      sessionStorage.removeItem(ADMIN_USER_KEY);
      sessionStorage.removeItem(LAST_ACTIVITY_KEY);
      // Clear cookie on logout
      document.cookie = "hv_admin_jwt=; path=/; max-age=0; SameSite=Lax";
      window.location.href = "/admin/login";
    }
  },

  // ── DASHBOARD ──
  async getDashboard(days: number = 14): Promise<AdminDashboardData> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/dashboard?days=${days}`);
    if (!res.ok) throw new Error("Failed to load admin dashboard");
    return res.json();
  },

  // ── USERS ──
  async getUsers(search?: string, plan?: string): Promise<AdminUser[]> {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (plan) params.append("plan", plan);
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/users?${params.toString()}`);
    if (!res.ok) throw new Error("Failed to load users");
    return res.json();
  },

  async getUser360(userId: string): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/users/${userId}`);
    if (!res.ok) throw new Error("Failed to load user 360 profile");
    return res.json();
  },

  async viewResumeContent(userId: string): Promise<{ content: string; metadata: any; access_logged: boolean }> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/users/${userId}/resume-view`);
    if (!res.ok) throw new Error("Failed to inspect resume content");
    return res.json();
  },

  async updateUserStatus(userId: string, status: "ACTIVE" | "SUSPENDED", reason: string = "Administrative review"): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/users/${userId}/status`, {
      method: "POST",
      body: JSON.stringify({ status, reason }),
    });
    if (!res.ok) throw new Error("Failed to update user status");
    return res.json();
  },

  async updateUserPlan(userId: string, plan: "FREE" | "PRO" | "PRO_PLUS", reason: string = "Administrative override"): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/users/${userId}/plan`, {
      method: "POST",
      body: JSON.stringify({ plan, reason }),
    });
    if (!res.ok) throw new Error("Failed to update user plan");
    return res.json();
  },

  async resetUserPassword(userId: string, reason: string = "User requested password reset"): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/users/${userId}/reset-password`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    });
    if (!res.ok) throw new Error("Failed to trigger password reset");
    return res.json();
  },

  async deleteUser(userId: string, reason: string = "Admin deletion"): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/users/${userId}?reason=${encodeURIComponent(reason)}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete user");
    return res.json();
  },

  // ── PAYMENTS & REVENUE ──
  async getPayments(statusFilter?: string, plan?: string, search?: string): Promise<AdminPayment[]> {
    const params = new URLSearchParams();
    if (statusFilter) params.append("status_filter", statusFilter);
    if (plan && plan !== "ALL") params.append("plan", plan);
    if (search) params.append("search", search);
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/payments?${params.toString()}`);
    if (!res.ok) throw new Error("Failed to load payments");
    return res.json();
  },

  async getPaymentDetails(paymentId: string): Promise<AdminPayment> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/payments/${paymentId}`);
    if (!res.ok) throw new Error("Failed to load payment details");
    return res.json();
  },

  async getPaymentProofBlob(paymentId: string): Promise<Blob> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/payments/${paymentId}/proof-image`);
    if (res.ok) {
      return res.blob();
    }
    const fallbackRes = await authenticatedFetch(`${BACKEND_URL}/api/payments/${paymentId}/proof`);
    if (!fallbackRes.ok) {
      throw new Error("Payment proof screenshot could not be loaded.");
    }
    return fallbackRes.blob();
  },

  async verifyPayment(paymentId: string, adminNote: string = "Payment verified successfully."): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/payments/${paymentId}/approve`, {
      method: "POST",
      body: JSON.stringify({ admin_note: adminNote }),
    });
    if (!res.ok) throw new Error("Failed to verify payment");
    return res.json();
  },

  async rejectPayment(paymentId: string, reason: string): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/payments/${paymentId}/reject`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    });
    if (!res.ok) throw new Error("Failed to reject payment");
    return res.json();
  },

  async requestPaymentInfo(paymentId: string, note: string): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/payments/${paymentId}/request-info`, {
      method: "POST",
      body: JSON.stringify({ note }),
    });
    if (!res.ok) throw new Error("Failed to request clarification on payment");
    return res.json();
  },

  async getPaymentConfig(): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/payments/config`);
    if (!res.ok) throw new Error("Failed to load payment gateway configuration");
    return res.json();
  },

  async updatePaymentConfig(configData: {
    payee_name?: string;
    upi_id?: string;
    is_active?: boolean;
    instructions?: string;
    support_email?: string;
    qr_image_url?: string;
  }): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/payments/config`, {
      method: "POST",
      body: JSON.stringify(configData),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to update payment configuration");
    }
    return res.json();
  },

  async uploadPaymentQr(file: File): Promise<{ success: boolean; message: string; qr_image_url: string; config: any }> {
    const formData = new FormData();
    formData.append("file", file);
    const token = getStoredToken();
    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await fetch(`${BACKEND_URL}/api/admin/payments/config/upload-qr`, {
      method: "POST",
      headers,
      body: formData,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to upload payment QR code");
    }
    return res.json();
  },

  // ── SUBSCRIPTIONS ──
  async getSubscriptions(): Promise<AdminSubscription[]> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/subscriptions`);
    if (!res.ok) throw new Error("Failed to load subscriptions");
    return res.json();
  },

  async extendSubscription(subId: string, days: number = 30, reason: string = "Manual extension"): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/subscriptions/${subId}/extend`, {
      method: "POST",
      body: JSON.stringify({ days, reason }),
    });
    if (!res.ok) throw new Error("Failed to extend subscription");
    return res.json();
  },

  async cancelSubscription(subId: string, reason: string = "Admin cancellation"): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/subscriptions/${subId}/cancel`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    });
    if (!res.ok) throw new Error("Failed to cancel subscription");
    return res.json();
  },

  // ── JOBS & PROVIDERS ──
  async getJobProviders(): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/jobs/providers`);
    if (!res.ok) throw new Error("Failed to load job providers");
    return res.json();
  },

  async toggleJobProvider(providerId: string, enabled: boolean, reason: string = "Provider status toggle"): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/jobs/providers/${providerId}/toggle`, {
      method: "POST",
      body: JSON.stringify({ enabled, reason }),
    });
    if (!res.ok) throw new Error("Failed to toggle job provider");
    return res.json();
  },

  async getJobsTelemetry(): Promise<{
    providers: Record<string, any>;
    failed_sync_logs: any[];
    curated_jobs: any[];
    total_indexed: number;
  }> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/jobs/telemetry`);
    if (!res.ok) throw new Error("Failed to load jobs telemetry");
    return res.json();
  },

  async disableJobListing(jobId: string, reason: string): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/jobs/disable-listing`, {
      method: "POST",
      body: JSON.stringify({ job_id: jobId, reason }),
    });
    if (!res.ok) throw new Error("Failed to disable job listing");
    return res.json();
  },

  // ── AI ENGINE TELEMETRY ──
  async getAiTelemetry(): Promise<{
    models: any[];
    call_types: any[];
    rate_limit_hits: number;
    fallback_model_trigger_counts: number;
    total_tokens_month: number;
    total_cost_usd: number;
    total_cost_inr: number;
    failures: any[];
  }> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/ai/telemetry`);
    if (!res.ok) throw new Error("Failed to load AI telemetry");
    return res.json();
  },

  async retryAiFailure(failureId: string): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/ai/retry/${failureId}`, {
      method: "POST",
    });
    if (!res.ok) throw new Error("Failed to trigger AI retry");
    return res.json();
  },

  async toggleAiProvider(providerId: "gemini" | "groq", enabled: boolean): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/ai/providers/${providerId}/toggle`, {
      method: "POST",
      body: JSON.stringify({ enabled }),
    });
    if (!res.ok) throw new Error(`Failed to toggle AI provider ${providerId}`);
    return res.json();
  },

  async resetAiCircuit(providerId: "gemini" | "groq"): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/ai/providers/${providerId}/reset-circuit`, {
      method: "POST",
    });
    if (!res.ok) throw new Error(`Failed to reset circuit for ${providerId}`);
    return res.json();
  },

  async updateAiRouting(payload: {
    default_provider?: string;
    fallback_priority?: string[];
    dual_verification_enabled?: boolean;
    consensus_enabled?: boolean;
    task_id?: string;
    task_preferred_provider?: string;
    task_default_mode?: string;
    task_gemini_model?: string;
    task_groq_model?: string;
    task_allow_dual_verification?: boolean;
  }): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/ai/routing`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to update AI routing policy");
    return res.json();
  },

  async updateAiLimits(payload: {
    gemini_daily_requests?: number;
    groq_daily_requests?: number;
    gemini_daily_tokens?: number;
    groq_daily_tokens?: number;
    user_daily_requests?: number;
  }): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/ai/limits`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to update AI quota limits");
    return res.json();
  },

  // ── SETTINGS & PRICING CONFIG ──
  async getSettings(): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/settings`);
    if (!res.ok) throw new Error("Failed to load settings");
    return res.json();
  },

  async updateSettings(settings: any): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/settings`, {
      method: "POST",
      body: JSON.stringify(settings),
    });
    if (!res.ok) throw new Error("Failed to update settings");
    return res.json();
  },

  // ── SECURITY & AUDIT ──
  async getAuditLogs(limit: number = 50, action?: string): Promise<any[]> {
    const params = new URLSearchParams({ limit: limit.toString() });
    if (action) params.append("action", action);
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/audit-logs?${params.toString()}`);
    if (!res.ok) throw new Error("Failed to load audit logs");
    return res.json();
  },

  async getAdmins(): Promise<any[]> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/security/admins`);
    if (!res.ok) throw new Error("Failed to load admin list");
    return res.json();
  },

  async inviteAdmin(email: string, name: string, role: AdminRole = "FINANCE_ADMIN", initialPassword?: string): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/security/admins/invite`, {
      method: "POST",
      body: JSON.stringify({ email, name, role, initial_password: initialPassword }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Failed to invite admin" }));
      throw new Error(err.detail || "Failed to invite admin");
    }
    return res.json();
  },

  async toggleAdminStatus(adminId: string, status: "ACTIVE" | "SUSPENDED", reason: string = "Status change"): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/security/admins/${adminId}/status`, {
      method: "POST",
      body: JSON.stringify({ status, reason }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Failed to toggle admin status" }));
      throw new Error(err.detail || "Failed to toggle admin status");
    }
    return res.json();
  },

  async updateAdminRole(adminId: string, role: AdminRole, reason: string = "Administrative role change"): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/security/admins/${adminId}/role`, {
      method: "POST",
      body: JSON.stringify({ role, reason }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Failed to update admin role" }));
      throw new Error(err.detail || "Failed to update admin role");
    }
    return res.json();
  },

  async deleteAdmin(adminId: string): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/security/admins/${adminId}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Failed to delete admin" }));
      throw new Error(err.detail || "Failed to delete admin");
    }
    return res.json();
  },

  // ── SUPPORT TICKETS (Part 16) ──
  async getSupportTickets(): Promise<any[]> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/support-tickets`);
    if (!res.ok) throw new Error("Failed to load support tickets");
    return res.json();
  },

  async replySupportTicket(ticketId: string, reply: string, status: string): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/support-tickets/${ticketId}/reply`, {
      method: "POST",
      body: JSON.stringify({ reply, status }),
    });
    if (!res.ok) throw new Error("Failed to reply to support ticket");
    return res.json();
  },

  // ── SYSTEM HEALTH (Part 17) ──
  async getSystemHealth(): Promise<{
    overall_status: string;
    uptime_percentage: number;
    last_checked: string;
    services: Array<{
      name: string;
      category: string;
      status: string;
      response_time_ms: number;
      error_rate: string;
      last_checked: string;
      active_providers?: string[];
    }>;
  }> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/system-health`);
    if (!res.ok) throw new Error("Failed to load system health telemetry");
    return res.json();
  },

  // ── TAXONOMY & CAREER CATALOG ──
  async getTaxonomyStreams(): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/taxonomy/streams`);
    if (!res.ok) throw new Error("Failed to load career taxonomy streams");
    return res.json();
  },

  async getTaxonomyHierarchy(): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/taxonomy/hierarchy`);
    if (!res.ok) throw new Error("Failed to load taxonomy hierarchy");
    return res.json();
  },

  async getTaxonomyTree(): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/taxonomy/tree`);
    if (!res.ok) throw new Error("Failed to load taxonomy tree");
    return res.json();
  },

  async saveTaxonomyItem(category: string, itemData: any): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/taxonomy/item`, {
      method: "POST",
      body: JSON.stringify({ category, item_data: itemData }),
    });
    if (!res.ok) throw new Error("Failed to save taxonomy item");
    return res.json();
  },

  async toggleTaxonomyItem(category: string, itemId: string, active: boolean): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/taxonomy/toggle`, {
      method: "POST",
      body: JSON.stringify({ category, item_id: itemId, active }),
    });
    if (!res.ok) throw new Error("Failed to toggle taxonomy item");
    return res.json();
  },

  async registerTaxonomyStream(streamData: {
    stream_key: string;
    display_name: string;
    discipline?: string;
    keywords: string[];
    core_technical_focus: string[];
    recommended_target_roles: string[];
    bridge_skills_to_tech?: string[];
  }): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/taxonomy/streams`, {
      method: "POST",
      body: JSON.stringify(streamData),
    });
    if (!res.ok) throw new Error("Failed to register taxonomy stream");
    return res.json();
  },

  // ── DEDICATED FINANCE OPERATIONS (FINANCE_ADMIN & SUPER_ADMIN) ──
  async getFinanceOverview(days: number = 14): Promise<{
    success: boolean;
    range_days?: number;
    metrics: {
      total_revenue_inr: number;
      monthly_revenue_inr: number;
      today_revenue_inr: number;
      estimated_mrr_inr: number;
      total_transactions_count: number;
      approved_count: number;
      pending_count: number;
      rejected_count: number;
      refunded_count: number;
      total_refunded_amount_inr: number;
      success_rate_pct: number;
      gateway_status: string;
      subscribers: {
        free: number;
        pro: number;
        pro_99?: number;
        pro_199?: number;
        total_active_accounts: number;
      };
    };
    trends?: {
      revenue_daily: Array<{ date: string; revenue_inr: number; transactions: number }>;
      payment_status_distribution: Array<{ label: string; count: number; color?: string }>;
    };
    recent_transactions: any[];
  }> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/finance/overview?days=${days}`);
    if (!res.ok) throw new Error("Failed to load financial overview");
    return res.json();
  },

  async getFinancePayments(search?: string, statusFilter?: string, plan?: string): Promise<any[]> {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (statusFilter) params.append("status_filter", statusFilter);
    if (plan && plan !== "ALL") params.append("plan", plan);
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/finance/payments?${params.toString()}`);
    if (!res.ok) throw new Error("Failed to load financial transaction ledger");
    return res.json();
  },

  async getFinanceSubscriptions(): Promise<any[]> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/finance/subscriptions`);
    if (!res.ok) throw new Error("Failed to load customer subscription records");
    return res.json();
  },

  async activateSubscription(payload: {
    user_email: string;
    plan_id: "PRO_99" | "PRO_950" | "PRO_199";
    duration_days?: number;
    utr_reference?: string;
    reason: string;
  }): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/finance/subscriptions/activate`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Failed to activate subscription" }));
      throw new Error(err.detail || "Failed to activate subscription");
    }
    return res.json();
  },

  async getFinanceRefunds(): Promise<any[]> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/finance/refunds`);
    if (!res.ok) throw new Error("Failed to load refund records");
    return res.json();
  },

  async initiateRefund(paymentId: string, reason: string, amount?: number): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/finance/refunds/initiate`, {
      method: "POST",
      body: JSON.stringify({ payment_id: paymentId, reason, amount }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Failed to initiate refund" }));
      throw new Error(err.detail || "Failed to initiate refund workflow");
    }
    return res.json();
  },

  async getFinanceReconciliation(): Promise<{
    gateway: string;
    reconciliation_status: string;
    total_records: number;
    reconciled_count: number;
    pending_count: number;
    discrepancy_count: number;
    matched_volume_inr: number;
    last_synced_at: string;
    discrepancy_items: any[];
  }> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/finance/reconciliation`);
    if (!res.ok) throw new Error("Failed to load payment reconciliation data");
    return res.json();
  },

  async getFinanceReports(): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/finance/reports`);
    if (!res.ok) throw new Error("Failed to load financial analytics reports");
    return res.json();
  },

  async exportFinanceReport(): Promise<Blob> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/finance/reports/export`);
    if (!res.ok) throw new Error("Failed to export financial report CSV");
    return res.blob();
  },

  async getFinanceAuditLogs(limit: number = 50): Promise<any[]> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/finance/audit?limit=${limit}`);
    if (!res.ok) throw new Error("Failed to load financial audit logs");
    return res.json();
  },

  // ── PRIVACY & COOKIE GOVERNANCE ──
  async getPrivacyGovernance(limit: number = 25): Promise<{
    config: {
      policy_version: string;
      consent_version: number;
      expiration_days: number;
      categories: any[];
      updated_by: string;
      updated_at?: string;
    };
    statistics: {
      total_records: number;
      accepted_all_count: number;
      rejected_optional_count: number;
      custom_count: number;
      opt_in_rates: Record<string, number>;
    };
    recent_records: any[];
    audit_logs: any[];
  }> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/privacy/overview?limit=${limit}`);
    if (!res.ok) throw new Error("Failed to load cookie & privacy governance overview");
    return res.json();
  },

  async updatePrivacyGovernance(payload: {
    policy_version?: string;
    expiration_days?: number;
    categories_config?: any[];
    reason?: string;
  }): Promise<any> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/admin/privacy/config`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Failed to update cookie configuration" }));
      throw new Error(err.detail || "Failed to update cookie configuration");
    }
    return res.json();
  },

  // ── RESEND EMAIL LOGS & DELIVERY TELEMETRY ──
  async getEmailLogs(params: {
    statusFilter?: string;
    emailType?: string;
    search?: string;
    days?: number;
    page?: number;
    limit?: number;
  } = {}): Promise<{
    logs: Array<{
      id: string;
      email_type: string;
      category: string;
      recipient_email: string;
      subject: string;
      status: string;
      provider: string;
      provider_message_id?: string;
      attempt_count: number;
      failure_reason?: string;
      related_entity_id?: string;
      created_at?: string;
      delivered_at?: string;
    }>;
    total: number;
    summary: Record<string, number>;
    config_status: {
      resend_configured: boolean;
      webhook_configured: boolean;
      email_from: string;
      support_email: string;
    };
  }> {
    const qs = new URLSearchParams();
    if (params.statusFilter) qs.set("status_filter", params.statusFilter);
    if (params.emailType) qs.set("email_type", params.emailType);
    if (params.search) qs.set("search", params.search);
    if (params.days) qs.set("days", String(params.days));
    if (params.page) qs.set("page", String(params.page));
    if (params.limit) qs.set("limit", String(params.limit));
    const res = await authenticatedFetch(`${BACKEND_URL}/api/v1/admin/email-logs?${qs.toString()}`);
    if (!res.ok) throw new Error("Failed to load Resend email logs");
    return res.json();
  },

  async retryEmailLog(logId: string): Promise<{ success: boolean; log_id?: string; status?: string }> {
    const res = await authenticatedFetch(`${BACKEND_URL}/api/v1/admin/email-logs/${encodeURIComponent(logId)}/retry`, {
      method: "POST",
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: "Failed to retry email delivery" }));
      throw new Error(err.detail || "Failed to retry email delivery");
    }
    return res.json();
  },
};

export default adminService;
