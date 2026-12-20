"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  BookOpen01Icon,
  Briefcase02Icon,
  CheckmarkCircle02Icon,
  Compass01Icon,
  File01Icon,
  Mic01Icon,
  Shield01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";

interface CopilotScenario {
  id: string;
  label: string;
  userPrompt: string;
  contextUsed: string[];
  assistantReply: string;
  evidenceNote: string;
  actionLabel: string;
  actionHref: string;
  icon: typeof File01Icon;
}

const COPILOT_SCENARIOS: readonly CopilotScenario[] = [
  {
    id: "resume",
    label: "Resume Review",
    userPrompt: "Why did my ATS readiness report flag my experience bullets?",
    contextUsed: ["Uploaded Resume", "28-Point ATS Report"],
    assistantReply:
      "Two experience bullets describe tasks without measurable scope. Based strictly on your existing backend billing project, we can highlight latency reduction cleanly for your review without inventing metrics.",
    evidenceNote: "Grounded in Resume Studio + Deterministic ATS Rubric",
    actionLabel: "Open Resume Tailor",
    actionHref: "/resume/tailor",
    icon: File01Icon,
  },
  {
    id: "career",
    label: "Career & Gaps",
    userPrompt: "What separates my current profile from a Backend Platform Engineer track?",
    contextUsed: ["Master Profile", "Career Twin Assessment"],
    assistantReply:
      "Your API design and PostgreSQL experience match core baseline requirements. Primary gaps are distributed tracing instrumentation and structured Kubernetes deployment proofs.",
    evidenceNote: "Grounded in Master Profile + Career AI Skill Gap Engine",
    actionLabel: "Open Career Roadmap",
    actionHref: "/career/roadmap",
    icon: Compass01Icon,
  },
  {
    id: "jobs",
    label: "Job Fit",
    userPrompt: "Which saved roles best align with my verified skills right now?",
    contextUsed: ["Master Profile Skills", "Saved Jobs Pipeline"],
    assistantReply:
      "Backend Developer roles emphasizing Node.js, REST APIs, and PostgreSQL align directly with your verified projects. One platform role requires Go experience currently not listed in your profile.",
    evidenceNote: "Honest Gap Disclosure · Zero Inflated Match Scores",
    actionLabel: "View Matched Jobs",
    actionHref: "/jobs",
    icon: Briefcase02Icon,
  },
  {
    id: "interview",
    label: "Interview Prep",
    userPrompt: "Drill me on weak areas from my active resume before tomorrow's screen.",
    contextUsed: ["Active Resume Projects", "Interview Readiness History"],
    assistantReply:
      "Let's walk through how you structured webhook retries in your payments service: outline the failure mode, backoff strategy, idempotency key storage, and observable outcome.",
    evidenceNote: "Calibrated Directly to Active Resume Experience",
    actionLabel: "Start Mock Interview",
    actionHref: "/interview/mock",
    icon: Mic01Icon,
  },
  {
    id: "learning",
    label: "Learning Plan",
    userPrompt: "Recommend a structured path to close my cloud observability gap.",
    contextUsed: ["Skill Gap Report", "Learning Hub Catalog"],
    assistantReply:
      "Start with OpenTelemetry trace context propagation, followed by structured logging labs and production metrics alerting aligned with your Backend Platform roadmap.",
    evidenceNote: "Aligned with Career AI Milestones & Learning Paths",
    actionLabel: "Explore Learning Paths",
    actionHref: "/learning/paths",
    icon: BookOpen01Icon,
  },
];

/**
 * HomeCopilotSection - Centered Obsidian Spotlight showcase on Warm Editorial Stone (#F6F3EC)
 * pairing our dark optical linear-parsing artwork plate alongside an interactive Helix terminal.
 */
