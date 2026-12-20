"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface LogoLoopProps {
  items: React.ReactNode[];
  className?: string;
  speedSeconds?: number;
}

/**
 * LogoLoop — GPU-composited infinite marquee with edge fade & hover pause.
 * Falls back cleanly under prefers-reduced-motion (rule in globals.css).
 */
export function LogoLoop({ items, className, speedSeconds = 36 }: LogoLoopProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
    >
      <div
        className="flex w-max items-center gap-6 py-2 animate-marquee hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speedSeconds}s` }}
      >
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="shrink-0">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default LogoLoop;
