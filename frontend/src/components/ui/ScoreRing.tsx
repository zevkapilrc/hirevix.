"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ScoreRingProps {
  score: number;
  maxScore?: number;
  size?: "sm" | "md" | "lg" | "xl";
  label?: string;
  sublabel?: string;
  showPercentage?: boolean;
  strokeColor?: string;
  showBandLabel?: boolean;
  className?: string;
}

const SIZE_CONFIGS = {
  sm: { dimension: 64, stroke: 5, radius: 25, textSize: "text-base font-bold", labelSize: "text-[10px]" },
  md: { dimension: 96, stroke: 7, radius: 38, textSize: "text-2xl font-bold", labelSize: "text-xs" },
  lg: { dimension: 136, stroke: 9, radius: 54, textSize: "text-4xl font-extrabold", labelSize: "text-xs" },
  xl: { dimension: 176, stroke: 12, radius: 70, textSize: "text-5xl font-extrabold", labelSize: "text-sm" },
};

/**
 * ═══════════════════════════════════════════════════════════════
 * SCORE RING PRIMITIVE — Section 7 & 10.2
 * SVG stroke-dashoffset animation, tabular numbers,
 * deterministic colour bands: <50 danger, 50-74 amber, 75+ green.
 * ═══════════════════════════════════════════════════════════════
 */
export function getScoreBand(score: number): { label: string; color: string; bg: string; border: string } {
  if (score >= 75) return { label: "Strong Match", color: "#16A34A", bg: "#F0FDF4", border: "#DCFCE7" };
  if (score >= 50) return { label: "Potential Match", color: "#F59E0B", bg: "#FAF8FF", border: "#FEF3C7" };
  return { label: "Needs Improvement", color: "#DC2626", bg: "#FEF2F2", border: "#FEE2E2" };
}

export function ScoreRing({
  score,
  maxScore = 100,
  size = "md",
  label,
  sublabel,
  showPercentage = true,
  strokeColor,
  showBandLabel = false,
  className,
}: ScoreRingProps) {
  const cfg = SIZE_CONFIGS[size];
  const clampedScore = Math.max(0, Math.min(score, maxScore));
  const percentage = Math.round((clampedScore / maxScore) * 100);

  const circumference = 2 * Math.PI * cfg.radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const band = getScoreBand(percentage);
  const defaultStroke = strokeColor || band.color;

  return (
    <div className={cn("inline-flex flex-col items-center justify-center text-center select-none", className)}>
      <div className="relative flex items-center justify-center" style={{ width: cfg.dimension, height: cfg.dimension }}>
        <svg
          width={cfg.dimension}
          height={cfg.dimension}
          className="-rotate-90 transform"
          viewBox={`0 0 ${cfg.dimension} ${cfg.dimension}`}
        >
          {/* Background Track */}
          <circle
            cx={cfg.dimension / 2}
            cy={cfg.dimension / 2}
            r={cfg.radius}
            fill="none"
            stroke="#E7E3F5"
            strokeWidth={cfg.stroke}
          />
          {/* Filled Progress Arc with 1.4s ease-out */}
          <circle
            cx={cfg.dimension / 2}
            cy={cfg.dimension / 2}
            r={cfg.radius}
            fill="none"
            stroke={defaultStroke}
            strokeWidth={cfg.stroke}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: "stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        </svg>

        {/* Center Tabular Metric */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("font-display font-extrabold tracking-tight tabular-nums text-[#1B1535]", cfg.textSize)}>
            {clampedScore}
          </span>
          {showPercentage && size !== "sm" && (
            <span className="text-[9px] font-mono font-semibold text-[#6B6585] uppercase tracking-wider">
              / {maxScore}
            </span>
          )}
        </div>
      </div>

      {/* Optional Label */}
      {label && (
        <span className={cn("font-sans font-bold text-[#1B1535] mt-2", cfg.labelSize)}>
          {label}
        </span>
      )}
      {sublabel && (
        <span className="text-[10px] text-[#6B6585] font-mono mt-0.5">
          {sublabel}
        </span>
      )}

      {/* Optional Band Badge */}
      {showBandLabel && (
        <div
          className="mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border"
          style={{
            color: band.color,
            backgroundColor: band.bg,
            borderColor: band.border,
          }}
        >
          {band.label}
        </div>
      )}
    </div>
  );
}

export default ScoreRing;
