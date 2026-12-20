"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Briefcase02Icon,
  CheckmarkCircle02Icon,
  Compass01Icon,
  File01Icon,
  Mic01Icon,
  Search01Icon,
  SlidersHorizontalIcon,
} from "@hugeicons/core-free-icons";
import { SpotlightCard, ScrollReveal, AnimatedContent } from "@/src/components/effects";
import { ScoreRing } from "@/src/components/ui/ScoreRing";

const TELEMETRY_DATA = [
  { stage: "Baseline", verified: 54, uncalibrated: 48 },
  { stage: "Structure", verified: 71, uncalibrated: 54 },
  { stage: "Metrics", verified: 83, uncalibrated: 60 },
  { stage: "JD Fit", verified: 91, uncalibrated: 65 },
  { stage: "Verified", verified: 96, uncalibrated: 68 },
];

const ATS_PARSERS = [
  { id: "workday", name: "Workday", score: 97, checks: "28 / 28 Pass", note: "Linear section stream & date tokens verified" },
  { id: "greenhouse", name: "Greenhouse", score: 96, checks: "28 / 28 Pass", note: "UTF-8 contact extraction & skills map clean" },
  { id: "lever", name: "Lever", score: 98, checks: "28 / 28 Pass", note: "Chronological timeline & heading weights clean" },
];

const INTERVIEW_PROMPTS = [
  {
    track: "System Design",
    question: "Walk through how you cut webhook retry latency by 42% under burst load.",
    focus: "Architecture & SLA",
  },
  {
    track: "Behavioral",
    question: "Tell me about a release constraint where you pushed back on scope cleanly.",
    focus: "Ownership & Tradeoffs",
  },
  {
    track: "Leadership",
    question: "How did you align cross-functional pods around a zero-downtime migration?",
    focus: "Influence & Risk",
  },
];

const EQUALIZER_BARS = [38, 72, 54, 88, 64, 92, 46, 78, 60, 84, 52, 68];

/**
 * HomeFeatureBento - 6-cell asymmetric Bento Grid (3+3, 2+4, 4+2) with HugeIcons,
 * brushed brass / verdigris teal / slate cobalt / terracotta copper domain accents,
 * and interactive SaaS telemetry widgets.
 */
