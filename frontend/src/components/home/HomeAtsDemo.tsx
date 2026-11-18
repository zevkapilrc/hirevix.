"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, FileText, Check, Sparkles, Terminal, Activity, Eye } from "lucide-react";
import { ScoreRing } from "@/src/components/ui/ScoreRing";
import { ScoreBar } from "@/src/components/ui/ScoreBar";
import { ResumeSheet } from "@/src/components/ui/ResumeSheet";

type CategoryId = "structure" | "keywords" | "impact" | "verbs";

interface CategoryData {
  id: CategoryId;
  label: string;
  score: number;
  checks: string[];
}

const CATEGORIES: CategoryData[] = [
  {
    id: "structure",
    label: "Vector Layout & Parseability",
    score: 100,
    checks: [
      "Single-column vector stream verified",
      "Standard 0.75-inch margins preserved",
      "Zero nested graphic table traps",
      "Valid standard section header tags",
    ],
  },
  {
    id: "keywords",
    label: "Keywords & Skill Fit",
    score: 94,
    checks: [
      "14 of 15 target JD keywords detected",
      "Acronym expansion active (e.g. K8s / Go)",
      "Zero keyword stuffing or white-text penalty",
      "Contextual semantic skill frequency",
    ],
  },
  {
    id: "impact",
    label: "STAR Accomplishments & Metrics",
    score: 88,
    checks: [
      "11 of 12 bullets use STAR formula",
      "P99 latency & throughput numbers verified",
      "Scale & financial metrics present",
      "Evidence grounded — zero hallucinated claims",
    ],
  },
  {
    id: "verbs",
    label: "Action Verbs & Density",
    score: 92,
    checks: [
      "High-velocity leadership action verbs",
      "Zero passive voice ('was responsible for')",
      "Optimal 18–24 word bullet length",
      "Reverse chronological sequence verified",
    ],
  },
];

export function HomeAtsDemo() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("impact");
  const activeCategory = CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0];

  return (
    <section className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Eye className="w-3.5 h-3.5" />
            <span>Live ATS Diagnostic Telemetry</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            See how enterprise ATS scanners{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:to-indigo-300">
              actually
            </span>{" "}
            see your resume.
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Dual vector parsing checks layout geometry, section tokens, keyword density, and STAR accomplishment impact in real time.
          </p>
        </div>

        {/* Split Screen Simulator with Cockpit Glass */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-b from-lavender-50/70 via-white to-lavender-50/70 dark:from-ink-900/90 dark:via-ink-950 dark:to-ink-900/90 rounded-3xl p-6 sm:p-10 border border-border-light dark:border-border-dark shadow-xl backdrop-blur-xl">
          
          {/* Left: Code-Rendered Resume Sheet with Live Violet Scan Beam */}
          <div className="lg:col-span-6 flex justify-center">
            <Link
              href="/resume/analyzer"
              className="max-w-md w-full relative block no-underline cursor-pointer group"
              title="Click to launch interactive 28-point ATS scan"
            >
              <ResumeSheet
                name="Alex Chen"
                role="Staff Systems Engineer"
                score={94}
                isScanning={true}
                className="shadow-xl group-hover:shadow-2xl transition-all group-hover:scale-[1.01]"
              />
            </Link>
          </div>

          {/* Right: Live Telemetry Category Bars & Checklist */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* Overall Score Banner */}
            <div className="p-5 rounded-2xl bg-white/95 dark:bg-ink-950/95 border border-border-light dark:border-border-dark shadow-xs flex items-center justify-between gap-4 backdrop-blur-md">
              <div className="flex items-center gap-3.5">
                <ScoreRing score={94} size="md" showBandLabel={false} />
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink-400">
                    Live Diagnostic Readout · Workday v41
                  </div>
                  <div className="text-base sm:text-lg font-bold text-ink-950 dark:text-white">
                    Strong Candidate Match (94/100)
                  </div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-bold font-mono">
                    Target Score &ge; 85 for Staff Systems Roles
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                TOP 3%
              </span>
            </div>

            {/* Category Score Bars (Interactive Selection) */}
            <div className="p-5 rounded-2xl bg-white/95 dark:bg-ink-950/95 border border-border-light dark:border-border-dark shadow-xs space-y-3 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold uppercase tracking-wider text-ink-400">Heuristic Breakdown</span>
                <span className="text-[11px] text-violet-600 dark:text-violet-400 font-bold">Click a metric to inspect checks</span>
              </div>

              <div className="space-y-2">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`p-2.5 rounded-xl transition-all cursor-pointer border ${
                        isSelected
                          ? "bg-violet-50/90 dark:bg-violet-950/50 border-violet-400 dark:border-violet-600 shadow-2xs"
                          : "border-transparent hover:bg-lavender-50/60 dark:hover:bg-ink-900"
                      }`}
                    >
                      <ScoreBar label={cat.label} score={cat.score} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4 Deterministic Screening Checks for the Active Category */}
            <div className="p-4 rounded-2xl bg-white/95 dark:bg-ink-950/95 border border-border-light dark:border-border-dark shadow-xs space-y-3 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs border-b border-border-light dark:border-border-dark pb-2 font-mono">
                <span className="font-bold text-ink-950 dark:text-white">
                  Audited Checks: <span className="text-violet-600 dark:text-violet-400 font-bold">{activeCategory.label}</span>
                </span>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                  {activeCategory.score}% Passing
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {activeCategory.checks.map((check, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-lavender-50/60 dark:bg-ink-900 border border-border-light dark:border-border-dark flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-semibold text-ink-900 dark:text-ink-200 text-[11px]">{check}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3.5">
              <Link
                href="/resume/analyzer"
                className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-xs transition-all shadow-md no-underline w-full sm:w-auto cursor-pointer"
              >
                <span>Upload and analyze your resume</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resume/builder"
                className="glass-cockpit inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl text-ink-800 dark:text-ink-200 font-bold text-xs transition-all hover:bg-lavender-100/60 dark:hover:bg-ink-800 no-underline w-full sm:w-auto cursor-pointer"
              >
                <span>Open Resume Builder</span>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default HomeAtsDemo;
