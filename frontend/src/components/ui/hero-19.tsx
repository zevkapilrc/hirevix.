"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Check, Star, Zap, Cpu, Award } from "lucide-react";
import { HeroPatternOverlay } from "./HeroPatternOverlay";

export interface Hero19Props {
  badgeText?: string;
  headlinePrefix?: string;
  headlineEmphasis?: string;
  headlineSuffix?: string;
  subheadline?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

export default function Hero19({
  badgeText = "Hirevix. AI v3.2 · Enterprise Candidate Intelligence",
  headlinePrefix = "The AI Operating System for",
  headlineEmphasis = "Your Career Velocity",
  headlineSuffix = "and Interview Success",
  subheadline = "Hirevix. AI powered 10-category ATS parser audit, STAR bullet rewrites, and 1-click tailored executive resume templates.",
  primaryCtaText = "Analyze Resume Free →",
  primaryCtaHref = "/resume-ai",
  secondaryCtaText = "Explore Templates",
  secondaryCtaHref = "/templates",
}: Hero19Props) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: "var(--bg)" }}>
      {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} />

      {/* Background Burgundy Ambient Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: "radial-gradient(circle at 50% 20%, rgba(16, 40, 68,0.25), transparent 70%)",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* ── LEFT COLUMN: EDITORIAL SERIF HEADLINE & CTAS ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start gap-6"
        >
          {/* Badge */}
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#5F4A8B] bg-[#5F4A8B]/15 border border-[#5F4A8B]/30 px-3.5 py-1.5 rounded-full inline-flex items-center gap-2 shadow-glow">
            <Sparkles size={12} /> {badgeText}
          </span>

          {/* Headline */}
          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.08] text-white">
            {headlinePrefix}{" "}
            <span className="font-serif italic text-gradient font-normal block sm:inline">
              {headlineEmphasis}
            </span>{" "}
            {headlineSuffix}
          </h1>

          {/* Subheadline */}
          <p className="text-sm sm:text-base text-[#7E778B] max-w-2xl leading-relaxed">
            {subheadline}
          </p>

          {/* CTAs Bar */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={primaryCtaHref}
              className="py-3.5 px-7 rounded-2xl text-xs font-bold text-white transition-all no-underline shadow-glow flex items-center gap-2 cursor-pointer"
              style={{ background: "linear-gradient(135deg, #5F4A8B 0%, #8F193C 100%)" }}
            >
              <span>{primaryCtaText}</span>
            </Link>

            <Link
              href={secondaryCtaHref}
              className="py-3.5 px-6 rounded-2xl text-xs font-bold text-zinc-300 border border-[#27272A] hover:text-white hover:border-zinc-500 transition-all no-underline"
              style={{ background: "var(--bg-surface)" }}
            >
              {secondaryCtaText}
            </Link>
          </div>

          {/* Social Proof Strip */}
          <div className="flex items-center gap-6 pt-4 border-t border-[#27272A] w-full max-w-lg">
            <div className="flex items-center gap-1 text-amber-400 text-xs">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
              <span className="text-white font-bold font-mono ml-1">4.9/5</span>
            </div>
            <span className="text-[#7E778B]">•</span>
            <div className="text-xs text-[#7E778B] font-mono">
              <strong className="text-white font-bold">180,000+</strong> Resumes Evaluated
            </div>
          </div>
        </motion.div>

        {/* ── RIGHT COLUMN: STAGGERED PARALLAX AUDIT PANEL ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5 relative"
        >
          {/* Main Card Container */}
          <div
            className="p-6 sm:p-8 rounded-3xl border border-[#27272A] shadow-2xl flex flex-col gap-6 relative overflow-hidden"
            style={{ background: "var(--bg-surface)" }}
          >
            <div className="flex items-center justify-between border-b border-[#27272A] pb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} style={{ color: "#5F4A8B" }} />
                <span className="text-xs font-bold text-white">Live Candidate Audit Dispatch</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                PASSED 94%
              </span>
            </div>

            {/* Score Ring Preview */}
            <div className="flex items-center gap-6 p-4 rounded-2xl border border-[#27272A]" style={{ background: "var(--bg)" }}>
              <div className="w-20 h-20 rounded-full border-4 border-[#5F4A8B] border-t-[#5F4A8B] flex items-center justify-center shrink-0 shadow-glow">
                <span className="text-xl font-black font-mono text-white">94%</span>
              </div>
              <div>
                <div className="text-xs font-bold text-white">ATS Compliance Verified</div>
                <div className="text-[11px] text-[#7E778B] mt-1">Rule-based + Executive Recruiter Engine aligned.</div>
              </div>
            </div>

            {/* Staggered Metrics */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl border border-[#27272A]" style={{ background: "var(--bg)" }}>
                <div className="text-[10px] font-mono uppercase text-[#7E778B]">Recruiter Verdict</div>
                <div className="font-bold text-emerald-400 mt-0.5">WOULD INTERVIEW</div>
              </div>

              <div className="p-3 rounded-xl border border-[#27272A]" style={{ background: "var(--bg)" }}>
                <div className="text-[10px] font-mono uppercase text-[#7E778B]">Predicted Salary</div>
                <div className="font-bold text-white font-mono mt-0.5">$140,000 / yr</div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
