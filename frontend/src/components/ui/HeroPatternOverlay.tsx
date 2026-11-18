"use client";

import React from "react";

export interface HeroPatternOverlayProps {
  className?: string;
  opacity?: number;
  mask?: boolean;
}

/**
 * HeroPatternOverlay
 * Renders the luxury architectural trellis/damask quatrefoil pattern above the hero background
 * at 50% opacity (as requested), with soft radial feathering to blend seamlessly into content.
 */
export function HeroPatternOverlay({
  className = "",
  opacity = 0.5,
  mask = true,
}: HeroPatternOverlayProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none -z-10 bg-repeat transition-opacity duration-300 dark:invert dark:mix-blend-screen ${className}`}
      style={{
        backgroundImage: "url('/patterns/hero-trellis-pattern.jpg')",
        backgroundSize: "420px auto",
        opacity: opacity, // exactly 50% opacity as requested
        mixBlendMode: "multiply",
        WebkitMaskImage: mask
          ? "radial-gradient(ellipse 90% 75% at 50% 30%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 95%)"
          : undefined,
        maskImage: mask
          ? "radial-gradient(ellipse 90% 75% at 50% 30%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 95%)"
          : undefined,
      }}
      aria-hidden="true"
    />
  );
}

export default HeroPatternOverlay;
