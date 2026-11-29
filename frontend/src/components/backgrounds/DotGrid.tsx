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
}: DotGridProps) {
  return (
    <div className={cn("relative overflow-hidden bg-[#FFFFFF]", className)}>
      {/* ── Foreground Content (Light dot grid disabled so dots appear only on dark containers) ── */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default DotGrid;
