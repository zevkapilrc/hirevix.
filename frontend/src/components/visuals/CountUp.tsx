"use client";
import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface CountUpProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * CountUp - animates a number from 0 to `end` when scrolled into view.
 * Triggers once. prefers-reduced-motion: shows final value immediately.
 */
export function CountUp({
  end,
  prefix = "",
  suffix = "",
  duration = 1800,
  className = "",
  style,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [value, setValue] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPrefersReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) { setValue(end); return; }

    const startTime = performance.now();
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    const raf = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setValue(Math.round(easeOut(progress) * end));
      if (progress < 1) requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);
  }, [isInView, end, duration, prefersReduced]);

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}{value.toLocaleString()}{suffix}
    </span>
  );
}
