"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Sparkles, TrendingUp } from "lucide-react";
import { ScoreRing } from "@/src/components/ui/ScoreRing";
import { ScoreBar } from "@/src/components/ui/ScoreBar";

interface NavPreviewPanelProps {
  pillarId: string;
  onNavigate?: () => void;
}

export function NavPreviewPanel({ pillarId, onNavigate }: NavPreviewPanelProps) {
  switch (pillarId) {
    case "resume":
      return (
        <div className="h-full flex flex-col justify-between p-4 bg-lavender-50/70 dark:bg-ink-900/60 rounded-2xl border border-border-light dark:border-border-dark text-left">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-violet-600 bg-white dark:bg-ink-950 px-2.5 py-1 rounded-full border border-border-light dark:border-border-dark">
                ATS Diagnostics
              </span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-lavender-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300 border border-lavender-200 dark:border-violet-800">
                Sample
              </span>
            </div>

            {/* Mini Code-Rendered Resume Audit Card */}
            <div className="bg-white dark:bg-ink-950 rounded-xl p-3 border border-border-light dark:border-border-dark shadow-xs space-y-2.5">
              <div className="flex items-center gap-3">
                <ScoreRing score={88} size="sm" showBandLabel={false} />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-ink-950 dark:text-white">
                    Strong ATS Match
                  </div>
                  <div className="text-[11px] text-ink-500 dark:text-ink-400">
                    28-point evidence audit
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 pt-1 border-t border-border-light dark:border-border-dark text-[11px]">
                <div className="flex items-center justify-between text-ink-700 dark:text-ink-300">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                    Keywords Verified
                  </span>
                  <span className="font-mono text-ink-950 dark:text-white font-medium">94%</span>
                </div>
                <div className="flex items-center justify-between text-ink-700 dark:text-ink-300">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                    Quantified Metrics
                  </span>
                  <span className="font-mono text-ink-950 dark:text-white font-medium">10/12</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-ink-500 dark:text-ink-400 mt-3 leading-relaxed">
              Scan your resume against any target job description with deterministic scoring.
            </p>
          </div>

          <div className="pt-3 mt-3 border-t border-border-light dark:border-border-dark">
            <Link
              href="/resume/analyzer"
              onClick={onNavigate}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
            >
              <span>Analyze Resume Free</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      );

    case "templates":
      return (
        <div className="h-full flex flex-col justify-between p-4 bg-lavender-50/70 dark:bg-ink-900/60 rounded-2xl border border-border-light dark:border-border-dark text-left">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-violet-600 bg-white dark:bg-ink-950 px-2.5 py-1 rounded-full border border-border-light dark:border-border-dark">
                Production Layouts
              </span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-lavender-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300 border border-lavender-200 dark:border-violet-800">
                Sample
              </span>
            </div>

            {/* Code-Rendered Stacked Document Sheets */}
            <div className="relative h-28 my-1 flex items-center justify-center">
              {/* Sheet 1 (back tilted) */}
              <div className="absolute w-36 h-24 bg-white dark:bg-ink-950 rounded-lg border border-border-light dark:border-border-dark -rotate-6 translate-x-3 shadow-xs p-2 space-y-1 opacity-70">
                <div className="w-12 h-1.5 bg-violet-300 dark:bg-violet-700 rounded-full" />
                <div className="w-24 h-1 bg-ink-200 dark:bg-ink-700 rounded-full" />
                <div className="w-20 h-1 bg-ink-100 dark:bg-ink-800 rounded-full" />
              </div>
              {/* Sheet 2 (front active) */}
              <div className="relative w-40 h-26 bg-white dark:bg-ink-950 rounded-xl border border-violet-200 dark:border-violet-800 rotate-1 shadow-md p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-16 h-2 bg-violet-600 rounded-full" />
                  <div className="w-3 h-3 rounded-full bg-violet-100 dark:bg-violet-900/60 text-[8px] font-bold text-violet-600 flex items-center justify-center">
                    A4
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="w-28 h-1 bg-ink-300 dark:bg-ink-700 rounded-full" />
                  <div className="w-24 h-1 bg-ink-200 dark:bg-ink-800 rounded-full" />
                  <div className="w-32 h-1 bg-ink-100 dark:bg-ink-800 rounded-full" />
                </div>
                <div className="pt-1 border-t border-border-light dark:border-border-dark flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[9px] font-semibold text-ink-700 dark:text-ink-300">Executive Serif</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-ink-500 dark:text-ink-400 mt-2 leading-relaxed">
              Handcrafted typography hierarchies designed to pass enterprise ATS scanners.
            </p>
          </div>

          <div className="pt-3 mt-3 border-t border-border-light dark:border-border-dark">
            <Link
              href="/templates/resume"
              onClick={onNavigate}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
            >
              <span>Explore All Templates</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      );

    case "career":
      return (
        <div className="h-full flex flex-col justify-between p-4 bg-lavender-50/70 dark:bg-ink-900/60 rounded-2xl border border-border-light dark:border-border-dark text-left">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-white dark:bg-ink-950 px-2.5 py-1 rounded-full border border-border-light dark:border-border-dark">
                Milestone Roadmap
              </span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-lavender-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-lavender-200 dark:border-indigo-800">
                Sample
              </span>
            </div>

            {/* Code-Rendered Milestone Node Chain */}
            <div className="bg-white dark:bg-ink-950 rounded-xl p-3 border border-border-light dark:border-border-dark shadow-xs space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center text-[10px] font-bold shrink-0">
                  ✓
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold text-ink-950 dark:text-white truncate">Frontend Engineer II</div>
                  <div className="text-[10px] text-ink-500 dark:text-ink-400">Current Level Verified</div>
                </div>
              </div>
              <div className="ml-3 pl-3 border-l-2 border-dashed border-indigo-300 dark:border-indigo-700 py-0.5">
                <div className="text-[9px] font-mono text-indigo-600">3 milestones remaining</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                  →
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold text-ink-950 dark:text-white truncate">Senior Full-Stack Architect</div>
                  <div className="text-[10px] text-indigo-600 font-semibold">Sample Target Goal · ₹18L - ₹24L LPA</div>
                </div>
              </div>
            </div>

            <p className="text-xs text-ink-500 dark:text-ink-400 mt-3 leading-relaxed">
              Step-by-step career navigation backed by your verified Skill Passport.
            </p>
          </div>

          <div className="pt-3 mt-3 border-t border-border-light dark:border-border-dark">
            <Link
              href="/career/roadmap"
              onClick={onNavigate}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
            >
              <span>Build Career Roadmap</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      );

    case "interview":
      return (
        <div className="h-full flex flex-col justify-between p-4 bg-lavender-50/70 dark:bg-ink-900/60 rounded-2xl border border-border-light dark:border-border-dark text-left">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 bg-white dark:bg-ink-950 px-2.5 py-1 rounded-full border border-border-light dark:border-border-dark">
                STAR Studio
              </span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-lavender-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-lavender-200 dark:border-rose-800">
                Sample
              </span>
            </div>

            {/* Code-Rendered Question Card */}
            <div className="bg-white dark:bg-ink-950 rounded-xl p-3 border border-border-light dark:border-border-dark shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold uppercase tracking-wider text-ink-500 dark:text-ink-400 bg-lavender-100 dark:bg-ink-900 px-2 py-0.5 rounded">
                  System Design
                </span>
                <span className="text-[10px] font-bold text-rose-600">Sample Prompt</span>
              </div>
              <p className="text-xs font-semibold text-ink-950 dark:text-white leading-snug">
                &ldquo;Describe how you scaled an API under sudden 10x traffic spikes.&rdquo;
              </p>
              <div className="grid grid-cols-4 gap-1 pt-1 text-center text-[9px] font-mono font-bold">
                <div className="py-1 rounded bg-rose-50 text-rose-700 border border-rose-200">S</div>
                <div className="py-1 rounded bg-rose-50 text-rose-700 border border-rose-200">T</div>
                <div className="py-1 rounded bg-rose-50 text-rose-700 border border-rose-200">A</div>
                <div className="py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">R ✓</div>
              </div>
            </div>

            <p className="text-xs text-ink-500 dark:text-ink-400 mt-3 leading-relaxed">
              Formulate structured STAR responses with quantified outcomes.
            </p>
          </div>

          <div className="pt-3 mt-3 border-t border-border-light dark:border-border-dark">
            <Link
              href="/interview/mock"
              onClick={onNavigate}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
            >
              <span>Start Mock Interview</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      );

    case "jobs":
      return (
        <div className="h-full flex flex-col justify-between p-4 bg-lavender-50/70 dark:bg-ink-900/60 rounded-2xl border border-border-light dark:border-border-dark text-left">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600 bg-white dark:bg-ink-950 px-2.5 py-1 rounded-full border border-border-light dark:border-border-dark">
                Application Pipeline
              </span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-lavender-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 border border-lavender-200 dark:border-teal-800">
                Sample
              </span>
            </div>

            {/* Code-Rendered Kanban Preview Card */}
            <div className="bg-white dark:bg-ink-950 rounded-xl p-3 border border-border-light dark:border-border-dark shadow-xs space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-ink-950 dark:text-white">
                    Senior Frontend Eng
                  </div>
                  <div className="text-[10px] text-ink-500 dark:text-ink-400">
                    Sample Listing · Remote (₹22L - ₹28L LPA)
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200">
                  94% Match
                </span>
              </div>

              <div className="pt-2 border-t border-border-light dark:border-border-dark flex items-center justify-between text-[10px]">
                <span className="text-ink-500 dark:text-ink-400">Next Step:</span>
                <span className="font-semibold text-teal-700 dark:text-teal-400">
                  Technical Screening
                </span>
              </div>
            </div>

            <p className="text-xs text-ink-500 dark:text-ink-400 mt-3 leading-relaxed">
              Track applications through every stage with real-time matching telemetry.
            </p>
          </div>

          <div className="pt-3 mt-3 border-t border-border-light dark:border-border-dark">
            <Link
              href="/jobs/tracker"
              onClick={onNavigate}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
            >
              <span>Open Application Tracker</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      );

    case "learning":
      return (
        <div className="h-full flex flex-col justify-between p-4 bg-lavender-50/70 dark:bg-ink-900/60 rounded-2xl border border-border-light dark:border-border-dark text-left">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-white dark:bg-ink-950 px-2.5 py-1 rounded-full border border-border-light dark:border-border-dark">
                Skill Gap Closer
              </span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-lavender-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-lavender-200 dark:border-amber-800">
                Sample
              </span>
            </div>

            {/* Code-Rendered Learning Progress Card */}
            <div className="bg-white dark:bg-ink-950 rounded-xl p-3 border border-border-light dark:border-border-dark shadow-xs space-y-2">
              <ScoreBar label="Distributed Systems" score={64} />
              <div className="pt-1 flex items-center justify-between text-[10px] text-ink-500 dark:text-ink-400">
                <span>Next: Consensus Algorithms</span>
                <span>~25m</span>
              </div>
            </div>

            <p className="text-xs text-ink-500 dark:text-ink-400 mt-3 leading-relaxed">
              Curated tracks that directly address missing requirements flagged in your ATS scans.
            </p>
          </div>

          <div className="pt-3 mt-3 border-t border-border-light dark:border-border-dark">
            <Link
              href="/learning/paths"
              onClick={onNavigate}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
            >
              <span>Explore Learning Paths</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      );

    case "tools":
    default:
      return (
        <div className="h-full flex flex-col justify-between p-4 bg-lavender-50/70 dark:bg-ink-900/60 rounded-2xl border border-border-light dark:border-border-dark text-left">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 bg-white dark:bg-ink-950 px-2.5 py-1 rounded-full border border-border-light dark:border-border-dark">
                STAR Bullet Optimizer
              </span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-lavender-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-lavender-200 dark:border-sky-800">
                Sample
              </span>
            </div>

            {/* Code-Rendered Before/After Tool Box */}
            <div className="bg-white dark:bg-ink-950 rounded-xl p-3 border border-border-light dark:border-border-dark shadow-xs space-y-2">
              <div className="text-[10px] text-rose-600 font-mono line-through">
                Responsible for improving web app performance and fixing bugs.
              </div>
              <div className="pt-1.5 border-t border-border-light dark:border-border-dark text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                &rarr; Architected client-side caching reducing P99 latency by 42% across 80K MAUs.
              </div>
            </div>

            <p className="text-xs text-ink-500 dark:text-ink-400 mt-3 leading-relaxed">
              Transform generic job descriptions into quantifiable executive achievements.
            </p>
          </div>

          <div className="pt-3 mt-3 border-t border-border-light dark:border-border-dark">
            <Link
              href="/tools/resume"
              onClick={onNavigate}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
            >
              <span>Launch Tool Free</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      );
  }
}

export default NavPreviewPanel;
