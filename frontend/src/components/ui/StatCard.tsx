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
        "rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] p-5",
        "shadow-[0_2px_8px_rgba(37,35,38,0.04)] text-left select-none",
        className
      )}
    >
      <div
        data-numeric="true"
        data-typography-role="dashboard-number"
        className="type-dashboard-number font-sans text-3xl sm:text-4xl font-semibold text-[#28252D] tracking-tight leading-none mb-2 tabular-nums"
      >
        {prefix}
        <span>{displayValue}</span>
        {suffix}
      </div>
      <div className="type-tech-label font-mono text-xs uppercase tracking-wider text-[#28252D] font-normal mb-1">
        {label}
      </div>
      {subtext && (
        <p className="type-body font-sans text-xs font-normal text-[#7E778B] leading-relaxed">
          {subtext}
        </p>
      )}
    </div>
  );
}
