"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  Compass,
  Mic,
  Briefcase,
  GraduationCap,
  Wrench,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Flame,
  Check,
  TrendingUp,
} from "lucide-react";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { ScoreRing } from "@/src/components/ui/ScoreRing";
import { ScoreBar } from "@/src/components/ui/ScoreBar";
import { KanbanCard } from "@/src/components/ui/KanbanCard";
import { ChatBubble } from "@/src/components/ui/ChatBubble";

export function HomeFeatureBento() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-lavender-50/50 dark:bg-ink-950/50 border-b border-border-light dark:border-border-dark select-none text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-3">
          <div className="inline-block">
            <Eyebrow>Comprehensive Career Capabilities</Eyebrow>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.12] m-0 font-display">
            Built for candidates who prioritize{" "}
            <span className="font-editorial italic font-normal text-violet-600 dark:text-violet-400">
              precision.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-500 dark:text-ink-400 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Six cohesive modules built to replace scattered tools, fragmented spreadsheets, and generic chatbot prompts.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Bento 1: Resume Suite (7 cols, large) */}
          <div className="lg:col-span-7 p-7 sm:p-8 rounded-2xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark shadow-xs hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/60 text-violet-600 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-violet-600 bg-lavender-100 dark:bg-ink-950 px-2.5 py-1 rounded-full border border-violet-200">
                  28-Point Deterministic Scan
                </span>
              </div>

              <h3 className="text-xl font-bold text-ink-950 dark:text-white mb-2 leading-snug">
                ATS Diagnostic &amp; Live Builder
              </h3>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 leading-relaxed max-w-lg mb-6">
                Parse your resume against real Workday and Greenhouse rules. Receive line-by-line margin notes and 1-click STAR rewrites.
              </p>

              {/* Code-Rendered Preview: Mini Audit Row */}
              <div className="p-4 bg-lavender-50/70 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 flex items-center gap-3">
                  <ScoreRing score={92} size="sm" showBandLabel={false} />
                  <div>
                    <div className="text-xs font-bold text-ink-950 dark:text-white">92 / 100</div>
                    <div className="text-[11px] text-emerald-600 font-semibold">Strong Match</div>
                  </div>
                </div>
                <div className="sm:col-span-7 space-y-1.5 text-xs text-ink-600 dark:text-ink-300 border-t sm:border-t-0 sm:border-l border-border-light dark:border-border-dark sm:pl-4 pt-2 sm:pt-0">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Single-column vector layout</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>STAR accomplishments: 11 of 12</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border-light dark:border-border-dark">
              <Link
                href="/resume/analyzer"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-violet-50 hover:bg-violet-100/90 dark:bg-violet-950/40 dark:hover:bg-violet-900/50 text-violet-700 dark:text-violet-300 border border-violet-200/70 dark:border-violet-800/60 font-semibold text-xs transition-all duration-150 group no-underline"
              >
                <span>Launch ATS Diagnostic</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Bento 2: Career Roadmap & Twin (5 cols) */}
          <div className="lg:col-span-5 p-7 sm:p-8 rounded-2xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark shadow-xs hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 dark:bg-ink-950 px-2.5 py-1 rounded-full border border-indigo-200">
                  Role Taxonomy
                </span>
              </div>

              <h3 className="text-xl font-bold text-ink-950 dark:text-white mb-2 leading-snug">
                Milestone Roadmap &amp; Twin
              </h3>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 leading-relaxed mb-6">
                Bridge the exact competency gaps between where you are today and your target senior or staff role.
              </p>

              {/* Code-Rendered Preview: Node chain */}
              <div className="p-4 bg-lavender-50/70 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-ink-950 dark:text-white">Mid-Level Engineer</span>
                  <span className="text-[10px] font-mono text-emerald-800 dark:text-emerald-300 font-bold">Verified Level</span>
                </div>
                <div className="w-full bg-border-light dark:border-border-dark h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-600 h-full rounded-full w-3/4" />
                </div>
                <div className="text-[11px] text-ink-500 flex items-center justify-between pt-1">
                  <span>Target: Senior Staff</span>
                  <span className="font-mono text-indigo-700 dark:text-indigo-300 font-semibold">₹24L - ₹32L LPA</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border-light dark:border-border-dark">
              <Link
                href="/career/roadmap"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100/90 dark:bg-indigo-950/40 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/60 font-semibold text-xs transition-all duration-150 group no-underline"
              >
                <span>Explore Career Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Bento 3: Mock Interview Arena (5 cols) */}
          <div className="lg:col-span-5 p-7 sm:p-8 rounded-2xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark shadow-xs hover:shadow-md hover:border-rose-300 dark:hover:border-rose-700 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 flex items-center justify-center">
                  <Mic className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-ink-950 px-2.5 py-1 rounded-full border border-rose-200">
                  STAR Answer Studio
                </span>
              </div>

              <h3 className="text-xl font-bold text-ink-950 dark:text-white mb-2 leading-snug">
                Conversational Mock Arena
              </h3>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 leading-relaxed mb-6">
                Practice behavioral and technical prompts evaluated against real recruiter rubrics with instant audio feedback.
              </p>

              {/* Code-Rendered Preview: Chat Dialogue */}
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-lavender-50/70 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark text-ink-950 dark:text-white italic">
                  &ldquo;How would you prevent cache stampedes under high write-throughput spikes?&rdquo;
                </div>
                <div className="p-3 bg-white dark:bg-ink-800 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 font-semibold text-[11px] flex items-center justify-between">
                  <span>Score: 88% Strong Trade-off Justification</span>
                  <span className="font-mono">STAR ✓</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border-light dark:border-border-dark">
              <Link
                href="/interview/mock"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100/90 dark:bg-rose-950/40 dark:hover:bg-rose-900/50 text-rose-700 dark:text-rose-300 border border-rose-200/70 dark:border-rose-800/60 font-semibold text-xs transition-all duration-150 group no-underline"
              >
                <span>Launch Mock Arena</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Bento 4: Jobs & Kanban Tracker (7 cols, large) */}
          <div className="lg:col-span-7 p-7 sm:p-8 rounded-2xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark shadow-xs hover:shadow-md hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-ink-950 px-2.5 py-1 rounded-full border border-teal-200">
                  Visual Pipeline
                </span>
              </div>

              <h3 className="text-xl font-bold text-ink-950 dark:text-white mb-2 leading-snug">
                Application Pipeline &amp; Match
              </h3>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 leading-relaxed max-w-lg mb-6">
                Track every application through clean Kanban stages (Saved &rarr; Applied &rarr; Screening &rarr; Offer) with match score telemetry.
              </p>

              {/* Code-Rendered Preview: Mini Kanban Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-lavender-50 dark:bg-ink-950 border border-border-light dark:border-border-dark space-y-1">
                  <span className="text-[10px] font-bold text-ink-400 uppercase">Screening (2)</span>
                  <div className="font-bold text-ink-950 dark:text-white truncate">Sample Role · Remote</div>
                  <div className="text-[10px] text-teal-800 dark:text-teal-300 font-semibold font-mono">94% Match</div>
                </div>
                <div className="p-3 rounded-xl bg-lavender-50 dark:bg-ink-950 border border-border-light dark:border-border-dark space-y-1">
                  <span className="text-[10px] font-bold text-ink-400 uppercase">Tech Round (1)</span>
                  <div className="font-bold text-ink-950 dark:text-white truncate">Cloud Architecture</div>
                  <div className="text-[10px] text-teal-800 dark:text-teal-300 font-semibold font-mono">91% Match</div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
                  <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 uppercase">Offer Stage (1)</span>
                  <div className="font-bold text-ink-950 dark:text-white truncate">Platform Engineering</div>
                  <div className="text-[10px] text-emerald-800 dark:text-emerald-300 font-semibold font-mono">Pending Review</div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border-light dark:border-border-dark">
              <Link
                href="/jobs/tracker"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100/90 dark:bg-teal-950/40 dark:hover:bg-teal-900/50 text-teal-800 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800/60 font-semibold text-xs transition-all duration-150 group no-underline"
              >
                <span>Open Application Tracker</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Bento 5: Learning Tracks (6 cols) */}
          <div className="lg:col-span-6 p-7 sm:p-8 rounded-2xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark shadow-xs hover:shadow-md hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                  <Flame className="w-3.5 h-3.5 text-amber-600" />
                  <span>5 Day Streak</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-ink-950 dark:text-white mb-2 leading-snug">
                Skill Gap Closer &amp; Learning Paths
              </h3>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 leading-relaxed mb-6">
                Curated courses and projects directly linked to missing requirements flagged in your ATS scans.
              </p>

              {/* Code-Rendered Preview: ScoreBar */}
              <div className="p-4 bg-lavender-50/70 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark space-y-2">
                <ScoreBar label="Distributed Systems & Consensus" score={68} />
                <div className="flex items-center justify-between text-[11px] text-ink-400 font-mono">
                  <span>Track: Raft &amp; Paxos</span>
                  <span>~2h remaining</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border-light dark:border-border-dark">
              <Link
                href="/learning/paths"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100/90 dark:bg-amber-950/40 dark:hover:bg-amber-900/50 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60 font-semibold text-xs transition-all duration-150 group no-underline"
              >
                <span>Browse Learning Tracks</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Bento 6: Career Utilities & Tools (6 cols) */}
          <div className="lg:col-span-6 p-7 sm:p-8 rounded-2xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark shadow-xs hover:shadow-md hover:border-sky-300 dark:hover:border-sky-700 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 flex items-center justify-center">
                  <Wrench className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300 bg-sky-50 dark:bg-ink-950 px-2.5 py-1 rounded-full border border-sky-200">
                  Focused Micro-Tools
                </span>
              </div>

              <h3 className="text-xl font-bold text-ink-950 dark:text-white mb-2 leading-snug">
                STAR Bullet Optimizer &amp; Utilities
              </h3>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 leading-relaxed mb-6">
                Instantly turn passive job descriptions into quantifiable engineering achievements with zero hallucination.
              </p>

              {/* Code-Rendered Preview: Before/After Box */}
              <div className="p-4 bg-lavender-50/70 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark space-y-2 text-xs">
                <div className="text-red-700 dark:text-red-400 font-mono line-through text-[11px]">
                  Responsible for making API faster and handling user requests.
                </div>
                <div className="text-emerald-800 dark:text-emerald-300 font-semibold text-[11px] pt-1 border-t border-border-light dark:border-border-dark">
                  &rarr; Architected Redis caching layer reducing P99 latency by 42% across 80K MAUs.
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border-light dark:border-border-dark">
              <Link
                href="/tools"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100/90 dark:bg-sky-950/40 dark:hover:bg-sky-900/50 text-sky-800 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/60 font-semibold text-xs transition-all duration-150 group no-underline"
              >
                <span>Explore All Career Tools</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HomeFeatureBento;

