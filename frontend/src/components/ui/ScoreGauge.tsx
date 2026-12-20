"use client";

import React from "react";
import { ScoreIndicator } from "@/src/components/visualizations/ScoreIndicator";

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
  return (
    <ScoreIndicator
      score={score}
      maxScore={maxScore}
      label={label}
      sublabel={benchmarkLabel}
      size={size}
      variant={variant}
      showTierBadge={showBenchmark && !benchmarkLabel}
      className={className}
    />
  );
};

export default ScoreGauge;
