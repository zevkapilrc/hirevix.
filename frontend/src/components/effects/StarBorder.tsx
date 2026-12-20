"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface StarBorderProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * StarBorder — Restrained animated perimeter shimmer for the primary hero CTA only.
 */
export function StarBorder({ children, className }: StarBorderProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("relative inline-flex rounded-[13px] p-[1.5px] overflow-hidden", className)}>
      {!reduceMotion ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[100%]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, rgba(16, 46, 39, 0.25) 60deg, rgba(196, 181, 253, 0.95) 95deg, rgba(16, 46, 39, 0.25) 130deg, transparent 180deg)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-primary-300/60"
        />
      )}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

export default StarBorder;
