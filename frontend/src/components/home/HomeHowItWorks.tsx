"use client";

import React from "react";
import Link from "next/link";
import { UploadCloud, ShieldCheck, FileEdit, Send, CheckCircle2, ArrowRight, Sparkles, Activity } from "lucide-react";
import { ScoreRing } from "@/src/components/ui/ScoreRing";

interface StepItem {
  number: string;
  title: string;
  description: string;
  badge: string;
  accent: string;
  borderHover: string;
  href: string;
  actionLabel: string;
  preview: React.ReactNode;
}

const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Parse & Extract Geometry",
    description: "Dual-engine parser extracts text glyphs, font hierarchy, and layout tokens without graphic table traps.",
    badge: "Under 10 Seconds",
    accent: "text-violet-600 bg-violet-50 dark:bg-violet-950/60 border-violet-200 dark:border-violet-800",
    borderHover: "hover:border-violet-400 dark:hover:border-violet-600",
    href: "/resume/analyzer",
    actionLabel: "Try Free Parser",
    preview: (
      <div className="p-3.5 bg-lavender-50/80 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark space-y-2 text-left font-mono text-[10px]">
        <div className="flex items-center justify-between text-violet-600 dark:text-violet-400 font-bold">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse" />
            VECTOR STREAM
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-mono">100% CLEAN</span>
        </div>
        <div className="h-1.5 bg-violet-200 dark:bg-violet-900 rounded-full w-4/5 overflow-hidden">
          <div className="h-full bg-violet-600 rounded-full w-3/4" />
        </div>
        <div className="flex items-center justify-between text-ink-500 text-[9px] pt-0.5">
          <span>Parsed 842 text glyphs</span>
          <span>0 Table Traps</span>
        </div>
      </div>
    ),
  },
  {
    number: "02",
    title: "Deterministic 28-Point Audit",
    description: "Evaluated against 28 screening heuristics used by Workday, Greenhouse, Taleo, and Lever recruiters.",
    badge: "28 Checks",
    accent: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800",
    borderHover: "hover:border-indigo-400 dark:hover:border-indigo-600",
    href: "/resume/analyzer",
    actionLabel: "View Heuristics",
    preview: (
      <div className="p-3.5 bg-lavender-50/80 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark flex items-center gap-3.5 text-left">
        <ScoreRing score={88} size="sm" showBandLabel={false} />
        <div className="min-w-0">
          <div className="text-xs font-bold text-ink-950 dark:text-white">88 / 100</div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold font-mono">
            STRONG MATCH TIER
          </div>
          <div className="text-[10px] text-ink-400 font-mono pt-0.5">26 of 28 Rules Cleared</div>
        </div>
      </div>
    ),
  },
  {
    number: "03",
    title: "STAR Bullet Optimization",
    description: "Turn passive task recitations into quantifiable engineering achievements with zero fabricated claims.",
    badge: "Zero Hallucination",
    accent: "text-amber-600 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800",
    borderHover: "hover:border-amber-400 dark:hover:border-amber-600",
    href: "/resume/builder",
    actionLabel: "STAR Rewriter",
    preview: (
      <div className="p-3 bg-lavender-50/80 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark space-y-1.5 text-left text-[10px]">
        <div className="line-through text-rose-500 font-mono block opacity-80">
          Helped build fast backend
        </div>
        <div className="text-emerald-700 dark:text-emerald-400 font-bold block flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
          <span>&rarr; Scaled Go API to 140k req/s</span>
        </div>
      </div>
    ),
  },
  {
    number: "04",
    title: "Practice & Apply Confidently",
    description: "Practice personalized mock interview rounds and track applications through visual Kanban stages.",
    badge: "Direct Pipeline",
    accent: "text-teal-600 bg-teal-50 dark:bg-teal-950/60 border-teal-200 dark:border-teal-800",
    borderHover: "hover:border-teal-400 dark:hover:border-teal-600",
    href: "/interview/mock",
    actionLabel: "Enter Mock Arena",
    preview: (
      <div className="p-3.5 bg-lavender-50/80 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark text-left space-y-1.5 text-[11px]">
        <div className="flex items-center justify-between">
          <span className="font-bold text-ink-950 dark:text-white">Stripe Cloud</span>
          <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300">
            Screening
          </span>
        </div>
        <div className="text-[10px] text-ink-500 dark:text-ink-400 flex items-center justify-between">
          <span>Systems Loop</span>
          <span className="text-emerald-600 font-bold">94% Match</span>
        </div>
      </div>
    ),
  },
];

export function HomeHowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-gradient-to-b from-white via-lavender-50/40 to-white dark:from-ink-950 dark:via-ink-900/40 dark:to-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Activity className="w-3.5 h-3.5" />
            <span>Continuous Operating Pipeline</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            One unbroken career{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:to-indigo-300">
              thread.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            From raw resume ingestion to verified employer offer. Every step informs the next with zero lost context or re-entering data.
          </p>
        </div>

        {/* 4 Connected Sequential Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {STEPS.map((step, idx) => (
            <div
              key={step.number}
              className={`p-6 rounded-2xl bg-white/90 dark:bg-ink-900/90 backdrop-blur-md border border-border-light dark:border-border-dark shadow-xs hover:shadow-xl ${step.borderHover} transition-all duration-300 flex flex-col justify-between group`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs font-mono border shadow-2xs ${step.accent}`}>
                    {step.number}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink-500 dark:text-ink-400 bg-lavender-100/70 dark:bg-ink-950 px-2 py-0.5 rounded-full border border-border-light dark:border-border-dark">
                    {step.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-ink-950 dark:text-white mb-2 leading-snug group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs text-ink-500 dark:text-ink-400 leading-relaxed mb-4 font-medium">
                  {step.description}
                </p>
              </div>

              {/* Code-Rendered Mini Preview */}
              <div className="mt-2">
                {step.preview}
              </div>

              {/* Direct Step Action Link */}
              <div className="pt-4 mt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                <Link
                  href={step.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors no-underline group/link cursor-pointer"
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </Link>
                <span className="text-[10px] font-mono text-ink-400">Stage 0{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HomeHowItWorks;
