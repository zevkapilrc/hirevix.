"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Cancel01Icon,
  LockIcon,
  Shield01Icon,
  SparklesIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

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
    badge: "Starter",
    isHighlighted: false,
    description: "Build your primary A4 resume and run baseline deterministic ATS audits.",
    prices: {
      monthly: 0,
      annual: 0,
      campus: 0,
    },
    periodText: "/ forever",
    features: [
      { text: "A4 Resume Studio & selectable PDF export", included: true },
      { text: "28-point ATS format & readability score", included: true },
      { text: "Core ATS-compliant templates", included: true },
      { text: "Job search & saved application tracker", included: true },
      { text: "JD-specific tailoring diffs", included: false },
    ],
    ctaText: "Start free",
    ctaHref: "/signup",
    ctaVariant: "outline",
    footnote: "No card required - baseline access stays free",
  },
  {
    id: "PRO_99",
    name: "Pro",
    badge: "Active Search",
    highlightBadge: "Most Popular",
    isHighlighted: true,
    description:
      "Complete job-search velocity with JD tailoring, 110+ templates, AI mock interviews, and Career Twin insights.",
    prices: {
      monthly: 99,
      annual: 950,
      campus: 99,
    },
    periodText: "/ 30 days",
    annualSubtext: "Save 20% off ₹1,188/yr · Effective ₹79/mo",
    features: [
      { text: "30 full 28-point ATS audits & gap fixes", included: true, highlighted: true },
      { text: "30 JD-specific resume tailoring snapshots", included: true, highlighted: true },
      { text: "30 AI HR mock interviews with STAR debriefs", included: true },
      { text: "All 110+ resume, cover letter & branding templates", included: true },
      { text: "Career Twin roadmap & Skill Passport", included: true },
    ],
    ctaText: "Pay ₹99/mo",
    ctaHref: "/pricing?plan=PRO_99",
    ctaVariant: "primary",
    footnote: "Transparent manual UPI pass - zero auto-debit",
  },
  {
    id: "PRO_950",
    name: "Pro Annual",
    badge: "Save 20%",
    isHighlighted: false,
    description:
      "Full year of Pro access at 20% discount (₹950 instead of ₹1,188) for uninterrupted interviews and career growth.",
    prices: {
      monthly: 950,
      annual: 950,
      campus: 950,
    },
    periodText: "/ year (365 days)",
    features: [
      { text: "Everything in Pro Monthly for 365 days", included: true },
      { text: "20% annual discount (₹79/mo effective)", included: true },
      { text: "All 110+ templates & unlimited branding exports", included: true },
      { text: "10 active resumes & unlimited job tracking", included: true },
      { text: "50 Helix AI requests every day", included: true },
    ],
    ctaText: "Pay ₹950/yr (Save 20%)",
    ctaHref: "/pricing?plan=PRO_950",
    ctaVariant: "secondary",
    footnote: "One-time UPI payment - zero recurring mandates",
  },
];

