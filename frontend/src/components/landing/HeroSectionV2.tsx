"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Upload,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Award,
  Compass,
} from "lucide-react";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

const HERO_STATS = [
  { value: "42,000+", label: "Resumes Analyzed", icon: Award },
  { value: "99.4%", label: "ATS Pass Rate", icon: ShieldCheck },
  { value: "3.4×", label: "Callback Increase", icon: TrendingUp },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function HeroSectionV2() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      {/* ── Dark Gradient Background ── */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0B0F] via-[#1A0A10] to-[#0B0B0F]" />

      {/* ── Animated Gradient Orbs ── */}
      <div className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-[#6941F5]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#A52E42]/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-[30%] left-[40%] w-[300px] h-[300px] rounded-full bg-[#6941F5]/8 blur-[80px] pointer-events-none" />

      {/* Calibrated 18% Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} variant="dark" />

      {/* ── Subtle Grid Pattern ── */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 w-full py-24 sm:py-32">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.1] backdrop-blur-sm"
          >
            <Sparkles size={13} className="text-[#E2A2AC]" />
            <span className="text-[11px] font-medium text-[#E2A2AC] tracking-wide uppercase">
              AI Career Operating System
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-serif text-[42px] sm:text-[56px] lg:text-[72px] font-normal leading-[1.08] tracking-tight text-white max-w-4xl"
          >
            The career platform for{" "}
            <span className="italic text-[#E2A2AC]">serious</span>{" "}
            professionals.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-base sm:text-lg text-white/50 max-w-2xl font-normal leading-relaxed"
          >
            Resume intelligence, interview simulation, career trajectory mapping, and job matching - all powered by one AI engine. Free to start. No credit card needed.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <Link
              href="/resume-ai"
              className="group px-7 py-3.5 rounded-lg bg-[#6941F5] hover:bg-[#1B1535] text-white text-sm font-semibold transition-all duration-300 inline-flex items-center gap-2.5 no-underline shadow-lg shadow-[#6941F5]/10/25 hover:shadow-xl hover:shadow-[#6941F5]/10/30 hover:-translate-y-0.5"
            >
              <Upload size={16} />
              <span>Analyze Your Resume Free</span>
              <ArrowRight size={14} className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </Link>

            <Link
              href="/career-path"
              className="px-7 py-3.5 rounded-lg border border-white/20 text-white/80 hover:text-white hover:border-white/40 hover:bg-white/[0.04] text-sm font-medium transition-all duration-300 inline-flex items-center gap-2.5 no-underline"
            >
              <Compass size={16} className="opacity-60" />
              <span>Explore Career Radar</span>
            </Link>
          </motion.div>

          {/* Stat Badges */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-6"
          >
            {HERO_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              const floatClass = idx === 0 ? "animate-float" : idx === 1 ? "animate-float-delayed" : "animate-float-slow";
              return (
                <div
                  key={idx}
                  className={`${floatClass} flex items-center gap-3 px-5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm`}
                >
                  <div className="w-9 h-9 rounded-lg bg-[#6941F5]/30 flex items-center justify-center">
                    <Icon size={16} className="text-[#E2A2AC]" />
                  </div>
                  <div>
                    <div className="font-serif text-xl font-semibold text-white tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-[11px] text-white/40 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* ── Bottom Gradient Fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
