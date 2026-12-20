"use client";

import React from "react";

interface RollingBlindsBgProps {
  /** Number of vertical light blind slats across the viewport */
  slatCount?: number;
  className?: string;
}

/**
 * RollingBlindsBg — Vertical blinds of light gently rolling across the frame.
 * Pure GPU-composited CSS animations (no WebGL overhead, zero layout thrash,
 * respects prefers-reduced-motion). Tuned to Hirevix purple + ivory palette.
 */
export function RollingBlindsBg({ slatCount = 18, className = "" }: RollingBlindsBgProps) {
  const slats = Array.from({ length: slatCount }, (_, i) => i);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#1D1726] ${className}`}
    >
      {/* Ambient base depth gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 45%, rgba(121,102,160,0.42) 0%, rgba(95,74,139,0.28) 40%, rgba(29,23,38,0.98) 100%)",
        }}
      />

      {/* Rolling vertical slats of light */}
      <div className="absolute inset-0 flex w-full h-full">
        {slats.map((idx) => {
          const delaySec = -(idx * 0.38);
          const durationSec = 7.5 + (idx % 3) * 1.1;
          return (
            <div
              key={idx}
              className="relative flex-1 h-full overflow-hidden border-r border-white/[0.04]"
            >
              <div
                className="absolute inset-0 hv-rolling-blind-slat"
                style={{
                  animationDuration: `${durationSec}s`,
                  animationDelay: `${delaySec}s`,
                  background:
                    "linear-gradient(90deg, rgba(25,19,35,0.88) 0%, rgba(95,74,139,0.42) 30%, rgba(232,223,240,0.52) 52%, rgba(247,245,242,0.72) 60%, rgba(169,147,209,0.42) 76%, rgba(25,19,35,0.90) 100%)",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Subtle horizontal rolling light sweep for depth */}
      <div
        className="absolute inset-0 hv-rolling-blind-sweep"
        style={{
          background:
            "linear-gradient(110deg, transparent 20%, rgba(247,245,242,0.12) 48%, rgba(217,206,230,0.22) 52%, transparent 78%)",
        }}
      />

      {/* Soft edge vignette so the centered card pops effortlessly */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(29,23,38,0.06) 0%, rgba(29,23,38,0.42) 72%, rgba(20,15,28,0.72) 100%)",
        }}
      />

      <style jsx>{`
        @keyframes hvBlindPulse {
          0% {
            transform: translateX(-28%) scaleX(1.06);
            opacity: 0.45;
          }
          50% {
            transform: translateX(26%) scaleX(1.12);
            opacity: 0.96;
          }
          100% {
            transform: translateX(-28%) scaleX(1.06);
            opacity: 0.45;
          }
        }
        @keyframes hvBlindSweep {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .hv-rolling-blind-slat {
          will-change: transform, opacity;
          animation-name: hvBlindPulse;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        .hv-rolling-blind-sweep {
          will-change: transform;
          animation: hvBlindSweep 14s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hv-rolling-blind-slat,
          .hv-rolling-blind-sweep {
            animation: none;
            opacity: 0.72;
          }
        }
      `}</style>
    </div>
  );
}
