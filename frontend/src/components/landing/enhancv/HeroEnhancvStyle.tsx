"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Target,
  FileCheck2,
  Compass,
  Mic,
  Sliders,
  CheckCircle2,
} from "lucide-react";
import TextReveal from "./effects/TextReveal";
import CountUp from "./effects/CountUp";
import MagneticButton from "./effects/MagneticButton";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

const FLOATING_CHIPS = [
  {
    id: "ats-score",
    label: "ATS Score: 94/100",
    icon: ShieldCheck,
    href: "#ats-section",
    style: "top-[10%] -left-[6%] sm:-left-[4%]",
    driftDuration: 6.2,
    driftDelay: 0,
  },
  {
    id: "career-radar",
    label: "Career Radar: 91%",
    icon: Compass,
    href: "#whole-job-search",
    style: "top-[28%] -right-[8%] sm:-right-[6%]",
    driftDuration: 7.1,
    driftDelay: 1.2,
  },
  {
    id: "skill-gap",
    label: "Skill Gap: 2 Missing",
    icon: Target,
    href: "#deep-dives",
    style: "bottom-[32%] -left-[8%] sm:-left-[5%]",
    driftDuration: 6.8,
    driftDelay: 2.1,
  },
  {
    id: "interview-prep",
    label: "STAR Defense: 92/100",
    icon: Mic,
    href: "#whole-job-search",
    style: "bottom-[16%] -right-[6%] sm:-right-[4%]",
    driftDuration: 7.5,
    driftDelay: 0.8,
  },
  {
    id: "pipeline-verified",
    label: "8-Stage Verified",
    icon: FileCheck2,
    href: "#ai-assistant",
    style: "top-[78%] left-[24%]",
    driftDuration: 6.5,
    driftDelay: 1.5,
  },
];

