"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

/**
 * CountUp — Scroll-triggered numeric counter with tabular-nums.
 * Honors prefers-reduced-motion by rendering target value immediately.
 */
export function CountUp({
  to,
  from = 0,
  duration = 0.65,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(to);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (reduceMotion) {
      setValue(to);
      return;
    }
    if (!inView) return;

    const startValue = hasAnimatedRef.current ? value : from;
    hasAnimatedRef.current = true;
    const controls = animate(startValue, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setValue(latest);
      },
    });
    return () => controls.stop();
  }, [inView, from, to, duration, reduceMotion]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default CountUp;
