"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Mic01Icon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";

interface InterviewMode {
  id: string;
  label: string;
  roundType: string;
  question: string;
  promptFocus: string;
  rubricDimensions: Array<{ name: string; note: string }>;
}

const INTERVIEW_MODES: readonly InterviewMode[] = [
  {
    id: "technical",
    label: "Technical",
    roundType: "Core Engineering Depth",
    question:
      "Walk through a production database bottleneck from your experience: how did you diagnose it and validate the fix?",
    promptFocus: "Anchored in uploaded experience bullets",
    rubricDimensions: [
      { name: "Root-Cause Specificity", note: "Clear profiling metrics vs generic guess" },
      { name: "Architecture Tradeoffs", note: "Indexing, caching, or locking consequences" },
      { name: "Measurable Verification", note: "How latency or error rates changed" },
    ],
  },
  {
    id: "behavioral",
    label: "Behavioral STAR",
    roundType: "Ownership & Conflict Resolution",
    question:
      "Describe a project constraint where requirements shifted late before release. What did you own directly?",
    promptFocus: "Evaluates Situation, Task, Action & Result",
    rubricDimensions: [
      { name: "Individual Ownership", note: "Distinguishes your actions from team outcomes" },
      { name: "Stakeholder Clarity", note: "Risk communication without blame" },
      { name: "Quantified Result", note: "Grounded closing outcome" },
    ],
  },
  {
    id: "system",
    label: "System Design",
    roundType: "Scalability & Reliability",
    question:
      "How would you design idempotent webhook delivery under traffic spikes without dropping downstream jobs?",
    promptFocus: "Checks failure isolation & storage tradeoffs",
    rubricDimensions: [
      { name: "Idempotency & De-dup", note: "Unique request keys & atomic state checks" },
      { name: "Backpressure Handling", note: "Queue buffering & dead-letter recovery" },
      { name: "Observability", note: "Structured tracing & alerting thresholds" },
    ],
  },
];

/**
 * HomeInterviewPreparation - Dark Obsidian Forest Studio (#0E1914) showcase pairing bespoke
 * acoustic bust dialogue illustration with an interactive role-round & STAR rubric terminal.
 */
export function HomeInterviewPreparation() {
  const [modeId, setModeId] = useState<string>(INTERVIEW_MODES[0].id);
  const current =
    INTERVIEW_MODES.find((m) => m.id === modeId) ?? INTERVIEW_MODES[0];

  return (
    <section
      id="interview-prep"
      data-testid="interview-prep-section"
      className="py-16 sm:py-24 bg-[#F4F7F6] text-[#28252D] border-b border-[#E6E1EC] text-left relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(95, 74, 139, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E6E1EC]">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="type-section-heading font-heading text-[30px] sm:text-[42px] leading-[1.09] tracking-[-0.03em] text-[#28252D] m-0">
              Defend every project with{" "}
              <span className="text-[#6D44B8]">structured confidence.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/interview/mock"
              data-typography-role="button"
              className="type-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6D44B8] hover:bg-[#113A2E] text-white text-xs sm:text-sm no-underline transition-colors"
            >
              <span>Start Mock Practice</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
            </Link>
            <Link
              href="/interview/questions"
              data-typography-role="button"
              className="type-button inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] text-xs sm:text-sm no-underline transition-colors"
            >
              <span>Question Bank</span>
            </Link>
          </div>
        </div>

        {/* Left Framed Dialogue Plate + Right Interactive Session Evaluator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-2xl border border-[#E6E1EC] bg-white p-3 flex flex-col justify-between gap-3 shadow-sm">
            <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#0E1914]">
              <img
                src="/images/editorial/interview-arena-emerald.jpg"
                alt="Architectural studio dialogue illustration with acoustic emerald resonance waves"
                className="w-full h-full object-cover block"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#6D44B8] font-medium">
                  <HugeiconsIcon icon={Mic01Icon} size={14} />
                  Resume-Calibrated Drills
                </span>
                <span className="type-tech-label text-[10px] text-[#7E778B]">
                  HR &middot; Technical &middot; STAR
                </span>
              </div>
              <p className="type-body text-xs text-[#575163] m-0 leading-relaxed">
                Questions pull directly from your Master Profile and uploaded bullets, scoring structure and completeness honestly for preparation.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E6E1EC] p-5 sm:p-7 flex flex-col justify-between gap-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6E1EC]">
              <div>
                <div className="type-tech-label text-[10px] uppercase tracking-[0.09em] text-[#6D44B8]">
                  Interactive Session Preview
                </div>
                <div className="type-section-heading text-base sm:text-lg text-[#28252D]">
                  {current.roundType}
                </div>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F4F7F6] border border-[#E6E1EC]">
                {INTERVIEW_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModeId(m.id)}
                    className={`type-button px-2.5 py-1 rounded-lg text-xs border-none cursor-pointer transition-colors ${
                      modeId === m.id
                        ? "bg-[#6D44B8] text-white"
                        : "bg-transparent text-[#575163] hover:text-[#28252D]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#F3EEF8] border border-[#D9CEE6] p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="type-tech-label text-[10px] uppercase tracking-[0.1em] text-[#6D44B8]">
                  Simulated Prompt
                </span>
                <span className="type-tech-label text-[10px] text-[#575163]">
                  {current.promptFocus}
                </span>
              </div>
              <p className="type-section-heading text-sm sm:text-lg text-[#28252D] m-0 leading-snug">
                &ldquo;{current.question}&rdquo;
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="type-tech-label text-[10.5px] uppercase tracking-[0.09em] text-[#6D44B8]">
                  Deterministic + Structured Evaluation Rubric
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#575163]">
                  <HugeiconsIcon icon={Shield01Icon} size={13} className="text-[#6D44B8]" />
                  Practice Guidance Only
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {current.rubricDimensions.map((dim) => (
                  <div
                    key={dim.name}
                    className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] space-y-1.5"
                  >
                    <div className="inline-flex items-center gap-1.5 type-button text-xs text-[#28252D]">
                      <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="text-[#6D44B8] shrink-0" />
                      <span>{dim.name}</span>
                    </div>
                    <div className="type-body text-[11px] text-[#575163] leading-snug">
                      {dim.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeInterviewPreparation;
