"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, ShieldCheck, BarChart3 } from "lucide-react";

interface ComparisonDimension {
  id: string;
  label: string;
  question: string;
  rationale: string;
  bars: {
    name: string;
    score: number;
    maxLabel: string;
    note: string;
    highlight?: boolean;
  }[];
  scorecardHighlights: {
    label: string;
    detail: string;
  }[];
}

const COMPARISON_DIMENSIONS: ComparisonDimension[] = [
  {
    id: "ats",
    label: "Parser & ATS Rigor",
    question: "How reliably does exported output parse cleanly across enterprise ATS systems?",
    rationale:
      "Evaluates deterministic reading-order verification, UTF-8 text extraction, and absence of hidden columns or textbox traps.",
    bars: [
      {
        name: "Hirevix OS",
        score: 98,
        maxLabel: "28 / 28 checks",
        note: "Deterministic linear stream + vector A4",
        highlight: true,
      },
      {
        name: "Static PDF Templates",
        score: 62,
        maxLabel: "Manual only",
        note: "Multi-column text boxes often scramble order",
      },
      {
        name: "Generic AI Writers",
        score: 48,
        maxLabel: "Text only",
        note: "No layout validation or ATS reading trace",
      },
    ],
    scorecardHighlights: [
      { label: "Linear Stream Audit", detail: "Inspects top-down reading sequence pre-submit" },
      { label: "Embedded Fonts", detail: "Selectable vector PDF typography without bitmap blur" },
    ],
  },
  {
    id: "truth",
    label: "Truthfulness & Diffs",
    question: "Does the editor protect authentic experience without fabricating credentials?",
    rationale:
      "Measures strict grounding on user-supplied facts, approve-first side-by-side revisions, and preservation of original dates/titles.",
    bars: [
      {
        name: "Hirevix OS",
        score: 100,
        maxLabel: "Approve-First",
        note: "Every suggestion stays side-by-side until approved",
        highlight: true,
      },
      {
        name: "Static PDF Templates",
        score: 85,
        maxLabel: "Manual edits",
        note: "No hallucinations, but zero bullet calibration",
      },
      {
        name: "Generic AI Writers",
        score: 34,
        maxLabel: "Unverified",
        note: "Frequently invents inflated percentages & roles",
      },
    ],
    scorecardHighlights: [
      { label: "Zero Claim Invention", detail: "Rejects fabricated metrics, titles, and degrees" },
      { label: "Snapshot Isolation", detail: "Tailored JDs never overwrite your master profile" },
    ],
  },
  {
    id: "workflow",
    label: "End-to-End Continuity",
    question: "Do resumes, job fit checks, and interview drills stay linked to one profile?",
    rationale:
      "Audits whether edits made to a resume automatically calibrate target skill gaps, pipeline tracking, and interview prep prompts.",
    bars: [
      {
        name: "Hirevix OS",
        score: 96,
        maxLabel: "6 Connected Modules",
        note: "Studio, ATS, Twin, Learning, Jobs & Mock Prep unified",
        highlight: true,
      },
      {
        name: "Static PDF Templates",
        score: 28,
        maxLabel: "File-only",
        note: "Isolated files; zero job gap or interview sync",
      },
      {
        name: "Generic AI Writers",
        score: 42,
        maxLabel: "Disconnected chat",
        note: "Prompt history lost across separate chat threads",
      },
    ],
    scorecardHighlights: [
      { label: "Shared Career Source", detail: "Single structured schema powers all 6 workspaces" },
      { label: "Role-Linked Interviews", detail: "Mock drills pull directly from active project bullets" },
    ],
  },
];

/**
 * HomeComparisonChart — Comparison 3 Block Adaptation:
 * Animated capability & audit scorecard bar chart comparing Hirevix OS workflow architecture honestly.
 */
