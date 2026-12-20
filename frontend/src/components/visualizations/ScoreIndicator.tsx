"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  clampScore,
  computeArcGeometry,
  getScoreTier,
  HIREVIX_VIZ_PALETTE,
  toPercentage,
} from "./tokens";

export interface ScoreIndicatorProps {
  score: number | null | undefined;
  maxScore?: number;
  previousScore?: number | null;
  label?: string;
  sublabel?: string;
  variant?: "ring" | "arc" | "semi" | "compact";
  size?: "sm" | "md" | "lg" | "xl" | number;
  strokeColor?: string;
  trackColor?: string;
  showPercentage?: boolean;
  showTierBadge?: boolean;
  provenanceLabel?: string;
  animate?: boolean;
  className?: string;
}

const PRESET_SIZES = {
  sm: { dim: 68, stroke: 5, textClass: "text-base", labelClass: "text-[10px]" },
  md: { dim: 104, stroke: 7, textClass: "text-2xl", labelClass: "text-[11px]" },
  lg: { dim: 144, stroke: 9, textClass: "text-4xl", labelClass: "text-xs" },
  xl: { dim: 180, stroke: 11, textClass: "text-5xl", labelClass: "text-xs" },
} as const;

export function ScoreIndicator({
  score,
  maxScore = 100,
  previousScore,
  label,
  sublabel,
  variant = "ring",
  size = "md",
  strokeColor,
  trackColor = HIREVIX_VIZ_PALETTE.track,
  showPercentage = false,
  showTierBadge = false,
  provenanceLabel,
  animate = true,
  className,
}: ScoreIndicatorProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasValue = typeof score === "number" && Number.isFinite(score);
  const clamped = hasValue ? clampScore(score as number, maxScore) : 0;
  const pct = hasValue ? toPercentage(clamped, maxScore) : 0;
  const tierMeta = getScoreTier(clamped, maxScore);
  const resolvedStroke = strokeColor || tierMeta.color;

  const [displayValue, setDisplayValue] = useState<number>(
    animate && !prefersReducedMotion ? 0 : Math.round(clamped)
  );

  useEffect(() => {
    if (!hasValue) {
      setDisplayValue(0);
      return;
    }
    const target = Math.round(clamped);
    if (!animate || prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }
    let rafId = 0;
    const startTime = performance.now();
    const duration = 700;
    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [clamped, hasValue, animate, prefersReducedMotion]);

  const delta =
    hasValue && typeof previousScore === "number" && Number.isFinite(previousScore)
      ? Math.round(clamped - clampScore(previousScore, maxScore))
      : null;

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2.5 rounded-xl border px-3 py-1.5 bg-[#FFFFFF]",
          className
        )}
        style={{ borderColor: hasValue ? tierMeta.border : HIREVIX_VIZ_PALETTE.border }}
      >
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full shrink-0"
          style={{ backgroundColor: hasValue ? resolvedStroke : HIREVIX_VIZ_PALETTE.inkMuted }}
        />
        {label && (
          <span className="type-tech-label font-mono text-[11px] font-normal text-[#575163]">
            {label}
          </span>
        )}
        <span
          data-numeric="true"
          data-typography-role="dashboard-number"
          className="type-dashboard-number font-sans text-sm font-semibold tabular-nums text-[#28252D]"
        >
          {hasValue ? (showPercentage ? `${pct}%` : `${Math.round(clamped)}/${maxScore}`) : "—"}
        </span>
        {showTierBadge && hasValue && (
          <span
            className="rounded-md px-1.5 py-0.5 text-[10px] font-medium"
            style={{ backgroundColor: tierMeta.bg, color: tierMeta.textColor }}
          >
            {tierMeta.shortLabel}
          </span>
        )}
      </div>
    );
  }

  const isNumeric = typeof size === "number";
  const preset = !isNumeric ? PRESET_SIZES[size] : null;
  const dimension = isNumeric ? Math.max(48, size) : preset!.dim;
  const strokeWidth = isNumeric
    ? Math.max(4, Math.round(dimension * 0.075))
    : preset!.stroke;
  const textClass = isNumeric
    ? dimension < 80
      ? "text-base"
      : dimension < 120
      ? "text-2xl"
      : "text-4xl"
    : preset!.textClass;
  const labelClass = isNumeric ? "text-[10px]" : preset!.labelClass;

  if (variant === "semi") {
    const viewW = 140;
    const viewH = 82;
    const radius = 54;
    const arcLen = Math.PI * radius;
    const offset = hasValue ? arcLen * (1 - pct / 100) : arcLen;
    const displayH = Math.round((dimension * viewH) / viewW);

    return (
      <div className={cn("inline-flex flex-col items-center text-center select-none", className)}>
        <div
          className="relative flex items-end justify-center"
          style={{ width: dimension, height: displayH }}
        >
          <svg
            viewBox={`0 0 ${viewW} ${viewH}`}
            className="w-full h-full overflow-visible"
            role="img"
            aria-label={`${label || "Score"}: ${hasValue ? `${Math.round(clamped)} out of ${maxScore}` : "Not available"}`}
          >
            <path
              d="M 16 70 A 54 54 0 0 1 124 70"
              fill="none"
              stroke={trackColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            {hasValue && (
              <path
                d="M 16 70 A 54 54 0 0 1 124 70"
                fill="none"
                stroke={resolvedStroke}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={arcLen}
                strokeDashoffset={offset}
                style={{
                  transition: prefersReducedMotion
                    ? "none"
                    : "stroke-dashoffset 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            )}
          </svg>
          <div className="absolute inset-x-0 bottom-0.5 flex flex-col items-center">
            <span
              data-numeric="true"
              data-typography-role="dashboard-number"
              className={cn(
                "type-dashboard-number font-sans font-semibold tabular-nums leading-none text-[#28252D]",
                textClass
              )}
            >
              {hasValue ? `${displayValue}${showPercentage ? "%" : ""}` : "—"}
            </span>
          </div>
        </div>

        {label && (
          <span
            className={cn(
              "type-tech-label mt-2 font-mono font-normal uppercase tracking-[0.1em] text-[#7E778B]",
              labelClass
            )}
          >
            {label}
          </span>
        )}
        {sublabel && <span className="mt-0.5 text-xs text-[#575163]">{sublabel}</span>}
        {showTierBadge && hasValue && (
          <span
            className="mt-1.5 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
            style={{
              backgroundColor: tierMeta.bg,
              borderColor: tierMeta.border,
              color: tierMeta.textColor,
            }}
          >
            {tierMeta.label}
          </span>
        )}
      </div>
    );
  }

  const isArc = variant === "arc";
  const geom = computeArcGeometry(dimension, strokeWidth, clamped, maxScore, isArc ? 0.75 : 1);
  const center = dimension / 2;
  const rotationDeg = isArc ? 135 : -90;

  return (
    <div className={cn("inline-flex flex-col items-center justify-center text-center select-none", className)}>
      <div className="relative flex items-center justify-center" style={{ width: dimension, height: dimension }}>
        <svg
          width={dimension}
          height={dimension}
          viewBox={`0 0 ${dimension} ${dimension}`}
          role="img"
          aria-label={`${label || "Score"}: ${hasValue ? `${Math.round(clamped)} out of ${maxScore}` : "Not available"}`}
        >
          <circle
            cx={center}
            cy={center}
            r={geom.radius}
            fill="none"
            stroke={trackColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={isArc ? `${geom.arcLength} ${geom.gapLength}` : undefined}
            transform={`rotate(${rotationDeg} ${center} ${center})`}
          />
          {hasValue && (
            <circle
              cx={center}
              cy={center}
              r={geom.radius}
              fill="none"
              stroke={resolvedStroke}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={
                isArc
                  ? `${geom.arcLength} ${geom.circumference}`
                  : `${geom.circumference}`
              }
              strokeDashoffset={geom.dashOffset}
              transform={`rotate(${rotationDeg} ${center} ${center})`}
              style={{
                transition: prefersReducedMotion
                  ? "none"
                  : "stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          )}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-2">
          <div className="flex items-baseline justify-center">
            <span
              data-numeric="true"
              data-typography-role="dashboard-number"
              className={cn(
                "type-dashboard-number font-sans font-semibold tabular-nums tracking-tight leading-none text-[#28252D]",
                textClass
              )}
            >
              {hasValue ? displayValue : "—"}
            </span>
            {hasValue && showPercentage && (
              <span className="ml-0.5 text-xs font-medium text-[#7E778B]">%</span>
            )}
          </div>
          {label && (
            <span
              className={cn(
                "type-tech-label mt-1 font-mono font-normal uppercase tracking-[0.08em] text-[#7E778B]",
                labelClass
              )}
            >
              {label}
            </span>
          )}
        </div>
      </div>

      {(showTierBadge || delta !== null || sublabel || provenanceLabel) && (
        <div className="mt-2.5 flex flex-col items-center gap-1">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {showTierBadge && hasValue && (
              <span
                className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                style={{
                  backgroundColor: tierMeta.bg,
                  borderColor: tierMeta.border,
                  color: tierMeta.textColor,
                }}
              >
                {tierMeta.label}
              </span>
            )}
            {delta !== null && delta !== 0 && (
              <span
                data-numeric="true"
                className={cn(
                  "type-dashboard-number inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                  delta > 0
                    ? "bg-[#ECF4F1] border-[#C5DBD2] text-[#5F4A8B]"
                    : "bg-[#FEF2F2] border-[#FECACA] text-[#B42318]"
                )}
              >
                {delta > 0 ? `+${delta}` : delta} pts
              </span>
            )}
          </div>
          {sublabel && <span className="text-xs text-[#575163]">{sublabel}</span>}
          {provenanceLabel && (
            <span className="type-tech-label font-mono text-[10px] font-normal text-[#7E778B]">
              {provenanceLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
