"use client";

import React, { useId } from "react";

/**
 * HeroBackgroundVectors — Subtle Architectural Trajectory Arcs
 * Clean monochrome + indigo hairline geometry, zero decorative text clutter.
 */
export function HeroBackgroundVectors({ zClass = "-z-10" }: { zClass?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradPrimaryId = `vector-grad-primary-${uid}`;

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${zClass}`}
      style={{ willChange: "transform", transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      <svg
        className="w-full h-full min-h-[700px] min-w-[1200px] opacity-35 dark:opacity-20"
        viewBox="0 0 1440 850"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={gradPrimaryId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#09090B" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#5B3FD9" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        <path
          d="M -100,760 C 260,720 520,540 820,310 C 1060,120 1300,70 1550,55"
          stroke={`url(#${gradPrimaryId})`}
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M 120,860 C 380,620 680,480 1080,380 C 1320,320 1480,240 1600,180"
          stroke={`url(#${gradPrimaryId})`}
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </div>
  );
}

export default HeroBackgroundVectors;
