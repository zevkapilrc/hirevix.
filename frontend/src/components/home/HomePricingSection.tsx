"use client";

import React from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowRight } from "lucide-react";

/**
 * HomePricingSection — Clean 3-Tier Editorial Plan Cards with Mint Pro Highlight
 */
export function HomePricingSection() {
  return (
    <section id="pricing" className="bg-[#FAFBFD] py-16 sm:py-24 border-t border-[#EDF1F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF7] border border-[#B8EED8] text-[#0A6E4B] text-xs font-bold">
            <span>Transparent Plans</span>
          </div>
          <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[40px] leading-[1.15] text-[#161B1D] m-0">
            Start free. Scale when you accelerate.
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#47545B] m-0">
            Start free without a credit card. Upgrade anytime for unlimited ATS scans, job tailoring, and live AI HR rounds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch text-left">
          {/* Tier 1: Free */}
          <div className="rounded-[18px] bg-white border border-[#E2E8F0] p-6 sm:p-7 flex flex-col justify-between shadow-2xs">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-lg text-[#161B1D]">Free</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F3F5F7] text-[#47545B] text-xs font-semibold">
                  Starter
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-[38px] text-[#161B1D]">₹0</span>
                <span className="text-sm text-[#68767E]">/ forever</span>
              </div>
              <p className="text-[13.5px] text-[#47545B] m-0">
                Essential resume drafting and initial deterministic ATS visibility.
              </p>
              <ul className="space-y-2.5 pt-2 p-0 m-0 list-none text-[13.5px] text-[#161B1D]">
                {[
                  "Resume Builder with core templates",
                  "3 deterministic ATS scans per month",
                  "5 Helix AI prompts per day",
                  "Clean A4 PDF export",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0D855C] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <Link
                href="/signup"
                className="w-full inline-flex items-center justify-center py-3 px-4 rounded-[8px] bg-white hover:bg-[#F3F5F7] text-[#161B1D] border border-[#161B1D]/25 text-sm font-bold no-underline transition-colors"
              >
                Start Free
              </Link>
            </div>
          </div>

          {/* Tier 2: Pro Candidate (Highlighted Mint Border + Popular Pill) */}
          <div className="relative rounded-[18px] bg-white border-2 border-[#0D855C] p-6 sm:p-7 flex flex-col justify-between shadow-[0_24px_60px_-14px_rgba(13,133,92,0.18)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-lg text-[#161B1D]">Pro Candidate</span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECFDF7] text-[#0A6E4B] text-xs font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>Most Popular</span>
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-[38px] text-[#161B1D]">₹99</span>
                <span className="text-sm text-[#68767E]">/ month</span>
              </div>
              <p className="text-[13.5px] text-[#47545B] m-0">
                Full Career Operating System for active applicants aiming to close top offers.
              </p>
              <ul className="space-y-2.5 pt-2 p-0 m-0 list-none text-[13.5px] text-[#161B1D]">
                {[
                  "Unlimited ATS checks & JD job tailoring",
                  "All premium A4 resume & cover letter templates",
                  "Unlimited 1-on-1 AI HR mock interviews",
                  "Full Career Twin OS 6-dimension roadmap",
                  "Priority Helix AI assistant & bullet writer",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0D855C] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <Link
                href="/pricing"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[8px] bg-[#0D855C] hover:bg-[#0A6E4B] text-white text-sm font-bold shadow-[0_8px_22px_rgba(13,133,92,0.28)] no-underline transition-colors"
              >
                <span>Upgrade to Pro</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Tier 3: Campus & Enterprise */}
          <div className="rounded-[18px] bg-white border border-[#E2E8F0] p-6 sm:p-7 flex flex-col justify-between shadow-2xs">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-lg text-[#161B1D]">Teams &amp; Campuses</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F4F2FF] text-[#5241AD] text-xs font-bold">
                  Cohorts
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-[38px] text-[#161B1D]">₹149</span>
                <span className="text-sm text-[#68767E]">/ seat / month</span>
              </div>
              <p className="text-[13.5px] text-[#47545B] m-0">
                Batch readiness tracking and centralized billing for placement teams.
              </p>
              <ul className="space-y-2.5 pt-2 p-0 m-0 list-none text-[13.5px] text-[#161B1D]">
                {[
                  "Everything included in Pro Candidate",
                  "Cohort placement readiness analytics",
                  "Custom institution resume branding",
                  "Dedicated onboarding support",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#6554C0] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <Link
                href="/organizations/universities"
                className="w-full inline-flex items-center justify-center py-3 px-4 rounded-[8px] bg-white hover:bg-[#F3F5F7] text-[#161B1D] border border-[#161B1D]/25 text-sm font-bold no-underline transition-colors"
              >
                Explore Cohort Plans
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePricingSection;
