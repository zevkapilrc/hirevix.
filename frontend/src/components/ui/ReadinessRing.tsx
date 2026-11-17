"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface ReadinessRingProps {
  score: number;
  maxScore?: number;
  label?: string;
  sublabel?: string;
  size?: "sm" | "md" | "lg" | "xl" | number;
  strokeWidth?: number;
  strokeColor?: string;
  trackColor?: string;
  showDelta?: boolean;
  delta?: number;
  animate?: boolean;
  className?: string;
  module?: "resume" | "career" | "jobs" | "interview" | "learning" | "skillgap" | "default";
}

const MODULE_COLORS: Record<string, string> = {
  default: "#120D2B",   // Deep Navy Primary
  resume: "#120D2B",    // Deep Navy
  career: "#7C5CFF",    // Indigo
  jobs: "#10B981",      // Emerald
  interview: "#FF8A3D", // Amber
  learning: "#2F5BFF",  // Medium Blue
  skillgap: "#E0508F",  // Crimson
};

const SIZE_CONFIG = {
  sm: { dimension: 68, strokeWidth: 5, radius: 26, fontSize: "text-lg", labelSize: "text-[11px]" },
  md: { dimension: 96, strokeWidth: 7, radius: 38, fontSize: "text-2xl", labelSize: "text-xs" },
  lg: { dimension: 136, strokeWidth: 9, radius: 54, fontSize: "text-4xl", labelSize: "text-xs" },
  xl: { dimension: 180, strokeWidth: 12, radius: 72, fontSize: "text-5xl", labelSize: "text-sm" },
};

/**
 * Hirevix Signature ReadinessRing
 * 270-degree arc ring with display font numeral and Deep Navy stroke.
 */
export function ReadinessRing({
  score,
  maxScore = 100,
  label,
  sublabel,
  size = "md",
  strokeWidth: customStrokeWidth,
  strokeColor,
  trackColor = "rgba(7, 21, 64, 0.08)",
  showDelta = false,
  delta,
  animate = true,
  className = "",
  module = "default",
}: ReadinessRingProps) {
  const shouldReduceMotion = useReducedMotion();
  const [currentScore, setCurrentScore] = useState(animate && !shouldReduceMotion ? 0 : score);

  const isNumeric = typeof size === "number";
  const presetConfig = !isNumeric ? SIZE_CONFIG[size] : null;
  const dimension = isNumeric ? size : presetConfig!.dimension;
  const strokeWidth = customStrokeWidth || (isNumeric ? Math.max(3, Math.round(size * 0.08)) : presetConfig!.strokeWidth);
  const radius = (dimension - strokeWidth * 2) / 2;
  const fontSize = isNumeric ? (size < 70 ? "text-sm" : size < 110 ? "text-xl" : "text-3xl") : presetConfig!.fontSize;
  const labelSize = isNumeric ? "text-[10px]" : presetConfig!.labelSize;
  const center = dimension / 2;

  // 270 degree arc circumference
  // Full circle circumference = 2 * PI * radius
  // 270 deg = 0.75 * circumference
  const fullCircumference = 2 * Math.PI * radius;
  const arcLength = fullCircumference * 0.75;
  const gapLength = fullCircumference * 0.25;

  const boundedScore = Math.max(0, Math.min(score, maxScore));
  const progressRatio = boundedScore / maxScore;
  const strokeDashoffset = arcLength * (1 - progressRatio);

  const resolvedStroke = strokeColor || MODULE_COLORS[module] || MODULE_COLORS.default;

  // Count up animation
  useEffect(() => {
    if (shouldReduceMotion || !animate) {
      setCurrentScore(score);
      return;
    }

    let start = 0;
    const duration = 1000;
    const startTime = performance.now();

    const frame = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrentScore(Math.round(eased * boundedScore));
      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };

    const animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, [score, boundedScore, animate, shouldReduceMotion]);

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <div className="relative inline-flex items-center justify-center" style={{ width: dimension, height: dimension }}>
        <svg
          width={dimension}
          height={dimension}
          viewBox={`0 0 ${dimension} ${dimension}`}
          className="transform -rotate-[135deg]"
          aria-hidden="true"
        >
          {/* Background Track (270° arc) */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${gapLength}`}
          />

          {/* Active Animated Score Stroke */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={resolvedStroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${gapLength}`}
            initial={shouldReduceMotion ? false : { strokeDashoffset: arcLength }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
          />
        </svg>

        {/* Center Numeral in Display Font */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span
            className={`font-display font-extrabold text-[#0B1535] leading-none tabular-nums tracking-tight ${fontSize}`}
          >
            {currentScore}
          </span>
          {size === "xl" && (
            <span className="text-[11px] text-[#4A5578] font-sans font-medium mt-0.5">
              out of {maxScore}
            </span>
          )}
        </div>
      </div>

      {/* Label and Sublabel beneath */}
      {label && (
        <span
          className={`font-sans font-bold text-[#0B1535] text-center mt-2 ${labelSize}`}
        >
          {label}
        </span>
      )}

      {sublabel && (
        <span className="text-[11px] text-[#4A5578] font-sans text-center mt-0.5">
          {sublabel}
        </span>
      )}

      {showDelta && delta !== undefined && (
        <span
          className={`inline-flex items-center gap-0.5 text-[11px] font-mono mt-1 font-semibold tabular-nums ${
            delta >= 0 ? "text-[#10B981]" : "text-[#E0508F]"
          }`}
        >
          {delta >= 0 ? `+${delta}` : delta} vs last
        </span>
      )}
    </div>
  );
}

export default ReadinessRing;
