/**
 * Hirevix. Centralized Plan Configuration (Client-side)
 * Synchronized with backend/app/core/plans.py
 */

export interface PlanConfig {
  id: "FREE" | "PRO_99" | "PRO_950" | "PRO_199";
  name: string;
  displayName: string;
  badge: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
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
  PRO_950: {
    id: "PRO_950",
    name: "Pro Annual",
    displayName: "Pro Annual",
    badge: "Save 20%",
    price: 950,
    originalPrice: 1188,
    discountPercent: 20,
    currency: "INR",
    billingInterval: "yearly",
    durationDays: 365,
    isPaid: true,
    features: [
      "All Pro Monthly features included for 365 days",
      "Effective ₹79/month (20% discount off ₹1,188/yr)",
      "All 110+ premium resume, cover letter & branding templates",
      "30 full ATS analyses & 30 JD tailorings every month",
      "Career Twin, Skill Passport & 30 mock interviews every month",
      "Priority verification & 50 AI requests every day",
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
  PLANS.PRO_950,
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
    norm === "annual" ||
    norm === "yearly" ||
    norm === "pro_annual" ||
    norm === "pro_yearly" ||
    norm === "pro_950" ||
    norm === "pro950"
  ) {
    return PLANS.PRO_950;
  }
  if (
    norm === "pro_plus" ||
    norm === "pro_199" ||
    norm === "pro199" ||
    norm === "pro_advanced" ||
    norm === "advanced" ||
    norm === "executive"
  ) {
    return PLANS.PRO_199;
  }
  return PLANS.FREE;
}
