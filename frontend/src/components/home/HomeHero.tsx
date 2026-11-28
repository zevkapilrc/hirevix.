"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  Compass,
  FileText,
  Mic,
  PhoneCall,
} from "lucide-react";
import { ResumeSheet } from "@/src/components/ui/ResumeSheet";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

type HeroPreviewMode = "resume" | "career" | "interview";

const PREVIEW_TABS: Array<{
  id: HeroPreviewMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "resume", label: "Resume Studio", icon: FileText },
  { id: "career", label: "Career Twin", icon: Compass },
  { id: "interview", label: "1-on-1 HR Call", icon: Mic },
];

export function HomeHero() {
  const [previewMode, setPreviewMode] = useState<HeroPreviewMode>("resume");
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#09090B] pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#E4E4EA] dark:border-white/10 text-left select-none">
      <HomeHeroBackdrop />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Crisp Editorial Value Prop */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4F4F7] dark:bg-white/10 border border-[#E4E4EA] dark:border-white/15">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#52525B] dark:text-[#A1A1AA]">
                Hirevix Career OS
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#09090B] dark:text-white tracking-[-0.035em] leading-[1.06] m-0">
              Your career deserves{" "}
              <span className="text-[#5B3FD9] dark:text-[#A78BFA]">
                more
              </span>{" "}
              than a resume.
            </h1>

            <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed max-w-md m-0 font-normal">
              Build ATS-verified resumes, simulate target role gaps, practice 1-on-1 HR calls, and track matched roles in one calm workspace.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/resume/builder"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-[#09090B] hover:bg-[#1F1F26] dark:bg-[#5B3FD9] dark:hover:bg-[#4A31B8] active:scale-[0.98] text-white font-semibold text-sm transition-all shadow-[0_1px_2px_rgba(9,9,11,0.16)] no-underline whitespace-nowrap"
              >
                <span>Build Your Resume</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/career"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-white hover:bg-[#F4F4F7] dark:bg-[#111115] dark:hover:bg-white/10 text-[#09090B] dark:text-white border border-[#E4E4EA] dark:border-white/15 font-semibold text-sm transition-all no-underline whitespace-nowrap"
              >
                <Compass className="w-4 h-4 text-[#5B3FD9] dark:text-[#A78BFA]" />
                <span>Open Career Studio</span>
              </Link>
            </div>

            {/* Clean Spec Verification Strip */}
            <div className="pt-5 border-t border-[#E4E4EA] dark:border-white/10 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-[#3F3F46] dark:text-[#A1A1AA] font-medium max-w-md">
              {[
                "28-point ATS rubric",
                "1-on-1 AI HR interviews",
                "6D skill gap simulation",
                "Zero fabricated metrics",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#059669] shrink-0 stroke-[2.5]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Frameless Architectural Drafting Workbench */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-[#F4F4F7] dark:bg-[#111115] border border-[#E4E4EA] dark:border-white/10 p-3.5 sm:p-5">
              {/* Minimal Interactive Workspace Mode Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-[#E4E4EA] dark:border-white/10">
                <div className="max-w-full overflow-x-auto no-scrollbar inline-flex items-center p-1 rounded-[10px] bg-white dark:bg-[#18181D] border border-[#E4E4EA] dark:border-white/10 gap-0.5 sm:gap-1">
                  {PREVIEW_TABS.map((mode) => {
                    const Icon = mode.icon;
                    const active = previewMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setPreviewMode(mode.id)}
                        className={`relative inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-[7px] text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer border-none whitespace-nowrap shrink-0 ${
                          active
                            ? "text-white"
                            : "text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white bg-transparent"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-workbench-pill"
                            className="absolute inset-0 rounded-[7px] bg-[#09090B] dark:bg-[#5B3FD9]"
                            transition={{ type: "spring", stiffness: 320, damping: 28 }}
                          />
                        )}
                        <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />
                        <span className="relative z-10">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>

                <Link
                  href={
                    previewMode === "resume"
                      ? "/templates"
                      : previewMode === "career"
                      ? "/career"
                      : "/interview"
                  }
                  className="text-xs font-semibold text-[#5B3FD9] dark:text-[#A78BFA] hover:underline no-underline whitespace-nowrap"
                >
                  {previewMode === "resume"
                    ? "15 A4 templates \u2192"
                    : previewMode === "career"
                    ? "Simulate skills \u2192"
                    : "Start HR loop \u2192"}
                </Link>
              </div>

              {/* Interactive Canvas Viewport */}
              {previewMode === "resume" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <div className="md:col-span-8 max-h-[340px] overflow-hidden rounded-xl border border-[#E4E4EA] dark:border-white/10 bg-white">
                      <ResumeSheet
                        name="Arjun Venkat"
                        role="Staff Systems Engineer"
                        score={94}
                        isScanning={true}
                        className="max-w-full shadow-none border-none rounded-none"
                      />
                    </div>
                    <div className="md:col-span-4 space-y-2.5">
                      <div className="p-3.5 rounded-xl bg-white dark:bg-[#18181D] border border-[#E4E4EA] dark:border-white/10">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#71717A]">
                          Parser Status
                        </div>
                        <div className="text-lg font-bold text-[#09090B] dark:text-white mt-0.5 font-mono tabular-nums">
                          28 / 28
                        </div>
                        <div className="text-[11px] font-semibold text-[#059669]">
                          Verified clean vector layout
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-white dark:bg-[#18181D] border border-[#E4E4EA] dark:border-white/10">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#71717A]">
                          JD Keyword Fit
                        </div>
                        <div className="text-lg font-bold text-[#5B3FD9] dark:text-[#A78BFA] mt-0.5 font-mono tabular-nums">
                          94%
                        </div>
                        <div className="text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                          14 of 15 skills evidenced
                        </div>
                      </div>
                      <Link
                        href="/resume/analyzer"
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-[10px] bg-white dark:bg-[#18181D] border border-[#E4E4EA] dark:border-white/10 hover:border-[#09090B] text-xs font-semibold text-[#09090B] dark:text-white transition-colors no-underline"
                      >
                        <span>Run Free ATS Audit</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                </div>
              )}

              {previewMode === "career" && (
                <div className="rounded-xl bg-white dark:bg-[#18181D] border border-[#E4E4EA] dark:border-white/10 p-5 sm:p-6 space-y-5">
                    <div className="flex items-start justify-between gap-4 border-b border-[#E4E4EA] dark:border-white/10 pb-4">
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[#5B3FD9] dark:text-[#A78BFA] font-semibold">
                          Career Digital Twin
                        </div>
                        <div className="text-lg font-bold text-[#09090B] dark:text-white mt-0.5">
                          Target: AI Systems Engineer
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                        78% Ready
                      </span>
                    </div>

                    <div className="divide-y divide-[#E4E4EA] dark:divide-white/10">
                      {[
                        { label: "Technical Skill Coverage (30%)", val: "84%" },
                        { label: "Practical Project Evidence (20%)", val: "76%" },
                        { label: "Interview Readiness (5%)", val: "82%" },
                      ].map((row) => (
                        <div key={row.label} className="py-3 flex items-center justify-between text-xs">
                          <span className="font-medium text-[#3F3F46] dark:text-[#D4D4D8]">{row.label}</span>
                          <span className="font-mono font-bold text-[#09090B] dark:text-white tabular-nums">
                            {row.val}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-[#71717A]">
                        Compare role compensation in INR or USD
                      </span>
                      <Link
                        href="/career"
                        className="px-4 py-2 rounded-[10px] bg-[#09090B] dark:bg-[#5B3FD9] text-white text-xs font-semibold no-underline"
                      >
                        Launch Studio
                      </Link>
                    </div>
                </div>
              )}

              {previewMode === "interview" && (
                <div className="rounded-xl bg-[#09090B] text-white p-5 sm:p-6 space-y-5 border border-white/10">
                    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-[10px] bg-[#5B3FD9] flex items-center justify-center shrink-0">
                          <PhoneCall className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                            1-on-1 Live AI HR Call
                          </div>
                          <div className="text-sm font-bold text-white">
                            Priya Nair, Senior HR Partner
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/10 text-white/80">
                        6-Stage Loop
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed m-0">
                      "Walk me through the most complex production bottleneck you diagnosed directly, and what measurable change happened afterward."
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                      <span className="text-[11px] font-mono text-[#A1A1AA]">
                        Voice, video, or text response scoring
                      </span>
                      <Link
                        href="/interview"
                        className="px-4 py-2 rounded-[10px] bg-white text-[#09090B] hover:bg-[#F4F4F7] text-xs font-semibold no-underline"
                      >
                        Enter Interview Room
                      </Link>
                    </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
