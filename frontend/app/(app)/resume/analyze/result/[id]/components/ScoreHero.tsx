"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  ArrowRight,
  Clock,
  AlertTriangle,
  Target,
  ShieldCheck,
  Info,
  Sparkles,
} from "lucide-react";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

interface ScoreHeroProps {
  score: number;
  verdict: "Strong Match" | "Potential Match" | "Needs Improvement" | "Low Relevance";
  percentile: number;
  delta: number;
  nextBestAction: {
    title: string;
    estimatedPoints: number;
    category: string;
  };
  quickStats: {
    keywordsMatched: number;
    keywordsTotal: number;
    issuesFound: number;
    estTimeToFix: number;
  };
  confidenceLevel: "High" | "Medium" | "Low";
  jdProvided: boolean;
}

const VERDICT_CONFIG = {
  "Strong Match": {
    color: "text-[#287A55]",
    bg: "bg-[#ECF5F0]",
    border: "border-[#CBE3D6]",
    ring: "#10B981",
  },
  "Potential Match": {
    color: "text-[#287A55]",
    bg: "bg-[#ECF5F0]",
    border: "border-[#CBE3D6]",
    ring: "#0D9488",
  },
  "Needs Improvement": {
    color: "text-[#5F4A8B]",
    bg: "bg-[#FEF8D4]",
    border: "border-[#E6E1EC]/35",
    ring: "#F59E0B",
  },
  "Low Relevance": {
    color: "text-[#B74747]",
    bg: "bg-[#FDF0F0]",
    border: "border-[#F2D2D2]/50",
    ring: "#DC2626",
  },
};

function getScoreColor(score: number): string {
  if (score >= 80) return "#10B981";
  if (score >= 60) return "#0D9488";
  if (score >= 40) return "#F59E0B";
  return "#DC2626";
}

export function ScoreHero({
  score,
  verdict,
  percentile,
  delta,
  nextBestAction,
  quickStats,
  confidenceLevel,
  jdProvided,
}: ScoreHeroProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const config = VERDICT_CONFIG[verdict] || VERDICT_CONFIG["Needs Improvement"];
  const scoreColor = getScoreColor(score);

  // Animate score count-up
  useEffect(() => {
    const duration = 1400;
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += score / steps;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [score]);

  const size = 200;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <section className="pt-8 pb-6 relative isolate bg-[#FFFFFF] border-b border-[#E6E1EC] overflow-hidden" aria-label="Resume Score Overview">
      {/* Home Page Hero Backdrop (Aurora + Grid + Vectors + Trellis Pattern Overlay) */}
      <HomeHeroBackdrop />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Score Ring (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
            <div className="relative">
              <svg
                width={size}
                height={size}
                className="transform -rotate-90"
                role="img"
                aria-label={`Resume score: ${score} out of 100`}
              >
                {/* Background track */}
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke="#E6E1EC"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                />
                {/* Animated score ring */}
                <motion.circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke={scoreColor}
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                />
              </svg>

              {/* Center content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center" aria-live="polite">
                <motion.span
                  className="text-5xl sm:text-6xl font-black tracking-tight font-display tabular-nums"
                  style={{ color: scoreColor }}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  {animatedScore}
                </motion.span>
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#758196] mt-0.5 font-mono">
                  / 100
                </span>
              </div>
            </div>

            {/* Verdict badge */}
            <motion.div
              className={`mt-4 px-4 py-1.5 rounded-full text-xs font-bold ${config.color} ${config.bg} ${config.border} border shadow-2xs font-sans`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              {verdict}
            </motion.div>

            {/* Percentile */}
            <motion.p
              className="mt-2 text-xs text-[#536174] text-center leading-relaxed font-sans"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Better than <strong className="text-[#28252D] font-bold tabular-nums">{percentile}%</strong> of resumes for this role
            </motion.p>

            {/* Delta chip */}
            {delta !== 0 && (
              <motion.span
                className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECF5F0] text-[#287A55] text-[11px] font-bold border border-[#CBE3D6] shadow-2xs font-mono tabular-nums"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                +{delta} since last version
              </motion.span>
            )}
          </div>

          {/* Right: Action card + Quick stats (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* Next Best Action card */}
            <motion.div
              className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] border-l-4 border-l-[#5F4A8B] shadow-xs"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5 border border-[#E6E1EC]">
                  <Target size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-[#5F4A8B] font-mono">
                      Priority Remediation Action
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#287A55] text-[11px] font-bold border border-[#CBE3D6] font-mono tabular-nums">
                      +{nextBestAction.estimatedPoints} pts potential gain
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#28252D] font-display m-0 tracking-tight">
                    {nextBestAction.title}
                  </h3>
                </div>
                <Link href="/resume/builder" className="no-underline shrink-0">
                  <button
                    type="button"
                    className="px-4 py-2.5 rounded-lg bg-[#5F4A8B] hover:bg-[#392A59] active:bg-[#392A59] text-white text-xs font-bold font-sans transition-all cursor-pointer flex items-center gap-1.5 border-0 shadow-xs hover:shadow-md"
                  >
                    <span>Apply fix</span>
                    <ArrowRight size={14} />
                  </button>
                </Link>
              </div>
            </motion.div>

            {/* Quick stats grid */}
            <motion.div
              className="grid grid-cols-3 gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
                <div className="flex items-center gap-2 mb-1.5">
                  <Target size={14} className="text-[#5F4A8B]" />
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#758196] font-mono">
                    Keywords
                  </span>
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#28252D] tracking-tight font-display tabular-nums">
                  {quickStats.keywordsMatched}
                  <span className="text-[#758196] font-semibold text-base font-sans">/{quickStats.keywordsTotal}</span>
                </div>
                <span className="text-[11px] text-[#536174] font-sans">matched against JD</span>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
                <div className="flex items-center gap-2 mb-1.5">
                  <AlertTriangle size={14} className="text-[#9A6700]" />
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#758196] font-mono">
                    Issues
                  </span>
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#28252D] tracking-tight font-display tabular-nums">
                  {quickStats.issuesFound}
                </div>
                <span className="text-[11px] text-[#536174] font-sans">remediation points</span>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
                <div className="flex items-center gap-2 mb-1.5">
                  <Clock size={14} className="text-[#18794E]" />
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#758196] font-mono">
                    Est. Fix Time
                  </span>
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#28252D] tracking-tight font-display tabular-nums">
                  {quickStats.estTimeToFix}
                  <span className="text-sm font-semibold text-[#758196] font-sans"> min</span>
                </div>
                <span className="text-[11px] text-[#536174] font-sans">to reach 90+ score</span>
              </div>
            </motion.div>

            {/* Confidence note */}
            <motion.div
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] text-xs text-[#536174] font-sans"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <ShieldCheck size={15} className="text-[#18794E] shrink-0" />
              <span>
                Analysis confidence: <strong className="text-[#28252D] font-bold">{confidenceLevel}</strong>
                {jdProvided ? " (Target JD verified)" : " (Market benchmark calibrated)"}
              </span>
              <button
                type="button"
                className="ml-auto text-[#758196] hover:text-[#28252D] cursor-pointer bg-transparent border-0"
                title="How is this calculated?"
              >
                <Info size={14} />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
