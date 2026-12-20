"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { getScoreTier, HIREVIX_VIZ_PALETTE, toPercentage } from "./tokens";

export type ProgressTone = "auto" | "emerald" | "teal" | "cobalt" | "amber" | "crimson";

const TONE_COLOR_MAP: Record<Exclude<ProgressTone, "auto">, string> = {
  emerald: HIREVIX_VIZ_PALETTE.primary,
  teal: HIREVIX_VIZ_PALETTE.teal,
  cobalt: HIREVIX_VIZ_PALETTE.cobalt,
  amber: HIREVIX_VIZ_PALETTE.amber,
  crimson: HIREVIX_VIZ_PALETTE.crimson,
};

export interface ProgressIndicatorProps {
  label?: string;
  value: number | null | undefined;
  max?: number;
  target?: number;
  valueSuffix?: string;
  helperText?: string;
  tone?: ProgressTone;
  size?: "sm" | "md";
  showValue?: boolean;
  className?: string;
}

export function ProgressIndicator({
  label,
  value,
  max = 100,
  target,
  valueSuffix = "%",
  helperText,
  tone = "auto",
  size = "md",
  showValue = true,
  className,
}: ProgressIndicatorProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasValue = typeof value === "number" && Number.isFinite(value);
  const pct = hasValue ? toPercentage(value as number, max) : 0;
  const targetPct =
    typeof target === "number" && Number.isFinite(target) ? toPercentage(target, max) : null;

  const fillColor =
    tone === "auto"
      ? getScoreTier(hasValue ? (value as number) : 0, max).color
      : TONE_COLOR_MAP[tone];

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-baseline justify-between gap-2">
          {label && (
            <span className="font-sans text-xs sm:text-[13px] font-medium text-[#28252D] truncate">
              {label}
            </span>
          )}
          {showValue && (
            <span
              data-numeric="true"
              data-typography-role="dashboard-number"
              className="type-dashboard-number font-sans text-xs sm:text-[13px] font-semibold tabular-nums text-[#28252D] shrink-0"
            >
              {hasValue
                ? valueSuffix === "%"
                  ? `${pct}%`
                  : `${value}${valueSuffix}`
                : "—"}
            </span>
          )}
        </div>
      )}

      <div
        role="progressbar"
        aria-label={label || "Progress"}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={hasValue ? Math.round(value as number) : undefined}
        className={cn(
          "relative w-full overflow-hidden rounded-full bg-[#E6E1EC]",
          size === "sm" ? "h-1.5" : "h-2"
        )}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${hasValue ? pct : 0}%`,
            backgroundColor: fillColor,
            transition: prefersReducedMotion
              ? "none"
              : "width 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        {targetPct !== null && (
          <div
            aria-hidden="true"
            title={`Target benchmark: ${targetPct}%`}
            className="absolute inset-y-0 w-0.5 bg-[#28252D]/40"
            style={{ left: `${targetPct}%` }}
          />
        )}
      </div>

      {helperText && (
        <p className="font-sans text-[11px] font-normal text-[#7E778B] leading-snug m-0">
          {helperText}
        </p>
      )}
    </div>
  );
}

export interface SegmentedProgressProps {
  completed: number;
  total: number;
  label?: string;
  className?: string;
}

export function SegmentedProgress({
  completed,
  total,
  label,
  className,
}: SegmentedProgressProps) {
  const safeTotal = Math.max(1, Math.min(24, Math.round(total)));
  const safeDone = Math.max(0, Math.min(safeTotal, Math.round(completed)));

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {label && (
        <div className="flex items-center justify-between text-xs">
          <span className="font-sans font-medium text-[#575163]">{label}</span>
          <span
            data-numeric="true"
            className="type-dashboard-number font-sans font-semibold tabular-nums text-[#28252D]"
          >
            {safeDone}/{safeTotal}
          </span>
        </div>
      )}
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${safeTotal}, minmax(0, 1fr))` }}>
        {Array.from({ length: safeTotal }).map((_, idx) => {
          const isFilled = idx < safeDone;
          return (
            <span
              key={idx}
              aria-hidden="true"
              className={cn(
                "h-1.5 rounded-full transition-colors",
                isFilled ? "bg-[#5F4A8B]" : "bg-[#E6E1EC]"
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
