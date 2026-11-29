"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, SlidersHorizontal, AlertCircle } from "lucide-react";

const SAMPLE_CHECKS = [
  {
    id: "parse",
    title: "Deterministic Reading Order",
    score: "98%",
    status: "pass" as const,
    detail: "Single-column heading hierarchy verified across Workday, Greenhouse, and Lever.",
    previewLabel: "Linear Plaintext Extraction",
    previewBadge: "100% Parseable",
    previewTone: "text-[#059669]",
    previewTitle: "DOM Section Sequence",
    previewText: "Header -> Executive Summary -> Work Experience -> Education -> Core Skills rendered linearly with zero floating table traps.",
    previewTag: "Order Safe",
    previewTagTone: "bg-[#ECFDF5] text-[#059669]",
  },
  {
    id: "impact",
    title: "Google XYZ Impact Density",
    score: "8/9 bullets",
    status: "pass" as const,
    detail: "Revenue, latency, and throughput metrics detected without vague adjectives.",
    previewLabel: "Metric Quantification Check",
    previewBadge: "89% Quantified",
    previewTone: "text-[#2563EB]",
    previewTitle: "Work Experience",
    previewText: "Redesigned checkout onboarding across iOS and Web surfaces, cutting drop-off by 31% in Q3 while keeping P99 latency under 180ms.",
    previewTag: "+12 pts",
    previewTagTone: "bg-[#FFFBEB] text-[#B45309]",
  },
  {
    id: "keywords",
    title: "Target JD Keyword Overlap",
    score: "16/18 matched",
    status: "warn" as const,
    detail: "Surface distributed tracing and incident SLA metrics in recent Senior role.",
    previewLabel: "Competency Alignment Diff",
    previewBadge: "2 Missing Signals",
    previewTone: "text-[#D97706]",
    previewTitle: "Missing From Active Draft",
    previewText: "Matched: TypeScript, PostgreSQL, AWS, Kafka, CI/CD. Suggested grounded additions: OpenTelemetry tracing, Incident SLA.",
    previewTag: "+5% Lift",
    previewTagTone: "bg-[#EFF6FF] text-[#1D4ED8]",
  },
];

/**
 * HomeAtsDemo — Deep Slate Deterministic ATS Showcase Band
 */
export function HomeAtsDemo() {
  const [activeCheck, setActiveCheck] = useState("parse");
  const currentCheck = SAMPLE_CHECKS.find((c) => c.id === activeCheck) || SAMPLE_CHECKS[0];

  return (
    <section
      id="ats-showcase"
      className="relative overflow-hidden bg-enhancv-charcoal-band py-16 sm:py-24 text-white"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="hidden lg:block pointer-events-none absolute -left-28 top-1/2 -translate-y-1/2 w-[560px] h-[560px] text-[#38BDF8]/15"
        fill="none"
      >
        <circle cx="300" cy="300" r="140" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="300" cy="300" r="210" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 8" />
        <circle cx="300" cy="300" r="280" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT ON DESKTOP: Floating Live ATS Inspector Panel */}
          <div className="lg:col-span-6 relative order-2 lg:order-1">
            <div className="relative rounded-[18px] bg-white text-[#0F172A] p-5 sm:p-6 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.5)] border border-white/20">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center font-display font-bold text-[17px] text-[#2563EB]">
                    94
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      Deterministic Engine
                    </div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      Staff_Systems_Resume.pdf
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>ATS Verified</span>
                </span>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-3 text-left">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                  <span>{currentCheck.previewLabel}</span>
                  <span className={currentCheck.previewTone}>{currentCheck.previewBadge}</span>
                </div>

                <div className="p-3.5 rounded-lg bg-white border border-[#E2E8F0] space-y-2 text-[12px] text-[#0F172A]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold">{currentCheck.previewTitle}</span>
                    <span className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-bold ${currentCheck.previewTagTone}`}>
                      {currentCheck.previewTag}
                    </span>
                  </div>
                  <p className="m-0 text-[#475569] leading-relaxed">
                    {currentCheck.previewText}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  {[
                    { label: "Formatting", val: "100%", color: "text-[#059669]" },
                    { label: "Impact Verbs", val: "92%", color: "text-[#2563EB]" },
                    { label: "JD Match", val: "89%", color: "text-[#0D9488]" },
                  ].map((m) => (
                    <div key={m.label} className="p-2.5 rounded-lg bg-white border border-[#E2E8F0]">
                      <div className="text-[10px] font-semibold text-[#64748B]">{m.label}</div>
                      <div className={`text-[15px] font-bold mt-0.5 tabular-nums ${m.color}`}>{m.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT ON DESKTOP: Crisp Copy & Primary Purple CTA */}
          <div className="lg:col-span-6 space-y-6 text-left order-1 lg:order-2">
            <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[40px] leading-[1.12] text-white">
              Transparent 28-point ATS diagnostics built on real parser rules
            </h2>

            <p className="text-[15px] sm:text-[17px] leading-[1.65] text-white/75 max-w-xl">
              Every score comes directly from deterministic rules inspecting heading parseability, timeline continuity, and quantified achievements instead of random generative guesses.
            </p>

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
                        ? "bg-white/12 border-[#38BDF8]/70 shadow-sm"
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
                        <span className="text-[12px] font-mono font-bold text-[#93C5FD]">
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
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-[14px] font-bold shadow-[0_8px_24px_rgba(128,100,216,0.38)] transition-all no-underline"
              >
                <span>Run Free 28-Point Audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeAtsDemo;
