"use client";

import React from "react";
import { cn } from "@/src/lib/utils";

export interface HeroPatternOverlayProps {
  className?: string;
  opacity?: number;
  mask?: boolean;
  variant?: "auto" | "light" | "dark";
  pattern?: "luxury" | "dots" | "blueprint" | "mesh";
}

export function HeroPatternOverlay({
  className,
  opacity,
  mask = true,
  variant = "auto",
  pattern = "luxury",
}: HeroPatternOverlayProps) {
  const isDark = variant === "dark";

  if (pattern === "dots" || pattern === "blueprint") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none select-none absolute inset-0",
          className
        )}
        style={{
          opacity: opacity ?? (isDark ? 0.35 : 0.72),
          backgroundImage: isDark
            ? "radial-gradient(rgba(212,204,240,0.18) 1.25px, transparent 1.25px)"
            : "radial-gradient(rgba(128,100,216,0.24) 1.3px, transparent 1.3px)",
          backgroundSize: "22px 22px",
          WebkitMaskImage: mask
            ? "radial-gradient(ellipse 88% 82% at 50% 45%, #000 58%, transparent 100%)"
            : undefined,
          maskImage: mask
            ? "radial-gradient(ellipse 88% 82% at 50% 45%, #000 58%, transparent 100%)"
            : undefined,
        }}
      />
    );
  }

  // Default: Seamless luxury geometric pattern tile layered over gradients
  const resolvedOpacity = isDark
    ? opacity ?? 0.20
    : opacity !== undefined
    ? Math.max(0.18, Math.min(0.26, opacity))
    : 0.22;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none absolute inset-0",
        className
      )}
      style={{
        opacity: resolvedOpacity,
        backgroundImage: isDark
          ? "url('/images/hero-luxury-pattern-dark.png')"
          : "url('/images/hero-luxury-pattern.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "440px auto",
        backgroundPosition: "center top",
        WebkitMaskImage: mask
          ? "radial-gradient(ellipse 96% 90% at 52% 44%, #000 54%, rgba(0,0,0,0.40) 84%, transparent 100%)"
          : undefined,
        maskImage: mask
          ? "radial-gradient(ellipse 96% 90% at 52% 44%, #000 54%, rgba(0,0,0,0.40) 84%, transparent 100%)"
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
 * HomeHeroBackdrop — Seamless architectural pattern + Royal Lavender (#8064D8) gradient depth
 */
export function HomeHeroBackdrop({
  className,
  opacity = 0.22,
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
              "radial-gradient(ellipse 62% 54% at 72% 38%, rgba(128,100,216,0.32), transparent 72%), radial-gradient(ellipse 50% 48% at 22% 72%, rgba(91,63,217,0.22), transparent 74%), linear-gradient(155deg, #130F26 0%, #17132B 55%, #231B45 100%)",
          }}
        />
        <HeroPatternOverlay opacity={0.20} variant="dark" pattern="luxury" />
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
          ? "bg-gradient-to-br from-[#FBF9FF] via-[#F2ECFE] to-[#FFFFFF]"
          : "bg-enhancv-hero-mesh",
        className
      )}
    >
      <HeroPatternOverlay
        opacity={mode === "subtle" ? Math.min(0.19, opacity) : opacity}
        variant="light"
        pattern="luxury"
      />
      {/* Gentle atmospheric highlight behind hero text block for effortless reading contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 64% at 32% 44%, rgba(255,255,255,0.52) 0%, transparent 72%), radial-gradient(ellipse 54% 50% at 76% 36%, rgba(128,100,216,0.10) 0%, transparent 72%)",
        }}
      />
    </div>
  );
}

export default HeroPatternOverlay;
