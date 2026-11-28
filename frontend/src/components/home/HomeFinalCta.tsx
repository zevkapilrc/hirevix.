"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Check, Sparkles } from "lucide-react";

export function HomeFinalCta() {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-white via-lavender-50 to-lavender-100/60 dark:from-ink-950 dark:via-[#130E2E]/80 dark:to-ink-950 border-t border-border-light dark:border-border-dark select-none text-center relative overflow-hidden">
      
      {/* Ambient Radial Lavender Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-5">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-ink-900 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-[11px] font-mono font-bold uppercase tracking-wider shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
          <span>Get Started</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display max-w-2xl mx-auto">
          Your next opportunity starts with{" "}
          <span className="text-[#6941F5]">
            preparation.
          </span>
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-xl mx-auto leading-relaxed m-0 font-medium">
          Build a stronger resume, uncover skill gaps, and practice real interviews with Hirevix.
        </p>

        {/* Actions */}
        <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/signup"
            className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-white font-bold text-sm tracking-wide no-underline cursor-pointer group shadow-lg"
          >
            <span>Get Started with Hirevix</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/tools"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-ink-900 text-ink-950 dark:text-white border border-border-light dark:border-border-dark font-bold text-sm transition-all hover:bg-lavender-50 dark:hover:bg-ink-800 shadow-xs active:scale-[0.98] no-underline cursor-pointer"
          >
            <span>Explore Free Tools</span>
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
