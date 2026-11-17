"use client";
import React, { useRef, useCallback, ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Spotlight radius in px. Default 300 */
  spotlightSize?: number;
  /** Spotlight color. Default rgba(196,72,110,0.12) */
  spotlightColor?: string;
}

/**
 * SpotlightCard - cursor-following radial gradient spotlight on hover.
 * No idle animation. CSS only gradient, no Framer Motion.
 * Accessible: uses onMouseMove only, no reduced-motion concern.
 */
export function SpotlightCard({
  children,
  className = "",
  style,
  spotlightSize = 300,
  spotlightColor = "rgba(196,72,110,0.12)",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty("--spotlight-x", `${x}px`);
    ref.current.style.setProperty("--spotlight-y", `${y}px`);
    ref.current.style.setProperty("--spotlight-opacity", "1");
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.setProperty("--spotlight-opacity", "0");
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
      style={{
        ...style,
        "--spotlight-x": "50%",
        "--spotlight-y": "50%",
        "--spotlight-size": `${spotlightSize}px`,
        "--spotlight-color": spotlightColor,
        "--spotlight-opacity": "0",
      } as React.CSSProperties}
    >
      {/* Spotlight overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(var(--spotlight-size) circle at var(--spotlight-x) var(--spotlight-y), var(--spotlight-color), transparent 70%)`,
          opacity: "var(--spotlight-opacity)",
          transition: "opacity 0.2s ease",
          zIndex: 0,
        }}
      />
      {/* Content sits above spotlight */}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
