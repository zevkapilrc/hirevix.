"use client";

import React from "react";
import { ScoreIndicator } from "@/src/components/visualizations/ScoreIndicator";

interface OverallScoreRingProps {
  score: number;
  grade: string;
  size?: number;
}

export const OverallScoreRing: React.FC<OverallScoreRingProps> = ({
  score,
  grade,
  size = 180,
}) => {
  return (
    <ScoreIndicator
      score={score}
      maxScore={100}
      size={size}
      variant="ring"
      label="Overall Score"
      sublabel={grade ? `Grade ${grade}` : undefined}
      showTierBadge
    />
  );
};
