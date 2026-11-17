"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  GraduationCap,
  Building2,
  Award,
  Lock,
  Star,
  Flame,
  HelpCircle,
} from "lucide-react";

export type BillingCycle = "monthly" | "annual" | "campus";

export interface PricingFeature {
  text: string;
  included?: boolean;
  highlighted?: boolean;
  tag?: string;
}

export interface PricingPlan {
  id: "FREE" | "PRO" | "EXECUTIVE" | string;
  name: string;
  badge?: string;
  highlightBadge?: string;
  isHighlighted?: boolean;
  description: string;
  prices: {
    monthly: number | string;
    annual: number | string;
    campus?: number | string;
  };
  periodText?: string;
  annualSubtext?: string;
  features: (string | PricingFeature)[];
  ctaText: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  ctaVariant?: "primary" | "secondary" | "outline";
  footnote?: string;
}

export interface Pricing6Props {
  plans?: PricingPlan[];
  billingCycle?: BillingCycle;
  onBillingCycleChange?: (cycle: BillingCycle) => void;
  onSelectPlan?: (planId: "FREE" | "PRO" | "EXECUTIVE" | string) => void;
  currencySymbol?: string;
  title?: string;
  subtitle?: string;
  tagline?: string;
  showBillingToggle?: boolean;
  showTrustBadges?: boolean;
  className?: string;
}

const DEFAULT_PLANS: PricingPlan[] = [
  {
    id: "FREE",
    name: "Free",
    badge: "Free Forever",
    isHighlighted: false,
    description: "Essential tools to start auditing and calibrating your career materials.",
    prices: {
      monthly: 0,
      annual: 0,
      campus: 0,
    },
    periodText: "/ forever",
    features: [
      { text: "3 resume audits per month", included: true },
      { text: "15+ ATS-verified templates", included: true },
      { text: "Resume health score & section breakdown", included: true },
      { text: "Browse active job matches", included: true },
      { text: "Basic AI mock interview practice", included: true },
      { text: "Single-column clean PDF export", included: true },
      { text: "Quantified STAR bullet rewrites", included: false },
      { text: "Unlimited voice interview simulation", included: false },
    ],
    ctaText: "Get Started Free",
    ctaVariant: "secondary",
    footnote: "No credit card required · Instant access",
  },
  {
    id: "PRO",
    name: "Pro Candidate",
    badge: "Pro Candidate",
    highlightBadge: "✦ Most Popular",
    isHighlighted: true,
    description: "Full AI intelligence for active job seekers, career pivots, and rapid hiring.",
    prices: {
      monthly: 99,
      annual: 79,
      campus: 49,
    },
    periodText: "/ month",
    annualSubtext: "Billed ₹948/year · Save 20%",
    features: [
      { text: "Unlimited resume audits & tailored rewrites", included: true, highlighted: true },
      { text: "Quantified STAR bullet impact formulations", included: true, highlighted: true },
      { text: "Interactive 5-year career roadmap & paths", included: true },
      { text: "Personalized job matches & keyword gap scan", included: true },
      { text: "Unlimited voice & technical mock interviews", included: true, highlighted: true },
      { text: "Full access to HIREVIX AI career advisor", included: true },
      { text: "ATS recruiter shortlist score verification", included: true },
      { text: "Priority multi-parser export (PDF & DOCX)", included: true },
    ],
    ctaText: "Upgrade to Pro",
    ctaVariant: "primary",
    footnote: "30-day money-back guarantee · Cancel anytime",
  },
  {
    id: "EXECUTIVE",
    name: "Enterprise",
    badge: "Enterprise",
    isHighlighted: false,
    description: "For universities, bootcamps, and organizations assessing top talent.",
    prices: {
      monthly: 249,
      annual: 199,
      campus: 149,
    },
    periodText: "/ month",
    annualSubtext: "Billed ₹2,388/year · Volume pricing",
    features: [
      { text: "All Pro Candidate features included", included: true },
      { text: "Team-wide skill gap analytics & telemetry", included: true },
      { text: "Internal mobility & talent matching pipeline", included: true },
      { text: "Dedicated 1-on-1 mentor & coach pairing", included: true },
      { text: "Custom ATS API integrations (Lever, Greenhouse)", included: true },
      { text: "Institutional candidate batch scoring", included: true },
      { text: "Dedicated SLA & 24/7 priority support", included: true },
    ],
    ctaText: "Contact Enterprise",
    ctaVariant: "outline",
    footnote: "Custom invoicing & university grants available",
  },
];

