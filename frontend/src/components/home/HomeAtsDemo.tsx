"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AlertCircleIcon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  SlidersHorizontalIcon,
} from "@hugeicons/core-free-icons";
import { CountUp, ScrollReveal, SpatialPerspectiveFrame } from "@/src/components/effects";
import { ScoreRing } from "@/src/components/ui/ScoreRing";

const ATS_CHECKS = [
  {
    id: "parse",
    title: "Reading Order & Parser Safety",
    score: 98,
    ringHex: "#0F766E",
    scoreColor: "text-[#0F766E]",
    scoreLabel: "98%",
    status: "pass" as const,
    category: "Formatting & Parsing",
    badge: "100% Linear",
    badgeTone: "bg-[#E5F4F2] text-[#0F766E] border-[#B5DFDA]",
    excerpt:
      "Header, Summary, Experience, Education, and Skills extracted in exact chronological reading order with zero floating table traps.",
    verdict: "Pass: Safe for enterprise ATS tokenizers",
  },
  {
    id: "impact",
    title: "Quantified Impact Density",
    score: 89,
    ringHex: "#B07D3C",
    scoreColor: "text-[#9A6B2F]",
    scoreLabel: "8 / 9 bullets",
    status: "pass" as const,
    category: "Achievement Impact",
    badge: "89% Quantified",
    badgeTone: "bg-[#FEF8D4] text-[#9A6B2F] border-[#E5D2B0]",
    excerpt:
      "Redesigned checkout onboarding across iOS and Web, cutting drop-off by 31% while keeping P99 latency under 180ms.",
    verdict: "Strong: 1 bullet can add an explicit SLA metric (+4 pts)",
  },
  {
    id: "keywords",
    title: "Target JD Keyword Overlap",
    score: 84,
    ringHex: "#B8563A",
    scoreColor: "text-[#B8563A]",
    scoreLabel: "16 / 18 matched",
    status: "warn" as const,
    category: "Keyword Alignment",
    badge: "2 Missing Signals",
    badgeTone: "bg-[#FBEFEA] text-[#B8563A] border-[#EAC5B8]",
    excerpt:
      "Matched: TypeScript, PostgreSQL, AWS, Kafka, CI/CD. Missing from active draft: OpenTelemetry tracing, Incident SLA.",
    verdict: "Actionable: Add verified observability work (+6 pts)",
  },
];

/**
 * HomeAtsDemo - Live ATS Score-Report Inspector with Teal, Brass, and Copper telemetry.
 */
export function HomeAtsDemo() {
  const [activeId, setActiveId] = useState("parse");
  const current = ATS_CHECKS.find((c) => c.id === activeId) || ATS_CHECKS[0];

  return (
    <section
      id="ats-showcase"
      className="py-16 sm:py-24 bg-[#E8DFF0] text-[#28252D] border-b border-[#E6E1EC] relative overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Live Spatial 3D Score Report Card */}
          <ScrollReveal className="lg:col-span-6 order-2 lg:order-1">
            <SpatialPerspectiveFrame maxTilt={3.5} perspective={1100}>
              <div className="rounded-[16px] bg-[#FFFFFF] text-[#28252D] p-6 shadow-[0_20px_50px_-14px_rgba(49,71,58,0.18)] border border-[#E6E1EC] text-left">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-[#E6E1EC]">
                  <div className="flex items-center gap-3.5">
                    <ScoreRing score={current.score} size="sm" strokeColor={current.ringHex} showBandLabel={false} />
                    <div>
                      <div className="text-xs font-mono uppercase tracking-[0.06em] text-[#7E778B]">
                        {current.category}
                      </div>
                      <div className="font-display font-bold text-lg text-[#28252D]">
                        Overall ATS Score:{" "}
                        <span className={`tabular-nums ${current.scoreColor}`}>
                          <CountUp to={current.score} />/100
                        </span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full border text-xs font-semibold ${current.badgeTone}`}
                  >
                    {current.badge}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {ATS_CHECKS.map((item) => {
                    const selected = item.id === activeId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        className={`w-full flex items-center justify-between gap-3 p-3 rounded-[10px] border text-left transition-all duration-150 cursor-pointer ${
                          selected
                            ? "bg-[#F7F5F2] border-[#5F4A8B] shadow-level-1"
                            : "bg-[#F7F5F2] border-[#E6E1EC] hover:bg-[#F7F5F2]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {item.status === "pass" ? (
                            <HugeiconsIcon
                              icon={CheckmarkCircle02Icon}
                              size={16}
                              strokeWidth={1.8}
                              style={{ color: item.ringHex }}
                              className="shrink-0"
                            />
                          ) : (
                            <HugeiconsIcon
                              icon={AlertCircleIcon}
                              size={16}
                              strokeWidth={1.8}
                              className="text-[#B8563A] shrink-0"
                            />
                          )}
                          <span className="text-sm font-semibold text-[#28252D] truncate">
                            {item.title}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-semibold text-[#575163] shrink-0">
                          {item.scoreLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-[10px] bg-[#F7F5F2] border border-[#E6E1EC] space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#7E778B]">
                    <span className="inline-flex items-center gap-1.5">
                      <HugeiconsIcon icon={SlidersHorizontalIcon} size={14} strokeWidth={1.8} className="text-[#0F766E]" />
                      Inspector Output
                    </span>
                    <span className="text-[#2B5B84] font-semibold">Deterministic Rule</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#28252D] leading-relaxed m-0">
                    {current.excerpt}
                  </p>
                  <div className="pt-2 border-t border-[#E6E1EC] text-xs font-semibold text-[#0F766E]">
                    Recruiter verdict: {current.verdict}
                  </div>
                </div>
              </div>
            </SpatialPerspectiveFrame>
          </ScrollReveal>

          {/* RIGHT: Explanation + CTA */}
          <ScrollReveal delay={0.08} className="lg:col-span-6 order-1 lg:order-2 text-left space-y-5">
            <h2 className="font-display font-bold tracking-[-0.025em] text-[28px] sm:text-[40px] leading-[1.12] text-[#28252D] m-0">
              See every parser check before a recruiter ever opens your file
            </h2>

            <p className="text-base text-[#575163] leading-[1.55] max-w-[52ch] m-0">
              Our deterministic 28-point engine audits layout structure, reading order, quantified impact, and target job keyword gaps without inflating numbers or guessing.
            </p>

            <ul className="space-y-2.5 text-sm text-[#28252D] list-none p-0 m-0">
              {[
                { text: "Category-by-category score breakdown with exact line references", color: "text-[#0F766E]" },
                { text: "Missing JD keyword pills surfaced directly against your real experience", color: "text-[#B07D3C]" },
                { text: "Prioritized fix list ranked by screening impact", color: "text-[#2B5B84]" },
              ].map((bullet) => (
                <li key={bullet.text} className="flex items-start gap-2.5">
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={16}
                    strokeWidth={1.8}
                    className={`shrink-0 mt-0.5 ${bullet.color}`}
                  />
                  <span>{bullet.text}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/resume/analyzer"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[8px] bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm font-semibold shadow-sm transition-colors no-underline whitespace-nowrap"
              >
                <span>Analyze your resume</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.8} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default HomeAtsDemo;
