"use client";

import React from "react";
import { ScoreIndicator } from "@/src/components/visualizations/ScoreIndicator";
import {
  getScoreTier as getUnifiedScoreTier,
  HIREVIX_VIZ_PALETTE,
} from "@/src/components/visualizations/tokens";

export interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  showTier?: boolean;
  showLabel?: boolean;
  useBrandColor?: boolean;
  className?: string;
}

export function getScoreTier(score: number) {
  const tier = getUnifiedScoreTier(score, 100);
  return {
    tier: tier.shortLabel,
    color: tier.color,
    lightColor: tier.color,
    bgTint: tier.bg,
    borderTint: tier.border,
    glow: `0 0 18px rgba(23, 76, 60, 0.14)`,
  };
}

export default function ScoreRing({
  score = 87,
  size = 140,
  label = "Career Score",
  sublabel,
  showTier = true,
  showLabel = true,
  useBrandColor = false,
  className = "",
}: ScoreRingProps) {
  return (
    <ScoreIndicator
      score={score}
      maxScore={100}
      size={size}
      variant="ring"
      label={showLabel ? label : undefined}
      sublabel={sublabel}
      showTierBadge={showTier}
      strokeColor={useBrandColor ? HIREVIX_VIZ_PALETTE.primary : undefined}
      className={className}
    />
  );
}
