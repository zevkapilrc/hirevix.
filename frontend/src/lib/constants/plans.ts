/**
 * Hirevix Centralized Plan Configuration (Client-side)
 * Synchronized with backend/app/core/plans.py
 */

export interface PlanConfig {
  id: "FREE" | "PRO_99" | "PRO_199" | "ENTERPRISE_149";
  name: string;
  displayName: string;
  badge: string;
  price: number;
  currency: string;
  billingInterval: string;
  durationDays: number;
  isPaid: boolean;
  popular?: boolean;
  isPerSeat?: boolean;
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
      "Build your first resume",
      "2 ATS analyses every month",
      "Basic career roadmap",
      "2 mock interviews every month",
      "Explore jobs and learning resources",
      "5 AI requests every day",
    ],
  },
  PRO_99: {
    id: "PRO_99",
    name: "Pro Monthly",
    displayName: "Pro Monthly",
    badge: "Most Popular",
    price: 99,
    currency: "INR",
    billingInterval: "monthly",
    durationDays: 30,
    isPaid: true,
    popular: true,
    features: [
      "10 active resumes",
      "30 full ATS analyses every month",
      "30 JD tailorings every month",
      "All premium resume templates",
      "Career Twin and Skill Passport",
      "30 mock interviews every month",
      "Unlimited saved jobs and applications",
      "50 AI requests every day",
    ],
  },
  ENTERPRISE_149: {
    id: "ENTERPRISE_149",
    name: "Enterprise",
    displayName: "Enterprise",
    badge: "Organizations",
    price: 149,
    currency: "INR",
    billingInterval: "monthly",
    durationDays: 30,
    isPaid: true,
    isPerSeat: true,
    features: [
      "Everything included in Pro",
      "60 ATS analyses per member/month",
      "60 mock interviews per member/month",
      "Dedicated team workspace",
      "Centralized member management",
      "Organization admin dashboard",
      "Team skill gap analytics",
      "Placement readiness reports",
      "Bulk member onboarding",
      "Centralized billing",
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
  PLANS.ENTERPRISE_149,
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
    norm === "enterprise" ||
    norm === "enterprise_149" ||
    norm === "enterprise149" ||
    norm === "org" ||
    norm === "organization" ||
    norm === "team" ||
    norm === "college"
  ) {
    return PLANS.ENTERPRISE_149;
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
