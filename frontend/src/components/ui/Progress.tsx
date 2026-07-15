"use client";
import React from "react";

export interface ProgressProps {
  value: number; // 0 to 100
  max?: number;
  variant?: "default" | "burgundy" | "success" | "warning" | "info";
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  variant = "default",
  size = "md",
  showValue = false,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  let barColor = "bg-burgundy";
  if (variant === "default") {
    barColor = "bg-burgundy";
  } else if (variant === "success") {
    barColor = "bg-success";
  } else if (variant === "warning") {
    barColor = "bg-warning";
  } else if (variant === "info") {
    barColor = "bg-info";
  } else if (variant === "burgundy") {
    barColor = "bg-burgundy";
  }

  let height = "h-1.5";
  if (size === "sm") {
    height = "h-1";
  } else if (size === "md") {
    height = "h-2";
  } else if (size === "lg") {
    height = "h-3.5";
  }

  return (
    <div className="w-full">
      {showValue && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-semibold text-text-secondary">Progress</span>
          <span className="text-xs font-bold text-text-primary font-numbers">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
      <div className={`w-full bg-surface-3 rounded-full overflow-hidden border border-border-dark ${height}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ease-spring ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default Progress;
