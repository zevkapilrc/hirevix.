"use client";

import React from "react";
import Link from "next/link";
import { Check, ShieldCheck, ArrowRight, Sparkles, Building2, Zap } from "lucide-react";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";
import { cn } from "@/lib/utils";

export function HomePricingSection() {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 py-24 sm:py-32 bg-gradient-to-b from-white via-lavender-50/40 to-white dark:from-ink-950 dark:via-[#130E2E]/60 dark:to-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden"
    >
      {/* Pattern Overlay */}
      <HeroPatternOverlay opacity={0.14} />

      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-25 pointer-events-none" />

      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-[#5B3FD9]/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>PRICING &amp; PLANS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            Predictable, transparent plans for{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:via-lavender-200 dark:to-indigo-300">
              every stage of your career.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Start for free today. Upgrade when you are ready to accelerate your career or equip your entire college and team.
          </p>
        </div>

        {/* 3-Card Premium Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-7xl mx-auto">
          
          {/* ── CARD 01 — FREE ── */}
          <div className="relative p-7 sm:p-8 rounded-3xl bg-white dark:bg-ink-900 border border-[#E7E3F5] dark:border-border-dark flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200 group">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#6B6585] dark:text-ink-400 uppercase tracking-wider">
                  01 — FREE
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-ink-800 text-slate-600 dark:text-ink-300 border border-slate-200 dark:border-border-dark font-semibold">
                  Free Forever
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-display text-[#1B1535] dark:text-white tracking-tight tabular-nums">
                  ₹0
                </span>
              </div>

              {/* Subtitle */}
              <p className="text-sm font-medium text-[#6B6585] dark:text-ink-300 m-0 mb-6">
                Start your career journey
              </p>

              <div className="w-full h-px bg-[#E7E3F5] dark:bg-border-dark mb-6" />

              {/* Bullet Features */}
              <ul className="space-y-3.5 text-xs text-[#3B3558] dark:text-ink-200 p-0 m-0 list-none">
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 dark:bg-violet-950/80 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Build your first resume</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 dark:bg-violet-950/80 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">2 ATS analyses every month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 dark:bg-violet-950/80 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Basic career roadmap</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 dark:bg-violet-950/80 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">2 mock interviews every month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 dark:bg-violet-950/80 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Explore jobs and learning resources</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 dark:bg-violet-950/80 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">5 AI requests every day</span>
                </li>
              </ul>
            </div>

            {/* Card Footer */}
            <div className="mt-8 pt-6 border-t border-[#E7E3F5] dark:border-border-dark space-y-3">
              <p className="text-[11px] text-center font-medium text-[#6B6585] dark:text-ink-400 m-0">
                Perfect for getting started
              </p>
              <Link href="/resume" className="block no-underline">
                <button
                  type="button"
                  className="w-full py-3 px-4 rounded-xl border border-[#E7E3F5] dark:border-border-dark text-[#1B1535] dark:text-white font-bold text-xs hover:border-[#5B3FD9] hover:bg-[#FAF8FF] dark:hover:bg-ink-800 transition-all cursor-pointer"
                >
                  Start Free — No Card Needed
                </button>
              </Link>
            </div>
          </div>

          {/* ── CARD 02 — PRO (MOST POPULAR) ── */}
          <div className="relative p-7 sm:p-8 rounded-3xl bg-gradient-to-b from-[#FAF8FF] via-white to-[#FAF8FF] dark:from-[#1E1742] dark:via-ink-900 dark:to-[#1E1742] border-2 border-[#5B3FD9] dark:border-[#7A5AF8] flex flex-col justify-between shadow-xl shadow-violet-500/10 lg:-translate-y-2 z-10 transition-all duration-200">
            {/* Most Popular Floating Pill */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-[#5B3FD9] to-[#7B57FF] text-white shadow-sm ring-2 ring-white dark:ring-ink-950">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>MOST POPULAR</span>
              </span>
            </div>

            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-3 mt-1">
                <span className="text-xs font-mono font-bold text-[#5B3FD9] dark:text-violet-400 uppercase tracking-wider">
                  02 — PRO
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-950/80 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800 font-semibold">
                  Individual Candidate
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-display text-[#1B1535] dark:text-white tracking-tight tabular-nums">
                  ₹99
                </span>
                <span className="text-xs font-mono font-medium text-[#6B6585] dark:text-ink-300 ml-1">
                  / month
                </span>
              </div>

              {/* Subtitle */}
              <p className="text-sm font-semibold text-[#5B3FD9] dark:text-violet-300 m-0 mb-6">
                Everything you need to move forward
              </p>

              <div className="w-full h-px bg-[#E7E3F5] dark:border-border-dark mb-6" />

              {/* Bullet Features */}
              <ul className="space-y-3.5 text-xs text-[#1B1535] dark:text-white p-0 m-0 list-none">
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">10 active resumes</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">30 full ATS analyses every month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">30 JD tailorings every month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">All premium resume templates</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">Career Twin and Skill Passport</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">30 mock interviews every month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">Unlimited saved jobs and applications</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">50 AI requests every day</span>
                </li>
              </ul>
            </div>

            {/* Card Footer */}
            <div className="mt-8 pt-6 border-t border-[#E7E3F5] dark:border-border-dark space-y-3">
              <p className="text-[11px] text-center font-semibold text-[#5B3FD9] dark:text-violet-300 m-0">
                Best for students and professionals
              </p>
              <Link href="/pricing" className="block no-underline">
                <button
                  type="button"
                  className="w-full py-3.5 px-5 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] text-white font-bold text-xs shadow-md shadow-violet-500/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.99]"
                >
                  <span>Upgrade to Pro Candidate</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>
          </div>

          {/* ── CARD 03 — ENTERPRISE ── */}
          <div className="relative p-7 sm:p-8 rounded-3xl bg-white dark:bg-ink-900 border border-[#E7E3F5] dark:border-border-dark flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200 group">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#6B6585] dark:text-ink-400 uppercase tracking-wider">
                  03 — ENTERPRISE
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 font-semibold">
                  Colleges &amp; Teams
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-display text-[#1B1535] dark:text-white tracking-tight tabular-nums">
                  ₹149
                </span>
                <span className="text-xs font-mono font-medium text-[#6B6585] dark:text-ink-300 ml-1">
                  / member / month
                </span>
              </div>

              {/* Subtitle */}
              <p className="text-sm font-medium text-[#6B6585] dark:text-ink-300 m-0 mb-6">
                Build a career-ready organization
              </p>

              <div className="w-full h-px bg-[#E7E3F5] dark:bg-border-dark mb-6" />

              {/* Bullet Features */}
              <ul className="space-y-3.5 text-xs text-[#3B3558] dark:text-ink-200 p-0 m-0 list-none">
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold text-[#1B1535] dark:text-white">Everything included in Pro</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">60 ATS analyses per member/month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">60 mock interviews per member/month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Dedicated team workspace</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Centralized member management</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Organization admin dashboard</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Team skill gap analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Placement readiness reports</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Bulk member onboarding</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Centralized billing</span>
                </li>
              </ul>
            </div>

            {/* Card Footer */}
            <div className="mt-8 pt-6 border-t border-[#E7E3F5] dark:border-border-dark space-y-3">
              <p className="text-[11px] text-center font-medium text-[#6B6585] dark:text-ink-400 m-0">
                Built for colleges and organizations
              </p>
              <Link href="/organizations" className="block no-underline">
                <button
                  type="button"
                  className="w-full py-3 px-4 rounded-xl bg-ink-950 dark:bg-white text-white dark:text-ink-950 font-bold text-xs hover:bg-ink-800 dark:hover:bg-slate-100 transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Contact for Organizations</span>
                </button>
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom CTA to Full Pricing Ledger */}
        <div className="mt-12 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-sm font-bold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 no-underline group"
          >
            <span>Explore Full Plan Specifications &amp; Feature Comparison</span>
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
            <span className="font-bold text-ink-950 dark:text-white">Special College Batch Pricing</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default HomePricingSection;
