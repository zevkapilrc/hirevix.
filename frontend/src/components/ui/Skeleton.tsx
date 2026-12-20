"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  variant?: "text" | "circular" | "rectangular" | "card";
  width?: string | number;
  height?: string | number;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * SKELETON PRIMITIVE — Section 7 & 9
 * Shimmer 1.4s, shape-matched to final UI.
 * ═══════════════════════════════════════════════════════════════
 */
export const Skeleton: React.FC<SkeletonProps> = ({
  className = "",
  variant = "rectangular",
  width,
  height,
  ...props
}) => {
  const styles: React.CSSProperties = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
  };

  const variantClass = {
    circular: "rounded-full",
    text: "rounded-[8px] h-3.5 w-3/4 mb-2",
    rectangular: "rounded-[12px]",
    card: "rounded-[16px] h-36 w-full border border-line",
  }[variant];

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-primary-100/60 before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.4s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/80 before:to-transparent",
        variantClass,
        className
      )}
      style={styles}
      aria-hidden="true"
      {...props}
    />
  );
};

export default Skeleton;
