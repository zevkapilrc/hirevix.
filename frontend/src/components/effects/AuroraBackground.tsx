"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface AuroraBackgroundProps {
  className?: string;
}

/**
 * AuroraBackground — Architectural Porcelain & Muted Sage hero texture overlay.
 * GPU-only transforms, zero layout shift, respects prefers-reduced-motion.
 */
export function AuroraBackground({ className }: AuroraBackgroundProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none bg-page",
        className
      )}
    >
      {/* Seamless Damask Hero Pattern with calibrated opacity & soft radial mask */}
      <div
        className="absolute inset-0 mix-blend-multiply opacity-[0.22]"
        style={{
          backgroundImage: "url('/images/hero-damask-pattern.jpg')",
          backgroundRepeat: "repeat",
          backgroundSize: "460px auto",
          backgroundPosition: "center top",
          filter: "saturate(0.65) contrast(1.02)",
          WebkitMaskImage:
            "radial-gradient(ellipse 94% 88% at 54% 44%, #000 46%, rgba(0,0,0,0.40) 80%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 94% 88% at 54% 44%, #000 46%, rgba(0,0,0,0.40) 80%, transparent 100%)",
        }}
      />

      {/* Soft readability vignette behind hero headline */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 60% at 26% 46%, rgba(247,245,239,0.72) 0%, transparent 74%)",
        }}
      />

      {/* Subtle Midnight Forest architectural wash */}
      <motion.div
        className="absolute -top-32 right-[12%] h-[420px] w-[540px] rounded-full blur-[96px]"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 46, 39, 0.08) 0%, rgba(45, 94, 79, 0.04) 55%, transparent 75%)",
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 18, -10, 0],
                y: [0, -14, 10, 0],
                scale: [1, 1.04, 0.98, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary soft Muted Sage wash */}
      <motion.div
        className="absolute -top-16 left-[8%] h-[340px] w-[420px] rounded-full blur-[90px]"
        style={{
          background:
            "radial-gradient(circle, rgba(227, 237, 232, 0.45) 0%, rgba(45, 94, 79, 0.04) 50%, transparent 75%)",
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -16, 12, 0],
                y: [0, 12, -8, 0],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Bottom fade into clean white canvas */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-page to-transparent" />
    </div>
  );
}

export default AuroraBackground;
