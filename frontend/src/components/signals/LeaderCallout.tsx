"use client";

import React, { useEffect, useState, useRef } from "react";

export interface LeaderCalloutProps {
  label: string;
  sublabel?: string;
  featureAccent?: "resume" | "ats" | "career" | "interview" | "jobs" | "tools";
  direction?: "left-down" | "right-down" | "left-up" | "right-up" | "straight-right" | "straight-left";
  onDark?: boolean;
  className?: string;
  dotPosition?: "start" | "end";
}

const ACCENT_COLORS = {
  resume:    "#5F4A8B",
  ats:       "#12B5A6",
  career:    "#5F4A8B",
  interview: "#FF8A3D",
  jobs:      "#10B981",
  tools:     "#E0508F",
};

export function LeaderCallout({
  label,
  sublabel,
  featureAccent = "career",
  direction = "right-down",
  onDark = false,
  className = "",
  dotPosition = "end",
}: LeaderCalloutProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const accentColor = ACCENT_COLORS[featureAccent] || "#5F4A8B";
  const lineColor = onDark ? "#4C93FF" : "#000000";
  const dotColor = onDark ? "#FFC857" : "#000000";

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center gap-3 ${className}`}
      aria-label={`${label}: ${sublabel || ""}`}
    >
      {/* ── SVG Leader Line with 1.5px stroke and corner radius 12 ── */}
      <div className="hidden sm:block relative w-16 h-8 shrink-0 overflow-visible" aria-hidden="true">
        <svg
          viewBox="0 0 64 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible"
        >
          {/* Elbow path */}
          <path
            d="M2 30 H36 C42.6274 30 48 24.6274 48 18 V2"
            stroke={lineColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="80"
            strokeDashoffset={isVisible ? "0" : "80"}
            style={{
              transition: "stroke-dashoffset 600ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
          {/* 6px Anchor Dot */}
          <circle
            cx={dotPosition === "end" ? "48" : "2"}
            cy={dotPosition === "end" ? "2" : "30"}
            r="3"
            fill={dotColor}
            className={`transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
          />
        </svg>
      </div>

      {/* ── Label Chip (White, border, feature-accent top border, 13px Inter) ── */}
      <div
        className={`px-3 py-1.5 rounded-card border shadow-subtle text-left transition-all duration-500 ${
          onDark
            ? "bg-[#5F4A8B] border-white/20 text-white"
            : "bg-[#FFFFFF] border-[#DDE4EE] text-[#0E1B2C]"
        } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}
        style={{
          borderTopColor: accentColor,
          borderTopWidth: "2.5px",
        }}
      >
        <span className="block font-sans font-semibold text-[13px] leading-tight">
          {label}
        </span>
        {sublabel && (
          <span
            className={`block font-sans text-[11px] leading-tight mt-0.5 ${
              onDark ? "text-[#AFC0D9]" : "text-[#575163]"
            }`}
          >
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}

