"use client";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";

const ENTERPRISE_ORG_KEY = "hv_enterprise_org";
const ENTERPRISE_USER_KEY = "hv_enterprise_user";

export interface EnterpriseOrganization {
  id: string;
  name: string;
  slug: string;
  domain: string;
  type: string;
  subscription_tier: string;
  logo_url: string;
  branding_color: string;
  sso_enabled: boolean;
  sso_provider: string;
}

export interface EnterpriseKPIs {
  total_employees: number;
  active_users: number;
  profile_completion_pct: number;
  average_career_score: number;
  skill_coverage_pct: number;
  learning_progress_pct: number;
  internal_mobility_pct: number;
  open_opportunities: number;
}

export interface EnterpriseEmployee {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  level: string;
  location: string;
  career_score: number;
  skill_score: number;
  learning_progress: number;
  profile_status: "COMPLETE" | "IN_PROGRESS" | "PENDING";
  last_active: string;
  skills: string[];
  target_role?: string;
  career_trajectory?: string[];
  learning_path?: string;
}

export interface EnterpriseTeam {
  id: string;
  name: string;
  headcount: number;
  lead: string;
  average_career_score: number;
  skill_coverage_pct: number;
  learning_progress_pct: number;
  open_opportunities: number;
  top_skills: string[];
}

export interface EnterpriseTalentGap {
  skill: string;
  priority: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  affected_roles: number;
  current_coverage_pct: number;
  trend: string;
}

export interface EnterpriseWorkforceInsight {
  id: string;
  type: "AI_RECOMMENDATION" | "VERIFIED_FINDING";
  title: string;
  description: string;
  impact: string;
  category: "INTERNAL_MOBILITY" | "SKILL_GAP" | "CAREER_DEVELOPMENT";
  is_ai_generated?: boolean;
}

export interface EnterpriseInternalOpportunity {
  id: string;
  title: string;
  department: string;
  location: string;
  required_skills: string[];
  recommended_internal_candidates: Array<{
    id: string;
    name: string;
    match_pct: number;
    current_role: string;
  }>;
  status: string;
  posted_date: string;
}

export interface EnterpriseBilling {
  plan: string;
  tier: string;
  total_seats: number;
  assigned_seats: number;
  available_seats: number;
  seat_utilization_pct: number;
  billing_cycle: string;
  next_renewal: string;
  annual_contract_value: string;
  invoices: Array<{
    id: string;
    date: string;
    amount: string;
    status: string;
  }>;
}

export const enterpriseService = {
  // ── OVERVIEW & KPIS ──
  async getOverview(): Promise<{ organization: EnterpriseOrganization; kpis: EnterpriseKPIs }> {
    const res = await fetch(`${BACKEND_URL}/api/v1/enterprise/overview`);
    if (!res.ok) throw new Error("Failed to load enterprise overview");
    return res.json();
  },

  // ── PEOPLE / DIRECTORY ──
  async getPeople(params?: { search?: string; department?: string; role?: string }): Promise<EnterpriseEmployee[]> {
    const query = new URLSearchParams();
    if (params?.search) query.append("search", params.search);
    if (params?.department) query.append("department", params.department);
    if (params?.role) query.append("role", params.role);
    const url = `${BACKEND_URL}/api/v1/enterprise/people${query.toString() ? `?${query.toString()}` : ""}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to load enterprise people directory");
    return res.json();
  },

  // ── TEAMS ──
  async getTeams(): Promise<EnterpriseTeam[]> {
    const res = await fetch(`${BACKEND_URL}/api/v1/enterprise/teams`);
    if (!res.ok) throw new Error("Failed to load enterprise teams");
    return res.json();
  },

  // ── TALENT INTELLIGENCE ──
  async getTalentIntelligence(): Promise<{
    top_skill_gaps: EnterpriseTalentGap[];
    ai_workforce_insights: EnterpriseWorkforceInsight[];
  }> {
    const res = await fetch(`${BACKEND_URL}/api/v1/enterprise/talent`);
    if (!res.ok) throw new Error("Failed to load talent intelligence data");
    return res.json();
  },

  // ── INTERNAL MOBILITY & OPPORTUNITIES ──
  async getOpportunities(): Promise<EnterpriseInternalOpportunity[]> {
    const res = await fetch(`${BACKEND_URL}/api/v1/enterprise/opportunities`);
    if (!res.ok) throw new Error("Failed to load internal mobility opportunities");
    return res.json();
  },

  // ── CAREER PATH ASSIGNMENT ──
  async assignDevelopmentPlan(data: {
    employee_id: string;
    target_role: string;
    recommended_skills: string[];
    notes?: string;
  }): Promise<any> {
    const res = await fetch(`${BACKEND_URL}/api/v1/enterprise/people/${data.employee_id}/assign-path`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to assign development plan");
    return res.json();
  },

  // ── REPORTS ──
  async getReports(): Promise<any[]> {
    const res = await fetch(`${BACKEND_URL}/api/v1/enterprise/reports`);
    if (!res.ok) throw new Error("Failed to load enterprise reports");
    return res.json();
  },

  // ── BILLING & SEATS ──
  async getBilling(): Promise<EnterpriseBilling> {
    const res = await fetch(`${BACKEND_URL}/api/v1/enterprise/billing`);
    if (!res.ok) throw new Error("Failed to load enterprise billing");
    return res.json();
  },

  // ── INTEGRATIONS ──
  async getIntegrations(): Promise<any[]> {
    const res = await fetch(`${BACKEND_URL}/api/v1/enterprise/integrations`);
    if (!res.ok) throw new Error("Failed to load enterprise integrations");
    return res.json();
  },

  // ── SETTINGS ──
  async getSettings(): Promise<any> {
    const res = await fetch(`${BACKEND_URL}/api/v1/enterprise/settings`);
    if (!res.ok) throw new Error("Failed to load enterprise settings");
    return res.json();
  },

  async updateSettings(data: any): Promise<any> {
    const res = await fetch(`${BACKEND_URL}/api/v1/enterprise/settings`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update enterprise settings");
    return res.json();
  },

  // ── ACTIVE ORG LOCAL STORAGE ──
  getActiveOrg(): EnterpriseOrganization {
    if (typeof window === "undefined") {
      return {
        id: "org_acme_corp",
        name: "ACME Corporation",
        slug: "acme-corp",
        domain: "acme.corp",
        type: "ENTERPRISE",
        subscription_tier: "ENTERPRISE",
        logo_url: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=200",
        branding_color: "#102844",
        sso_enabled: true,
        sso_provider: "Microsoft Entra ID / SAML 2.0",
      };
    }
    const saved = localStorage.getItem(ENTERPRISE_ORG_KEY);
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return {
      id: "org_acme_corp",
      name: "ACME Corporation",
      slug: "acme-corp",
      domain: "acme.corp",
      type: "ENTERPRISE",
      subscription_tier: "ENTERPRISE",
      logo_url: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=200",
      branding_color: "#102844",
      sso_enabled: true,
      sso_provider: "Microsoft Entra ID / SAML 2.0",
    };
  },

  setActiveOrg(org: EnterpriseOrganization): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(ENTERPRISE_ORG_KEY, JSON.stringify(org));
    }
  }
};

export default enterpriseService;
