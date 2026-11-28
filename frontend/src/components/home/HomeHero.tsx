"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  FileText,
  Mic,
  ShieldCheck,
  ChevronDown,
  PhoneCall,
} from "lucide-react";
import { ScoreRing } from "@/src/components/ui/ScoreRing";
import { ResumeSheet } from "@/src/components/ui/ResumeSheet";
import { HeroBackgroundVectors } from "./HeroBackgroundVectors";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

type HeroPreviewMode = "resume" | "career" | "interview";

export function HomeHero() {
  const [previewMode, setPreviewMode] = useState<HeroPreviewMode>("resume");

  return (
    <section className="relative overflow-hidden pt-5 pb-10 sm:pt-8 sm:pb-14 text-left select-none">
      {/* Layered Atmospheric Background & Trellis Pattern Preserved */}
      <div className="bg-aurora-glow" aria-hidden="true" />
      <div className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-20" aria-hidden="true" />
      <HeroBackgroundVectors />
      <HeroPatternOverlay opacity={0.18} />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Crisp 2-Line Value Prop & Actions */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 dark:bg-ink-900/90 backdrop-blur-md border border-violet-200/80 dark:border-violet-800/60 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-violet-700 dark:text-violet-300">
                Hirevix Career Operating System
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] font-display m-0">
              Your career deserves{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5B3FD9] via-[#6941F5] to-[#4F46E5]">
                more
              </span>{" "}
              than a resume.
            </h1>

            <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 leading-relaxed max-w-lg m-0 font-medium">
              Build ATS-verified resumes, simulate skill gaps, practice 1-on-1 AI HR interviews, and track matched jobs in one compact workspace.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/resume/builder"
                className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm tracking-wide no-underline cursor-pointer group shadow-md whitespace-nowrap"
              >
                <span>Build Your Resume</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/career"
                className="glass-cockpit inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-ink-950 dark:text-white font-bold text-sm transition-all hover:bg-lavender-100/60 dark:hover:bg-ink-800 no-underline cursor-pointer border border-border-light dark:border-border-dark whitespace-nowrap"
              >
                <Compass className="w-4 h-4 text-[#6941F5]" />
                <span>Open Career Studio</span>
              </Link>
            </div>

            {/* Compact Capability Checks */}
            <div className="pt-4 border-t border-border-light/80 dark:border-border-dark grid grid-cols-2 gap-2.5 text-xs text-ink-600 dark:text-ink-400 font-semibold max-w-lg">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span>28-Point ATS Check</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span>1-on-1 AI HR Interviews</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span>6D Career Readiness</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span>Zero Fake Metrics</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Product Cockpit */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="w-full max-w-lg rounded-2xl bg-white/95 dark:bg-ink-900/95 border border-border-light dark:border-border-dark shadow-2xl overflow-hidden">
              {/* Cockpit Mode Switcher Header */}
              <div className="flex items-center justify-between px-3 sm:px-3.5 py-2 bg-ink-950 text-white border-b border-white/10 gap-2">
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>

                <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-lg w-full sm:w-auto justify-between sm:justify-end">
                  {(
                    [
                      { id: "resume", label: "ATS Resume", icon: FileText },
                      { id: "career", label: "Career OS", icon: Compass },
                      { id: "interview", label: "HR Call", icon: Mic },
                    ] as const
                  ).map((mode) => {
                    const Icon = mode.icon;
                    const active = previewMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setPreviewMode(mode.id)}
                        className={`inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer border-none whitespace-nowrap shrink-0 flex-1 sm:flex-initial ${
                          active
                            ? "bg-[#6941F5] text-white"
                            : "bg-transparent text-white/75 hover:text-white"
                        }`}
                      >
                        <Icon className="w-3 h-3 shrink-0" />
                        <span>{mode.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Viewport */}
              {previewMode === "resume" && (
                <div className="p-4 sm:p-5 relative">
                  <div className="flex items-center justify-between mb-3 gap-2">
                    <Link
                      href="/resume/analyze"
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#FAF8FF] border border-[#E9E2FF] text-xs no-underline hover:border-[#6941F5]"
                    >
                      <ScoreRing score={94} size="sm" showBandLabel={false} />
                      <div>
                        <div className="text-[10px] font-mono uppercase text-ink-500">ATS Score</div>
                        <div className="text-[11px] font-bold text-emerald-700">28/28 Verified</div>
                      </div>
                    </Link>
                    <Link
                      href="/templates"
                      className="px-3 py-1.5 rounded-lg bg-[#F0ECFF] text-[#6941F5] text-[11px] font-bold no-underline hover:bg-[#6941F5] hover:text-white transition-colors"
                    >
                      15 A4 Layouts →
                    </Link>
                  </div>

                  <div className="max-h-[300px] sm:max-h-[340px] overflow-hidden rounded-xl border border-[#E9E2FF]">
                    <ResumeSheet
                      name="Arjun Nair"
                      role="Staff Systems Engineer"
                      score={94}
                      isScanning={true}
                      className="max-w-full shadow-none border-none"
                    />
                  </div>
                </div>
              )}

              {previewMode === "career" && (
                <div className="p-5 space-y-3.5 text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase text-[#6941F5]">
                        Career Digital Twin
                      </div>
                      <div className="font-bold text-base text-[#17143F]">
                        Target: AI Systems Engineer
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      78% Ready
                    </span>
                  </div>

                  <div className="space-y-2 p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                    {[
                      { label: "Technical Skill Coverage (30%)", val: 84 },
                      { label: "Practical Project Evidence (20%)", val: 76 },
                      { label: "Interview Readiness (5%)", val: 82 },
                    ].map((row) => (
                      <div key={row.label} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-semibold text-[#17143F]">
                          <span>{row.label}</span>
                          <span className="font-mono text-[#6941F5]">{row.val}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white border border-[#E9E2FF] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#6941F5]"
                            style={{ width: `${row.val}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-[#51607A]">
                      Next: Compare 3 role tracks side by side
                    </span>
                    <Link
                      href="/career"
                      className="px-3.5 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold no-underline"
                    >
                      Launch Studio →
                    </Link>
                  </div>
                </div>
              )}

              {previewMode === "interview" && (
                <div className="p-5 space-y-3.5 text-left">
                  <div className="p-4 rounded-xl bg-[#17143F] text-white flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#6941F5] flex items-center justify-center">
                        <PhoneCall className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono uppercase text-emerald-400">
                          1-on-1 Live AI HR Call
                        </div>
                        <div className="text-sm font-bold">
                          Priya Nair · Senior HR Partner
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/10">
                      6 Stages
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs text-[#17143F] space-y-1.5">
                    <div className="font-mono text-[10px] font-bold uppercase text-[#6941F5]">
                      Live HR Prompt
                    </div>
                    <p className="m-0 leading-relaxed text-[#3B3558]">
                      "Walk me through the hardest architectural bottleneck you resolved in Redis and how you measured the p99 improvement."
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-[#51607A] flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      STAR & Rubric Evaluated
                    </span>
                    <Link
                      href="/interview"
                      className="px-3.5 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold no-underline"
                    >
                      Join Room →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
