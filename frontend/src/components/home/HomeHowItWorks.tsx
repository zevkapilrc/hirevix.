"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  Compass,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  Target,
  Mic,
} from "lucide-react";

interface Step {
  number: string;
  title: string;
  description: string;
  badge: string;
  href: string;
  actionLabel: string;
  preview: React.ReactNode;
}

const STEPS: Step[] = [
  {
    number: "01",
    title: "Build your foundation",
    description: "Create your professional resume and establish your career profile.",
    badge: "Foundation",
    href: "/resume/builder",
    actionLabel: "Build Resume",
    preview: (
      <div className="p-3.5 bg-lavender-50/70 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark space-y-2 text-left font-mono text-[11px]">
        <div className="flex items-center justify-between text-violet-600 dark:text-violet-400 font-bold">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse" />
            ATS GEOMETRY
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-mono">100% PARSED</span>
        </div>
        <div className="h-1.5 bg-violet-200 dark:bg-violet-900 rounded-full w-full overflow-hidden">
          <div className="h-full bg-violet-600 rounded-full w-4/5" />
        </div>
        <div className="flex items-center justify-between text-ink-500 text-[10px] pt-0.5">
          <span>28 Checks Cleared</span>
          <span>Zero Table Traps</span>
        </div>
      </div>
    ),
  },
  {
    number: "02",
    title: "Discover your direction",
    description: "Explore career paths, understand your skills and find relevant opportunities.",
    badge: "Trajectory",
    href: "/career",
    actionLabel: "Explore Careers",
    preview: (
      <div className="p-3.5 bg-lavender-50/70 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark space-y-2 text-left font-mono text-[11px]">
        <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400 font-bold">
          <span className="flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            CAREER TWIN
          </span>
          <span className="text-indigo-600 dark:text-indigo-400">88% FIT</span>
        </div>
        <div className="h-1.5 bg-indigo-200 dark:bg-indigo-900 rounded-full w-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full w-3/4" />
        </div>
        <div className="flex items-center justify-between text-ink-500 text-[10px] pt-0.5">
          <span>Target: Staff Architect</span>
          <span>2 Minor Gaps</span>
        </div>
      </div>
    ),
  },
  {
    number: "03",
    title: "Prepare and progress",
    description: "Improve your skills, prepare for interviews and track your applications.",
    badge: "Execution",
    href: "/interview",
    actionLabel: "Start Prep",
    preview: (
      <div className="p-3.5 bg-lavender-50/70 dark:bg-ink-950 rounded-xl border border-border-light dark:border-border-dark space-y-2 text-left font-mono text-[11px]">
        <div className="flex items-center justify-between text-amber-600 dark:text-amber-400 font-bold">
          <span className="flex items-center gap-1.5">
            <Mic className="w-3.5 h-3.5" />
            READINESS SCORE
          </span>
          <span className="text-emerald-600 dark:text-emerald-400">92% READY</span>
        </div>
        <div className="h-1.5 bg-amber-200 dark:bg-amber-900 rounded-full w-full overflow-hidden">
          <div className="h-full bg-amber-600 rounded-full w-[92%]" />
        </div>
        <div className="flex items-center justify-between text-ink-500 text-[10px] pt-0.5">
          <span>STAR Answer Formulated</span>
          <span>3 Pipeline Jobs</span>
        </div>
      </div>
    ),
  },
];

export function HomeHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Target className="w-3.5 h-3.5" />
            <span>Section 08 · How Hirevix Works</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            A clearer way to move your career{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:via-lavender-200 dark:to-indigo-300">
              forward.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Three connected stages designed to eliminate guesswork, structure your growth, and unlock high-conviction opportunities.
          </p>
        </div>

        {/* 3 Steps Connected Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Subtle Horizontal Connector Line (Desktop Only) */}
          <div
            className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-[1.5px] bg-gradient-to-r from-violet-200 via-indigo-200 to-amber-200 dark:from-violet-800 dark:via-indigo-800 dark:to-amber-800 pointer-events-none z-0"
            aria-hidden="true"
          />

          {STEPS.map((step) => (
            <div
              key={step.number}
              className="relative z-10 p-6 sm:p-7 rounded-3xl bg-white dark:bg-ink-900/80 border border-border-light dark:border-border-dark shadow-xs hover:shadow-xl hover:border-violet-300 dark:hover:border-violet-700 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Step Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-lavender-100 dark:bg-ink-950 border border-border-light dark:border-border-dark flex items-center justify-center font-mono font-extrabold text-sm text-violet-600 dark:text-violet-400 shadow-2xs">
                    {step.number}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink-500 bg-lavender-50 dark:bg-ink-950 px-2.5 py-1 rounded-full border border-border-light dark:border-border-dark">
                    {step.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-ink-950 dark:text-white mb-2 leading-snug">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed font-medium mb-6">
                  {step.description}
                </p>

                {/* Micro Visual Preview */}
                <div className="mb-6">{step.preview}</div>
              </div>

              {/* Action Link */}
              <div className="pt-4 border-t border-border-light dark:border-border-dark">
                <Link
                  href={step.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 no-underline group"
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default HomeHowItWorks;
