"use client";

import React from "react";
import { motion } from "framer-motion";
import { progressFill } from "@/src/lib/animations/framer-variants";

interface PremiumProgressProps {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "success" | "warning" | "error";
  showLabel?: boolean;
  className?: string;
}

const sizeStyles = {
  sm: "h-1",
  md: "h-2",
  lg: "h-3"
};

const variantStyles = {
  default: "bg-[var(--color-burgundy)]",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  error: "bg-red-500"
};

export function PremiumProgress({
  value,
  max = 100,
  size = "md",
  variant = "default",
  showLabel = false,
  className = ""
}: PremiumProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={`space-y-2 ${className}`}>
      {showLabel && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-white-muted)]">Progress</span>
          <span className="font-semibold text-[var(--color-white)]">{percentage}%</span>
        </div>
      )}
      <div className={`relative overflow-hidden rounded-full bg-[var(--color-gray-800)] ${sizeStyles[size]}`}>
        <motion.div
          variants={progressFill}
          initial="initial"
          animate="animate"
          custom={percentage}
          className={`h-full rounded-full ${variantStyles[variant]}`}
        />
      </div>
    </div>
  );
}
