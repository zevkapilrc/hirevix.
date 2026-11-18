"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Sliders,
  Check,
} from "lucide-react";
import { ScoreRing } from "@/src/components/ui/ScoreRing";

export function HomeResumeIntelligence() {
  const [activeTab, setActiveTab] = useState<"analysis" | "tailoring">("analysis");

  return (
    <section
      id="resume-intelligence"
      className="py-20 sm:py-28 bg-lavender-50/40 dark:bg-ink-900/30 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* ── LEFT: Content & Value Propositions ── */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/80 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              <span>Section 03 · Resume Intelligence</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
              More than a{" "}
              <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:via-lavender-200 dark:to-indigo-300">
                resume score.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
              Understand your resume through structured analysis, actionable feedback and job-focused improvements.
            </p>

            {/* Feature List */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink-950 dark:text-white m-0">
                    Deterministic 28-Point ATS Inspection
                  </h4>
                  <p className="text-xs text-ink-600 dark:text-ink-300 m-0 pt-0.5 leading-relaxed font-medium">
                    Evaluated against standard Workday, Greenhouse, and Lever parsing heuristics for typography, table traps, and contact formats.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-lg bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink-950 dark:text-white m-0">
                    Actionable STAR Bullet Formulation
                  </h4>
                  <p className="text-xs text-ink-600 dark:text-ink-300 m-0 pt-0.5 leading-relaxed font-medium">
                    Transform passive duty descriptions into quantified impact bullets with verified context, metrics, and outcomes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink-950 dark:text-white m-0">
                    Job Requisition Tailoring Preview
                  </h4>
                  <p className="text-xs text-ink-600 dark:text-ink-300 m-0 pt-0.5 leading-relaxed font-medium">
                    Calibrate your experience against real job descriptions to identify missing keywords and qualification alignment.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Link
                href="/resume"
                className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm tracking-wide no-underline cursor-pointer group shadow-sm"
              >
                <span>Explore Resume Intelligence</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* ── RIGHT: Authentic Split-Layout Product Preview ── */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark p-5 sm:p-7 shadow-xl space-y-5">
              
              {/* Product Cockpit Header */}
              <div className="flex items-center justify-between pb-4 border-b border-border-light dark:border-border-dark">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-ink-950 dark:text-white">
                    Alex_Chen_Staff_Engineer.pdf
                  </span>
                </div>

                {/* Tab Switcher */}
                <div className="flex items-center gap-1 p-1 bg-lavender-50 dark:bg-ink-900 rounded-xl border border-border-light dark:border-border-dark text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTab("analysis")}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      activeTab === "analysis"
                        ? "bg-white dark:bg-ink-950 text-violet-600 font-bold shadow-2xs"
                        : "text-ink-500 hover:text-ink-950 dark:hover:text-white"
                    }`}
                  >
                    ATS Analysis
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("tailoring")}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      activeTab === "tailoring"
                        ? "bg-white dark:bg-ink-950 text-violet-600 font-bold shadow-2xs"
                        : "text-ink-500 hover:text-ink-950 dark:hover:text-white"
                    }`}
                  >
                    Tailoring Preview
                  </button>
                </div>
              </div>

              {activeTab === "analysis" ? (
                <div className="space-y-4">
                  {/* Top Score Matrix */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-lavender-50/60 dark:bg-ink-900/60 border border-border-light dark:border-border-dark text-center">
                      <div className="text-[10px] font-mono uppercase text-ink-400 font-bold">Overall Score</div>
                      <div className="text-2xl font-extrabold text-violet-600 dark:text-violet-400 pt-0.5">94 / 100</div>
                      <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">Strong Match</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-lavender-50/60 dark:bg-ink-900/60 border border-border-light dark:border-border-dark text-center">
                      <div className="text-[10px] font-mono uppercase text-ink-400 font-bold">Parseability</div>
                      <div className="text-2xl font-extrabold text-ink-950 dark:text-white pt-0.5">98%</div>
                      <div className="text-[10px] text-ink-500 font-medium">0 Table Traps</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-lavender-50/60 dark:bg-ink-900/60 border border-border-light dark:border-border-dark text-center">
                      <div className="text-[10px] font-mono uppercase text-ink-400 font-bold">Keywords</div>
                      <div className="text-2xl font-extrabold text-ink-950 dark:text-white pt-0.5">91%</div>
                      <div className="text-[10px] text-ink-500 font-medium">21 / 23 Matched</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-lavender-50/60 dark:bg-ink-900/60 border border-border-light dark:border-border-dark text-center">
                      <div className="text-[10px] font-mono uppercase text-ink-400 font-bold">Impact Density</div>
                      <div className="text-2xl font-extrabold text-ink-950 dark:text-white pt-0.5">88%</div>
                      <div className="text-[10px] text-ink-500 font-medium">8 Metrics Cited</div>
                    </div>
                  </div>

                  {/* Actionable Feedback Panel */}
                  <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-xs font-bold text-emerald-950 dark:text-emerald-200">
                          Verified STAR Formulation
                        </span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300">
                        High Recruiter Impact
                      </span>
                    </div>
                    <p className="text-xs text-ink-700 dark:text-ink-300 font-medium leading-relaxed m-0">
                      &quot;Architected distributed event streaming pipeline with Kafka and Go, handling 1.8M req/sec at sub-12ms latency, reducing cluster compute costs by $140,000 annually.&quot;
                    </p>
                  </div>

                  {/* Recommendations */}
                  <div className="p-4 rounded-xl bg-lavender-50/70 dark:bg-ink-900/70 border border-border-light dark:border-border-dark space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-ink-950 dark:text-white">
                      <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                      <span>Next Recommended Optimization</span>
                    </div>
                    <p className="text-xs text-ink-600 dark:text-ink-300 m-0 leading-relaxed font-medium">
                      Line 16 describes &apos;Assisted with platform migration&apos;. Replace with active leadership verb and specify migration scale (e.g. &apos;Led cross-functional migration of 42 microservices to Kubernetes&apos;).
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Tailoring View */}
                  <div className="p-4 rounded-xl bg-lavender-50/80 dark:bg-ink-900/80 border border-border-light dark:border-border-dark">
                    <div className="text-[11px] font-mono uppercase font-bold text-ink-400 mb-1">Target Requisition</div>
                    <div className="text-xs font-bold text-ink-950 dark:text-white">
                      Principal Infrastructure Architect · Stripe (Distributed Systems Team)
                    </div>
                  </div>

                  {/* Keyword Insights Grid */}
                  <div>
                    <div className="text-xs font-bold text-ink-950 dark:text-white mb-2.5 flex items-center justify-between">
                      <span>Extracted Requisition Keywords</span>
                      <span className="text-[11px] font-mono text-violet-600 dark:text-violet-400">89% Match Density</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Kubernetes (3 mentions)
                      </span>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Go / Golang (2 mentions)
                      </span>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Distributed Systems
                      </span>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-700 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> eBPF Observability (Recommended)
                      </span>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HomeResumeIntelligence;
