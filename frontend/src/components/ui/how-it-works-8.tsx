"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Sparkles,
  Mic,
  CheckCircle2,
  ArrowRight,
  Zap,
  Volume2,
  ChevronRight,
  FileCheck2,
  Bot
} from "lucide-react";
import Link from "next/link";

export interface StepData {
  number: string;
  stepLabel: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  metrics: { label: string; value: string }[];
  tags: string[];
}

export interface HowItWorks8Props {
  badgeText?: string;
  headingPrefix?: string;
  headingHighlight?: string;
  subheading?: string;
  steps?: StepData[];
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

export const DEFAULT_STEPS: StepData[] = [
  {
    number: "01",
    stepLabel: "STEP 01",
    title: "Deterministic ATS Audit",
    subtitle: "Layout, Vector & Parser Safety",
    description:
      "Upload your existing resume. The neural engine performs a multi-vector parse across Workday, Taleo, Greenhouse, and Lever algorithms in under 10 seconds.",
    badge: "Multi-Parser Engine",
    metrics: [
      { label: "Vector Checks", value: "28 Vectors" },
      { label: "Scan Velocity", value: "< 10 Sec" },
    ],
    tags: ["Workday", "Taleo", "Greenhouse", "Lever"],
  },
  {
    number: "02",
    stepLabel: "STEP 02",
    title: "Quantified STAR AI Rewriter",
    subtitle: "Evidence-Backed Metric Injection",
    description:
      "Transform passive task descriptions into high-impact STAR bullets with verifiable metrics, revenue numbers, and anti-hallucination fact grounding.",
    badge: "STAR Intelligence",
    metrics: [
      { label: "Recruiter Verdict", value: "+88% Impact" },
      { label: "Hallucination Risk", value: "0.0%" },
    ],
    tags: ["STAR Framework", "Verified Metrics", "Action Verbs"],
  },
  {
    number: "03",
    stepLabel: "STEP 03",
    title: "Adaptive Arena & Trajectory",
    subtitle: "15 Specialized Mock Interview Arenas",
    description:
      "Practice multi-turn mock interviews tailored specifically to your target company. Connect identified skill gaps into an actionable 5-phase career trajectory.",
    badge: "Executive Arena",
    metrics: [
      { label: "Domain Arenas", value: "15 Tracks" },
      { label: "Offer Rate Lift", value: "3.4x" },
    ],
    tags: ["System Design", "Coding", "STAR Behavioral"],
  },
];

/* ── UI VIGNETTE 1: PURE WHITE ATS PARSER SCANNER PRIMITIVE ── */
function VignetteAtsAudit() {
  return (
    <div className="w-full bg-[#FFFFFF] text-[#28252D] rounded-xl p-4 sm:p-5 border border-[#E6E1EC] shadow-xs relative overflow-hidden font-sans">
      {/* Subtle Ambient Blush */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-[#F4F7FC] rounded-full blur-2xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#4B5563] font-medium">
            Workday_Parser_v8.xml
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]">
          96% PASSED
        </span>
      </div>

      {/* Document Skeleton with Scanning Beam */}
      <div className="space-y-2 relative overflow-hidden bg-[#FFFFFF] p-3 rounded-lg border border-[#E6E1EC]">
        <motion.div
          animate={{ y: [0, 60, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#000000] to-transparent shadow-[0_0_8px_rgba(30, 38, 77,0.4)] z-10 pointer-events-none"
        />

        <div className="flex items-center gap-2">
          <div className="h-2 w-1/3 bg-neutral-300 rounded" />
          <div className="h-2 w-1/4 bg-[#E6E1EC] rounded" />
        </div>
        <div className="h-2 w-full bg-[#E6E1EC] rounded" />
        <div className="h-2 w-4/5 bg-[#E6E1EC] rounded" />

        {/* Highlighted Metric Pill */}
        <div className="mt-3 p-2 rounded bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] text-[#28252D]">
            <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
            <span>Table format parsed safely</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-600 font-bold">0 TRAPS</span>
        </div>

        {/* ATS Compatibility Tags */}
        <div className="flex items-center gap-1.5 pt-1">
          {["Workday", "Taleo", "Greenhouse"].map((ats, idx) => (
            <span
              key={idx}
              className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#FFFFFF] text-[#4B5563] border border-[#E6E1EC]"
            >
              ✓ {ats}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── UI VIGNETTE 2: PURE WHITE STAR REWRITE DIFF PRIMITIVE ── */
function VignetteStarDiff() {
  return (
    <div className="w-full bg-[#FFFFFF] text-[#28252D] rounded-xl p-4 sm:p-5 border border-[#E6E1EC] shadow-xs relative overflow-hidden font-sans">
      {/* Subtle Ambient Blush */}
      <div className="absolute bottom-0 left-0 w-28 h-28 bg-[#F4F7FC] rounded-full blur-2xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Sparkles size={13} className="text-[#28252D]" />
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#4B5563] font-medium">
            STAR Rewrite Diff
          </span>
        </div>
        <span className="text-[10px] font-mono text-[#28252D] font-bold bg-[#F4F7FC] border border-[#E6ECF7] px-2 py-0.5 rounded">
          +88% VELOCITY
        </span>
      </div>

      <div className="space-y-2">
        {/* Before task line */}
        <div className="p-2.5 rounded-lg bg-red-50/70 border border-[#F2D2D2]/50 text-[11px] text-[#B74747] line-through">
          “Worked on databases and helped with slow system queries.”
        </div>

        {/* Arrow transition */}
        <div className="flex items-center justify-center">
          <div className="w-5 h-5 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center shadow-xs">
            <ArrowRight size={11} />
          </div>
        </div>

        {/* After quantified STAR bullet */}
        <div className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#CBE3D6] shadow-xs text-[11px] text-[#28252D]">
          <p className="m-0 leading-relaxed font-normal">
            “<strong className="text-[#28252D] font-semibold">Architected 14 PostgreSQL shards</strong>, cutting
            P99 latency by <span className="underline decoration-emerald-500 font-semibold text-[#287A55]">64%</span> and saving{" "}
            <span className="text-[#287A55] font-bold bg-[#ECF5F0] px-1 py-0.2 rounded border border-[#CBE3D6]">$65K/yr</span> in compute.”
          </p>
          <div className="flex items-center gap-2 mt-2 pt-1 border-t border-emerald-100 text-[10px] font-mono text-[#287A55] font-medium">
            <span>✓ Verifiable Metric</span>
            <span>•</span>
            <span>✓ Action Verb</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── UI VIGNETTE 3: PURE WHITE ADAPTIVE INTERVIEW ARENA PRIMITIVE ── */
function VignetteInterviewArena() {
  return (
    <div className="w-full bg-[#FFFFFF] text-[#28252D] rounded-xl p-4 sm:p-5 border border-[#E6E1EC] shadow-xs relative overflow-hidden font-sans">
      {/* Subtle Ambient Blush */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-[#FFF8E6] rounded-full blur-2xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Mic size={13} className="text-[#A9812F]" />
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#4B5563] font-medium">
            Staff Systems Arena
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-[10px] font-mono text-[#287A55] font-bold">LIVE FEED</span>
        </div>
      </div>

      <div className="space-y-2.5">
        {/* AI Principal Interviewer Dialogue Bubble */}
        <div className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono text-[#A9812F] font-bold">AI PRINCIPAL</span>
            <span className="text-[9px] text-[#7E778B]">00:42</span>
          </div>
          <p className="text-[11px] text-[#28252D] m-0 leading-relaxed font-normal">
            “Walk me through how you handle split-brain in this multi-region Raft consensus cluster?”
          </p>
        </div>

        {/* Audio Waveform simulation (Pure White Container with Burgundy Bars) */}
        <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between px-3 h-10 overflow-hidden shadow-xs">
          <div className="flex items-center gap-1">
            <Volume2 size={13} className="text-[#28252D] mr-1 shrink-0" />
            <span className="text-[10px] font-mono text-[#4B5563] font-medium">Candidate Voice</span>
          </div>
          <div className="flex items-center gap-1 h-6">
            {[6, 12, 18, 9, 20, 14, 22, 16, 10, 18, 8, 14].map((h, i) => (
              <motion.div
                key={i}
                animate={{ scaleY: [0.3, 1, 0.3] }}
                transition={{
                  duration: 0.8 + (i % 3) * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-1 bg-[#5F4A8B] rounded-full origin-bottom"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
        </div>

        {/* Real-time evaluation pill */}
        <div className="flex items-center justify-between text-[10px] font-mono px-2.5 py-1.5 rounded bg-[#F4F7FC] border border-[#E6ECF7] text-[#28252D]">
          <span>EVALUATION SCORE:</span>
          <span className="font-bold">96% ARCHITECTURAL DEPTH</span>
        </div>
      </div>
    </div>
  );
}

export function HowItWorks8({
  badgeText = "System Architecture · 3-Step Execution Methodology",
  headingPrefix = "From Resume Upload to",
  headingHighlight = "Target Executive Offer",
  subheading = "A precision-engineered pipeline that audits formatting compliance, injects verifiable achievement metrics, and simulates high-stakes technical interviews.",
  steps = DEFAULT_STEPS,
  primaryCtaText = "Audit Your Resume Free",
  primaryCtaHref = "/resume-ai",
  secondaryCtaText = "Explore Interview Arenas",
  secondaryCtaHref = "/interview",
}: HowItWorks8Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-80px" });

  const vignettes = [
    <VignetteAtsAudit key="vignette-1" />,
    <VignetteStarDiff key="vignette-2" />,
    <VignetteInterviewArena key="vignette-3" />,
  ];

  return (
    <section
      ref={containerRef}
      className="w-full py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] text-[#28252D] relative overflow-hidden overflow-x-clip"
    >
      {/* ── Soft Ambient Blush in Background (Pure White Tone) ── */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] max-w-full h-[400px] bg-gradient-to-tr from-[#5F4A8B]/[0.02] via-[#F4F7FC]/60 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] w-full mx-auto relative z-10">
        {/* ── Section Header ── */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F7FC] border border-[#E6ECF7] text-[#28252D] text-xs font-mono uppercase tracking-wider mb-4 shadow-xs"
          >
            <Zap size={13} className="shrink-0 text-[#28252D]" />
            <span>{badgeText}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#28252D] leading-[1.12]"
          >
            {headingPrefix}{" "}
            <span className="text-[#28252D]">
              {headingHighlight}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed"
          >
            {subheading}
          </motion.p>
        </div>

        {/* ── Horizontal Three-Step Flow with Drawing Connector Line ── */}
        <div className="relative w-full overflow-visible">
          {/* ════ SVG DRAWING CONNECTOR LINE (Desktop only, Pure White styling) ════ */}
          <div className="hidden md:block absolute top-[52px] left-[16%] right-[16%] h-[16px] pointer-events-none z-0 overflow-hidden">
            <svg
              className="w-full h-4 overflow-hidden"
              viewBox="0 0 1000 16"
              fill="none"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="connectorGradientPure" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#000000" />
                  <stop offset="50%" stopColor="#000000" />
                  <stop offset="100%" stopColor="#000000" />
                </linearGradient>
              </defs>

              {/* Background Hairline Track */}
              <path
                d="M 5 8 L 995 8"
                stroke="#E5E7EB"
                strokeWidth="2"
                strokeDasharray="4 6"
              />

              {/* Animated Drawing Foreground Connector Line */}
              <motion.path
                d="M 5 8 L 995 8"
                stroke="url(#connectorGradientPure)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              />
            </svg>

            {/* Traveling Light Pulse Particle */}
            <motion.div
              initial={{ left: "2%" }}
              animate={isInView ? { left: ["2%", "98%"] } : {}}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.6,
              }}
              className="absolute top-[3px] -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#5F4A8B] shadow-[0_0_8px_rgba(30, 38, 77,0.4)] border border-white"
            />
          </div>

          {/* ════ THREE PURE WHITE STEP CARDS ════ */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 relative z-10 w-full">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + index * 0.15 }}
                className="flex flex-col bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 sm:p-7 shadow-[0_2px_16px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_28px_rgba(30, 38, 77,0.06)] hover:border-[#E6ECF7] transition-all duration-300 group overflow-hidden"
              >
                {/* ── Step Header with Number Node ── */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    {/* Step Node */}
                    <div className="relative">
                      <div className="w-12 h-12 rounded-xl bg-[#F4F7FC] border border-[#E6ECF7] text-[#28252D] flex items-center justify-center font-mono font-bold text-sm shadow-xs">
                        {step.number}
                      </div>
                      <span className="absolute -inset-1 rounded-xl bg-[#5F4A8B]/5 -z-10" />
                    </div>

                    <div>
                      <span className="text-[10px] font-mono font-bold tracking-widest text-[#28252D] block">
                        {step.stepLabel}
                      </span>
                      <span className="text-[11px] text-[#7E778B]">
                        {step.subtitle}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F4F7FC] text-[#28252D] border border-[#E6ECF7] font-semibold">
                    {step.badge}
                  </span>
                </div>

                {/* ── Step Title & Description ── */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-[#28252D] tracking-tight mb-2 group-hover:text-[#5F4A8B] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* ── UI-PRIMITIVE VIGNETTE (Pure White Style) ── */}
                <div className="mt-auto pt-2">
                  <div className="w-full">
                    {vignettes[index]}
                  </div>

                  {/* Metrics Footer Strip */}
                  <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-[#F3F4F6]">
                    {step.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="text-left">
                        <span className="text-[10px] font-mono text-[#7E778B] block">
                          {m.label}
                        </span>
                        <span className="text-xs font-bold text-[#28252D]">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Bottom Call to Action ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="mt-14 sm:mt-16 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href={primaryCtaHref}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-medium text-sm tracking-tight transition-colors duration-200 shadow-md flex items-center justify-center gap-2 no-underline"
          >
            <span>{primaryCtaText}</span>
            <ArrowRight size={15} />
          </Link>

          <Link
            href={secondaryCtaHref}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#FFFFFF] hover:bg-[#F9FAFB] text-[#28252D] font-medium text-sm tracking-tight transition-colors flex items-center justify-center gap-2 no-underline border border-[#E6E1EC] shadow-xs"
          >
            <span>{secondaryCtaText}</span>
            <ChevronRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default HowItWorks8;
