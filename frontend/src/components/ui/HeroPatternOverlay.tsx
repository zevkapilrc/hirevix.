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
    if (!isDark) {
      return null;
    }
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none select-none absolute inset-0",
          className
        )}
        style={{
          opacity: opacity ?? 0.35,
          backgroundImage:
            "radial-gradient(rgba(226,232,240,0.16) 1.2px, transparent 1.2px)",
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

  // Default: Seamless architectural slate geometric pattern over multi-hue gradient
  const resolvedOpacity = isDark
    ? opacity ?? 0.18
    : opacity !== undefined
    ? Math.max(0.16, Math.min(0.24, opacity))
    : 0.20;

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
 * HomeHeroBackdrop — Sapphire, Indigo Mist & Ivory Slate atmospheric hero with geometric motif
 */
export function HomeHeroBackdrop({
  className,
  opacity = 0.20,
  variant = "auto",
  mode = "mesh",
}: HomeHeroBackdropProps) {
  const isDark = variant === "dark";

  if (isDark) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none select-none absolute inset-0 overflow-hidden bg-[#0B1120]",
          className
        )}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 62% 54% at 72% 38%, rgba(56,189,248,0.18), transparent 72%), radial-gradient(ellipse 52% 48% at 22% 72%, rgba(128,100,216,0.16), transparent 74%), linear-gradient(155deg, #090D16 0%, #0F172A 55%, #162238 100%)",
          }}
        />
        <HeroPatternOverlay opacity={0.18} variant="dark" pattern="luxury" />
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
          ? "bg-gradient-to-br from-[#FFFFFF] via-[#F4F7FC] to-[#EEF3FB]"
          : "bg-enhancv-hero-mesh",
        className
      )}
    >
      <HeroPatternOverlay
        opacity={mode === "subtle" ? Math.min(0.18, opacity) : opacity}
        variant="light"
        pattern="luxury"
      />
      {/* Gentle sapphire-indigo atmospheric highlight behind hero copy for effortless contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 64% at 32% 44%, rgba(255,255,255,0.58) 0%, transparent 72%), radial-gradient(ellipse 54% 50% at 76% 34%, rgba(59,130,246,0.08) 0%, transparent 72%), radial-gradient(ellipse 46% 42% at 20% 80%, rgba(128,100,216,0.06) 0%, transparent 74%)",
        }}
      />
    </div>
  );
}

export default HeroPatternOverlay;
