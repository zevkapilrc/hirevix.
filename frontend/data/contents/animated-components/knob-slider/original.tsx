"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface KnobSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: number;
  className?: string;
}

export function KnobSlider({
  value,
  onChange,
  min = 0,
  max = 99,
  size = 220,
  className,
}: KnobSliderProps) {
  const knobRef = useRef<HTMLDivElement>(null);

  const normalized = Math.min(Math.max((value - min) / (max - min), 0), 1);
  const angle = normalized * 270 - 135; // -135deg to +135deg

  const handlePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!knobRef.current) return;
    const rect = knobRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    let rad = Math.atan2(dy, dx);
    let deg = (rad * 180) / Math.PI + 90; // 0deg at top
    if (deg < 0) deg += 360;

    // Map 45deg to 315deg
    let mapped = 0;
    if (deg >= 225 && deg <= 360) {
      mapped = (deg - 225) / 270;
    } else if (deg <= 135) {
      mapped = (deg + 135) / 270;
    } else {
      mapped = deg > 180 ? 0 : 1;
    }
    const newVal = Math.round(min + Math.min(Math.max(mapped, 0), 1) * (max - min));
    onChange(newVal);
  };

  return (
    <div
      className={cn("flex flex-col items-center justify-center select-none", className)}
      style={{ width: size, height: size }}
    >
      <div
        ref={knobRef}
        onPointerDown={handlePointer}
        onPointerMove={(e) => {
          if (e.buttons === 1) handlePointer(e);
        }}
        className="relative flex items-center justify-center rounded-full cursor-grab active:cursor-grabbing border border-white/10 bg-[#0C0608]"
        style={{ width: size, height: size }}
      >
        {/* Outer radial ticks */}
        <svg
          className="absolute inset-0 pointer-events-none"
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 16}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="3"
            strokeDasharray="4 8"
          />
          {/* Active Burgundy Arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 16}
            fill="none"
            stroke="#8A1F38"
            strokeWidth="3.5"
            strokeDasharray={`${normalized * (2 * Math.PI * (size / 2 - 16)) * 0.75} 9999`}
            strokeDashoffset="0"
            transform={`rotate(135 ${size / 2} ${size / 2})`}
            className="filter drop-shadow-[0_0_8px_rgba(138,31,56,0.8)]"
          />
        </svg>

        {/* Center Knob Face */}
        <div
          className="relative flex flex-col items-center justify-center rounded-full border border-white/10 bg-gradient-to-b from-[#180A0F] to-[#0A0406] shadow-xl"
          style={{ width: size - 64, height: size - 64 }}
        >
          {/* Rotating indicator needle */}
          <div
            className="absolute top-3 w-1.5 h-3 rounded-full bg-[#8A1F38] shadow-[0_0_8px_#8A1F38]"
            style={{
              transformOrigin: `50% ${(size - 64) / 2 - 12}px`,
              transform: `rotate(${angle}deg)`,
            }}
          />

          <span className="font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
            {value}
          </span>
          <span className="text-[9px] font-mono tracking-widest text-[#8A1F38] uppercase mt-0.5">
            ATS SCORE
          </span>
        </div>
      </div>
    </div>
  );
}
