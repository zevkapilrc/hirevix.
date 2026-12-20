"use client";

import React from "react";
import { ScoreIndicator } from "@/src/components/visualizations/ScoreIndicator";
import { getScoreTier } from "@/src/components/visualizations/tokens";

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

export function getScoreBand(score: number): {
  label: string;
  color: string;
  bg: string;
  border: string;
} {
  const tier = getScoreTier(score, 100);
  return {
    label: tier.label,
    color: tier.color,
    bg: tier.bg,
    border: tier.border,
  };
}

export function ScoreRing({
  score,
  maxScore = 100,
  size = "md",
  label,
  sublabel,
  strokeColor,
  showBandLabel = false,
  className,
}: ScoreRingProps) {
  return (
    <ScoreIndicator
      score={score}
      maxScore={maxScore}
      size={size}
      label={label}
      sublabel={sublabel}
      strokeColor={strokeColor}
      showTierBadge={showBandLabel}
      variant="ring"
      className={className}
    />
  );
}

export default ScoreRing;
