"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowRight, ShieldCheck, Building2, Lock } from "lucide-react";

type AudienceTab = "individual" | "teams";

/**
 * HomePricingSection — Flagship Tier-1 SaaS Pricing Architecture
 * Obsidian highlight card + crisp hairline framing + Royal Lavender primary CTA.
 */
export function HomePricingSection() {
  const [focusMode, setFocusMode] = useState<AudienceTab>("individual");

  return (
    <section id="pricing" className="bg-hirevix-dotted py-16 sm:py-24 border-t border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean SaaS Header + Segmented Mode Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 text-left">
          <div className="max-w-xl space-y-2.5">
            <h2 className="font-display font-bold tracking-[-0.03em] text-[30px] sm:text-[42px] leading-[1.12] text-[#0F172A] m-0">
              Simple pricing built for career velocity
            </h2>
            <p className="text-[15px] sm:text-[16.5px] text-[#475569] leading-[1.6] m-0">
              Start free with zero card required. Unlock unlimited ATS audits, JD tailoring, and 1-on-1 HR interview rounds whenever you need them.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Pricing track focus"
            className="inline-flex items-center p-1 rounded-xl bg-white border border-[#E2E8F0] shadow-xs self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={focusMode === "individual"}
              onClick={() => setFocusMode("individual")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border-none ${
                focusMode === "individual"
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "bg-transparent text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Individuals &amp; Seekers
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={focusMode === "teams"}
              onClick={() => setFocusMode("teams")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border-none ${
                focusMode === "teams"
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "bg-transparent text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Campuses &amp; Teams
            </button>
          </div>
        </div>

        {/* 3-Tier Architectural SaaS Grid (Uniform rounded-2xl geometry) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch text-left">
          {/* Tier 1: Free */}
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:border-[#CBD5E1] transition-all duration-200">
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-[17px] text-[#0F172A]">Free</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] text-[11px] font-semibold">
                    Starter
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5 mt-3">
                  <span className="font-display font-bold text-[42px] leading-none text-[#0F172A] tabular-nums">
                    ₹0
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">/ forever</span>
                </div>
                <p className="text-[13px] text-[#475569] mt-2.5 m-0 leading-relaxed">
                  Essential resume authoring and core deterministic ATS scanning.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-center">
                <div>
                  <div className="text-xs font-bold text-[#0F172A] tabular-nums">1</div>
                  <div className="text-[10px] text-[#64748B]">Resume</div>
                </div>
                <div className="border-x border-[#E2E8F0]">
                  <div className="text-xs font-bold text-[#0F172A] tabular-nums">2/mo</div>
                  <div className="text-[10px] text-[#64748B]">ATS Audits</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F172A] tabular-nums">5/day</div>
                  <div className="text-[10px] text-[#64748B]">AI Prompts</div>
                </div>
              </div>

              <div className="h-px bg-[#E2E8F0]" />

              <ul className="space-y-2.5 p-0 m-0 list-none text-[13px] text-[#0F172A]">
                {[
                  "Resume Studio with standard ATS templates",
                  "Linear plaintext parser readability verification",
                  "35+ open university learning tracks",
                  "Clean selectable A4 PDF export",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-[#F1F5F9]">
              <Link
                href="/signup"
                className="w-full inline-flex items-center justify-center py-3 px-4 rounded-[10px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] text-xs font-bold no-underline transition-all active:scale-[0.99]"
              >
                Start Free
              </Link>
            </div>
          </div>

          {/* Tier 2: Pro Candidate (Flagship Obsidian Centerpiece + Dotted Dark Texture + Royal Lavender CTA) */}
          <div
            className={`relative rounded-2xl bg-hirevix-dotted-dark text-white p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 overflow-hidden ${
              focusMode === "individual"
                ? "border-2 border-[#38BDF8]/55 shadow-[0_28px_72px_-16px_rgba(15,23,42,0.42)] lg:-translate-y-1.5"
                : "border border-[#334155] shadow-[0_20px_48px_-14px_rgba(15,23,42,0.32)]"
            }`}
          >
            {/* Top specular sheen bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-[2px]"
              style={{
                background: "linear-gradient(90deg, transparent 5%, #38BDF8 35%, #8064D8 65%, transparent 95%)",
              }}
            />

            <div className="space-y-5 relative z-10">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-[17px] text-white">Pro Candidate</span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F59E0B]/15 text-[#FCD34D] border border-[#F59E0B]/35 text-[11px] font-bold">
                    <Sparkles className="w-3 h-3 text-[#FBBF24]" />
                    <span>Most Popular</span>
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5 mt-3">
                  <span className="font-display font-bold text-[42px] leading-none text-white tabular-nums">
                    ₹99
                  </span>
                  <span className="text-xs font-medium text-[#94A3B8]">/ month</span>
                </div>
                <p className="text-[13px] text-[#CBD5E1] mt-2.5 m-0 leading-relaxed">
                  Complete AI Career Operating System built for active interview loops.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-center">
                <div>
                  <div className="text-xs font-bold text-white tabular-nums">10</div>
                  <div className="text-[10px] text-[#94A3B8]">Resumes</div>
                </div>
                <div className="border-x border-white/10">
                  <div className="text-xs font-bold text-[#34D399] tabular-nums">30/mo</div>
                  <div className="text-[10px] text-[#94A3B8]">ATS &amp; JD</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#38BDF8] tabular-nums">30/mo</div>
                  <div className="text-[10px] text-[#94A3B8]">HR Mocks</div>
                </div>
              </div>

              <div className="h-px bg-white/10" />

              <ul className="space-y-2.5 p-0 m-0 list-none text-[13px] text-[#E2E8F0]">
                {[
                  "30 deterministic ATS audits & JD tailorings monthly",
                  "All executive A4 & two-column premium templates",
                  "1-on-1 voice & text AI HR mock interviews with STAR debrief",
                  "Full Career Twin OS 6-dimension roadmap & Skill Passport",
                  "50 Helix AI bullet & rewrite requests per day",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 relative z-10">
              <Link
                href="/pricing"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[10px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold shadow-[0_8px_24px_rgba(128,100,216,0.38)] no-underline transition-all active:scale-[0.99]"
              >
                <span>Upgrade to Pro</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Tier 3: Teams & Campuses */}
          <div
            className={`rounded-2xl bg-white p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 ${
              focusMode === "teams"
                ? "border-2 border-[#0F172A] shadow-[0_24px_60px_-14px_rgba(15,23,42,0.18)] lg:-translate-y-1.5"
                : "border border-[#E2E8F0] shadow-2xs hover:border-[#CBD5E1]"
            }`}
          >
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-[17px] text-[#0F172A]">Teams &amp; Campuses</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[11px] font-bold">
                    Cohorts
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5 mt-3">
                  <span className="font-display font-bold text-[42px] leading-none text-[#0F172A] tabular-nums">
                    ₹149
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">/ seat / month</span>
                </div>
                <p className="text-[13px] text-[#475569] mt-2.5 m-0 leading-relaxed">
                  Centralized placement governance, analytics, and cohort billing.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-center">
                <div>
                  <div className="text-xs font-bold text-[#0F172A] tabular-nums">60/mo</div>
                  <div className="text-[10px] text-[#64748B]">Per Seat</div>
                </div>
                <div className="border-x border-[#E2E8F0]">
                  <div className="text-xs font-bold text-[#2563EB]">CSV</div>
                  <div className="text-[10px] text-[#64748B]">Roster Sync</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0D9488]">Admin</div>
                  <div className="text-[10px] text-[#64748B]">Analytics</div>
                </div>
              </div>

              <div className="h-px bg-[#E2E8F0]" />

              <ul className="space-y-2.5 p-0 m-0 list-none text-[13px] text-[#0F172A]">
                {[
                  "Everything in Pro Candidate for every seat",
                  "Cohort placement readiness reports & skill telemetry",
                  "Custom institution resume templates & branding",
                  "Bulk CSV roster onboarding & consolidated billing",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-[#F1F5F9]">
              <Link
                href="/organizations/universities"
                className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-[10px] bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold no-underline transition-all active:scale-[0.99]"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Explore Cohort Plans</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Clean SaaS Trust & Matrix Bar */}
        <div className="mt-8 rounded-2xl bg-white border border-[#E2E8F0] px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs text-[#475569]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
              <ShieldCheck className="w-4 h-4 text-[#059669]" />
              <span>Zero Auto-Debit Lock-In</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>RBI-Compliant UPI, RuPay &amp; NetBanking</span>
            </span>
          </div>

          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] no-underline transition-colors shrink-0"
          >
            <span>Compare all 25+ features side by side</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomePricingSection;
