"use client";

import React, { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  subtext?: string;
  className?: string;
}

export function StatCard({
  value,
  suffix = "",
  prefix = "",
  label,
  subtext,
  className,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1800;
          const startTime = performance.now();

          const update = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            // Ease out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.floor(ease * value));

            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              setDisplayValue(value);
            }
          };
          requestAnimationFrame(update);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-[14px] bg-[#FFFCF7] border border-[#E7E3F5] p-5",
        "shadow-[0_2px_8px_rgba(37,35,38,0.04)] text-left select-none",
        className
      )}
    >
      <div className="font-display text-3xl sm:text-4xl font-semibold text-[#1B1535] tracking-tight leading-none mb-2">
        {prefix}
        <span className="font-mono tabular-nums">{displayValue}</span>
        {suffix}
      </div>
      <div className="font-mono text-xs uppercase tracking-wider text-[#17143F] font-semibold mb-1">
        {label}
      </div>
      {subtext && (
        <p className="font-ui text-xs text-[#6B6585] leading-relaxed">
          {subtext}
        </p>
      )}
    </div>
  );
}
