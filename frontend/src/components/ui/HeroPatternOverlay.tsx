"use client";

import React from "react";

export interface HeroPatternOverlayProps {
  className?: string;
  opacity?: number;
  mask?: boolean;
  variant?: "auto" | "light" | "dark";
}

/**
 * HeroPatternOverlay — Atelier Architectural Surface Layer
 * Whisper-subtle Swiss dot grid matrix with radial fade mask.
 * Replaces repetitive heavy wallpaper tiles across all route heroes.
 */
export function HeroPatternOverlay({
  className = "",
  opacity = 0.45,
  mask = true,
  variant = "auto",
}: HeroPatternOverlayProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`absolute inset-0 pointer-events-none z-[1] transition-opacity duration-300 ${
        isDark ? "opacity-30" : ""
      } ${className}`}
      style={{
        backgroundImage: isDark
          ? "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)"
          : "radial-gradient(rgba(9,9,11,0.08) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        opacity,
        WebkitMaskImage: mask
          ? "radial-gradient(ellipse 85% 70% at 50% 25%, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 100%)"
          : undefined,
        maskImage: mask
          ? "radial-gradient(ellipse 85% 70% at 50% 25%, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 100%)"
          : undefined,
      }}
      aria-hidden="true"
    />
  );
}

export interface HomeHeroBackdropProps {
  className?: string;
  opacity?: number;
  variant?: "auto" | "light" | "dark";
}

/**
 * HomeHeroBackdrop — Quiet Architectural Hero Wash
 * Subtle neutral mineral gradient + micro-dot matrix + whisper-soft indigo light lift.
 */
export function HomeHeroBackdrop({
  className = "",
  opacity = 0.4,
  variant = "auto",
}: HomeHeroBackdropProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      <div
        className={`absolute inset-0 ${
          isDark
            ? "bg-gradient-to-b from-[#09090B] via-[#0F0F14] to-[#09090B]"
            : "bg-gradient-to-b from-[#FAFAFC] via-white to-white dark:from-[#09090B] dark:via-[#0D0D12] dark:to-[#09090B]"
        }`}
        aria-hidden="true"
      />
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(91, 63, 217, 0.06) 0%, rgba(9, 9, 11, 0) 70%)",
        }}
        aria-hidden="true"
      />
      <HeroPatternOverlay opacity={opacity} variant={variant} />
    </div>
  );
}

export default HeroPatternOverlay;
