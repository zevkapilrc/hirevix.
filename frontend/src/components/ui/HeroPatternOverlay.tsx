"use client";

import React from "react";
import { cn } from "@/src/lib/utils";

export interface HeroPatternOverlayProps {
  className?: string;
  opacity?: number;
  mask?: boolean;
  variant?: "auto" | "light" | "dark";
  pattern?: "dots" | "blueprint" | "mesh";
}

/**
 * HeroPatternOverlay — Atmospheric drafting dots or subtle coordinate matrix
 */
export function HeroPatternOverlay({
  className,
  opacity = 0.7,
  mask = true,
  variant = "auto",
  pattern = "dots",
}: HeroPatternOverlayProps) {
  const isDark = variant === "dark";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none absolute inset-0",
        isDark ? "opacity-35" : "",
        className
      )}
      style={{
        opacity,
        backgroundImage: isDark
          ? "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)"
          : pattern === "blueprint"
          ? "radial-gradient(rgba(100,116,139,0.22) 1.2px, transparent 1.2px)"
          : "radial-gradient(rgba(22,27,29,0.10) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        WebkitMaskImage: mask
          ? "radial-gradient(ellipse 82% 78% at 50% 42%, #000 58%, transparent 100%)"
          : undefined,
        maskImage: mask
          ? "radial-gradient(ellipse 82% 78% at 50% 42%, #000 58%, transparent 100%)"
          : undefined,
      }}
    />
  );
}

export interface HomeHeroBackdropProps {
  className?: string;
  opacity?: number;
  variant?: "auto" | "light" | "dark";
  mode?: "mesh" | "checker" | "blueprint" | "subtle";
}

/**
 * HomeHeroBackdrop — Warm luminous Mint-Cyan-Violet mist inspired by modern
 * SaaS craftsmanship while avoiding sterile grey wireframe cages.
 */
export function HomeHeroBackdrop({
  className,
  opacity = 0.75,
  variant = "auto",
  mode = "mesh",
}: HomeHeroBackdropProps) {
  const isDark = variant === "dark";

  if (isDark) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none select-none absolute inset-0 overflow-hidden bg-[#161B1D]",
          className
        )}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 72% 40%, rgba(45,192,141,0.14), transparent 72%), radial-gradient(ellipse 45% 45% at 24% 70%, rgba(101,84,192,0.14), transparent 72%)",
          }}
        />
        <HeroPatternOverlay opacity={0.28} variant="dark" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none absolute inset-0 overflow-hidden",
        mode === "checker"
          ? "bg-enhancv-checker-mesh"
          : mode === "blueprint"
          ? "bg-enhancv-blueprint"
          : mode === "subtle"
          ? "bg-gradient-to-b from-[#FAFBFD] via-white to-white"
          : "bg-enhancv-hero-mesh",
        className
      )}
    >
      {mode !== "blueprint" && (
        <HeroPatternOverlay opacity={Math.min(0.45, opacity * 0.55)} variant="light" />
      )}
    </div>
  );
}

export default HeroPatternOverlay;