export function HeroEnhancvStyle() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse Parallax Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const layer1X = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const layer1Y = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const layer2X = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const layer2Y = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const layer3X = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const layer3Y = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[92vh] pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--wine-900)_0%,_var(--wine-950)_60%,_var(--dark-base)_100%)] text-white select-none"
    >
      {/* Calibrated 18% Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} variant="dark" />

      {/* 3% Subtle SVG Grain Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.035] mix-blend-overlay z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Blurred GPU-accelerated backdrop blobs (wine, rose, plum) */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full bg-[var(--wine-600)]/30 blur-[100px] pointer-events-none animate-pulse will-change-transform"
        style={{ animationDuration: "18s" }}
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-20 w-[420px] h-[420px] rounded-full bg-[var(--accent-rose)]/20 blur-[110px] pointer-events-none animate-pulse will-change-transform"
        style={{ animationDuration: "22s", animationDelay: "3s" }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/10 w-[380px] h-[380px] rounded-full bg-[var(--accent-plum)]/30 blur-[90px] pointer-events-none will-change-transform"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 z-20">
        
        {/* Top Eyebrow Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-mono text-[var(--wine-100)] tracking-wide shadow-soft">
            <span className="w-2 h-2 rounded-full bg-[var(--wine-400)] animate-ping" />
            <span>28-Point Deterministic ATS Calibration</span>
          </div>
        </div>

        {/* Hero Title with Word-by-Word Blur Reveal */}
        <div className="max-w-4xl mx-auto text-center mb-6">
          <TextReveal
            text="Your AI Career Operating System."
            as="h1"
            staggerMs={65}
            className="text-4xl sm:text-6xl lg:text-[72px] font-semibold text-white tracking-[-0.035em] leading-[1.06] m-0"
          />
        </div>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-center text-base sm:text-lg text-[var(--wine-100)]/85 leading-relaxed font-normal mb-10">
          Audit your resume against enterprise ATS algorithms, close verified skill gaps, and practice STAR technical defense — all in one connected workspace.
        </p>

        {/* Two High-Conversion CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 sm:mb-20">
          <MagneticButton maxPull={8}>
            <Link
              href="/resume-ai"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-[var(--wine-50)] text-[var(--wine-800)] text-sm font-semibold shadow-soft hover:shadow-hover transition-all duration-200 no-underline min-h-[46px] group"
            >
              <span>Analyze my resume</span>
              <ArrowRight size={15} strokeWidth={1.5} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </MagneticButton>

          <MagneticButton maxPull={8}>
            <Link
              href="/resume/builder"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-transparent hover:bg-white/10 border border-white/25 hover:border-white/40 text-white text-sm font-medium transition-all duration-200 no-underline min-h-[46px]"
            >
              <span>Build a resume</span>
            </Link>
          </MagneticButton>
        </div>

        {/* Layered 3D-Tilted Product Mockups Stage */}
        <div className="relative max-w-4xl mx-auto min-h-[380px] sm:min-h-[440px] flex items-center justify-center">
          
          {/* 5 Independent Orbiting Feature Chips */}
          {FLOATING_CHIPS.map((chip) => {
            const Icon = chip.icon;
            return (
              <motion.a
                key={chip.id}
                href={chip.href}
                animate={{
                  y: [-8, 8, -8],
                }}
                transition={{
                  duration: chip.driftDuration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: chip.driftDelay,
                }}
                className={`absolute ${chip.style} z-30 hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--wine-950)]/80 backdrop-blur-md border border-[var(--wine-500)]/40 text-xs font-mono font-medium text-white shadow-soft hover:border-[var(--wine-400)] hover:shadow-[0_0_24px_rgba(178,71,99,0.35)] transition-all no-underline cursor-pointer group`}
              >
                <Icon size={14} strokeWidth={1.5} className="text-[var(--wine-300)] group-hover:scale-110 transition-transform" />
                <span>{chip.label}</span>
              </motion.a>
            );
          })}

          {/* Perspective Container */}
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative w-full max-w-2xl flex items-center justify-center"
          >
            {/* Layer 1: Central Modular Resume Card (Base Layer) */}
            <motion.div
              style={{ x: layer1X, y: layer1Y }}
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="w-full max-w-lg rounded-[24px] bg-[var(--surface)] text-[var(--text-1)] p-6 sm:p-7 border border-[var(--hairline)] shadow-[0_24px_80px_rgba(0,0,0,0.5)] z-10 text-left"
            >
              {/* Document Header */}
              <div className="flex items-start justify-between border-b border-[var(--hairline)] pb-4 mb-4">
                <div>
                  <div className="text-base font-semibold text-[var(--text-1)] tracking-tight">
                    Alexander V. Chen
                  </div>
                  <div className="text-xs text-[var(--wine-700)] font-medium mt-0.5">
                    Senior Distributed Systems Engineer &bull; San Francisco, CA
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] text-[11px] font-mono font-semibold border border-[var(--status-success)]/20">
                  <CheckCircle2 size={13} strokeWidth={1.5} />
                  <span>Workday Calibrated</span>
                </div>
              </div>

              {/* Quantified Work Experience */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-1)]">Lead Backend Engineer &bull; Stripe Infrastructure</span>
                  <span className="font-mono text-[var(--text-3)] text-[11px]">2022 &ndash; Present</span>
                </div>
                <div className="space-y-2 text-xs text-[var(--text-2)] leading-relaxed">
                  <p className="m-0">
                    &bull; Architected idempotent payment reconciliation pipeline across 14 gateways, reducing P99 latency by <strong className="text-[var(--wine-600)] font-semibold">38%</strong> during Black Friday peak.
                  </p>
                  <p className="m-0">
                    &bull; Engineered zero-downtime Kafka partition migration handling 2.4B events/day with 99.999% SLA guarantee.
                  </p>
                </div>
              </div>

              {/* Hard Skills Badges */}
              <div className="mt-4 pt-3 border-t border-[var(--hairline)] flex items-center justify-between flex-wrap gap-2">
                <div className="flex gap-1.5 flex-wrap">
                  {["Go", "Rust", "PostgreSQL", "Kafka", "Docker", "Kubernetes"].map((s) => (
                    <span
                      key={s}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--surface-alt)] text-[var(--text-2)] border border-[var(--hairline)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <span className="text-[11px] font-mono font-semibold text-[var(--wine-600)]">
                  100% OCR Pass
                </span>
              </div>
            </motion.div>

            {/* Layer 2: Floating ATS Score Ring Widget (Top-Right Overlay) */}
            <motion.div
              style={{ x: layer2X, y: layer2Y }}
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -top-6 -right-4 sm:-right-8 rounded-[20px] bg-[var(--wine-950)]/95 backdrop-blur-xl border border-[var(--wine-400)]/40 p-4 shadow-modal z-20 w-44 text-left"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--wine-200)]">ATS Engine</span>
                <span className="w-2 h-2 rounded-full bg-[var(--status-success)]" />
              </div>
              <div className="flex items-baseline gap-1 my-1">
                <span className="text-3xl font-mono font-bold text-white">94</span>
                <span className="text-xs text-[var(--wine-200)] font-mono">/ 100</span>
              </div>
              <div className="text-[10px] text-[var(--wine-100)] leading-tight mt-1">
                Single-column OCR geometry verified across 28 points.
              </div>
            </motion.div>

            {/* Layer 3: Floating Career Radar Mini Card (Bottom-Left Overlay) */}
            <motion.div
              style={{ x: layer3X, y: layer3Y }}
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-4 sm:-left-8 rounded-[20px] bg-[var(--wine-950)]/95 backdrop-blur-xl border border-[var(--wine-400)]/40 p-4 shadow-modal z-20 w-48 text-left"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--wine-200)]">Career Radar</span>
                <Sliders size={13} strokeWidth={1.5} className="text-[var(--wine-300)]" />
              </div>
              <div className="text-sm font-semibold text-white">Staff Engineer</div>
              <div className="text-[11px] text-[var(--status-success)] font-medium mt-0.5">
                91% Requisition Match
              </div>
              <div className="mt-2 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[var(--wine-400)] rounded-full w-[91%]" />
              </div>
            </motion.div>

          </motion.div>
        </div>

        {/* Real Product Facts Trust Strip (Bottom of Hero) */}
        <div className="mt-16 sm:mt-24 pt-8 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-white">
                <CountUp end={28} suffix="-Point" />
              </div>
              <div className="text-xs text-[var(--wine-100)]/80 mt-1 font-medium">
                Deterministic ATS matrix
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-white">
                <CountUp end={8} suffix="-Stage" />
              </div>
              <div className="text-xs text-[var(--wine-100)]/80 mt-1 font-medium">
                Resume ingestion pipeline
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-white">
                <CountUp end={15} prefix="+" suffix=" Verified" />
              </div>
              <div className="text-xs text-[var(--wine-100)]/80 mt-1 font-medium">
                Single-column templates
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-white">
                <CountUp end={100} suffix="% Grounded" />
              </div>
              <div className="text-xs text-[var(--wine-100)]/80 mt-1 font-medium">
                Evidence-first AI (zero-hallucination)
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default HeroEnhancvStyle;
