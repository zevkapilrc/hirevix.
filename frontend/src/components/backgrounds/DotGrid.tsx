"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface DotGridProps {
  children?: React.ReactNode;
  className?: string;
  dotColor?: string;
  dotSize?: number;
  gap?: number;
  fadeEdges?: boolean;
}

export function DotGrid({
  children,
  className,
  dotColor = "#E7E3F5",
  dotSize = 1,
  gap = 24,
  fadeEdges = true,
}: DotGridProps) {
  return (
    <div className={cn("relative overflow-hidden bg-[#FFFFFF]", className)}>
      {/* ── 1px Dots Grid Canvas Pattern ── */}
      <div
        className={cn(
          "absolute inset-0 pointer-events-none",
          fadeEdges && "[mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
        )}
        style={{
          backgroundImage: `radial-gradient(${dotColor} ${dotSize}px, transparent ${dotSize}px)`,
          backgroundSize: `${gap}px ${gap}px`,
        }}
        aria-hidden="true"
      />

      {/* ── Foreground Content ── */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default DotGrid;
