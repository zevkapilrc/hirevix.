"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface SpatialPerspectiveFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
  perspective?: number;
  glareOpacity?: number;
}

/**
 * SpatialPerspectiveFrame — Hardware-accelerated CSS 3D pointer-reactive stage.
 * Uses pure MotionValues (zero React re-renders) and honors prefers-reduced-motion.
 */
export function SpatialPerspectiveFrame({
  children,
  className,
  innerClassName,
  maxTilt = 4,
  perspective = 1200,
}: SpatialPerspectiveFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const rotateX = useSpring(
    useTransform(pointerY, [0, 1], [maxTilt, -maxTilt]),
    { stiffness: 220, damping: 24, mass: 0.8 }
  );
  const rotateY = useSpring(
    useTransform(pointerX, [0, 1], [-maxTilt, maxTilt]),
    { stiffness: 220, damping: 24, mass: 0.8 }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    pointerY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div style={{ perspective }} className={cn("w-full", className)}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
              }
        }
        className={cn("w-full transition-shadow duration-300", innerClassName)}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * SpatialLayer — Elevates foreground UI widgets along the 3D Z-axis inside SpatialPerspectiveFrame.
 */
export function SpatialLayer({
  children,
  depth = 24,
  className,
}: {
  children: React.ReactNode;
  depth?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <div
      style={
        reduceMotion
          ? undefined
          : {
              transform: `translateZ(${depth}px)`,
              transformStyle: "preserve-3d",
            }
      }
      className={className}
    >
      {children}
    </div>
  );
}

export default SpatialPerspectiveFrame;
