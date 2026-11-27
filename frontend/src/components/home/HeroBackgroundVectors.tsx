"use client";

import React, { useId } from "react";

/**
 * ═══════════════════════════════════════════════════════════════
 * HERO BACKGROUND VECTORS — Ultra-Premium SaaS Vector Architecture
 * Luminous bezier trajectory curves, coordinate crosshairs,
 * radar target arcs, and precision telemetry nodes.
 * Hardware-accelerated, zero-lag pure SVG compositor layer.
 * ═══════════════════════════════════════════════════════════════
 */
export function HeroBackgroundVectors({ zClass = "-z-10" }: { zClass?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradPrimaryId = `vector-grad-primary-${uid}`;
  const gradSecondaryId = `vector-grad-secondary-${uid}`;
  const beaconGlowId = `beacon-glow-${uid}`;

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${zClass}`}
      style={{ willChange: "transform", transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      <svg
        className="w-full h-full min-h-[700px] min-w-[1200px] opacity-70 dark:opacity-40"
        viewBox="0 0 1440 850"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Luminous Gradient 1: Brand Violet to Indigo */}
          <linearGradient id={gradPrimaryId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7355EA" stopOpacity="0.02" />
            <stop offset="35%" stopColor="#5B3FD9" stopOpacity="0.25" />
            <stop offset="70%" stopColor="#3A2692" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFB88A" stopOpacity="0.2" />
          </linearGradient>

          {/* Luminous Gradient 2: Cyan to Violet */}
          <linearGradient id={gradSecondaryId} x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.03" />
            <stop offset="50%" stopColor="#7355EA" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#5B3FD9" stopOpacity="0.0" />
          </linearGradient>

          {/* Radial Beacon Pulse Filter */}
          <radialGradient id={beaconGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7355EA" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#7355EA" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── 1. Sweeping Career Trajectory Bezier Curves ── */}
        {/* Main Flight Path 1 */}
        <path
          d="M -100,750 C 250,720 500,550 780,320 C 1020,120 1280,80 1550,60"
          stroke={`url(#${gradPrimaryId})`}
          strokeWidth="1.75"
          fill="none"
        />

        {/* Parallel Offset Flight Path 2 */}
        <path
          d="M -80,780 C 270,750 520,580 800,350 C 1040,150 1300,110 1570,90"
          stroke={`url(#${gradPrimaryId})`}
          strokeWidth="1"
          strokeDasharray="6 6"
          fill="none"
          strokeOpacity="0.6"
        />

        {/* Counter Ascent Curve 3 */}
        <path
          d="M 100,850 C 350,600 650,480 1050,380 C 1300,320 1480,240 1600,180"
          stroke={`url(#${gradSecondaryId})`}
          strokeWidth="1.25"
          fill="none"
        />

        {/* Fine Architectural Arc 4 */}
        <path
          d="M 300,800 C 600,750 850,600 1150,420 C 1350,300 1450,150 1500,50"
          stroke="#7355EA"
          strokeWidth="0.75"
          strokeOpacity="0.15"
          strokeDasharray="4 8"
          fill="none"
        />

        {/* ── 2. Radar Target Arcs & Concentric Orbital Rings ── */}
        {/* Upper Right Trajectory Focus Point (Center ~ 1180, 220) */}
        <circle cx="1180" cy="220" r="140" stroke="#5B3FD9" strokeWidth="0.75" strokeOpacity="0.12" fill="none" />
        <circle cx="1180" cy="220" r="90" stroke="#5B3FD9" strokeWidth="0.75" strokeDasharray="4 4" strokeOpacity="0.18" fill="none" />
        <circle cx="1180" cy="220" r="45" stroke="#7355EA" strokeWidth="1" strokeOpacity="0.22" fill="none" />
        <circle cx="1180" cy="220" r="6" fill="#7355EA" fillOpacity="0.4" />
        <circle cx="1180" cy="220" r="2.5" fill="#5B3FD9" />

        {/* Mid-Left Supporting Target Node (Center ~ 280, 520) */}
        <circle cx="280" cy="520" r="80" stroke="#5B3FD9" strokeWidth="0.75" strokeOpacity="0.08" strokeDasharray="3 6" fill="none" />
        <circle cx="280" cy="520" r="30" stroke="#7355EA" strokeWidth="0.75" strokeOpacity="0.15" fill="none" />
        <circle cx="280" cy="520" r="2" fill="#7355EA" fillOpacity="0.6" />

        {/* ── 3. Coordinate Crosshairs (+) & Micro Precision Marks ── */}
        {/* Crosshair 1 */}
        <g stroke="#5B3FD9" strokeWidth="1" strokeOpacity="0.3">
          <line x1="580" y1="410" x2="580" y2="422" />
          <line x1="574" y1="416" x2="586" y2="416" />
        </g>
        {/* Crosshair 2 */}
        <g stroke="#5B3FD9" strokeWidth="1" strokeOpacity="0.25">
          <line x1="920" y1="180" x2="920" y2="192" />
          <line x1="914" y1="186" x2="926" y2="186" />
        </g>
        {/* Crosshair 3 */}
        <g stroke="#5B3FD9" strokeWidth="1" strokeOpacity="0.2">
          <line x1="180" y1="260" x2="180" y2="272" />
          <line x1="174" y1="266" x2="186" y2="266" />
        </g>
        {/* Crosshair 4 */}
        <g stroke="#5B3FD9" strokeWidth="1" strokeOpacity="0.25">
          <line x1="1340" y1="480" x2="1340" y2="492" />
          <line x1="1334" y1="486" x2="1346" y2="486" />
        </g>

        {/* ── 4. Precision Telemetry Data Tokens (Micro-Monospace) ── */}
        <text x="592" y="419" fill="#5B3FD9" fillOpacity="0.35" fontSize="8" fontFamily="monospace" fontWeight="bold">
          AXIS_01 // 28-PT DETERMINISTIC SCAN
        </text>
        <text x="932" y="189" fill="#5B3FD9" fillOpacity="0.3" fontSize="8" fontFamily="monospace" fontWeight="bold">
          VELOCITY_TRAJECTORY: +94%
        </text>
        <text x="1192" y="240" fill="#7355EA" fillOpacity="0.45" fontSize="8" fontFamily="monospace" fontWeight="bold">
          TARGET: STAFF_L6 [₹32L LPA]
        </text>
        <text x="192" y="269" fill="#5B3FD9" fillOpacity="0.3" fontSize="8" fontFamily="monospace" fontWeight="bold">
          VECTOR_STREAM: 100% OK
        </text>

        {/* ── 5. Trajectory Milestone Waypoint Dots on Path ── */}
        <circle cx="500" cy="550" r="4" fill="#7355EA" fillOpacity="0.5" />
        <circle cx="500" cy="550" r="1.5" fill="#FFFFFF" />

        <circle cx="780" cy="320" r="4" fill="#10B981" fillOpacity="0.6" />
        <circle cx="780" cy="320" r="1.5" fill="#FFFFFF" />

        <circle cx="1020" cy="120" r="4" fill="#FFB88A" fillOpacity="0.7" />
        <circle cx="1020" cy="120" r="1.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export default HeroBackgroundVectors;