export function Pricing6({
  plans = DEFAULT_PLANS,
  billingCycle: controlledBillingCycle,
  onBillingCycleChange,
  onSelectPlan,
  currencySymbol = "₹",
  showBillingToggle = false,
  showTrustBadges = false,
  className = "",
}: Pricing6Props) {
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
    <div data-testid="pricing6-grid-wrapper" className={`w-full font-sans text-[#28252D] ${className}`}>
      {showBillingToggle && (
        <div className="mb-10 flex flex-col items-center justify-between gap-4 border-b border-[#E6E1EC] pb-6 sm:flex-row">
          <div className="relative inline-flex items-center gap-1 rounded-[10px] border border-[#E6E1EC] bg-[#F7F5F2] p-1">
            {(
              [
                { id: "monthly", label: "30-day pass" },
                { id: "annual", label: "Extended" },
              ] as const
            ).map((option) => {
              const active = billingCycle === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleCycleChange(option.id)}
                  className={`relative z-10 cursor-pointer rounded-[8px] px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active ? "text-white" : "text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="pricing6CyclePill"
                      className="absolute inset-0 rounded-[8px] bg-[#5F4A8B]"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-[#575163]">
            <HugeiconsIcon icon={Shield01Icon} size={16} strokeWidth={1.8} className="shrink-0 text-[#0F766E]" />
            <span>Zero recurring auto-debits, upgrade only when needed.</span>
          </div>
        </div>
      )}

      {/* Three cards with highlighted Forest Green & Brushed Brass Pro centerpiece */}
      <div className="grid grid-cols-1 items-stretch gap-6 pt-3 pb-2 lg:grid-cols-3 lg:gap-7">
        {plans.map((plan, index) => {
          const isHighlighted = Boolean(plan.isHighlighted);
          const rawPrice =
            billingCycle === "annual"
              ? plan.prices.annual
              : billingCycle === "campus" && plan.prices.campus !== undefined
                ? plan.prices.campus
                : plan.prices.monthly;
          const isNumericPrice = typeof rawPrice === "number";

          const normalizedFeatures: PricingFeature[] = plan.features.map((f) =>
            typeof f === "string" ? { text: f, included: true } : { included: true, ...f },
          );

          const ctaButton = (
            <button
              type="button"
              onClick={() => handlePlanClick(plan)}
              data-testid={`pricing6-cta-${plan.id.toLowerCase()}`}
              className={`inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] border text-sm font-semibold transition-all whitespace-nowrap ${
                isHighlighted
                  ? "border-[#E5D2B0] bg-[#FEF8D4] text-[#5F4A8B] hover:bg-[#FFFFFF] shadow-[0_8px_22px_-4px_rgba(0,0,0,0.25)]"
                  : plan.ctaVariant === "secondary"
                    ? "border-[#2B5B84] bg-[#2B5B84] text-white hover:bg-[#214768]"
                    : "border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] hover:border-[#5F4A8B] hover:bg-[#F7F5F2]"
              }`}
            >
              <span>{plan.ctaText}</span>
              {(isHighlighted || plan.ctaVariant === "secondary") && (
                <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.8} />
              )}
            </button>
          );

          return (
            <div
              key={plan.id}
              data-testid={`pricing6-card-${index}`}
              className={`relative flex flex-col justify-between rounded-[14px] text-left transition-all duration-300 ${
                isHighlighted
                  ? "z-20 border-2 border-[#49376F] bg-gradient-to-br from-[#392A59] via-[#5F4A8B] to-[#49376F] p-7 text-[#F7F5F2] shadow-[0_24px_56px_-16px_rgba(95,74,139,0.44)] sm:p-8 lg:-translate-y-2"
                  : "z-10 border border-[#E6E1EC] bg-[#F7F5F2] p-7 text-[#28252D] shadow-level-1 hover:border-[#5F4A8B]/60 hover:shadow-level-2 sm:p-8"
              }`}
            >
              {isHighlighted && plan.highlightBadge && (
                <div className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#E5D2B0] bg-[#FEF8D4] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D5422] shadow-md">
                  <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={2} className="text-[#9A6B2F]" />
                  <span>{plan.highlightBadge}</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className={`m-0 type-section-heading font-heading text-xl font-semibold tracking-tight ${isHighlighted ? "text-white" : "text-[#28252D]"}`}>
                    {plan.name}
                  </h3>

                  {plan.badge && (
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        isHighlighted
                          ? "border-[#FEF8D4]/45 bg-[#FEF8D4]/15 text-[#FEF8D4]"
                          : plan.id === "PRO_950"
                            ? "border-[#EDE3AE] bg-[#FEF8D4] text-[#49376F]"
                            : "border-[#D9CEE6] bg-[#E8DFF0] text-[#49376F]"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span
                    data-numeric="true"
                    data-typography-role="dashboard-number"
                    className={`type-dashboard-number font-sans text-[42px] font-semibold leading-none tracking-tight tabular-nums ${isHighlighted ? "text-white" : "text-[#28252D]"}`}
                  >
                    {isNumericPrice ? `${currencySymbol}${rawPrice}` : rawPrice}
                  </span>
                  <span className={`text-sm font-medium ${isHighlighted ? "text-[#F7F5F2]/85" : "text-[#575163]"}`}>
                    {plan.periodText || (isNumericPrice && rawPrice === 0 ? "/ forever" : "/ 30 days")}
                  </span>
                </div>

                <p className={`mt-3 text-sm leading-relaxed ${isHighlighted ? "text-[#F7F5F2]/85" : "text-[#575163]"}`}>
                  {plan.description}
                </p>

                <div className={`my-6 h-px w-full ${isHighlighted ? "bg-white/15" : "bg-[#E6E1EC]"}`} />

                <ul className="m-0 list-none space-y-3 p-0 text-sm">
                  {normalizedFeatures.map((feat) => {
                    const included = feat.included !== false;
                    return (
                      <li key={feat.text} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            !included
                              ? "bg-[#E8DFF0] text-[#7E778B]"
                              : isHighlighted
                                ? "bg-[#0F766E]/35 border border-[#5EEAD4]/35 text-[#99F6E4]"
                                : "bg-[#E3F4EC] border border-[#B8DFCD] text-[#1E7A55]"
                          }`}
                        >
                          {included ? (
                            <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.2} />
                          ) : (
                            <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2} />
                          )}
                        </span>
                        <span
                          className={
                            !included
                              ? "text-[#7E778B] line-through"
                              : isHighlighted
                                ? "text-white/95"
                                : "text-[#28252D]"
                          }
                        >
                          {feat.text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className={`mt-7 border-t pt-5 ${isHighlighted ? "border-white/15" : "border-[#E6E1EC]"}`}>
                {plan.ctaHref && !onSelectPlan && !plan.onCtaClick ? (
                  <Link href={plan.ctaHref} className="block no-underline">
                    {ctaButton}
                  </Link>
                ) : (
                  ctaButton
                )}

                {plan.footnote && (
                  <p className={`mt-2.5 text-center text-[11px] ${isHighlighted ? "text-[#F7F5F2]/75" : "text-[#7E778B]"}`}>
                    {plan.footnote}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showTrustBadges && (
        <div className="mt-6 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
          {[
            {
              label: "No automatic renewals",
              desc: "Pay cleanly via UPI or card only when you choose to renew.",
              tone: "border-[#E5D2B0] bg-[#FEF8D4] text-[#9A6B2F]",
            },
            {
              label: "Zero data lock-in",
              desc: "Export your A4 resumes and verified records anytime.",
              tone: "border-[#BED4EB] bg-[#EAF1F8] text-[#2B5B84]",
            },
            {
              label: "Free tier stays useful",
              desc: "Authoring and baseline 28-point ATS diagnostics stay free forever.",
              tone: "border-[#B5DFDA] bg-[#E5F4F2] text-[#0F766E]",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-3 rounded-[12px] border border-[#E6E1EC] bg-[#F7F5F2] p-4"
            >
              <span className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${item.tone}`}>
                <HugeiconsIcon icon={LockIcon} size={14} strokeWidth={1.8} />
              </span>
              <div>
                <div className="text-xs font-semibold text-[#28252D]">{item.label}</div>
                <div className="mt-0.5 text-xs text-[#575163]">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Pricing6;
