"use client";

import React from "react";

export interface HeroPatternOverlayProps {
  className?: string;
  opacity?: number;
  mask?: boolean;
  variant?: "auto" | "light" | "dark";
}

/**
 * HeroPatternOverlay
 * Renders the black Moroccan trellis/quatrefoil architectural pattern overlay
 * above the hero background colors/gradients, beneath all hero content,
 * at a carefully calibrated, elegant opacity.
 */
export function HeroPatternOverlay({
  className = "",
  opacity = 0.18, // calibrated luxury SaaS opacity: crisp black pattern overlay over colors
  mask = true,
  variant = "auto",
}: HeroPatternOverlayProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`absolute inset-0 pointer-events-none z-[1] bg-repeat transition-opacity duration-300 ${
        isDark ? "invert opacity-25" : "dark:invert dark:opacity-25"
      } ${className}`}
      style={{
        backgroundImage: "url('/patterns/hero-trellis-black.png')",
        backgroundSize: "320px auto",
        opacity: opacity,
        WebkitMaskImage: mask
          ? "linear-gradient(to bottom, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 100%)"
          : undefined,
        maskImage: mask
          ? "linear-gradient(to bottom, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 100%)"
          : undefined,
      }}
      aria-hidden="true"
    />
  );
}

export default HeroPatternOverlay;
