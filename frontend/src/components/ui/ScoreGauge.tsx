"use client";

import React, { useEffect, useState } from "react";
import { getScoreColor } from "@/src/styles/tokens";

export interface ScoreGaugeProps {
  score: number;
  maxScore?: number;
  label?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showBenchmark?: boolean;
  benchmarkLabel?: string;
  variant?: "semi" | "ring";
  className?: string;
}

/**
 * HYREVIX ScoreGauge Component
 * - Semi-circle or full circular SVG gauge
 * - Fraunces serif display score number inside
 * - Geist Mono label
 * - Calibrated score scale:
 *     0–39: Danger (#DC2626)
 *     40–59: Amber (#F59E0B)
 *     60–79: Teal (#0D9488)
 *     80–100: Emerald (#10B981)
 * - Strict rule: Burgundy is NEVER used for score color!
 */
export const ScoreGauge: React.FC<ScoreGaugeProps> = ({
  score,
  maxScore = 100,
  label = "ATS SCORE",
  size = "md",
  showBenchmark = true,
  benchmarkLabel,
  variant = "semi",
  className = "",
}) => {
  const normalized = Math.min(Math.max(Math.round(score), 0), maxScore);
  const percentage = (normalized / maxScore) * 100;
  const scoreInfo = getScoreColor(normalized);

  // Animated score number
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = normalized;
    const duration = 800;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayScore(end);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [normalized]);

  // Size specifications
  const dim = {
    sm: { width: 100, height: variant === "semi" ? 64 : 100, stroke: 7, text: "text-2xl", label: "text-[10px]" },
    md: { width: 140, height: variant === "semi" ? 88 : 140, stroke: 9, text: "text-3xl", label: "text-[11px]" },
    lg: { width: 180, height: variant === "semi" ? 112 : 180, stroke: 11, text: "text-4xl", label: "text-xs" },
    xl: { width: 220, height: variant === "semi" ? 136 : 220, stroke: 13, text: "text-5xl", label: "text-[13px]" },
  }[size];

  if (variant === "semi") {
    const radius = 50;
    const circumference = Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        <div className="relative flex items-center justify-center" style={{ width: dim.width, height: dim.height }}>
          <svg
            viewBox="0 0 120 70"
            className="w-full h-full overflow-visible"
          >
            {/* Background Track */}
            <path
              d="M 10 65 A 50 50 0 0 1 110 65"
              fill="none"
              stroke="currentColor"
              className="text-black/8 dark:text-white/10"
              strokeWidth={dim.stroke}
              strokeLinecap="round"
            />
            {/* Value Arc */}
            <path
              d="M 10 65 A 50 50 0 0 1 110 65"
              fill="none"
              stroke={scoreInfo.hex}
              strokeWidth={dim.stroke}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.25, 0.1, 0.25, 1), stroke 0.3s ease" }}
            />
          </svg>

          {/* Number & Unit */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end">
            <span
              className={`font-display font-extrabold tracking-tight text-[var(--text)] leading-none tabular-nums ${dim.text}`}
            >
              {displayScore}
            </span>
            <span className="font-mono text-[10px] text-[var(--text-3)] uppercase tracking-wider mt-0.5">
              / {maxScore}
            </span>
          </div>
        </div>

        {/* Label & Benchmark Badge */}
        {label && (
          <span className={`font-mono uppercase tracking-wider text-[var(--text-2)] font-medium mt-1.5 ${dim.label}`}>
            {label}
          </span>
        )}
        {showBenchmark && (
          <span
            className={`inline-flex items-center px-2 py-0.5 mt-1 rounded-full text-[11px] font-mono font-medium border ${scoreInfo.bgClass} ${scoreInfo.textClass} ${scoreInfo.borderClass}`}
          >
            {benchmarkLabel || scoreInfo.label}
          </span>
        )}
      </div>
    );
  }

  // Full Ring Variant
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <div className="relative flex items-center justify-center" style={{ width: dim.width, height: dim.height }}>
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            className="text-black/8 dark:text-white/10"
            strokeWidth={dim.stroke}
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={scoreInfo.hex}
            strokeWidth={dim.stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.25, 0.1, 0.25, 1), stroke 0.3s ease" }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-display font-extrabold tracking-tight text-[var(--text)] leading-none tabular-nums ${dim.text}`}>
            {displayScore}
          </span>
          <span className="font-mono text-[10px] text-[var(--text-3)] uppercase tracking-wider mt-0.5">
            / {maxScore}
          </span>
        </div>
      </div>

      {label && (
        <span className={`font-mono uppercase tracking-wider text-[var(--text-2)] font-medium mt-1.5 ${dim.label}`}>
          {label}
        </span>
      )}
      {showBenchmark && (
        <span
          className={`inline-flex items-center px-2 py-0.5 mt-1 rounded-full text-[11px] font-mono font-medium border ${scoreInfo.bgClass} ${scoreInfo.textClass} ${scoreInfo.borderClass}`}
        >
          {benchmarkLabel || scoreInfo.label}
        </span>
      )}
    </div>
  );
};

export default ScoreGauge;
