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

export function HeroPatternOverlay({
  className,
  opacity = 0.65,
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
          ? "radial-gradient(rgba(128,100,216,0.22) 1.2px, transparent 1.2px)"
          : "radial-gradient(rgba(128,100,216,0.13) 1px, transparent 1px)",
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
 * HomeHeroBackdrop — Luminous Royal Lavender (#8064D8) mist & coordinate matrix
 */
export function HomeHeroBackdrop({
  className,
  opacity = 0.72,
  variant = "auto",
  mode = "mesh",
}: HomeHeroBackdropProps) {
  const isDark = variant === "dark";

  if (isDark) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none select-none absolute inset-0 overflow-hidden bg-[#17132B]",
          className
        )}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 72% 40%, rgba(128,100,216,0.24), transparent 72%), radial-gradient(ellipse 45% 45% at 24% 70%, rgba(91,63,217,0.16), transparent 72%)",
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
          ? "bg-gradient-to-b from-[#FAF9FE] via-white to-white"
          : "bg-enhancv-hero-mesh",
        className
      )}
    >
      {mode !== "blueprint" && (
        <HeroPatternOverlay opacity={Math.min(0.42, opacity * 0.52)} variant="light" />
      )}
    </div>
  );
}

export default HeroPatternOverlay;
