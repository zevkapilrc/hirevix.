"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  Compass,
  Mic,
  Briefcase,
  GraduationCap,
  ArrowRight,
  Check,
} from "lucide-react";

export function HomeCapabilities() {
  return (
    <section
      id="capabilities"
      className="py-14 sm:py-20 bg-white dark:bg-[#09090B] border-b border-[#E4E4EA] dark:border-white/10 select-none text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#09090B] dark:text-white tracking-tight m-0">
            Designed to replace fragmented spreadsheets and guesswork.
          </h2>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] m-0">
            Every workflow operates on your verified skill history rather than fabricated claims.
          </p>
        </div>

        {/* Asymmetric 5-Cell Bento Grid (7+5 / 4+4+4) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Cell 1 (7 cols): Featured Obsidian Card */}
          <Link
            href="/resume"
            className="lg:col-span-7 group p-6 sm:p-8 rounded-2xl bg-[#09090B] text-white border border-[#09090B] hover:border-[#5B3FD9] transition-all flex flex-col justify-between gap-6 no-underline"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-[10px] bg-white/10 border border-white/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <span className="text-[11px] font-mono font-semibold text-emerald-400">
                  28 Screening Rules
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight m-0 pt-2">
                Resume Studio &amp; Deterministic ATS Audits
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed m-0 max-w-xl">
                Distraction-free two-pane drafting with live A4 pagination, STAR verb calibration, and transparent Workday/Greenhouse layout verification.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-xs">
              <div className="flex flex-wrap items-center gap-3 text-[#D4D4D8]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> 15 A4 templates
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> JD tailoring diff
                </span>
              </div>
              <span className="font-semibold text-white inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Open Resume Hub <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* Cell 2 (5 cols): Soft Mineral Contrast Card */}
          <Link
            href="/interview"
            className="lg:col-span-5 group p-6 sm:p-8 rounded-2xl bg-[#F4F4F7] dark:bg-[#14141A] border border-[#E4E4EA] dark:border-white/10 hover:border-[#09090B]/30 dark:hover:border-white/25 transition-all flex flex-col justify-between gap-6 no-underline"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-[10px] bg-white dark:bg-white/10 border border-[#E4E4EA] dark:border-white/10 flex items-center justify-center">
                  <Mic className="w-5 h-5 text-[#5B3FD9] dark:text-[#A78BFA]" />
                </div>
                <span className="text-[11px] font-mono font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                  Live Simulation
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#09090B] dark:text-white tracking-tight m-0 pt-2">
                1-on-1 Live HR Interview Room
              </h3>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
                Practice 6-stage behavioral and architecture loops using voice, video, or text backed by autofetched engineering question banks.
              </p>
            </div>

            <div className="pt-4 border-t border-[#E4E4EA] dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#09090B] dark:text-white">
              <span className="font-mono text-[11px] text-[#71717A]">5-dimension scoring</span>
              <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Enter Arena <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* Cell 3 (4 cols): Crisp White */}
          <Link
            href="/career"
            className="lg:col-span-4 group p-6 rounded-2xl bg-white dark:bg-[#111115] border border-[#E4E4EA] dark:border-white/10 hover:border-[#09090B]/30 transition-all flex flex-col justify-between gap-5 no-underline"
          >
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-[9px] bg-[#F4F4F7] dark:bg-white/10 border border-[#E4E4EA] dark:border-white/10 flex items-center justify-center">
                <Compass className="w-4 h-4 text-[#09090B] dark:text-white" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#09090B] dark:text-white m-0">
                Career Digital Twin
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
                Benchmark current competencies against staff-level roles, compare trajectories, and publish a Skill Passport.
              </p>
            </div>
            <div className="pt-3 border-t border-[#E4E4EA] dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#09090B] dark:text-white">
              <span className="font-mono text-[11px] text-[#71717A]">6D Gap Matrix</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* Cell 4 (4 cols): Subtle Signature Indigo Tint */}
          <Link
            href="/jobs"
            className="lg:col-span-4 group p-6 rounded-2xl bg-[#F4F3FF] dark:bg-[#19172E] border border-[#E2DDFC] dark:border-white/10 hover:border-[#5B3FD9]/40 transition-all flex flex-col justify-between gap-5 no-underline"
          >
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-[9px] bg-white dark:bg-white/10 border border-[#E2DDFC] dark:border-white/10 flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-[#5B3FD9] dark:text-[#A78BFA]" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#09090B] dark:text-white m-0">
                Matched Jobs &amp; Kanban
              </h3>
              <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#D4D4D8] leading-relaxed m-0">
                Explore real multi-provider listings scored by skill alignment and track stages cleanly without messy tabs.
              </p>
            </div>
            <div className="pt-3 border-t border-[#E2DDFC] dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#5B3FD9] dark:text-[#A78BFA]">
              <span className="font-mono text-[11px]">Live Role Radar</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* Cell 5 (4 cols): Crisp White */}
          <Link
            href="/learning"
            className="lg:col-span-4 group p-6 rounded-2xl bg-white dark:bg-[#111115] border border-[#E4E4EA] dark:border-white/10 hover:border-[#09090B]/30 transition-all flex flex-col justify-between gap-5 no-underline"
          >
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-[9px] bg-[#F4F4F7] dark:bg-white/10 border border-[#E4E4EA] dark:border-white/10 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-[#09090B] dark:text-white" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#09090B] dark:text-white m-0">
                Learning Paths &amp; Utilities
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
                Curated technical courses mapped directly to missing target skills, paired with instant STAR rewriters.
              </p>
            </div>
            <div className="pt-3 border-t border-[#E4E4EA] dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#09090B] dark:text-white">
              <span className="font-mono text-[11px] text-[#71717A]">100+ Free Tracks</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomeCapabilities;
