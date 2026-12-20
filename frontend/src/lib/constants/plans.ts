/**
 * Hirevix. Centralized Plan Configuration (Client-side)
 * Synchronized with backend/app/core/plans.py
 *
 * Strategy: Generous Permanent Free Tier (₹0 forever, no watermark)
 * and affordable Pro Plan (₹99/member/month).
 */

export interface PlanLimits {
  activeResumes: number;
  pdfDownloadsPerMonth: number;
  resumeAnalysesPerMonth: number;
  aiWritingActionsPerMonth: number;
  coverLetters: number;
  interviewSessionsPerMonth: number;
  aiAssistantMessagesPerMonth: number;
  savedJobs: number;
  freeTemplatesCount: number;
  allTemplatesUnlocked: boolean;
  pdfWatermark: boolean;
  advancedAts: boolean;
  unlimitedEditing: boolean;
  unlimitedLearning: boolean;
  permanentFree: boolean;
}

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
  limits: PlanLimits;
  features: string[];
}

export const FREE_PLAN_LIMITS: PlanLimits = {
  activeResumes: 3,
  pdfDownloadsPerMonth: 10,
  resumeAnalysesPerMonth: 5,
  aiWritingActionsPerMonth: 10,
  coverLetters: 3,
  interviewSessionsPerMonth: 5,
  aiAssistantMessagesPerMonth: 30,
  savedJobs: 25,
  freeTemplatesCount: 15,
  allTemplatesUnlocked: false,
  pdfWatermark: false,
  advancedAts: false,
  unlimitedEditing: true,
  unlimitedLearning: true,
  permanentFree: true,
};

export const PRO_PLAN_LIMITS: PlanLimits = {
  activeResumes: 10,
  pdfDownloadsPerMonth: 30,
  resumeAnalysesPerMonth: 25,
  aiWritingActionsPerMonth: 150,
  coverLetters: 25,
  interviewSessionsPerMonth: 20,
  aiAssistantMessagesPerMonth: 500,
  savedJobs: 200,
  freeTemplatesCount: 999,
  allTemplatesUnlocked: true,
  pdfWatermark: false,
  advancedAts: true,
  unlimitedEditing: true,
  unlimitedLearning: true,
  permanentFree: false,
};

export const PLANS: Record<string, PlanConfig> = {
  FREE: {
    id: "FREE",
    name: "Free",
    displayName: "Free (₹0 · Permanent)",
    badge: "Permanent Free",
    price: 0,
    currency: "INR",
    billingInterval: "forever",
    durationDays: 0,
    isPaid: false,
    limits: FREE_PLAN_LIMITS,
    features: [
      "3 active resumes",
      "Unlimited editing & section items",
      "15+ selected professional resume templates",
      "10 PDF downloads per month (no watermark)",
      "5 AI resume analyses per month",
      "10 AI writing actions per month",
      "3 cover letters",
      "Basic ATS score & feedback",
      "5 interview practice sessions per month",
      "30 AI Career Assistant messages per month",
      "25 saved jobs",
      "Unlimited Learning skills & free resources",
      "Permanent access — no trial expiry",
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
    isPerSeat: true,
    limits: PRO_PLAN_LIMITS,
    features: [
      "10 active resumes",
      "All professional resume templates",
      "Unlimited resume editing & section items",
      "30 PDF downloads per month (no watermark)",
      "25 AI resume analyses per month",
      "150 AI writing actions per month",
      "25 cover letters",
      "Advanced ATS analysis & recommendations",
      "20 interview practice sessions per month",
      "500 AI Career Assistant messages per month",
      "200 saved jobs",
      "Unlimited Learning skills & progress tracking",
      "Access to all available premium features",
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
    limits: PRO_PLAN_LIMITS,
    features: [
      "All Pro Monthly features included for 365 days",
      "Effective ₹79/month (20% discount off ₹1,188/yr)",
      "10 active resumes & all professional templates",
      "30 PDF downloads/month & 25 AI resume analyses/month",
      "150 AI writing actions/month & 25 cover letters",
      "20 interview sessions/month & 500 AI assistant messages/month",
      "200 saved jobs & unlimited Learning skills",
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
    limits: PRO_PLAN_LIMITS,
    features: [
      "All Pro Features Included for 365 Days",
      "10 active resumes & all professional templates",
      "30 PDF downloads/month & 25 AI resume analyses/month",
      "150 AI writing actions/month & 25 cover letters",
      "200 saved jobs & unlimited Learning skills",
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
