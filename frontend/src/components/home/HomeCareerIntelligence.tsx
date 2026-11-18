"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  ArrowRight,
  Sparkles,
  GitCommit,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Target,
  Award,
} from "lucide-react";

export function HomeCareerIntelligence() {
  return (
    <section
      id="career-intelligence"
      className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Section 04 · Career Intelligence</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            Your career needs a direction,{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 dark:from-indigo-400 dark:via-lavender-200 dark:to-indigo-300">
              not guesswork.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Explore career possibilities, understand skill gaps and build a clearer path towards your professional goals.
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ── LEFT: Progression Visual & Twin Gap Cockpit ── */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-lavender-50/50 dark:bg-ink-900/60 border border-border-light dark:border-border-dark shadow-xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-border-light dark:border-border-dark">
                <div>
                  <div className="text-[10px] font-mono uppercase text-ink-400 font-bold">Active Career Model</div>
                  <div className="text-base font-bold text-ink-950 dark:text-white pt-0.5">
                    Staff Platform Architect Trajectory
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  <span className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    CAREER TWIN ACTIVE
                  </span>
                </div>
              </div>

              {/* Connected Milestone Progression */}
              <div className="space-y-4">
                
                {/* Stage 1: Senior Systems Engineer (Achieved) */}
                <div className="p-4 rounded-2xl bg-white dark:bg-ink-950 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                      01
                    </div>
                    <div>
                      <div className="text-xs font-bold text-ink-950 dark:text-white">Senior Systems Engineer</div>
                      <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                        Verified Current Profile · 100% Competencies Cleared
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] font-bold border border-emerald-200 dark:border-emerald-800">
                    PASSED
                  </span>
                </div>

                {/* Stage 2: Lead Systems Architect (Active Focus) */}
                <div className="p-4 rounded-2xl bg-white dark:bg-ink-950 border-2 border-indigo-500/80 dark:border-indigo-400 shadow-md space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                        02
                      </div>
                      <div>
                        <div className="text-xs font-bold text-ink-950 dark:text-white">Lead Systems Architect</div>
                        <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">
                          Current Focus · 78% Milestone Readiness
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-mono text-[10px] font-bold border border-indigo-200 dark:border-indigo-800">
                      IN PROGRESS
                    </span>
                  </div>

                  {/* Skills Gap Checklist */}
                  <div className="pt-2 border-t border-border-light dark:border-border-dark grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="flex items-center gap-2 text-ink-700 dark:text-ink-300 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>Distributed Consensus (Raft)</span>
                    </div>
                    <div className="flex items-center gap-2 text-ink-700 dark:text-ink-300 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>Multi-Region High Availability</span>
                    </div>
                    <div className="flex items-center gap-2 text-ink-700 dark:text-ink-300 font-medium">
                      <Target className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>eBPF Kernel Tracing (Gap: 2w)</span>
                    </div>
                    <div className="flex items-center gap-2 text-ink-700 dark:text-ink-300 font-medium">
                      <Target className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>Org-Wide RFC Stewardship</span>
                    </div>
                  </div>
                </div>

                {/* Stage 3: Staff Platform Architect (Target) */}
                <div className="p-4 rounded-2xl bg-white/70 dark:bg-ink-950/70 border border-border-light dark:border-border-dark flex items-center justify-between opacity-85">
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-ink-100 dark:bg-ink-900 text-ink-500 dark:text-ink-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                      03
                    </div>
                    <div>
                      <div className="text-xs font-bold text-ink-950 dark:text-white">Staff Platform Architect</div>
                      <div className="text-[11px] text-ink-500 font-medium">
                        Target Horizon · Estimated 6-8 Months
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-ink-100 dark:bg-ink-900 text-ink-600 dark:text-ink-400 font-mono text-[10px] font-bold">
                    PLANNED
                  </span>
                </div>

              </div>

              {/* Passport & Missions Bar */}
              <div className="p-3.5 rounded-xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-bold text-ink-950 dark:text-white">Proof of Skill Passport:</span>
                  <span className="text-ink-600 dark:text-ink-300 font-mono">14 Cryptographic Verifications</span>
                </div>
                <Link
                  href="/career"
                  className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline no-underline"
                >
                  View Passport &rarr;
                </Link>
              </div>

            </div>
          </div>

          {/* ── RIGHT: Supported Capabilities Grid ── */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              
              <div className="p-4 rounded-2xl bg-white dark:bg-ink-900/60 border border-border-light dark:border-border-dark">
                <h3 className="text-sm font-bold text-ink-950 dark:text-white m-0 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-indigo-600" />
                  <span>Career Explorer</span>
                </h3>
                <p className="text-xs text-ink-600 dark:text-ink-300 pt-1 m-0 leading-relaxed font-medium">
                  Discover adjacent leadership and technical specializations that leverage your existing hard skills with minimal retargeting friction.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-ink-900/60 border border-border-light dark:border-border-dark">
                <h3 className="text-sm font-bold text-ink-950 dark:text-white m-0 flex items-center gap-2">
                  <GitCommit className="w-4 h-4 text-indigo-600" />
                  <span>Adaptive Career Roadmap</span>
                </h3>
                <p className="text-xs text-ink-600 dark:text-ink-300 pt-1 m-0 leading-relaxed font-medium">
                  A dynamic, milestone-based timeline that automatically recalculates based on new project achievements and market demands.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-ink-900/60 border border-border-light dark:border-border-dark">
                <h3 className="text-sm font-bold text-ink-950 dark:text-white m-0 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>Career Twin Gap Modeling</span>
                </h3>
                <p className="text-xs text-ink-600 dark:text-ink-300 pt-1 m-0 leading-relaxed font-medium">
                  Compare your verified background directly against high-performing talent profiles in target roles to see exactly what you lack.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-ink-900/60 border border-border-light dark:border-border-dark">
                <h3 className="text-sm font-bold text-ink-950 dark:text-white m-0 flex items-center gap-2">
                  <Target className="w-4 h-4 text-indigo-600" />
                  <span>Adaptive Career Missions</span>
                </h3>
                <p className="text-xs text-ink-600 dark:text-ink-300 pt-1 m-0 leading-relaxed font-medium">
                  Structured micro-projects and targeted actions that turn long-term career ambition into actionable weekly steps.
                </p>
              </div>

            </div>

            {/* CTA */}
            <div className="pt-2">
              <Link
                href="/career"
                className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm tracking-wide no-underline cursor-pointer group shadow-sm"
              >
                <span>Explore Career Intelligence</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HomeCareerIntelligence;