export function HomeComparisonChart() {
  const [activeId, setActiveId] = useState<string>(COMPARISON_DIMENSIONS[0].id);
  const reduceMotion = useReducedMotion();

  const current =
    COMPARISON_DIMENSIONS.find((d) => d.id === activeId) || COMPARISON_DIMENSIONS[0];

  return (
    <section
      id="comparison"
      data-testid="comparison3-section"
      className="py-16 sm:py-20 bg-page border-b border-line text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEE8FA] border border-[#E6E1EC]/35 text-[#6D44B8] text-[11px] font-semibold uppercase tracking-[0.12em]">
              <BarChart3 className="w-3.5 h-3.5 text-[#6D44B8]" strokeWidth={1.7} />
              <span>Architecture &amp; Capability Benchmark</span>
            </div>

            <h2 className="type-section-heading font-heading font-semibold tracking-[-0.025em] text-[28px] sm:text-[40px] leading-[1.1] text-ink-950 m-0">
              Why unified workflows outperform fragmented tools
            </h2>

            <p className="text-sm sm:text-base text-ink-700 leading-[1.58] m-0">
              Compare Hirevix against standalone static resume templates and generic chat writers across parser reliability, anti-fabrication controls, and workflow continuity.
            </p>
          </div>

          {/* Interactive Comparison Dimension Tabs */}
          <div
            role="tablist"
            aria-label="Comparison dimensions"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-[14px] bg-surface border border-line shadow-level-1 self-start lg:self-end"
          >
            {COMPARISON_DIMENSIONS.map((dim) => {
              const active = dim.id === activeId;
              return (
                <button
                  key={dim.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`comparison-tab-${dim.id}`}
                  onClick={() => setActiveId(dim.id)}
                  className={`px-3.5 py-2 rounded-[10px] text-xs font-semibold border-none cursor-pointer transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#6D44B8] text-white shadow-level-1"
                      : "bg-transparent text-ink-700 hover:text-ink-950 hover:bg-subtle"
                  }`}
                >
                  {dim.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison 3 Split Panel: Left Animated Bar Chart (7 cols) + Right Capability Scorecards (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Animated Bar Chart Surface */}
          <div
            data-testid="comparison3-chart-card"
            className="lg:col-span-7 rounded-[20px] bg-gradient-to-br from-[#0F2E24] via-[#6D44B8] to-[#392A59] border border-[#5B34A3] p-6 sm:p-8 text-white shadow-[0_20px_50px_-16px_rgba(95, 74, 139,0.42)] flex flex-col justify-between gap-6"
          >
            <div className="space-y-2 border-b border-white/15 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#FEF8D4] font-normal">
                  Dimension: {current.label}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-[#EEE8FA]/30 text-[10.5px] font-mono text-[#FEF8D4] font-normal">
                  Architecture Rubric (0-100)
                </span>
              </div>
              <h3 className="type-section-heading font-heading font-semibold text-lg sm:text-xl text-white m-0">
                {current.question}
              </h3>
              <p className="text-xs text-[#E6E1EC]/85 m-0 leading-relaxed">
                {current.rationale}
              </p>
            </div>

            {/* Horizontal Animated Bars with Clear Value Markers */}
            <div className="space-y-5 py-1">
              {current.bars.map((bar) => (
                <div key={bar.name} className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          bar.highlight ? "bg-[#CFC7DC]" : "bg-white/35"
                        }`}
                      />
                      <span
                        className={`text-sm font-semibold truncate ${
                          bar.highlight ? "text-white" : "text-[#E6E1EC]/75"
                        }`}
                      >
                        {bar.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-mono text-[#CFC7DC] hidden sm:inline">
                        {bar.maxLabel}
                      </span>
                      <span
                        className={`font-mono font-bold text-sm tabular-nums px-2 py-0.5 rounded ${
                          bar.highlight
                            ? "bg-[#CFC7DC] text-[#2D2147]"
                            : "bg-white/10 text-[#E6E1EC]"
                        }`}
                      >
                        {bar.score}
                      </span>
                    </div>
                  </div>

                  <div className="h-3.5 rounded-full bg-black/25 border border-white/15 overflow-hidden p-0.5">
                    <motion.div
                      initial={reduceMotion ? { width: `${bar.score}%` } : { width: "12%" }}
                      animate={{ width: `${bar.score}%` }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                      }
                      className={`h-full rounded-full ${
                        bar.highlight
                          ? "bg-gradient-to-r from-[#34D399] to-[#FEF8D4]"
                          : "bg-white/35"
                      }`}
                    />
                  </div>

                  <div className="text-[11.5px] text-[#E6E1EC]/75">{bar.note}</div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/15 text-[11px] font-mono text-[#E6E1EC]/75 flex items-center justify-between gap-2">
              <span>Methodology: Internal architectural checklist, not third-party reviews.</span>
            </div>
          </div>

          {/* Right Rubric & Scorecard Panel */}
          <div className="lg:col-span-5 rounded-[22px] bg-surface border border-line shadow-level-1 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-line pb-3.5">
                <div>
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.08em] text-[#6D44B8] font-bold">
                    Hirevix Audit Scorecard
                  </div>
                  <div className="font-display font-bold text-xl text-ink-950 mt-0.5">
                    Structural Verification Summary
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-[12px] bg-[#ECF5F0] border border-[#CBE3D6] text-center shrink-0">
                  <div className="font-display font-bold text-lg text-[#287A55] leading-none tabular-nums">
                    {current.bars[0].score}
                  </div>
                  <div className="text-[9.5px] font-mono text-[#047857]/80 uppercase mt-0.5">
                    / 100
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {current.scorecardHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-[14px] bg-subtle border border-line space-y-1"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-ink-950">
                      <CheckCircle2 className="w-4 h-4 text-[#287A55] shrink-0" strokeWidth={1.7} />
                      <span>{item.label}</span>
                    </div>
                    <p className="text-xs text-ink-700 leading-relaxed m-0 pl-6">
                      {item.detail}
                    </p>
                  </div>
                ))}

                <div className="p-4 rounded-[14px] bg-[#EEE8FA] border border-[#E6E1EC] flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#6D44B8] shrink-0 mt-0.5" strokeWidth={1.7} />
                  <div className="text-xs text-[#575163] leading-relaxed">
                    <strong>Zero Guesswork Guarantee:</strong> Every ATS check explains the exact structural or keyword reason behind its score.
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <Link
                href="/resume/analyzer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[12px] bg-[#6D44B8] hover:bg-[#392A59] text-white text-sm font-semibold no-underline transition-colors"
              >
                <span>Test Your Resume Free</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </Link>
              <Link
                href="/pricing"
                className="text-xs font-semibold text-[#28252D] hover:text-[#6D44B8] no-underline text-center"
              >
                Compare Plan Limits →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeComparisonChart;
