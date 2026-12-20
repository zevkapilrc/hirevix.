"use client";

import React from "react";
import { ScoreIndicator } from "@/src/components/visualizations/ScoreIndicator";
import { HIREVIX_VIZ_PALETTE } from "@/src/components/visualizations/tokens";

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
  default: HIREVIX_VIZ_PALETTE.primary,
  resume: HIREVIX_VIZ_PALETTE.primary,
  career: HIREVIX_VIZ_PALETTE.cobalt,
  jobs: HIREVIX_VIZ_PALETTE.teal,
  interview: HIREVIX_VIZ_PALETTE.amber,
  learning: HIREVIX_VIZ_PALETTE.emeraldMint,
  skillgap: HIREVIX_VIZ_PALETTE.crimson,
};

export function ReadinessRing({
  score,
  maxScore = 100,
  label,
  sublabel,
  size = "md",
  strokeColor,
  trackColor,
  showDelta = false,
  delta,
  animate = true,
  className = "",
  module = "default",
}: ReadinessRingProps) {
  const resolvedStroke = strokeColor || MODULE_COLORS[module] || MODULE_COLORS.default;
  const previousScore =
    showDelta && typeof delta === "number" && Number.isFinite(delta)
      ? score - delta
      : undefined;

  return (
    <ScoreIndicator
      score={score}
      maxScore={maxScore}
      previousScore={previousScore}
      label={label}
      sublabel={sublabel}
      size={size}
      strokeColor={resolvedStroke}
      trackColor={trackColor}
      animate={animate}
      variant="arc"
      className={className}
    />
  );
}

export default ReadinessRing;
