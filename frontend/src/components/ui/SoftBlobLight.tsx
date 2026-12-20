"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SoftBlobLightProps {
  children?: React.ReactNode;
  className?: string;
  variant?: "left" | "right" | "center";
}

export function SoftBlobLight({
  children,
  className,
  variant = "center",
}: SoftBlobLightProps) {
  return (
    <div className={cn("relative overflow-hidden bg-[#FFFFFF]", className)}>
      {/* ── Background Organic Pastel Blob ── */}
      <div
        className={cn(
          "pointer-events-none absolute w-[640px] h-[520px] rounded-[42%_58%_65%_35%/45%_40%_60%_55%] blur-[75px] opacity-70 transition-transform duration-1000",
          variant === "left" && "-top-10 -left-24",
          variant === "right" && "-top-10 -right-24",
          variant === "center" && "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        )}
        style={{
          background:
            variant === "left"
              ? "radial-gradient(circle at 35% 35%, #F7F5F2 0%, #E6E1EC 30%, #F7F5F2 65%, #E8DFF0 85%, transparent 100%)"
              : variant === "right"
              ? "radial-gradient(circle at 65% 35%, #F7F5F2 0%, #E8DFF0 35%, #F7F5F2 65%, #F7F5F2 85%, transparent 100%)"
              : "radial-gradient(circle at 50% 50%, #F7F5F2 0%, #F7F5F2 40%, #F7F5F2 70%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Foreground Content ── */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
