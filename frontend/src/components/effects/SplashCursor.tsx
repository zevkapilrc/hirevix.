"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

/**
 * SplashCursor — Subtle hero-only cursor glow scoped strictly to its container.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function SplashCursor({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> }) {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const springX = useSpring(mouseX, { stiffness: 220, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 28 });
  const opacity = useMotionValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);

    const el = containerRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - 140);
      mouseY.set(e.clientY - rect.top - 140);
      opacity.set(1);
    };
    const onLeave = () => opacity.set(0);

    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [containerRef, mouseX, mouseY, opacity, reduceMotion]);

  if (!enabled || reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 w-[280px] h-[280px] rounded-full blur-[70px] z-0"
      style={{
        x: springX,
        y: springY,
        opacity,
        background:
          "radial-gradient(circle, rgba(16, 46, 39, 0.10) 0%, rgba(16, 185, 129, 0.04) 55%, transparent 75%)",
      }}
    />
  );
}

export default SplashCursor;
