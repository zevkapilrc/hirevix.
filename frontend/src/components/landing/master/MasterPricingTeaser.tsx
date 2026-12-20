"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";
import { PricingCard } from "@/src/components/ui/PricingCard";

/**
 * Section 19: Pricing Preview
 * Free vs Pro cards with monthly/annual toggle and transparent terms.
 */
export function MasterPricingTeaser() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  return (
    <section id="pricing-preview" className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E5E9F0] select-none text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto mb-10 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-mono text-[11px] font-bold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
            <span>Transparent Candidate Pricing</span>
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#28252D] tracking-tight leading-[1.1] m-0 text-balance"
          >
            Full diagnostic free. Pro unlocks <span className="text-[#5F4A8B]">unlimited volume.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#575163] leading-relaxed max-w-2xl mx-auto m-0 text-balance">
            No blurred bait cards or paywall surprises. All 28 ATS checks and line-by-line recommendations are free. Pro unlocks unlimited JD tailoring, interview simulation, and multi-version tracking.
          </p>
        </div>

        {/* Centered Monthly / Annual Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#F7F5F2] border border-[#E5E9F0] shadow-xs select-none">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-full font-sans text-xs font-semibold transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#575163] hover:text-[#28252D]"
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`px-5 py-2 rounded-full font-sans text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                billingCycle === "annual"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#575163] hover:text-[#28252D]"
              }`}
            >
              <span>Annual Plan</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#ECF5F0] text-[#065F46] border border-[#ECFDF5]">
                Save 35%
              </span>
            </button>
          </div>
        </div>

        {/* 2-Card Comparison (Free vs Pro) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          
          {/* Card 1: Free Tier */}
          <PricingCard
            planId="FREE"
            name="Free Candidate"
            tagline="Permanent free tier for initial diagnostic and template downloads."
            priceFormatted="₹0"
            billingPeriod="free forever"
            features={[
              "3 complete 28-point ATS diagnostic audits every month",
              "Access to production ATS verified templates",
              "Export PDF and Word formats with verified layout geometry",
              "Career Radar compatibility preview for 5 target roles",
              "Core question bank with sample STAR frameworks",
            ]}
            ctaText="Start free — no card needed"
            ctaHref="/resume/analyzer"
          />

          {/* Card 2: Pro Candidate */}
          <PricingCard
            planId="PRO"
            name="Pro Candidate"
            tagline="Unlimited diagnostic audits, job tailoring, and mock interviews."
            priceFormatted={billingCycle === "monthly" ? "₹99" : "₹199"}
            billingPeriod={billingCycle === "monthly" ? "/ month" : "/ year"}
            isPopular
            features={[
              "Unlimited 28-point ATS diagnostic audits with version history",
              "1-click bullet rewrite engine (evidence-grounded, zero hallucination)",
              "Targeted job tailoring against specific employer requisitions",
              "AI Mock Interview Arena with audio analysis and score readout",
              "Full access to all 15 production ATS templates with custom typography",
              "Permanent data export and zero public LLM model training",
            ]}
            ctaText="Upgrade to Pro"
            ctaHref="/pricing"
          />

        </div>

        {/* Centered Footer Link to full comparison */}
        <div className="mt-12 flex justify-center text-center">
          <Link
            href="/pricing"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] font-sans text-xs font-bold text-[#5F4A8B] no-underline transition-all shadow-xs"
          >
            <span>View complete plan comparison table &amp; UPI payment methods</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default MasterPricingTeaser;
