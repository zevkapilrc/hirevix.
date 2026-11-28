"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, SlidersHorizontal, AlertCircle } from "lucide-react";

const SAMPLE_CHECKS = [
  {
    id: "parse",
    title: "ATS Parse Rate",
    score: "98%",
    status: "pass" as const,
    detail: "Single-column heading hierarchy verified across Workday, Greenhouse, and Lever.",
  },
  {
    id: "impact",
    title: "Quantified Impact Metrics",
    score: "8/9 bullets",
    status: "pass" as const,
    detail: "Revenue, latency, and team scale figures detected with zero unverified exaggerations.",
  },
  {
    id: "keywords",
    title: "Role Keyword Alignment",
    score: "16/18 matched",
    status: "warn" as const,
    detail: "Consider surfacing distributed caching and OpenTelemetry in Senior Lead role bullets.",
  },
];

/**
 * HomeAtsDemo — Deep Charcoal Slate (#2B3338) ATS Showcase Band
 * Direct structural homage to Enhancv's full-bleed dark slate ATS showcase.
 */
export function HomeAtsDemo() {
  const [activeCheck, setActiveCheck] = useState("parse");

  return (
    <section
      id="ats-showcase"
      className="relative overflow-hidden bg-enhancv-charcoal-band py-16 sm:py-24 text-white"
    >
      {/* Subtle Concentric Orbital Rings behind the resume sheet */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="hidden lg:block pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[580px] h-[580px] text-white/[0.04]"
        fill="none"
      >
        <circle cx="300" cy="300" r="140" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="300" cy="300" r="210" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 8" />
        <circle cx="300" cy="300" r="280" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Crisp White Copy & Mint CTA on Deep Charcoal Slate */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#6EE7B7] text-xs font-semibold">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Deterministic ATS Engine</span>
            </div>

            <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[40px] leading-[1.12] text-white">
              Resumes optimized for Applicant Tracking Systems (ATS)
            </h2>

            <p className="text-[15px] sm:text-[17px] leading-[1.65] text-white/75 max-w-xl">
              We audit every layout against 28 real parsing rules used by modern recruiting systems
              so your achievements reach human hiring managers cleanly instead of getting garbled
              in table columns.
            </p>

            {/* Interactive Check Pill Switcher */}
            <div className="space-y-2.5 pt-1">
              {SAMPLE_CHECKS.map((chk) => {
                const selected = activeCheck === chk.id;
                return (
                  <button
                    key={chk.id}
                    type="button"
                    onClick={() => setActiveCheck(chk.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                      selected
                        ? "bg-white/12 border-[#2DC08D]/60 shadow-sm"
                        : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08]"
                    }`}
                  >
                    {chk.status === "pass" ? (
                      <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13.5px] font-bold text-white">{chk.title}</span>
                        <span className="text-[12px] font-mono font-bold text-[#6EE7B7]">
                          {chk.score}
                        </span>
                      </div>
                      <p className="text-[12.5px] text-white/70 mt-0.5 m-0 leading-snug">
                        {chk.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                href="/resume/analyzer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[8px] bg-[#0D855C] hover:bg-[#0A6E4B] text-white text-[14px] font-bold shadow-[0_8px_24px_rgba(13,133,92,0.34)] transition-all no-underline"
              >
                <span>Build an ATS-Friendly Resume</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Crisp Floating White ATS Inspector Card + Live Highlighter Badges */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[18px] bg-white text-[#161B1D] p-5 sm:p-6 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.45)] border border-white/20">
              {/* Inspector Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF1F5] pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#ECFDF7] border border-[#B8EED8] flex items-center justify-center font-display font-bold text-[17px] text-[#0A6E4B]">
                    94
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#68767E]">
                      Deterministic Score
                    </div>
                    <div className="text-sm font-bold text-[#161B1D]">
                      Senior Product Designer Resume.pdf
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF7] text-[#0A6E4B] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>ATS Optimal</span>
                </span>
              </div>

              {/* Document Highlight Preview */}
              <div className="rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] p-4 space-y-3 text-left">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#68767E] uppercase tracking-wider">
                  <span>Extracted Plaintext Reading Order</span>
                  <span className="text-[#0A6E4B]">Linear Stream Verified</span>
                </div>

                <div className="p-3 rounded-lg bg-white border border-[#E2E8F0] space-y-2 text-[12px] text-[#161B1D]">
                  <div className="font-bold">Work Experience</div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="m-0 text-[#47545B] leading-relaxed">
                      <span className="bg-[#D1FAE5] text-[#064E3B] px-1 rounded font-semibold">
                        Redesigned checkout onboarding
                      </span>{" "}
                      across iOS and Web surfaces, cutting drop-off by{" "}
                      <span className="bg-[#EDE9FE] text-[#4C1D95] px-1 rounded font-semibold">
                        31% in Q3
                      </span>
                      .
                    </p>
                    <span className="shrink-0 px-2 py-0.5 rounded bg-[#ECFDF7] text-[#0A6E4B] text-[10px] font-bold">
                      +12 pts
                    </span>
                  </div>
                </div>

                {/* Progress Bar Diagnostics */}
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  {[
                    { label: "Formatting", val: "100%" },
                    { label: "Impact Verbs", val: "92%" },
                    { label: "Keywords", val: "89%" },
                  ].map((m) => (
                    <div key={m.label} className="p-2.5 rounded-lg bg-white border border-[#E2E8F0]">
                      <div className="text-[10px] font-semibold text-[#68767E]">{m.label}</div>
                      <div className="text-[15px] font-bold text-[#161B1D] mt-0.5">{m.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeAtsDemo;
