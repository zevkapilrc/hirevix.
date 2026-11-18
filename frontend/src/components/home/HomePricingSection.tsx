"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ShieldCheck, ArrowRight, CreditCard } from "lucide-react";
import { PricingCard } from "@/src/components/ui/PricingCard";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

export function HomePricingSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  return (
    <section
      id="pricing"
      className="py-20 sm:py-28 bg-gradient-to-b from-white via-lavender-50/50 to-white dark:from-ink-950 dark:via-[#130E2E]/60 dark:to-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden"
    >
      {/* Pattern Overlay */}
      <HeroPatternOverlay opacity={0.14} />

      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-25 pointer-events-none" />

      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-violet-600/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Section 09 · Pricing</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            Start free.{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:via-lavender-200 dark:to-indigo-300">
              Grow with Hirevix.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Full diagnostic free. Upgrade to Pro for unlimited volume, continuous version history, and deep interview prep loops.
          </p>
        </div>

        {/* Sliding Pill Monthly / Annual Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white/90 dark:bg-ink-900/90 backdrop-blur-md border border-border-light dark:border-border-dark shadow-xs">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "btn-glow-primary text-white shadow-xs"
                  : "text-ink-600 dark:text-ink-400 hover:text-ink-950 dark:hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                billingCycle === "annual"
                  ? "btn-glow-primary text-white shadow-xs"
                  : "text-ink-600 dark:text-ink-400 hover:text-ink-950 dark:hover:text-white"
              }`}
            >
              <span>Annual Plan</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold uppercase transition-colors ${
                  billingCycle === "annual"
                    ? "bg-emerald-400 text-ink-950"
                    : "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
                }`}
              >
                Save 83%
              </span>
            </button>
          </div>
        </div>

        {/* 2-Card Free vs Pro Comparison */}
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
            ctaHref="/resume/builder"
          />

          {/* Card 2: Pro Candidate */}
          <PricingCard
            planId="PRO"
            name="Pro Candidate"
            tagline="Unlimited diagnostic audits, job tailoring, and mock interviews."
            priceFormatted={billingCycle === "monthly" ? "₹99" : "₹199"}
            billingPeriod={billingCycle === "monthly" ? "/ month" : "/ year"}
            isPopular={true}
            features={[
              "Unlimited 28-point ATS diagnostic audits with version history",
              "1-click bullet rewrite engine (evidence-grounded, zero hallucination)",
              "Targeted job tailoring against specific employer requisitions",
              "AI Mock Interview Arena with audio analysis and score readout",
              "Desktop Kanban application pipeline tracking",
              "Complete Learning Path tracks and verified Skill Passport",
            ]}
            ctaText="Upgrade to Pro Candidate"
            ctaHref={`/pricing?cycle=${billingCycle}`}
          />

        </div>

        {/* Bottom CTA to Full Pricing */}
        <div className="mt-10 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-sm font-bold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 no-underline group"
          >
            <span>Explore Plans &amp; Feature Comparison</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Trust & Guarantee Reassurance Bar */}
        <div className="mt-8 max-w-3xl mx-auto p-4 rounded-2xl bg-white/90 dark:bg-ink-900/90 backdrop-blur-md border border-border-light dark:border-border-dark shadow-xs flex flex-wrap items-center justify-around gap-4 text-xs text-ink-600 dark:text-ink-300 font-medium">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-bold text-ink-950 dark:text-white">7-Day Full Refund Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-violet-600 shrink-0" />
            <span className="font-bold text-ink-950 dark:text-white">Instant UPI &amp; Card Activation</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-100 dark:bg-ink-950 font-bold text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800">
              CAMPUS
            </span>
            <span className="font-bold text-ink-950 dark:text-white">35% Student &amp; College Discount</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default HomePricingSection;
