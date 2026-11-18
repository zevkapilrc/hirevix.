"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Check, Sparkles } from "lucide-react";

export function HomeFinalCta() {
  return (
    <section className="py-24 sm:py-32 bg-gradient-to-b from-white via-lavender-50 to-lavender-100/60 dark:from-ink-950 dark:via-[#130E2E]/80 dark:to-ink-950 border-t border-border-light dark:border-border-dark select-none text-center relative overflow-hidden">
      
      {/* Ambient Radial Lavender Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-ink-900 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
          <span>Section 11 · Next Step</span>
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display max-w-3xl mx-auto">
          Your next opportunity starts with{" "}
          <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:via-lavender-200 dark:to-indigo-300">
            preparation.
          </span>
        </h2>

        {/* Description */}
        <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
          Build a stronger resume. Understand your potential. Take control of your career journey with Hirevix.
        </p>

        {/* Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-white font-bold text-base tracking-wide no-underline cursor-pointer group shadow-lg"
          >
            <span>Get Started with Hirevix</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/tools"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white dark:bg-ink-900 text-ink-950 dark:text-white border border-border-light dark:border-border-dark font-bold text-base transition-all hover:bg-lavender-50 dark:hover:bg-ink-800 shadow-xs active:scale-[0.98] no-underline cursor-pointer"
          >
            <span>Explore Free Career Tools</span>
          </Link>
        </div>

        {/* Reassurance Row */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-ink-500 font-medium">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>Free permanent diagnostic scans</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>No credit card required to start</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>Zero personal data sold</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default HomeFinalCta;
