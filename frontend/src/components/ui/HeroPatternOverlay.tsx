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
  opacity = 0.06, // whisper-quiet subtle lattice watermark over soft ambient tones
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

export interface HomeHeroBackdropProps {
  className?: string;
  opacity?: number;
  variant?: "auto" | "light" | "dark";
}

/**
 * HomeHeroBackdrop
 * Clean Home Page hero atmospheric background layer shared across every page hero section:
 * aurora glow mesh, subtle cyber grid, soft violet & peach ambient glow orbs,
 * and the calibrated 18% black trellis architectural pattern overlay (with zero noisy SVG curves/text).
 * Always mount inside a `relative isolate overflow-hidden bg-white` hero container
 * with foreground content inside `relative z-10`.
 */
export function HomeHeroBackdrop({
  className = "",
  opacity = 0.06,
  variant = "auto",
}: HomeHeroBackdropProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      <div className="bg-aurora-glow opacity-75" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-10 z-0"
        aria-hidden="true"
      />
      <div
        className="absolute top-[-100px] left-[-60px] w-[580px] h-[580px] bg-violet-600/8 rounded-full blur-[140px] pointer-events-none z-0"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
        aria-hidden="true"
      />
      <div
        className="absolute top-[80px] right-[-80px] w-[620px] h-[620px] bg-peach/10 rounded-full blur-[150px] pointer-events-none z-0"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
        aria-hidden="true"
      />
      <HeroPatternOverlay opacity={opacity} variant={variant} />
    </div>
  );
}

export default HeroPatternOverlay;
