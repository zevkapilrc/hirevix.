"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export function HomeFinalCta() {
  return (
    <section className="py-10 sm:py-16 bg-white dark:bg-[#09090B] px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-7xl mx-auto rounded-[24px] bg-[#09090B] dark:bg-[#111115] border border-white/10 px-6 py-12 sm:px-12 sm:py-16 text-center relative overflow-hidden">
        {/* Subtle indigo radial depth */}
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[240px] rounded-full blur-[100px] pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(91, 63, 217, 0.25) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-[-0.03em] leading-[1.08] m-0">
            Ready to build with measurable clarity?
          </h2>

          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed m-0 max-w-lg mx-auto">
            Draft ATS-ready resumes, verify missing role skills, and practice 1-on-1 HR loops in one calm workspace.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/resume/builder"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-white hover:bg-[#F4F4F7] active:scale-[0.98] text-[#09090B] font-semibold text-sm transition-all no-underline whitespace-nowrap"
            >
              <span>Build Your Resume</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-semibold text-sm transition-all no-underline whitespace-nowrap"
            >
              <span>Explore Free Tools</span>
            </Link>
          </div>

          <div className="pt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#A1A1AA]">
            {[
              "Free ATS scans every month",
              "No credit card required",
              "Zero personal data sold",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeFinalCta;
