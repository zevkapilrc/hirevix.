"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface ShinyTextProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * ShinyText — Subtle metallic sheen pass for eyebrow badges.
 * Zero layout shift; static when prefers-reduced-motion is enabled.
 */
export function ShinyText({ children, className }: ShinyTextProps) {
  const reduceMotion = useReducedMotion();

  return (
    <span className={cn("relative inline-flex items-center overflow-hidden", className)}>
      <span className="relative z-10">{children}</span>
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent skew-x-[-18deg]"
          animate={{ x: ["0%", "420%"] }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            repeatDelay: 2.8,
            ease: "easeInOut",
          }}
        />
      )}
    </span>
  );
}

export default ShinyText;
