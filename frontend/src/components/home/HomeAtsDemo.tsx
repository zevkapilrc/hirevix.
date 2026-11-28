"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
      "Single-column vector text stream verified",
      "Standard 0.75-inch printable margins",
      "Zero nested table or text-box traps",
      "Canonical machine-readable section headers",
    ],
  },
  {
    id: "keywords",
    label: "Keywords & Skill Fit",
    score: 94,
    checks: [
      "14 of 15 target JD keywords verified",
      "Acronym normalization active (K8s, Go)",
      "Zero invisible keyword padding",
      "Role-contextual skill term frequency",
    ],
  },
  {
    id: "impact",
    label: "STAR Accomplishments & Metrics",
    score: 88,
    checks: [
      "11 of 12 bullets follow STAR structure",
      "Latency and scale figures preserved accurately",
      "Clear ownership before measurable outcome",
      "Evidence grounded without fabricated claims",
    ],
  },
  {
    id: "verbs",
    label: "Action Verbs & Density",
    score: 92,
    checks: [
      "Direct leadership and build verbs first",
      "Zero passive phrasing",
      "Tight 18-24 word scannable line density",
      "Verified reverse-chronological timeline",
    ],
  },
];

export function HomeAtsDemo() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("impact");
  const activeCategory =
    CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0];

  return (
    <section className="py-14 sm:py-20 bg-[#FAFAFB] dark:bg-[#0D0D12] border-b border-[#E4E4EA] dark:border-white/10 select-none text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#09090B] dark:text-white tracking-tight m-0">
            See how enterprise ATS engines read your document.
          </h2>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] m-0">
            Inspect layout parsing, keyword fit, and bullet quantification deterministically.
          </p>
        </div>

        {/* Clean Drafting Mat vs Heuristic Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Drafting Mat + A4 Resume */}
          <div className="lg:col-span-5 rounded-2xl bg-[#EFEFF3] dark:bg-[#14141A] border border-[#E4E4EA] dark:border-white/10 p-5 sm:p-7 flex justify-center">
            <Link
              href="/resume/analyzer"
              className="max-w-sm w-full block no-underline cursor-pointer group"
              title="Launch 28-point ATS audit"
            >
              <ResumeSheet
                name="Arjun Venkat"
                role="Staff Systems Engineer"
                score={94}
                isScanning={true}
                className="group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>

          {/* Right: Interactive Heuristic Breakdown */}
          <div className="lg:col-span-7 space-y-5">
            {/* Clickable Diagnostic Rows */}
            <div className="rounded-2xl bg-white dark:bg-[#111115] border border-[#E4E4EA] dark:border-white/10 divide-y divide-[#E4E4EA] dark:divide-white/10 overflow-hidden shadow-[0_1px_2px_rgba(9,9,11,0.04)]">
              <div className="px-5 py-3.5 bg-[#FAFAFB] dark:bg-white/[0.02] flex items-center justify-between text-xs">
                <span className="font-mono font-semibold uppercase tracking-wider text-[#71717A]">
                  Deterministic Rubric Categories
                </span>
                <span className="font-mono font-bold text-[#059669]">
                  Aggregate: 94 / 100
                </span>
              </div>

              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer border-none transition-colors ${
                      isSelected
                        ? "bg-[#F4F3FF] dark:bg-[#19172E]"
                        : "bg-white dark:bg-[#111115] hover:bg-[#FAFAFB] dark:hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isSelected ? "bg-[#5B3FD9]" : "bg-[#D4D4DD] dark:bg-white/20"
                        }`}
                      />
                      <span
                        className={`text-sm font-semibold truncate ${
                          isSelected
                            ? "text-[#09090B] dark:text-white"
                            : "text-[#3F3F46] dark:text-[#D4D4D8]"
                        }`}
                      >
                        {cat.label}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#09090B] dark:text-white tabular-nums shrink-0">
                      {cat.score}%
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Category Check Output */}
            <div className="rounded-2xl bg-white dark:bg-[#111115] border border-[#E4E4EA] dark:border-white/10 p-5 space-y-3.5 shadow-[0_1px_2px_rgba(9,9,11,0.04)]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#09090B] dark:text-white">
                  Audited Checks: <span className="text-[#5B3FD9] dark:text-[#A78BFA]">{activeCategory.label}</span>
                </span>
                <span className="font-mono font-semibold text-[#059669]">
                  {activeCategory.score}% Passing
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {activeCategory.checks.map((check) => (
                  <div
                    key={check}
                    className="p-3 rounded-xl bg-[#FAFAFB] dark:bg-white/[0.03] border border-[#E4E4EA] dark:border-white/10 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                    <span className="font-medium text-[#09090B] dark:text-[#E4E4E7]">{check}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/resume/analyzer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-[#09090B] hover:bg-[#1F1F26] dark:bg-[#5B3FD9] dark:hover:bg-[#4A31B8] text-white font-semibold text-xs transition-colors no-underline"
              >
                <span>Analyze Your Resume</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resume/builder"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-[10px] bg-white dark:bg-[#111115] border border-[#E4E4EA] dark:border-white/10 text-[#09090B] dark:text-white font-semibold text-xs hover:bg-[#F4F4F7] transition-colors no-underline"
              >
                <span>Build Your Resume</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeAtsDemo;
