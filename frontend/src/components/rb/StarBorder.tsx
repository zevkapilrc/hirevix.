"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface StarBorderProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
  speed?: string;
  thickness?: number;
}

export function StarBorder({
  children,
  className,
  color = "#B39A72",
  speed = "5s",
  thickness = 1.5,
}: StarBorderProps) {
  return (
    <div className={cn("relative p-[1.5px] rounded-[15px] overflow-hidden group", className)}>
      {/* ── Rotating Conic Beam Gradient ── */}
      <div
        className="absolute inset-[-100%] pointer-events-none animate-[spin_5s_linear_infinite] opacity-75 group-hover:opacity-100 transition-opacity"
        style={{
          background: `conic-gradient(from 0deg, transparent 0%, transparent 65%, ${color} 85%, #E7E3F5 95%, transparent 100%)`,
          animationDuration: speed,
        }}
        aria-hidden="true"
      />

      {/* ── Content Container (Masks inner area) ── */}
      <div className="relative rounded-[14px] bg-[#FFFCF7] h-full w-full z-10">
        {children}
      </div>
    </div>
  );
}

export default StarBorder;
