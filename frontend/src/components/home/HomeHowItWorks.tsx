"use client";

import React from "react";
import Link from "next/link";
import { UploadCloud, ShieldCheck, FileEdit, Send, CheckCircle2, ArrowRight } from "lucide-react";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { ScoreRing } from "@/src/components/ui/ScoreRing";

interface StepItem {
  number: string;
  title: string;
  description: string;
  badge: string;
  accent: string;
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
    accent: "text-violet-600 bg-violet-50 border-violet-200",
    href: "/resume/analyzer",
    actionLabel: "Try Free Parser",
    preview: (
      <div className="p-3 bg-lavender-50 dark:bg-ink-900 rounded-xl border border-border-light dark:border-border-dark space-y-1.5 text-left font-mono text-[10px]">
        <div className="flex items-center justify-between text-violet-600 font-bold">
          <span>VECTOR STREAM</span>
          <span>OK</span>
        </div>
        <div className="h-1.5 bg-violet-200 dark:bg-violet-800 rounded-full w-4/5" />
        <div className="h-1.5 bg-ink-200 dark:bg-ink-700 rounded-full w-3/5" />
        <div className="text-ink-400 text-[9px] pt-1">Parsed 842 text glyphs</div>
      </div>
    ),
  },
  {
    number: "02",
    title: "Deterministic 28-Point Audit",
    description: "Evaluated against 28 screening heuristics used by Workday, Greenhouse, Taleo, and Lever recruiters.",
    badge: "28 Checks",
    accent: "text-indigo-600 bg-indigo-50 border-indigo-200",
    href: "/resume/analyzer",
    actionLabel: "View Heuristics",
    preview: (
      <div className="p-3 bg-lavender-50 dark:bg-ink-900 rounded-xl border border-border-light dark:border-border-dark flex items-center gap-3 text-left">
        <ScoreRing score={88} size="sm" showBandLabel={false} />
        <div className="min-w-0">
          <div className="text-xs font-bold text-ink-950 dark:text-white">88 / 100</div>
          <div className="text-[10px] text-emerald-600 font-semibold">Strong Match Tier</div>
        </div>
      </div>
    ),
  },
  {
    number: "03",
    title: "STAR Bullet Optimization",
    description: "Turn passive task recitations into quantifiable engineering achievements with zero fabricated claims.",
    badge: "Zero Hallucination",
    accent: "text-amber-600 bg-amber-50 border-amber-200",
    href: "/resume/builder",
    actionLabel: "STAR Rewriter",
    preview: (
      <div className="p-2.5 bg-lavender-50 dark:bg-ink-900 rounded-xl border border-border-light dark:border-border-dark space-y-1 text-left text-[10px]">
        <span className="line-through text-red-500 font-mono block">Helped build fast backend</span>
        <span className="text-emerald-600 dark:text-emerald-400 font-semibold block">&rarr; Scaled Go API to 140k req/s</span>
      </div>
    ),
  },
  {
    number: "04",
    title: "Practice & Apply Confidently",
    description: "Practice personalized mock interview rounds and track applications through visual Kanban stages.",
    badge: "Direct Pipeline",
    accent: "text-teal-600 bg-teal-50 border-teal-200",
    href: "/interview/mock",
    actionLabel: "Enter Mock Arena",
    preview: (
      <div className="p-3 bg-lavender-50 dark:bg-ink-900 rounded-xl border border-border-light dark:border-border-dark text-left space-y-1 text-[11px]">
        <div className="flex items-center justify-between">
          <span className="font-bold text-ink-950 dark:text-white">Stripe Cloud</span>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-teal-100 text-teal-800">Screening</span>
        </div>
        <div className="text-[10px] text-ink-500">Interview scheduled for Mon</div>
      </div>
    ),
  },
];

export function HomeHowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-3">
          <div className="inline-block">
            <Eyebrow>Four Continuous Stages</Eyebrow>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.12] m-0 font-display">
            One unbroken career{" "}
            <span className="font-editorial italic font-normal text-violet-600 dark:text-violet-400">
              thread.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-500 dark:text-ink-400 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            From raw resume ingestion to verified employer offer. Every step informs the next with zero lost context or re-entering data.
          </p>
        </div>

        {/* 4 Connected Sequential Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="p-6 rounded-2xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark shadow-xs hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs font-mono border ${step.accent}`}>
                    {step.number}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink-400 bg-lavender-50 dark:bg-ink-950 px-2 py-0.5 rounded border border-border-light dark:border-border-dark">
                    {step.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-ink-950 dark:text-white mb-2 leading-snug">
                  {step.title}
                </h3>

                <p className="text-xs text-ink-500 dark:text-ink-400 leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              {/* Code-Rendered Mini Preview */}
              <div className="mt-2">
                {step.preview}
              </div>

              {/* Direct Step Action Link */}
              <div className="pt-3.5 mt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                <Link
                  href={step.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors no-underline group cursor-pointer"
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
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