export function HomeCopilotSection() {
  const [selectedId, setSelectedId] = useState<string>(COPILOT_SCENARIOS[0].id);
  const current =
    COPILOT_SCENARIOS.find((s) => s.id === selectedId) ?? COPILOT_SCENARIOS[0];

  return (
    <section
      id="copilot"
      data-testid="copilot-section"
      className="py-16 sm:py-24 bg-[#F4F7F6] border-b border-[#E6E1EC] text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Centered Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <h2 className="type-section-heading font-heading text-[30px] sm:text-[42px] leading-[1.09] tracking-[-0.03em] text-[#28252D] m-0">
            Intelligence that{" "}
            <span className="text-[#5F4A8B] italic font-semibold">cites your reality</span>
            , never invented noise.
          </h2>

          <p className="type-body text-sm sm:text-base text-[#575163] leading-[1.6] m-0 max-w-2xl mx-auto">
            Helix routes prompts through Hirevix&rsquo;s centralized AI orchestration, retrieving only the verified facts needed from your Master Profile, ATS report, and career roadmap.
          </p>
        </div>

        {/* Unified Light Architectural Workbench with Framed Dark Artwork */}
        <div className="rounded-3xl bg-white border border-[#E6E1EC] p-4 sm:p-7 shadow-[0_24px_60px_-24px_rgba(40, 37, 45,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Visual Plate + Architecture Guardrails */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-2xl bg-[#FAF8F5] border border-[#E6E1EC] p-4">
            <div className="space-y-3">
              <div className="rounded-xl overflow-hidden border border-[#E6E1EC] aspect-[16/10] bg-[#0B120E]">
                <img
                  src="/images/editorial/plate-02-linear-parsing.jpg"
                  alt="Linear obsidian context routing spine with emerald verification nodes"
                  className="w-full h-full object-cover block"
                />
              </div>

              <div className="type-tech-label text-[10px] uppercase tracking-[0.11em] text-[#5F4A8B]">
                Central AI Context Builder
              </div>

              <div className="space-y-2 text-xs text-[#575163]">
                {[
                  "Reads active Master Profile without duplicating storage",
                  "Abstains honestly when resume evidence is missing",
                  "Preserves deterministic ATS scores untouched",
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-2">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="text-[#5F4A8B] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E6E1EC] flex flex-wrap gap-2">
              <Link
                href="/helix"
                data-typography-role="button"
                className="type-button flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#113A2E] text-white text-xs no-underline transition-colors whitespace-nowrap"
              >
                <span>Open Helix</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
              </Link>
              <Link
                href="/ai-coach"
                data-typography-role="button"
                className="type-button inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] text-xs no-underline transition-colors whitespace-nowrap"
              >
                <span>AI Coach</span>
              </Link>
            </div>
          </div>

          {/* Right Interactive Context-Aware Chat Workspace */}
          <div className="lg:col-span-8 rounded-2xl bg-[#FAF8F5] border border-[#E6E1EC] flex flex-col justify-between overflow-hidden">
            {/* Top Scenario Selector Tabs */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-[#E6E1EC] bg-white flex flex-wrap items-center justify-between gap-2">
              <span className="type-tech-label text-[10.5px] uppercase tracking-[0.11em] text-[#5F4A8B]">
                Helix Context Router
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {COPILOT_SCENARIOS.map((sc) => {
                  const active = sc.id === selectedId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedId(sc.id)}
                      className={`type-button px-2.5 py-1 rounded-lg text-[11px] border cursor-pointer transition-colors ${
                        active
                          ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                          : "bg-[#FAF8F5] border-[#E6E1EC] text-[#575163] hover:text-[#28252D]"
                      }`}
                    >
                      {sc.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dialogue Canvas */}
            <div className="p-5 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="max-w-lg rounded-2xl rounded-br-xs bg-[#5F4A8B] text-white px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-sm">
                    {current.userPrompt}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="type-tech-label text-[10px] uppercase tracking-[0.09em] text-[#7E778B]">
                    Retrieved Evidence:
                  </span>
                  {current.contextUsed.map((ctx) => (
                    <span
                      key={ctx}
                      className="type-tech-label px-2.5 py-0.5 rounded-full bg-white border border-[#D9CEE6] text-[#5F4A8B] text-[10px]"
                    >
                      {ctx}
                    </span>
                  ))}
                </div>

                <div className="rounded-xl bg-white border border-[#E6E1EC] p-4 sm:p-5 space-y-3.5">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E6E1EC]">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B] inline-flex items-center justify-center">
                        <HugeiconsIcon icon={current.icon} size={14} />
                      </span>
                      <span className="type-section-heading text-xs sm:text-sm text-[#28252D]">
                        Helix AI Response
                      </span>
                    </div>
                    <span className="type-tech-label inline-flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded-full bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B]">
                      <HugeiconsIcon icon={Shield01Icon} size={11} />
                      Evidence-Grounded
                    </span>
                  </div>

                  <p className="type-body text-xs sm:text-sm text-[#2F4238] leading-relaxed m-0">
                    {current.assistantReply}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-3">
                <span className="type-tech-label text-[10.5px] text-[#7E778B]">
                  {current.evidenceNote}
                </span>
                <Link
                  href={current.actionHref}
                  data-typography-role="button"
                  className="type-button inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#5F4A8B] hover:bg-[#1E624E] border border-[#E8DFF0]/35 text-white text-xs no-underline transition-colors"
                >
                  <span>{current.actionLabel}</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeCopilotSection;
