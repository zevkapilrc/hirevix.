"use client";
import React, { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  /** CSS gradient string. Default: burgundy → light burgundy */
  gradient?: string;
  animated?: boolean;
}

/**
 * GradientText - animated background-clip text gradient.
 * Use sparingly: one accent word per quote block, not full sentences.
 * prefers-reduced-motion: static gradient (no animation).
 */
export function GradientText({
  children,
  className = "",
  gradient = "linear-gradient(135deg, #3D66A8 0%, #E07A9A 50%, #A63A5C 100%)",
  animated = true,
}: GradientTextProps) {
  return (
    <span
      className={`inline-block ${className}`}
      style={{
        background: gradient,
        backgroundSize: animated ? "200% 200%" : "100%",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        animation: animated ? "gradient-shift 4s ease infinite" : "none",
      }}
    >
      {children}
    </span>
  );
}
