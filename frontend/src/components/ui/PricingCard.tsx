"use client";

import React from "react";
import Link from "next/link";
import { Check, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

export interface PricingCardProps {
  planId: "FREE" | "PRO" | "CAMPUS";
  name: string;
  tagline: string;
  priceFormatted: string;
  billingPeriod?: string;
  features: string[];
  isPopular?: boolean;
  ctaText?: string;
  ctaHref?: string;
  onSelect?: () => void;
  loading?: boolean;
  userSubscriptionStatus?: "FREE" | "PRO_ACTIVE" | "PRO_EXPIRED" | "PAYMENT_PENDING" | "PAYMENT_FAILED";
  className?: string;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * HIREVIX PRICING CARD — Master Section 6 & 10.13
 * Honest pricing presentation, server-enforced pro state,
 * Pro card with gradient hairline and "Most popular" chip.
 * ═══════════════════════════════════════════════════════════════
 */
export function PricingCard({
  planId,
  name,
  tagline,
  priceFormatted,
  billingPeriod = "/ month",
  features,
  isPopular = false,
  ctaText,
  ctaHref,
  onSelect,
  loading = false,
  userSubscriptionStatus = "FREE",
  className = "",
}: PricingCardProps) {
  const isCurrentPlan =
    (planId === "FREE" && userSubscriptionStatus === "FREE") ||
    (planId === "PRO" && userSubscriptionStatus === "PRO_ACTIVE");

  const resolvedCtaText =
    ctaText ||
    (isCurrentPlan
      ? "Current Plan"
      : userSubscriptionStatus === "PAYMENT_PENDING"
      ? "Payment Pending"
      : planId === "FREE"
      ? "Start free — no card needed"
      : "Upgrade to Pro");

  return (
    <div
      className={cn(
        "relative p-7 sm:p-8 rounded-2xl flex flex-col justify-between text-left transition-all duration-250",
        isPopular
          ? "card-premium scale-[1.02] z-10"
          : "card-crafted",
        className
      )}
    >
      {/* Most Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[#5B3FD9] text-white shadow-xs">
            <span>Recommended for Placements</span>
          </span>
        </div>
      )}

      <div>
        <div className="mb-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.12em] font-bold text-[#6B6585] block mb-1">
            {planId === "FREE" ? "Plan 01" : planId === "PRO" ? "Plan 02" : "Plan 03"}
          </span>
          <h3 className="font-display text-2xl font-black text-[#1B1535] tracking-tight m-0">
            {name}
          </h3>
          <p className="text-xs text-[#6B6585] mt-1.5 leading-relaxed">
            {tagline}
          </p>
        </div>

        {/* Price Block */}
        <div className="py-4 my-4 border-y border-[#E7E3F5]">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-black text-4xl sm:text-5xl text-[#1B1535] tracking-tight tabular-nums">
              {priceFormatted}
            </span>
            <span className="text-xs text-[#6B6585] font-mono font-medium">
              {billingPeriod}
            </span>
          </div>
          <p className="text-[11px] text-[#6B6585] mt-1.5 font-sans">
            {planId === "FREE"
              ? "Renews automatically each month at ₹0."
              : "Pay via any Indian UPI app (GPay/PhonePe), RuPay, or card."}
          </p>
        </div>

        {/* Feature Checklist */}
        <div className="space-y-2.5 text-xs text-[#3B3558] my-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#1B1535] block font-bold mb-2">
            Included in {name}:
          </span>
          {features.map((feat, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
              <span className="leading-snug">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action CTA */}
      <div className="mt-8 pt-4 border-t border-[#E7E3F5]">
        {ctaHref ? (
          <Link
            href={ctaHref}
            className={cn(
              "w-full inline-flex items-center justify-center font-semibold font-sans select-none rounded-xl transition-all duration-150 cursor-pointer no-underline text-center text-xs sm:text-sm px-5 py-2.5 min-h-[40px] h-10",
              isPopular
                ? "btn-sheen bg-[#5B3FD9] hover:bg-[#4A31B8] active:bg-[#3A2692] text-white shadow-xs"
                : "bg-white dark:bg-ink-900 border border-[#E7E3F5] text-[#1B1535] dark:text-white hover:bg-[#FAF8FF] dark:hover:bg-ink-800"
            )}
          >
            <span>{resolvedCtaText}</span>
          </Link>
        ) : (
          <Button
            variant={isPopular ? "primary" : "secondary"}
            size="md"
            className="w-full"
            onClick={onSelect}
            loading={loading}
            disabled={isCurrentPlan}
          >
            {resolvedCtaText}
          </Button>
        )}

        {isPopular && (
          <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#6B6585] font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>Instant Access · Verified via UPI QR</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default PricingCard;
