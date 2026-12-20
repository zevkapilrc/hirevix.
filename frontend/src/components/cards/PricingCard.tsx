"use client";

import React from "react";
import Link from "next/link";
import { Check, X, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { StarBorder } from "@/src/components/rb/StarBorder";

export interface PricingFeature {
  text: string;
  included: boolean;
  highlight?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  isPopular?: boolean;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  currency?: string;
  features: PricingFeature[];
  ctaText: string;
  ctaHref: string;
  footnote?: string;
}

export interface PricingCardProps {
  plan: PricingPlan;
  billingCycle: "monthly" | "annual";
  onSelectPlan?: (planId: string) => void;
  className?: string;
}

export function PricingCard({
  plan,
  billingCycle,
  onSelectPlan,
  className,
}: PricingCardProps) {
  const price = billingCycle === "annual" ? plan.annualPrice : plan.monthlyPrice;
  const currencySymbol = plan.currency === "INR" ? "₹" : "$";
  const isFree = price === 0;

  const cardContent = (
    <div
      className={cn(
        "flex flex-col justify-between h-full p-6 sm:p-8 rounded-[14px] bg-[#FFFFFF] transition-all duration-200 select-none",
        plan.isPopular
          ? "border-0 shadow-lg"
          : "border border-[#E6E1EC] hover:border-[#E6E1EC] hover:shadow-md",
        className
      )}
    >
      <div>
        {/* Header: Plan Name + Popular Badge */}
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-ui font-bold text-xl text-navy-900 tracking-tight">
            {plan.name}
          </h3>
          {plan.badge && (
            <span
              className={cn(
                "px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider",
                plan.isPopular
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC]"
              )}
            >
              {plan.badge}
            </span>
          )}
        </div>

        <p className="font-ui text-sm text-[#7E778B] mt-2 line-clamp-2">
          {plan.description}
        </p>

        {/* Price Display */}
        <div className="mt-6 pt-5 border-t border-slate-200/60 flex items-baseline gap-1.5">
          {isFree ? (
            <span className="font-display font-semibold text-4xl text-navy-900">
              Free
            </span>
          ) : (
            <>
              <span className="font-mono text-xl font-bold text-navy-900">
                {currencySymbol}
              </span>
              <span className="font-display font-semibold text-4xl text-navy-900">
                {price}
              </span>
              <span className="font-ui text-xs text-[#7E778B] ml-1">
                / {billingCycle === "annual" ? "month, billed yearly" : "month"}
              </span>
            </>
          )}
        </div>

        {billingCycle === "annual" && !isFree && (
          <p className="font-mono text-[11px] text-[#10B981] font-medium mt-1">
            Billed annually • Save up to 35%
          </p>
        )}

        {/* Feature List */}
        <div className="mt-7 pt-5 border-t border-slate-200/60 space-y-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7E778B]">
            What&apos;s included
          </p>
          <ul className="space-y-2.5">
            {plan.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5 font-ui text-sm">
                {feature.included ? (
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                      feature.highlight
                        ? "bg-[#5F4A8B] text-white"
                        : "bg-[#FFFFFF] text-[#10B981]"
                    )}
                  >
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                ) : (
                  <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-[#FFFFFF] text-[#7E778B]">
                    <X className="w-2.5 h-2.5" />
                  </div>
                )}
                <span
                  className={cn(
                    feature.included ? "text-navy-900" : "text-[#7E778B] line-through",
                    feature.highlight && "font-medium text-[#28252D]"
                  )}
                >
                  {feature.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer CTA & Guarantee */}
      <div className="mt-8 pt-5 border-t border-slate-200/60 space-y-3">
        <Link
          href={plan.ctaHref}
          onClick={() => onSelectPlan?.(plan.id)}
          className={cn(
            "w-full py-3 px-4 rounded-[10px] font-ui text-sm font-semibold flex items-center justify-center gap-2 transition-all no-underline",
            plan.isPopular
              ? "bg-[#5F4A8B] text-white hover:bg-[#49376F] shadow-cta hover:shadow-lg active:scale-[0.99]"
              : "bg-[#FFFFFF] text-navy-900 border border-[#E6E1EC] hover:bg-[#FFFFFF] hover:border-[#E6E1EC] hover:shadow-xs active:scale-[0.99]"
          )}
        >
          {plan.isPopular && <Sparkles className="w-4 h-4 text-white/90" />}
          <span>{plan.ctaText}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        {plan.footnote && (
          <p className="font-ui text-[11px] text-[#7E778B] text-center">
            {plan.footnote}
          </p>
        )}
      </div>
    </div>
  );

  // If Popular/Featured, wrap in StarBorder for rotating conic beam highlight
  if (plan.isPopular) {
    return <StarBorder className="h-full">{cardContent}</StarBorder>;
  }

  return cardContent;
}

export default PricingCard;
