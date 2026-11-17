"use client";

import React from "react";
import { motion } from "framer-motion";

export interface ScoreRingProps {
  score: number; // 0 - 100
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
  if (score >= 90) {
    return {
      tier: "Elite",
      color: "#15803D",
      lightColor: "#16A34A",
      bgTint: "#F0FDF4",
      borderTint: "#BBF7D0",
      glow: "0 0 20px rgba(21, 128, 61, 0.18)",
    };
  }
  if (score >= 80) {
    return {
      tier: "Strong",
      color: "#102844",
      lightColor: "#1B1535",
      bgTint: "#F4F7FC",
      borderTint: "#E6ECF7",
      glow: "0 0 20px rgba(30, 38, 77, 0.18)",
    };
  }
  if (score >= 70) {
    return {
      tier: "Good",
      color: "#102844",
      lightColor: "#1B1535",
      bgTint: "#E6ECF7",
      borderTint: "#C5D3E8",
      glow: "0 0 16px rgba(30, 38, 77, 0.16)",
    };
  }
  if (score >= 60) {
    return {
      tier: "Moderate",
      color: "#B7791F",
      lightColor: "#D97706",
      bgTint: "#FAF8FF",
      borderTint: "#FDE68A",
      glow: "0 0 12px rgba(183, 121, 31, 0.14)",
    };
  }
  return {
    tier: "Needs Improvement",
    color: "#DC2626",
    lightColor: "#EF4444",
    bgTint: "#FEF2F2",
    borderTint: "#FECACA",
    glow: "0 0 12px rgba(220, 38, 38, 0.14)",
  };
}

export default function ScoreRing({
  score = 87,
  size = 140,
  strokeWidth = 10,
  label = "Career Score",
  sublabel,
  showTier = true,
  showLabel = true,
  useBrandColor = false,
  className = "",
}: ScoreRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.max(0, Math.min(100, score));
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;
  const tierInfo = getScoreTier(clampedScore);
  const strokeColor = useBrandColor ? "#102844" : tierInfo.color;

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90 transform">
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#E7E3F5"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress Stroke */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Center Score Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.span
            className="font-heading font-extrabold tracking-tight text-[#0B1220]"
            style={{ fontSize: size * 0.26 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {clampedScore}
          </motion.span>
          {showTier && (
            <span
              className="text-[10px] font-bold uppercase tracking-wider"
              style={{ color: strokeColor }}
            >
              {tierInfo.tier}
            </span>
          )}
        </div>
      </div>

      {showLabel && (
        <div className="mt-2 text-center">
          <p className="text-xs font-semibold text-[#111827]">{label}</p>
          {sublabel && (
            <p className="text-[11px] text-[#51607A]">{sublabel}</p>
          )}
        </div>
      )}
    </div>
  );
}
