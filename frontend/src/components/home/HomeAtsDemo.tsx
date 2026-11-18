"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, FileText, Check, Sparkles } from "lucide-react";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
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
    <section className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-3">
          <div className="inline-block">
            <Eyebrow>Live ATS Diagnostic Telemetry</Eyebrow>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.12] m-0 font-display">
            See how enterprise ATS scanners{" "}
            <span className="font-editorial italic font-normal text-violet-600 dark:text-violet-400">
              actually
            </span>{" "}
            see your resume.
          </h2>

          <p className="text-sm sm:text-base text-ink-500 dark:text-ink-400 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Dual vector parsing checks layout geometry, section tokens, keyword density, and STAR accomplishment impact in real time.
          </p>
        </div>

        {/* Split Screen Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-lavender-50/60 dark:bg-ink-900 rounded-3xl p-6 sm:p-10 border border-border-light dark:border-border-dark">
          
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
            <div className="p-5 rounded-2xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark shadow-xs flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <ScoreRing score={94} size="md" showBandLabel={false} />
                <div>
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-ink-400">
                    Sample Diagnostic Readout
                  </div>
                  <div className="text-lg font-bold text-ink-950 dark:text-white">
                    Strong Candidate Match (94/100)
                  </div>
                  <div className="text-xs text-emerald-800 dark:text-emerald-400 font-semibold">
                    Target Score &ge; 85 for Staff Systems Roles
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-lavender-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300 border border-lavender-200 dark:border-violet-800">
                Sample
              </span>
            </div>

            {/* Category Score Bars (Interactive Selection) */}
            <div className="p-5 rounded-2xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark shadow-xs space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold uppercase tracking-wider text-ink-400">Heuristic Breakdown</span>
                <span className="text-[11px] text-violet-600 dark:text-violet-400 font-semibold">Click a bar to inspect checks</span>
              </div>

              <div className="space-y-2">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`p-2 rounded-xl transition-all cursor-pointer border ${
                        isSelected
                          ? "bg-violet-50/80 dark:bg-violet-950/40 border-violet-300 dark:border-violet-700 shadow-2xs"
                          : "border-transparent hover:bg-lavender-50/50 dark:hover:bg-ink-900"
                      }`}
                    >
                      <ScoreBar label={cat.label} score={cat.score} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4 Deterministic Screening Checks for the Active Category */}
            <div className="p-4 rounded-2xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark shadow-xs space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-border-light dark:border-border-dark pb-2 font-mono">
                <span className="font-bold text-ink-950 dark:text-white">
                  Audited Checks: <span className="text-violet-600 dark:text-violet-400">{activeCategory.label}</span>
                </span>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  {activeCategory.score}% Passing
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {activeCategory.checks.map((check, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-lavender-50/50 dark:bg-ink-900 border border-border-light dark:border-border-dark flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium text-ink-900 dark:text-ink-200">{check}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <Link
                href="/resume/analyzer"
                className="btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.98] text-white font-semibold text-xs transition-all shadow-xs no-underline w-full sm:w-auto"
              >
                <span>Upload and analyze your resume</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resume/builder"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-white dark:bg-ink-950 hover:bg-lavender-50 dark:hover:bg-ink-900 text-ink-700 dark:text-ink-300 border border-border-light dark:border-border-dark font-semibold text-xs transition-all no-underline w-full sm:w-auto"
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

