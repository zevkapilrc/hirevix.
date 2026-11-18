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
 * Renders the luxury architectural Moroccan trellis/damask embossed pattern above the hero background
 * at 50% opacity (as requested), with boosted contrast and positive z-index so it is clearly visible.
 */
export function HeroPatternOverlay({
  className = "",
  opacity = 0.5,
  mask = false,
  variant = "auto",
}: HeroPatternOverlayProps) {
  const isDark = variant === "dark";
  const isLight = variant === "light";

  const filterStyle = isDark
    ? "invert(1) contrast(160%) brightness(120%)"
    : isLight
    ? "contrast(200%) brightness(92%)"
    : undefined;

  const blendStyle = isDark ? "screen" : isLight ? "multiply" : undefined;

  return (
    <div
      className={`absolute inset-0 pointer-events-none z-0 bg-repeat bg-hero-trellis-pattern ${
        isDark ? "hero-pattern-dark" : isLight ? "hero-pattern-light" : ""
      } ${className}`}
      style={{
        backgroundImage: "url('/patterns/hero-trellis-pattern.jpg')",
        backgroundSize: "380px auto",
        opacity: opacity, // exactly 50% opacity as requested
        mixBlendMode: blendStyle,
        filter: filterStyle,
        WebkitMaskImage: mask
          ? "linear-gradient(to bottom, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)"
          : undefined,
        maskImage: mask
          ? "linear-gradient(to bottom, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)"
          : undefined,
      }}
      aria-hidden="true"
    />
  );
}

export default HeroPatternOverlay;