export function HomeFeatureBento() {
  const [calibratedPreview, setCalibratedPreview] = useState(true);
  const [parserIdx, setParserIdx] = useState(0);
  const [promptIdx, setPromptIdx] = useState(0);
  const [activePointIdx, setActivePointIdx] = useState<number>(TELEMETRY_DATA.length - 1);

  const activeParser = ATS_PARSERS[parserIdx];
  const activePrompt = INTERVIEW_PROMPTS[promptIdx];

  return (
    <section
      id="features"
      className="py-10 sm:py-20 bg-[#F7F5F2] border-b border-[#E6E1EC] text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedContent distance={32} duration={0.65} ease="power3.out" threshold={0.12} className="max-w-2xl mb-6 sm:mb-12">
          <h2 className="type-section-heading font-heading font-semibold tracking-[-0.025em] text-[28px] sm:text-[40px] leading-[1.12] text-[#28252D] mb-3 m-0">
            One connected workspace across your entire search
          </h2>
          <p className="text-base text-[#575163] leading-[1.55] m-0">
            Six specialized SaaS modules sharing one structured source of truth, eliminating manual copy-pasting across tools.
          </p>
        </AnimatedContent>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-6">
          {/* 1. Resume Studio (3 cols - Elevated Paper + Interactive STAR Diff + Brass Impact Delta) */}
          <ScrollReveal className="md:col-span-3">
            <SpotlightCard
              spotlightColor="rgba(49, 71, 58, 0.08)"
              className="h-full p-4 sm:p-6 flex flex-col justify-between bg-[#FFFFFF] border-[#E6E1EC] shadow-level-1 rounded-[12px]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#E8DFF0] border border-[#CFC7DC] text-[#5F4A8B] text-xs font-semibold">
                    <HugeiconsIcon icon={File01Icon} size={14} strokeWidth={1.8} />
                    <span>Resume Studio</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FEF8D4] border border-[#E5D2B0] text-xs font-mono text-[#9A6B2F] font-semibold">
                    Impact 64 to 92
                  </span>
                </div>

                <h3 className="type-section-heading font-heading font-semibold text-xl text-[#28252D] mb-2 m-0">
                  Split-pane authoring with live A4 typography
                </h3>
                <p className="text-sm text-[#575163] leading-relaxed mb-5 m-0">
                  Reorder sections cleanly, calibrate passive notes into STAR bullets, and export crisp selectable vector PDFs.
                </p>

                <div
                  className={`p-3.5 rounded-[10px] border space-y-2.5 text-xs transition-colors ${
                    calibratedPreview
                      ? "bg-[#E3F4EC]/55 border-[#D9CEE6]"
                      : "bg-[#FBEFEA]/70 border-[#EAC5B8]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10.5px] font-mono uppercase tracking-[0.06em] font-semibold ${
                        calibratedPreview ? "text-[#1E7A55]" : "text-[#B8563A]"
                      }`}
                    >
                      {calibratedPreview ? "+ Calibrated STAR Bullet" : "- Original Draft Note"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCalibratedPreview((v) => !v)}
                      className="px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[10.5px] font-semibold text-[#5F4A8B] cursor-pointer transition-colors"
                    >
                      {calibratedPreview ? "View Raw" : "Calibrate STAR"}
                    </button>
                  </div>
                  {calibratedPreview ? (
                    <div className="text-[#28252D] font-medium flex items-start gap-2">
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        size={16}
                        strokeWidth={1.8}
                        className="text-[#1E7A55] shrink-0 mt-0.5"
                      />
                      <span>
                        Re-architected Node.js billing webhooks, cutting p95 retry latency by 42%.
                      </span>
                    </div>
                  ) : (
                    <div className="text-[#575163] font-mono text-[11px] leading-relaxed">
                      Helped improve backend API speed for user billing.
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-[#E6E1EC] flex items-center justify-between">
                <span className="text-xs text-[#7E778B]">15 A4 vector templates</span>
                <Link
                  href="/resume/builder"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] hover:text-[#49376F] no-underline"
                >
                  <span>Open Studio</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
                </Link>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* 2. 28-Point ATS Engine (3 cols - Deep Forest Green #5F4A8B + Brass & Teal Telemetry) */}
          <ScrollReveal delay={0.05} className="md:col-span-3">
            <div className="h-full p-6 rounded-[12px] bg-gradient-to-br from-[#1C2B22] via-[#5F4A8B] to-[#49376F] border border-[#49376F] text-[#F7F5F2] shadow-[0_18px_40px_-14px_rgba(49,71,58,0.38)] flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#F7F5F2] text-xs font-semibold">
                    <HugeiconsIcon icon={Search01Icon} size={14} strokeWidth={1.8} className="text-[#D4A964]" />
                    <span>28-Point ATS Engine</span>
                  </div>

                  {/* Interactive ATS Parser Switcher */}
                  <div className="inline-flex items-center gap-1 p-0.5 rounded-[8px] bg-[#16231B] border border-white/15">
                    {ATS_PARSERS.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setParserIdx(idx)}
                        className={`px-2 py-0.5 rounded-[6px] text-[10.5px] font-semibold border-none cursor-pointer transition-colors ${
                          parserIdx === idx
                            ? "bg-[#D4A964] text-[#28252D]"
                            : "bg-transparent text-[#CFC7DC] hover:text-white"
                        }`}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>

                <h3 className="type-section-heading font-heading font-semibold text-xl text-white mb-2 m-0">
                  Zero-hallucination parser &amp; keyword audit
                </h3>
                <p className="text-sm text-[#F7F5F2]/85 leading-relaxed mb-5 m-0">
                  {activeParser.note}. Every score is computed deterministically across reading sequence and verified role skills.
                </p>

                <div className="p-4 rounded-[10px] bg-[#18261E] border border-white/15 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="rounded-full bg-white p-1 shrink-0">
                      <ScoreRing score={activeParser.score} size="sm" strokeColor="#0F766E" showBandLabel={false} />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-[0.06em] text-[#D4A964]">
                        {activeParser.name} Parser
                      </div>
                      <div className="text-sm font-bold text-white">
                        Linear Stream Verified
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#0F766E]/25 border border-[#5EEAD4]/30 text-xs font-mono font-semibold text-[#99F6E4] whitespace-nowrap">
                    {activeParser.checks}
                  </span>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-white/15 flex items-center justify-between">
                <span className="text-xs text-[#CFC7DC]">Deterministic rubric across 28 rules</span>
                <Link
                  href="/resume/analyzer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#F7F5F2] hover:bg-white text-[#5F4A8B] text-xs font-semibold no-underline transition-colors"
                >
                  <span>Run Audit</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* 3. Architectural Topology Craft (2 cols - Bespoke 3D Forest & Brass Sculpture) */}
          <ScrollReveal delay={0.08} className="md:col-span-2">
            <div className="h-full p-5 rounded-[12px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-level-1 flex flex-col justify-between gap-4">
              <div className="rounded-[10px] overflow-hidden border border-[#E6E1EC] aspect-[4/3] bg-[#F7F5F2]">
                <img
                  src="/images/brand/forest-career-topology.jpg"
                  alt="Architectural 3D sculpture of frosted glass nodes, matte forest green modules, and brushed brass pins"
                  className="w-full h-full object-cover block"
                />
              </div>
              <div>
                <h3 className="type-section-heading font-heading font-semibold text-lg text-[#28252D] mb-1.5 m-0">
                  Precision PDF Export
                </h3>
                <p className="text-xs sm:text-sm text-[#575163] leading-relaxed m-0">
                  Crisp embedded typography and predictable A4 pagination across screens and printouts.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#9A6B2F] font-semibold">ISO 216 A4</span>
                <Link
                  href="/templates"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#5F4A8B] no-underline hover:text-[#49376F]"
                >
                  <span>Templates</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* 4. Career Twin & Multi-Series Telemetry (4 cols - Slate Cobalt + Forest + Brass Chart) */}
          <ScrollReveal delay={0.1} className="md:col-span-4">
            <SpotlightCard
              spotlightColor="rgba(43, 91, 132, 0.08)"
              className="h-full p-6 flex flex-col justify-between bg-[#F7F5F2] border-[#E6E1EC] shadow-level-1 rounded-[12px]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center h-full">
                <div className="lg:col-span-5 space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#EAF1F8] border border-[#BED4EB] text-[#2B5B84] text-xs font-semibold">
                    <HugeiconsIcon icon={Compass01Icon} size={14} strokeWidth={1.8} />
                    <span>Career Twin</span>
                  </div>
                  <h3 className="type-section-heading font-heading font-semibold text-xl text-[#28252D] m-0">
                    Readiness trajectory backed by proof
                  </h3>
                  <p className="text-sm text-[#575163] leading-relaxed m-0">
                    Compare how verified ATS structure and STAR metrics elevate readiness against uncalibrated drafts.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/career/twin"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B5B84] hover:text-[#5F4A8B] no-underline"
                    >
                      <span>Inspect Career Twin</span>
                      <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3 text-[10.5px] font-mono">
                      <span className="inline-flex items-center gap-1 text-[#5F4A8B] font-semibold">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#5F4A8B]" />
                        Verified
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#2B5B84] font-medium">
                        <span className="w-2.5 h-0.5 bg-[#2B5B84]" />
                        Uncalibrated
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#9A6B2F] bg-[#FEF8D4] border border-[#E5D2B0] px-2 py-0.5 rounded-full tabular-nums">
                      {TELEMETRY_DATA[activePointIdx].stage}: {TELEMETRY_DATA[activePointIdx].verified} pts
                    </span>
                  </div>

                  {/* Precision Dual-Series Architectural SVG Readiness Chart */}
                  <div className="w-full">
                    <svg
                      viewBox="0 0 360 132"
                      className="w-full h-[136px] overflow-visible"
                      role="img"
                      aria-label="Sample readiness progression chart comparing verified vs uncalibrated drafts"
                    >
                      <defs>
                        <linearGradient id="forestReadinessGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#5F4A8B" stopOpacity={0.28} />
                          <stop offset="100%" stopColor="#5F4A8B" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>

                      {[28, 60, 92].map((y) => (
                        <line
                          key={y}
                          x1="18"
                          y1={y}
                          x2="342"
                          y2={y}
                          stroke="#E6E1EC"
                          strokeDasharray="3 3"
                          strokeWidth="1"
                        />
                      ))}

                      {/* Uncalibrated Baseline Curve (Slate Cobalt Dashed) */}
                      <path
                        d="M 24 94 C 64 89, 84 85, 102 82 C 142 78, 160 74, 180 72 C 220 68, 240 66, 258 64 C 296 61, 316 60, 336 58"
                        fill="none"
                        stroke="#2B5B84"
                        strokeOpacity="0.65"
                        strokeWidth="1.8"
                        strokeDasharray="4 4"
                      />

                      {/* Verified Career Twin Area + Curve */}
                      <path
                        d="M 24 88 C 64 78, 84 62, 102 58 C 142 49, 160 40, 180 38 C 220 33, 240 26, 258 24 C 296 20, 316 17, 336 16 L 336 106 L 24 106 Z"
                        fill="url(#forestReadinessGrad)"
                      />
                      <path
                        d="M 24 88 C 64 78, 84 62, 102 58 C 142 49, 160 40, 180 38 C 220 33, 240 26, 258 24 C 296 20, 316 17, 336 16"
                        fill="none"
                        stroke="#5F4A8B"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />

                      {[
                        { x: 24, y: 88 },
                        { x: 102, y: 58 },
                        { x: 180, y: 38 },
                        { x: 258, y: 24 },
                        { x: 336, y: 16 },
                      ].map((pt, idx) => {
                        const isActive = idx === activePointIdx;
                        return (
                          <g
                            key={TELEMETRY_DATA[idx].stage}
                            className="cursor-pointer"
                            onMouseEnter={() => setActivePointIdx(idx)}
                            onClick={() => setActivePointIdx(idx)}
                          >
                            <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                            {isActive && (
                              <circle
                                cx={pt.x}
                                cy={pt.y}
                                r="7.5"
                                fill="#B07D3C"
                                fillOpacity="0.24"
                              />
                            )}
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={isActive ? "4.5" : "3.5"}
                              fill={isActive ? "#B07D3C" : "#FFFFFF"}
                              stroke={isActive ? "#5F4A8B" : "#5F4A8B"}
                              strokeWidth="2"
                            />
                            <text
                              x={pt.x}
                              y="124"
                              textAnchor="middle"
                              fill={isActive ? "#28252D" : "#7E778B"}
                              fontSize="10.5"
                              fontWeight={isActive ? "700" : "500"}
                            >
                              {TELEMETRY_DATA[idx].stage}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* 5. 1-on-1 Interview Arena (4 cols - Studio Photo + Live Copper/Brass Waveform + Switcher) */}
          <ScrollReveal delay={0.12} className="md:col-span-4">
            <div className="h-full p-6 rounded-[12px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-level-1 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#FBEFEA] border border-[#EAC5B8] text-[#B8563A] text-xs font-semibold">
                  <HugeiconsIcon icon={Mic01Icon} size={14} strokeWidth={1.8} />
                  <span>Interview Arena</span>
                </div>
                <div className="inline-flex items-center gap-1 p-1 rounded-[8px] bg-[#F7F5F2] border border-[#E6E1EC]">
                  {INTERVIEW_PROMPTS.map((item, idx) => (
                    <button
                      key={item.track}
                      type="button"
                      onClick={() => setPromptIdx(idx)}
                      className={`px-2.5 py-1 rounded-[6px] text-[11px] font-semibold border-none cursor-pointer transition-colors ${
                        promptIdx === idx
                          ? "bg-[#5F4A8B] text-white"
                          : "bg-transparent text-[#575163] hover:text-[#28252D]"
                      }`}
                    >
                      {item.track}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-4 rounded-[10px] overflow-hidden border border-[#E6E1EC] aspect-[4/3] bg-[#F7F5F2]">
                  <img
                    src="/images/brand/forest-interview-studio.jpg"
                    alt="Quiet architectural interview desk with brushed brass microphone and forest green acoustic mat"
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="sm:col-span-8 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#B8563A] font-semibold">
                      {activePrompt.focus}
                    </span>
                    {/* Voice Equalizer Telemetry Bars */}
                    <div className="flex items-end gap-0.5 h-4" aria-hidden="true">
                      {EQUALIZER_BARS.map((h, i) => (
                        <span
                          key={i}
                          className="w-1 rounded-full"
                          style={{
                            height: `${Math.max(25, (h + promptIdx * 17) % 100)}%`,
                            backgroundColor: i % 3 === 0 ? "#B07D3C" : i % 2 === 0 ? "#B8563A" : "#5F4A8B",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-[10px] bg-[#F7F5F2] border border-[#E6E1EC] text-sm text-[#28252D] font-medium leading-snug">
                    &ldquo;{activePrompt.question}&rdquo;
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between">
                <span className="text-xs text-[#7E778B]">Voice &amp; text STAR evaluation</span>
                <Link
                  href="/interview/mock"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8563A] hover:text-[#5F4A8B] no-underline"
                >
                  <span>Start Mock Loop</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* 6. Job Pipeline & Kanban (2 cols - Verdigris Mist + Multi-Tone Pipeline Pills) */}
          <ScrollReveal delay={0.14} className="md:col-span-2">
            <div className="h-full p-6 rounded-[12px] bg-[#E5F4F2] border border-[#B5DFDA] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#B5DFDA] text-[#0F766E] text-xs font-semibold">
                  <HugeiconsIcon icon={Briefcase02Icon} size={14} strokeWidth={1.8} />
                  <span>Job Tracker</span>
                </div>
                <h3 className="type-section-heading font-heading font-semibold text-lg text-[#28252D] m-0">
                  Fit scoring &amp; calm pipeline
                </h3>
                <p className="text-xs sm:text-sm text-[#575163] leading-relaxed m-0">
                  Compare job descriptions against verified skills and manage active applications in one board.
                </p>
              </div>

              <div className="space-y-2">
                {[
                  { stage: "Shortlisted", count: "4 roles", badge: "bg-[#EAF1F8] text-[#2B5B84] border-[#BED4EB]" },
                  { stage: "Technical Loop", count: "2 active", badge: "bg-[#FEF8D4] text-[#9A6B2F] border-[#E5D2B0]" },
                  { stage: "Offer Ready", count: "1 final", badge: "bg-[#E3F4EC] text-[#1E7A55] border-[#D9CEE6]" },
                ].map((item) => (
                  <div
                    key={item.stage}
                    className="px-3 py-2 rounded-[8px] bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between text-xs"
                  >
                    <span className="font-semibold text-[#28252D]">{item.stage}</span>
                    <span className={`px-2 py-0.5 rounded-full border font-mono text-[10.5px] font-semibold ${item.badge}`}>
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#B5DFDA] flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] text-[#0F766E] font-medium">
                  <HugeiconsIcon icon={SlidersHorizontalIcon} size={12} strokeWidth={1.8} />
                  Synced
                </span>
                <Link
                  href="/jobs"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:text-[#5F4A8B] no-underline"
                >
                  <span>Open Jobs</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default HomeFeatureBento;
