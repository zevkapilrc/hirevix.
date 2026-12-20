"use client";

import React, { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

export interface GhostCursorProps {
  className?: string;
  isPaused?: boolean;
}

export function GhostCursor({ className = "", isPaused = false }: GhostCursorProps) {
  const [stage, setStage] = useState<"dropzone" | "ring" | "fix" | "click">("dropzone");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (isPaused || hovered) return;

    // 12s total cycle across key milestones
    const t1 = setTimeout(() => setStage("ring"), 3000);
    const t2 = setTimeout(() => setStage("fix"), 7000);
    const t3 = setTimeout(() => setStage("click"), 9500);
    const t4 = setTimeout(() => setStage("dropzone"), 12000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [stage, isPaused, hovered]);

  // Coordinates for mock hero points
  const getCoordinates = () => {
    switch (stage) {
      case "dropzone":
        return { top: "25%", left: "30%" };
      case "ring":
        return { top: "35%", left: "75%" };
      case "fix":
      case "click":
        return { top: "68%", left: "55%" };
    }
  };

  const coords = getCoordinates();

  return (
    <div
      className={`hidden lg:block absolute pointer-events-none z-30 transition-all duration-1000 ease-in-out ${className}`}
      style={{ top: coords.top, left: coords.left }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-hidden="true"
    >
      <div className="relative flex items-center gap-1.5">
        {/* SVG Arrow Cursor */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-sm shrink-0"
        >
          <path
            d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
            fill="#5F4A8B"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Named Cursor Chip: Azure #5F4A8B, white text */}
        <div className="px-2 py-0.5 rounded-full bg-[#5F4A8B] text-white text-[11px] font-mono font-bold tracking-tight shadow-subtle flex items-center gap-1">
          <Sparkles size={11} className="text-[#FFC857]" />
          <span>Hirevix. AI</span>
        </div>

        {/* Click ripple effect when in 'click' stage */}
        {stage === "click" && (
          <span className="absolute -left-2 -top-2 w-8 h-8 rounded-full border border-[#5F4A8B] animate-ping opacity-75" />
        )}
      </div>
    </div>
  );
}