export function Pricing6({
  plans = DEFAULT_PLANS,
  billingCycle: controlledBillingCycle,
  onBillingCycleChange,
  onSelectPlan,
  currencySymbol = "₹",
  title = "Choose the plan that fits.",
  subtitle = "Start with what you need and unlock more when you're ready. Transparent institutional pricing.",
  tagline = "Hirevix Pricing · React Bits Pro Block",
  showBillingToggle = true,
  showTrustBadges = true,
  className = "",
}: Pricing6Props) {
  // Local state if not controlled
  const [internalCycle, setInternalCycle] = useState<BillingCycle>("monthly");
  const billingCycle = controlledBillingCycle ?? internalCycle;

  const handleCycleChange = (cycle: BillingCycle) => {
    if (onBillingCycleChange) {
      onBillingCycleChange(cycle);
    } else {
      setInternalCycle(cycle);
    }
  };

  const handlePlanClick = (plan: PricingPlan) => {
    if (plan.onCtaClick) {
      plan.onCtaClick();
      return;
    }
    if (onSelectPlan) {
      onSelectPlan(plan.id);
    }
  };

  return (
    <div className={`w-full font-sans text-navy-900 ${className}`}>
      {/* ── BILLING CYCLE SWITCHER ── */}
      {showBillingToggle && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          {/* Billing Switcher */}
          <div className="flex items-center gap-2 p-1.5 bg-navy-50 border border-slate-200 rounded-xl shadow-xs relative">
            <button
              type="button"
              onClick={() => handleCycleChange("monthly")}
              className={`relative z-10 px-4 py-2 rounded-lg text-xs sm:text-sm font-ui font-semibold transition-colors cursor-pointer ${
                billingCycle === "monthly" ? "text-white" : "text-[#536174] hover:text-navy-900"
              }`}
            >
              {billingCycle === "monthly" && (
                <motion.div
                  layoutId="pricingPillActive"
                  className="absolute inset-0 bg-[#6941F5] rounded-lg shadow-xs"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10">Monthly billing</span>
            </button>

            <button
              type="button"
              onClick={() => handleCycleChange("annual")}
              className={`relative z-10 px-4 py-2 rounded-lg text-xs sm:text-sm font-ui font-semibold transition-colors cursor-pointer flex items-center gap-2 ${
                billingCycle === "annual" ? "text-white" : "text-[#536174] hover:text-navy-900"
              }`}
            >
              {billingCycle === "annual" && (
                <motion.div
                  layoutId="pricingPillActive"
                  className="absolute inset-0 bg-[#6941F5] rounded-lg shadow-xs"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10">Annual billing</span>
              <span
                className={`relative z-10 px-1.5 py-0.5 rounded-full text-[10px] font-ui font-bold border transition-colors ${
                  billingCycle === "annual"
                    ? "bg-white/20 text-white border-white/30"
                    : "bg-[#E8F3EA] text-[#246342] border-[#246342]/20"
                }`}
              >
                Save 20%
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCycleChange("campus")}
              className={`relative z-10 px-4 py-2 rounded-lg text-xs sm:text-sm font-ui font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                billingCycle === "campus" ? "text-white" : "text-[#536174] hover:text-navy-900"
              }`}
            >
              {billingCycle === "campus" && (
                <motion.div
                  layoutId="pricingPillActive"
                  className="absolute inset-0 bg-[#6941F5] rounded-lg shadow-xs"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <GraduationCap size={14} className="relative z-10 shrink-0" />
              <span className="relative z-10">Student pass</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#536174] font-body">
            <ShieldCheck size={15} className="text-[#246342] shrink-0" />
            <span>Cancel, upgrade, or pause subscription anytime.</span>
          </div>
        </div>
      )}

      {/* ── 3-CARD LAYOUT WITH HIGHLIGHTED MIDDLE CARD ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch pt-3 pb-4">
        {plans.map((plan) => {
          const isHighlighted = !!plan.isHighlighted;
          const currentPrice =
            billingCycle === "annual"
              ? plan.prices.annual
              : billingCycle === "campus" && plan.prices.campus !== undefined
              ? plan.prices.campus
              : plan.prices.monthly;

          const isNumericPrice = typeof currentPrice === "number";

          return (
            <motion.div
              key={plan.id}
              whileHover={{ y: isHighlighted ? -4 : -2 }}
              transition={{ duration: 0.2 }}
              className={`relative rounded-xl flex flex-col justify-between transition-all duration-300 ${
                isHighlighted
                  ? "bg-[#FFFFFF] border-2 border-[#6941F5] shadow-md p-7 sm:p-9 lg:-translate-y-2 lg:scale-[1.01] z-20"
                  : "bg-[#FFFFFF] border border-slate-200 shadow-xs hover:shadow-md hover:border-[#CCB8C0] p-7 sm:p-8 z-10"
              }`}
            >
              {/* Highlight Badge */}
              {isHighlighted && plan.highlightBadge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-ui font-bold tracking-wider uppercase bg-[#6941F5] text-white shadow-xs flex items-center gap-1 border border-[#0B1D33]">
                  <Sparkles size={11} className="text-[#F59E0B] fill-[#F59E0B]" />
                  <span>{plan.highlightBadge}</span>
                </div>
              )}

              {/* CARD TOP: HEADER & PRICING */}
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-ui font-semibold px-2.5 py-1 rounded-full border ${
                        isHighlighted
                          ? "bg-navy-50 text-[#17143F] border-slate-200"
                          : "bg-navy-50 text-[#536174] border-slate-200"
                      }`}
                    >
                      {plan.badge || plan.name}
                    </span>

                    {isHighlighted && billingCycle === "annual" && (
                      <span className="text-[11px] font-ui font-bold text-[#246342] bg-[#E8F3EA] border border-[#246342]/20 px-2 py-0.5 rounded-full">
                        Best Value
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-ui font-bold text-navy-900 mt-3 m-0 tracking-tight">
                    {plan.name}
                  </h3>
                  <p className="text-xs sm:text-[13px] font-body text-[#536174] mt-2 leading-relaxed m-0">
                    {plan.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="pt-2 pb-1">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span
                      className={`font-data text-4xl sm:text-5xl font-bold tracking-tight text-navy-900`}
                    >
                      {isNumericPrice ? `${currencySymbol}${currentPrice}` : currentPrice}
                    </span>

                    <span className="text-xs font-ui font-medium text-[#536174]">
                      {plan.periodText || (isNumericPrice && currentPrice === 0 ? "/ forever" : "/ month")}
                    </span>

                    {/* Annual or Campus Discount Pill */}
                    {isNumericPrice && currentPrice > 0 && billingCycle === "annual" && plan.annualSubtext && (
                      <span className="ml-1 text-[11px] font-ui font-bold text-[#246342] bg-[#E8F3EA] border border-[#246342]/20 px-2 py-0.5 rounded-full shadow-2xs">
                        {plan.annualSubtext}
                      </span>
                    )}

                    {isNumericPrice && currentPrice > 0 && billingCycle === "campus" && (
                      <span className="ml-1 text-[11px] font-ui font-bold text-[#365B68] bg-[#EAF2F5] border border-[#365B68]/20 px-2 py-0.5 rounded-full shadow-2xs flex items-center gap-1">
                        <GraduationCap size={12} /> Student pricing
                      </span>
                    )}
                  </div>
                </div>

                {/* Divider */}
                <div className={`h-px ${isHighlighted ? "bg-slate-200" : "bg-slate-200"}`} />

                {/* FEATURES LIST */}
                <div className="space-y-3 pt-1">
                  <div className="text-[11px] font-ui font-bold uppercase tracking-wider text-[#536174]">
                    {isHighlighted ? "Everything in Pro candidate:" : "What's included:"}
                  </div>

                  <ul className="space-y-3 text-xs sm:text-[13px] text-navy-900 font-body list-none p-0 m-0">
                    {plan.features.map((feat, fIdx) => {
                      const isObj = typeof feat === "object";
                      const text = isObj ? feat.text : feat;
                      const isIncluded = isObj ? feat.included ?? true : true;
                      const isFeatHighlighted = isObj ? feat.highlighted : false;

                      return (
                        <li
                          key={fIdx}
                          className={`flex items-start gap-2.5 transition-colors ${
                            !isIncluded ? "text-[#536174] opacity-60" : "text-navy-900"
                          }`}
                        >
                          {isIncluded ? (
                            <span
                              className={`shrink-0 rounded-full p-0.5 mt-0.5 bg-[#E8F3EA] text-[#246342]`}
                            >
                              <CheckCircle2 size={15} className="shrink-0" />
                            </span>
                          ) : (
                            <span className="shrink-0 w-4 h-4 rounded-full bg-navy-50 text-[#536174] flex items-center justify-center text-[10px] mt-0.5">
                              ✕
                            </span>
                          )}

                          <span className={`${isFeatHighlighted ? "font-semibold text-navy-900" : "font-normal text-[#536174]"}`}>
                            {text}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* CARD BOTTOM: CTA BUTTON & FOOTNOTE */}
              <div className="space-y-3 pt-8 mt-6 border-t border-dashed border-slate-200">
                {plan.ctaHref ? (
                  <Link
                    href={plan.ctaHref}
                    className={`w-full py-3 px-4 rounded-lg text-xs sm:text-sm font-ui font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer no-underline text-center ${
                      isHighlighted
                        ? "bg-[#6941F5] hover:bg-[#1B1535] active:bg-[#0B1D33] text-white shadow-xs"
                        : plan.ctaVariant === "outline"
                        ? "bg-[#FFFFFF] hover:bg-navy-50 text-[#17143F] border border-slate-200 shadow-xs"
                        : "bg-[#FFFFFF] hover:bg-navy-50 text-navy-900 border border-slate-200 shadow-xs"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlanClick(plan)}
                    className={`w-full py-3 px-4 rounded-lg text-xs sm:text-sm font-ui font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer text-center border-none ${
                      isHighlighted
                        ? "bg-[#6941F5] hover:bg-[#1B1535] active:bg-[#0B1D33] text-white shadow-xs"
                        : plan.ctaVariant === "outline"
                        ? "bg-[#FFFFFF] hover:bg-navy-50 text-[#17143F] border border-slate-200 shadow-xs"
                        : "bg-[#FFFFFF] hover:bg-navy-50 text-navy-900 border border-slate-200 shadow-xs"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                )}

                {plan.footnote && (
                  <p className="text-[11px] font-body text-center text-[#536174] m-0">
                    {plan.footnote}
                  </p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ── TRUST & COMPLIANCE BADGES ── */}
      {showTrustBadges && (
        <div className="mt-12 p-6 rounded-xl bg-[#FFFFFF] border border-slate-200 shadow-xs grid grid-cols-2 md:grid-cols-4 gap-4 items-center text-center">
          <div className="flex flex-col items-center gap-1.5 p-2">
            <ShieldCheck size={20} className="text-[#246342]" />
            <span className="text-xs font-ui font-bold text-navy-900">100% ATS Verified</span>
            <span className="text-[11px] font-body text-[#536174]">Workday &amp; Lever parsed</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 p-2">
            <Lock size={20} className="text-[#17143F]" />
            <span className="text-xs font-ui font-bold text-navy-900">Bank-Grade Security</span>
            <span className="text-[11px] font-body text-[#536174]">256-bit encrypted checkout</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 p-2">
            <Zap size={20} className="text-[#80500D]" />
            <span className="text-xs font-ui font-bold text-navy-900">Instant Activation</span>
            <span className="text-[11px] font-body text-[#536174]">Zero setup delay</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 p-2">
            <Sparkles size={20} className="text-[#245FA8]" />
            <span className="text-xs font-ui font-bold text-navy-900">UPI &amp; Global Cards</span>
            <span className="text-[11px] font-body text-[#536174]">Google Pay, PhonePe, Cards</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Pricing6;
