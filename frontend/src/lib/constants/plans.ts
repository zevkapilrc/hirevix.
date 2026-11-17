/**
 * Hirevix Centralized Plan Configuration (Client-side)
 * Synchronized with backend/app/core/plans.py
 */

export interface PlanConfig {
  id: "FREE" | "PRO_99" | "PRO_199";
  name: string;
  displayName: string;
  badge: string;
  price: number;
  currency: string;
  billingInterval: string;
  durationDays: number;
  isPaid: boolean;
  popular?: boolean;
  features: string[];
}

export const PLANS: Record<string, PlanConfig> = {
  FREE: {
    id: "FREE",
    name: "Free",
    displayName: "Free",
    badge: "Community",
    price: 0,
    currency: "INR",
    billingInterval: "forever",
    durationDays: 0,
    isPaid: false,
    features: [
      "1 master resume profile",
      "Basic ATS keyword match and scoring",
      "Standard interview practice",
      "Public job matches access",
      "Career path explorer",
    ],
  },
  PRO_99: {
    id: "PRO_99",
    name: "Pro Monthly",
    displayName: "Pro Monthly",
    badge: "Recommended",
    price: 99,
    currency: "INR",
    billingInterval: "monthly",
    durationDays: 30,
    isPaid: true,
    popular: true,
    features: [
      "Unlimited ATS resume audits",
      "Role blueprints across major industries",
      "Interactive mock interview practice with live feedback",
      "Career path salary and market benchmarks",
      "Personalized job matches and gap analysis",
      "Downloadable tailored resume packs",
    ],
  },
  PRO_199: {
    id: "PRO_199",
    name: "Pro Annual",
    displayName: "Pro Annual",
    badge: "Best Value",
    price: 199,
    currency: "INR",
    billingInterval: "yearly",
    durationDays: 365,
    isPaid: true,
    features: [
      "All Pro Features Included for 365 Days",
      "Direct Employer & Recruiter Match Engine",
      "Autonomous Career Copilot & Roadmap",
      "Executive Document Studio & Cover Letters",
      "Dedicated Verified Candidate Badge",
      "Priority Verification & VIP Placement Support",
    ],
  },
};

export const CANONICAL_PLANS: PlanConfig[] = [
  PLANS.FREE,
  PLANS.PRO_99,
  PLANS.PRO_199,
];

export function resolvePlanConfig(planId: string): PlanConfig {
  const norm = (planId || "").trim().toLowerCase();
  if (
    norm === "pro" ||
    norm === "pro_99" ||
    norm === "pro99" ||
    norm === "monthly" ||
    norm === "pro_monthly"
  ) {
    return PLANS.PRO_99;
  }
  if (
    norm === "pro_plus" ||
    norm === "pro_199" ||
    norm === "pro199" ||
    norm === "pro_advanced" ||
    norm === "advanced" ||
    norm === "annual" ||
    norm === "yearly" ||
    norm === "pro_annual" ||
    norm === "pro_yearly" ||
    norm === "executive"
  ) {
    return PLANS.PRO_199;
  }
  return PLANS.FREE;
}
