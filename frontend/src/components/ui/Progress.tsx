"use client";

import React from "react";
import { motion } from "framer-motion";
import { EASINGS } from "@/lib/motion";

export interface ProgressProps {
  value: number; // 0 to 100
  max?: number;
  variant?: "default" | "navy" | "wine" | "success" | "warning" | "danger" | "info" | "career" | "jobs" | "learning";
  color?: any;
  size?: "sm" | "md" | "lg";
  label?: string;
  showValue?: boolean;
  showLabel?: boolean;
  className?: string;
}

/**
 * Hyrevix Progress Primitive — Locked System v3.0
 * Smooth spring/ease fill on track #F4F6F9.
 */
export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  variant = "default",
  color,
  size = "md",
  label,
  showValue,
  showLabel,
  className = "",
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const shouldShowValue = showValue ?? showLabel ?? false;

  const variantMap: Record<string, string> = {
    default: "bg-[#6941F5]",
    navy: "bg-[#6941F5]",
    wine: "bg-[#6941F5]",
    success: "bg-[#1F8A5B]",
    warning: "bg-[#C98A1B]",
    danger: "bg-[#C2272D]",
    info: "bg-[#6941F5]",
    career: "bg-[#6941F5]",
    jobs: "bg-[#10B981]",
    learning: "bg-[#7A4FC2]",
  };

  const heightMap: Record<string, string> = {
    sm: "h-1",
    md: "h-1.5",
    lg: "h-2",
  };

  const activeKey = color === "wine" ? "wine" : (color || variant);
  const barColor = variantMap[activeKey] || variantMap.default;
  const height = heightMap[size] || heightMap.md;

  return (
    <div className={`w-full ${className}`}>
      {(shouldShowValue || label) && (
        <div className="flex justify-between items-center mb-1.5 text-xs">
          {label && <span className="font-sans text-xs text-[#6B6585]">{label}</span>}
          {shouldShowValue && (
            <span className="font-mono text-xs font-semibold text-[#120D2B] tabular-nums">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full bg-[#F4F6F9] border border-[#E5EAF1] rounded-chip overflow-hidden ${height}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: EASINGS.easeOutExpo }}
          className={`h-full rounded-chip ${barColor}`}
        />
      </div>
    </div>
  );
};

Progress.displayName = "Progress";
export default Progress;
