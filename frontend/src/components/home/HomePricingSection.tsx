"use client";

import React from "react";
import Link from "next/link";
import { Check, ShieldCheck, ArrowRight, Building2 } from "lucide-react";

export function HomePricingSection() {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 py-14 sm:py-20 bg-[#FAFAFB] dark:bg-[#0D0D12] border-b border-[#E4E4EA] dark:border-white/10 select-none text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#09090B] dark:text-white tracking-tight m-0">
            Predictable pricing for every stage.
          </h2>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] m-0">
            Start free without a card. Upgrade only when you need unlimited ATS scans and interview loops.
          </p>
        </div>

        {/* 3-Column Tier Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* Tier 01: Free */}
          <div className="p-7 rounded-2xl bg-white dark:bg-[#111115] border border-[#E4E4EA] dark:border-white/10 flex flex-col justify-between shadow-[0_1px_2px_rgba(9,9,11,0.04)]">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#71717A] uppercase tracking-wider">
                  Free
                </span>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#F4F4F7] dark:bg-white/10 text-[#3F3F46] dark:text-[#D4D4D8] font-medium">
                  No card required
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-display text-[#09090B] dark:text-white tracking-tight tabular-nums">
                  ₹0
                </span>
                <span className="text-xs font-mono text-[#71717A]">forever</span>
              </div>

              <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] m-0 mb-6">
                Build your first verified resume and inspect initial role fit.
              </p>

              <div className="w-full h-px bg-[#E4E4EA] dark:bg-white/10 mb-6" />

              <ul className="space-y-3 text-xs sm:text-sm text-[#3F3F46] dark:text-[#D4D4D8] p-0 m-0 list-none">
                {[
                  "1 active resume studio document",
                  "2 deterministic ATS scans every month",
                  "Basic career roadmap & explorer",
                  "2 AI mock interview runs every month",
                  "Job feed discovery & learning library",
                  "5 Helix AI prompts per day",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5 stroke-[2.2]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E4E4EA] dark:border-white/10">
              <Link
                href="/resume/builder"
                className="w-full py-3 px-4 rounded-[10px] bg-white hover:bg-[#F4F4F7] dark:bg-white/5 dark:hover:bg-white/10 border border-[#E4E4EA] dark:border-white/15 text-[#09090B] dark:text-white font-semibold text-xs transition-colors flex items-center justify-center no-underline"
              >
                Start Free
              </Link>
            </div>
          </div>

          {/* Tier 02: Pro (Obsidian High-Contrast Centerpiece) */}
          <div className="p-7 rounded-2xl bg-[#09090B] text-white border border-[#09090B] dark:border-[#5B3FD9] flex flex-col justify-between shadow-[0_24px_48px_-14px_rgba(9,9,11,0.28)]">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#A78BFA] uppercase tracking-wider">
                  Pro Candidate
                </span>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#5B3FD9] text-white font-semibold">
                  Most Popular
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-display text-white tracking-tight tabular-nums">
                  ₹99
                </span>
                <span className="text-xs font-mono text-[#A1A1AA]">/ month</span>
              </div>

              <p className="text-xs sm:text-sm text-[#D4D4D8] m-0 mb-6">
                Everything needed for active technical applications and interviews.
              </p>

              <div className="w-full h-px bg-white/12 mb-6" />

              <ul className="space-y-3 text-xs sm:text-sm text-[#E4E4E7] p-0 m-0 list-none">
                {[
                  "10 active tailored resumes",
                  "30 full ATS audits every month",
                  "30 job-description tailors every month",
                  "All 15 executive and technical templates",
                  "Full Career Twin and Skill Passport",
                  "30 1-on-1 HR mock sessions every month",
                  "Unlimited saved roles and Kanban tracker",
                  "50 Helix AI requests per day",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 stroke-[2.2]" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/12">
              <Link
                href="/pricing"
                className="w-full py-3 px-4 rounded-[10px] bg-white hover:bg-[#F4F4F7] text-[#09090B] font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 no-underline"
              >
                <span>Upgrade to Pro</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Tier 03: Organizations */}
          <div className="p-7 rounded-2xl bg-white dark:bg-[#111115] border border-[#E4E4EA] dark:border-white/10 flex flex-col justify-between shadow-[0_1px_2px_rgba(9,9,11,0.04)]">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#71717A] uppercase tracking-wider">
                  Organizations
                </span>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#F4F4F7] dark:bg-white/10 text-[#3F3F46] dark:text-[#D4D4D8] font-medium">
                  Campuses &amp; Cohorts
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-display text-[#09090B] dark:text-white tracking-tight tabular-nums">
                  ₹149
                </span>
                <span className="text-xs font-mono text-[#71717A]">/ member / mo</span>
              </div>

              <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] m-0 mb-6">
                Batch readiness tracking and centralized billing for placement teams.
              </p>

              <div className="w-full h-px bg-[#E4E4EA] dark:bg-white/10 mb-6" />

              <ul className="space-y-3 text-xs sm:text-sm text-[#3F3F46] dark:text-[#D4D4D8] p-0 m-0 list-none">
                {[
                  "Everything included in Pro Candidate",
                  "60 ATS scans per member every month",
                  "60 mock interviews per member",
                  "Organization cohort readiness dashboard",
                  "Team skill-gap analytics & benchmarks",
                  "Bulk onboarding and centralized invoices",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#5B3FD9] dark:text-[#A78BFA] shrink-0 mt-0.5 stroke-[2.2]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E4E4EA] dark:border-white/10">
              <Link
                href="/organizations"
                className="w-full py-3 px-4 rounded-[10px] bg-white hover:bg-[#F4F4F7] dark:bg-white/5 dark:hover:bg-white/10 border border-[#E4E4EA] dark:border-white/15 text-[#09090B] dark:text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 no-underline"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Contact Organizations</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Clean Footer Reassurance Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-xs text-[#52525B] dark:text-[#A1A1AA]">
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#09090B] dark:text-white">
              <ShieldCheck className="w-4 h-4 text-[#059669]" /> 7-day refund guarantee
            </span>
            <span>UPI &amp; card activation</span>
            <span>Campus batch pricing available</span>
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 font-semibold text-[#5B3FD9] dark:text-[#A78BFA] hover:underline no-underline"
          >
            <span>Compare all plan specifications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomePricingSection;
