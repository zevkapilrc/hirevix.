"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  Briefcase,
  Code2,
  FileSpreadsheet,
  ArrowRight,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface FragmentedTool {
  icon: React.ElementType;
  label: string;
  sub: string;
  badge: string;
  badgeColor: string;
}

const FRAGMENTED_TOOLS: FragmentedTool[] = [
  {
    icon: FileText,
    label: "Static Template Sites",
    sub: "Exports styled PDFs with unverified parsing tags that choke enterprise ATS parsers.",
    badge: "0% ATS Grounding",
    badgeColor: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  },
  {
    icon: Briefcase,
    label: "Cold Job Boards",
    sub: "Blind mass-applications sent into automated black holes with zero calibration feedback.",
    badge: "No Feedback Loop",
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  {
    icon: Code2,
    label: "Generic Quiz Apps",
    sub: "Isolated algorithm trivia completely disconnected from the actual stack on your resume.",
    badge: "Disconnected Drills",
    badgeColor: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
  },
  {
    icon: FileSpreadsheet,
    label: "Manual Spreadsheets",
    sub: "Static Excel sheets tracking outdated links that go stale within 48 hours.",
    badge: "Manual Overhead",
    badgeColor: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
  },
];

export function MasterProblemStrip() {
  return (
    <section id="problem-strip" className="py-24 sm:py-28 bg-canvas-light dark:bg-canvas-dark border-b border-border-light dark:border-border-dark relative overflow-hidden">
      {/* Background ambient radial glow */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-violet-500/5 dark:bg-violet-500/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        
        {/* Asymmetric 5/7 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center text-left">
          
          {/* Left Column (5 cols): Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/60 text-violet-700 dark:text-violet-300 font-mono text-[11px] font-bold tracking-wider uppercase">
              <Layers className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
              <span>01 // The Fragmentation Problem</span>
            </div>
            
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.12] m-0"
              style={{ fontFamily: "var(--font-satoshi), var(--font-heading), sans-serif" }}
            >
              Your career prep lives in ten browser tabs. None of them{" "}
              <span className="italic font-normal font-serif text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-amber-500">
                talk
              </span>{" "}
              to each other.
            </h2>

            <p className="font-sans text-sm sm:text-base text-ink-600 dark:text-ink-300 leading-relaxed m-0">
              You rewrite your resume on one site, paste it into another for an ATS score, copy keywords into a cold job board, and guess what technical questions to practice. If you change a project bullet, you repeat the entire loop manually.
            </p>

            {/* Value Callout Box */}
            <div className="p-4 rounded-xl bg-white/80 dark:bg-ink-900/80 border border-border-light dark:border-border-dark flex items-start gap-3 shadow-xs">
              <div className="w-2 h-2 rounded-full bg-violet-600 dark:bg-violet-400 shrink-0 mt-2 animate-pulse" />
              <div className="space-y-1">
                <div className="font-sans text-xs font-bold text-ink-950 dark:text-white">
                  The Unified Hyrevix Paradigm
                </div>
                <p className="font-sans text-xs text-ink-600 dark:text-ink-400 m-0 leading-relaxed">
                  Hyrevix collapses 4 disconnected workflows into one continuous career data model. Every edit immediately syncs across ATS audit, market matching, and interview simulation.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/resume/analyzer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors group"
              >
                <span>Audit your resume across all 4 layers</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column (7 cols): Visual Contrast Diagram */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* The Fragmented Reality: 4 Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {FRAGMENTED_TOOLS.map((tool, idx) => {
                const IconComp = tool.icon;
                return (
                  <div
                    key={idx}
                    className="card-luxury p-4 rounded-2xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark flex flex-col justify-between gap-3 group transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-9 h-9 rounded-xl bg-canvas-muted dark:bg-ink-800 flex items-center justify-center shrink-0 text-ink-700 dark:text-ink-300 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-md border ${tool.badgeColor}`}>
                        {tool.badge}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="font-sans text-xs font-bold text-ink-950 dark:text-white">
                        {tool.label}
                      </div>
                      <p className="font-sans text-[11px] text-ink-600 dark:text-ink-400 leading-relaxed m-0">
                        {tool.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* The Unified Hyrevix Solution Card (Dark Luxury Cockpit Panel) */}
            <div className="relative p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950 text-white border border-violet-500/30 shadow-2xl overflow-hidden">
              {/* Internal subtle glow */}
              <div
                className="absolute -top-16 -right-16 w-48 h-48 bg-violet-600/20 rounded-full blur-2xl pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-16 -left-16 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-4">
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-300 bg-violet-500/20 px-2.5 py-1 rounded-md border border-violet-400/30">
                      The Hyrevix Unified Engine
                    </span>
                    <span className="font-mono text-[11px] text-ink-300">
                      • Continuous Data Fabric
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Real-time Sync Active</span>
                  </div>
                </div>

                {/* Main Headline */}
                <div className="space-y-1.5">
                  <div
                    className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight"
                    style={{ fontFamily: "var(--font-satoshi), var(--font-heading), sans-serif" }}
                  >
                    Fix once. Propagate everywhere.
                  </div>
                  <p className="font-sans text-xs sm:text-[13px] text-ink-300 leading-relaxed m-0 max-w-xl">
                    When you refine an accomplishment into Google XYZ format, your 28-point ATS score recalculates immediately, your skill-gap shrinks, your requisition matches update, and your mock interview drills generate targeted defense questions.
                  </p>
                </div>

                {/* 4 Interactive Live Telemetry Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-0.5">
                    <div className="font-mono text-[10px] text-ink-400 uppercase">ATS Score</div>
                    <div className="font-mono text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <span>94/100</span>
                      <span className="text-[10px] text-emerald-300/80">(+18pts)</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-0.5">
                    <div className="font-mono text-[10px] text-ink-400 uppercase">Skill Gap</div>
                    <div className="font-mono text-xs font-bold text-violet-300 flex items-center gap-1">
                      <span>0 Red Flags</span>
                      <span className="text-[10px] text-violet-300/80">(-42%)</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-0.5">
                    <div className="font-mono text-[10px] text-ink-400 uppercase">JD Match</div>
                    <div className="font-mono text-xs font-bold text-amber-300 flex items-center gap-1">
                      <span>91% Fit</span>
                      <span className="text-[10px] text-amber-300/80">(Staff L6)</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-0.5">
                    <div className="font-mono text-[10px] text-ink-400 uppercase">Mock Drills</div>
                    <div className="font-mono text-xs font-bold text-sky-300 flex items-center gap-1">
                      <span>Synced</span>
                      <span className="text-[10px] text-sky-300/80">(6 Qs)</span>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-ink-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>No redundant PDF re-uploads required</span>
                  </span>

                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-1.5 font-sans font-semibold text-white bg-violet-600 hover:bg-violet-500 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <span>Launch Career Cockpit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default MasterProblemStrip;