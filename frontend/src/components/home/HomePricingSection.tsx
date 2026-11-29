"use client";

import React from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowRight } from "lucide-react";

/**
 * HomePricingSection — Royal Lavender Highlighted Plans (Free / Pro ₹99 / Cohorts ₹149)
 */
export function HomePricingSection() {
  return (
    <section id="pricing" className="bg-hirevix-dotted py-16 sm:py-24 border-t border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F1F5F9] border border-[#CBD5E1] text-[#0F172A] text-xs font-bold">
            <span>Transparent Pricing</span>
          </div>
          <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[40px] leading-[1.15] text-[#0F172A] m-0">
            Start free. Upgrade when you accelerate.
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#475569] m-0">
            Begin with zero card required. Unlock unlimited ATS audits, JD tailoring, and 1-on-1 HR interview rounds anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch text-left">
          {/* Tier 1: Free */}
          <div className="rounded-[18px] bg-white border border-[#E2E8F0] p-6 sm:p-7 flex flex-col justify-between shadow-2xs">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-lg text-[#0F172A]">Free</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] text-xs font-semibold">
                  Starter
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-[38px] text-[#0F172A]">₹0</span>
                <span className="text-sm text-[#64748B]">/ forever</span>
              </div>
              <p className="text-[13.5px] text-[#475569] m-0">
                Essential resume authoring and core deterministic ATS scanning.
              </p>
              <ul className="space-y-2.5 pt-2 p-0 m-0 list-none text-[13.5px] text-[#0F172A]">
                {[
                  "Resume Studio with core layouts",
                  "3 deterministic ATS scans per month",
                  "5 Helix AI prompts per day",
                  "Clean A4 PDF export",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <Link
                href="/signup"
                className="w-full inline-flex items-center justify-center py-3 px-4 rounded-[10px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] text-sm font-bold no-underline transition-colors"
              >
                Start Free
              </Link>
            </div>
          </div>

          {/* Tier 2: Pro Candidate (Highlighted Obsidian Border + Purple Important Action) */}
          <div className="relative rounded-[18px] bg-white border-2 border-[#0F172A] p-6 sm:p-7 flex flex-col justify-between shadow-[0_24px_60px_-14px_rgba(15,23,42,0.16)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-lg text-[#0F172A]">Pro Candidate</span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A] text-xs font-bold">
                  <Sparkles className="w-3 h-3 text-[#D97706]" />
                  <span>Most Popular</span>
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-[38px] text-[#0F172A]">₹99</span>
                <span className="text-sm text-[#64748B]">/ month</span>
              </div>
              <p className="text-[13.5px] text-[#475569] m-0">
                Complete AI Career Operating System for candidates actively interviewing.
              </p>
              <ul className="space-y-2.5 pt-2 p-0 m-0 list-none text-[13.5px] text-[#0F172A]">
                {[
                  "Unlimited ATS checks & JD job tailoring",
                  "All premium A4 resume & cover letter templates",
                  "Unlimited 1-on-1 AI HR mock interviews",
                  "Full Career Twin OS 6-dimension roadmap",
                  "Priority Helix AI assistant & bullet writer",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <Link
                href="/pricing"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[10px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-sm font-bold shadow-[0_8px_22px_rgba(128,100,216,0.32)] no-underline transition-colors"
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
                <span className="font-display font-bold text-lg text-[#0F172A]">Teams &amp; Campuses</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-xs font-bold">
                  Cohorts
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-[38px] text-[#0F172A]">₹149</span>
                <span className="text-sm text-[#64748B]">/ seat / month</span>
              </div>
              <p className="text-[13.5px] text-[#475569] m-0">
                Batch readiness tracking and centralized billing for placement teams.
              </p>
              <ul className="space-y-2.5 pt-2 p-0 m-0 list-none text-[13.5px] text-[#0F172A]">
                {[
                  "Everything included in Pro Candidate",
                  "Cohort placement readiness analytics",
                  "Custom institution resume branding",
                  "Dedicated onboarding support",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <Link
                href="/organizations/universities"
                className="w-full inline-flex items-center justify-center py-3 px-4 rounded-[10px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] text-sm font-bold no-underline transition-colors"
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
