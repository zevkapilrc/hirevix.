"use client";

import React, { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export interface HeroMeshProps {
  children?: React.ReactNode;
  className?: string;
  variant?: "hero" | "universities" | "strip" | "default";
  showBottomTransition?: boolean;
  gradientAngle?: string;
  forceInverse?: boolean;
}

/**
 * Hirevix. HeroMesh — Official Deep Wine & Warm Ivory Architecture
 * Features Milk Canvas (#F7F5F2), Soft Plum Tints (#F4F6F9), fine borders (#E6E1EC),
 * and architectural hairline curves in restrained rose (#E5457B) & muted gold (#F59E0B).
 */
export function HeroMesh({
  children,
  className,
  variant = "hero",
  showBottomTransition = true,
  gradientAngle,
  forceInverse = false,
}: HeroMeshProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // Performance optimization: Pause animations when offscreen
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const isStrip = variant === "strip";

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden select-none hero-container bg-[#FFFFFF] text-navy-900",
        className
      )}
    >
      {/* ── 1. Top Refined Hairline Border ── */}
      <div
        className="absolute top-0 inset-x-0 h-[1px] bg-slate-200/60 pointer-events-none z-20"
        aria-hidden="true"
      />

      {/* ── 2. Royal Lavender Gradient + Uploaded Architectural Hero Pattern ── */}
      <HomeHeroBackdrop mode="mesh" />

      {/* ── 4. Pure White Canvas ── */}

      {/* ── 5. Foreground Content Slot ── */}
      <div className="relative z-10">{children}</div>

      {/* ── 6. Bottom Smooth Seamless Transition into Page Canvas ── */}
      {showBottomTransition && !isStrip && (
        <div
          className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none z-[5]"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(255, 255, 255, 0.8) 50%, #FFFFFF 100%)",
          }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

export default HeroMesh;
