"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface ParallaxScrollStageProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * ParallaxScrollStage — Subtle scroll-driven vertical depth translation with reduced-motion safety.
 */
export function ParallaxScrollStage({
  children,
  offset = 24,
  className,
}: ParallaxScrollStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={reduceMotion ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}

export default ParallaxScrollStage;
