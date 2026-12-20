"use client";

import React, { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChartTooltip, EmptyChartState } from "./VisualizationCard";
import { computeSeriesMax, HIREVIX_VIZ_PALETTE } from "./tokens";

export interface BarDatum {
  label: string;
  value: number;
  secondaryValue?: number;
  color?: string;
  hint?: string;
}

export interface PremiumBarChartProps {
  data: BarDatum[];
  layout?: "horizontal" | "vertical";
  primaryLabel?: string;
  secondaryLabel?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  maxValue?: number;
  height?: number;
  primaryColor?: string;
  secondaryColor?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  onBarClick?: (item: BarDatum) => void;
  className?: string;
}

export function PremiumBarChart({
  data,
  layout = "horizontal",
  primaryLabel = "Value",
  secondaryLabel = "Benchmark",
  valuePrefix = "",
  valueSuffix = "",
  maxValue,
  height = 220,
  primaryColor = HIREVIX_VIZ_PALETTE.primary,
  secondaryColor = HIREVIX_VIZ_PALETTE.cobalt,
  emptyTitle,
  emptyDescription,
  onBarClick,
  className,
}: PremiumBarChartProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return (
      <EmptyChartState
        title={emptyTitle || "No category comparison data"}
        description={emptyDescription || "Records for this breakdown will appear once telemetry is captured."}
        height={height}
      />
    );
  }

  const hasSecondary = data.some((d) => typeof d.secondaryValue === "number");
  const allValues = data.flatMap((d) =>
    typeof d.secondaryValue === "number" ? [d.value, d.secondaryValue] : [d.value]
  );
  const scaleMax = maxValue && maxValue > 0 ? maxValue : computeSeriesMax(allValues, 1);

  if (layout === "horizontal") {
    return (
      <div className={cn("space-y-3", className)} role="list" aria-label={primaryLabel}>
        {data.map((item, idx) => {
          const val = Number.isFinite(item.value) ? Math.max(0, item.value) : 0;
          const pct = Math.min(100, Math.round((val / scaleMax) * 100));
          const secVal =
            typeof item.secondaryValue === "number" && Number.isFinite(item.secondaryValue)
              ? Math.max(0, item.secondaryValue)
              : null;
          const secPct = secVal !== null ? Math.min(100, Math.round((secVal / scaleMax) * 100)) : null;
          const barFill = item.color || primaryColor;
          const isHovered = hoveredIdx === idx;

          return (
            <div
              key={`${item.label}-${idx}`}
              role="listitem"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={onBarClick ? () => onBarClick(item) : undefined}
              className={cn(
                "group rounded-xl p-2 -mx-2 transition-colors",
                isHovered && "bg-[#F7FAF9]",
                onBarClick && "cursor-pointer"
              )}
            >
              <div className="flex items-baseline justify-between gap-3 mb-1.5">
                <div className="min-w-0">
                  <span className="font-sans text-xs sm:text-[13px] font-medium text-[#28252D] block truncate">
                    {item.label}
                  </span>
                  {item.hint && (
                    <span className="font-sans text-[11px] font-normal text-[#7E778B] block truncate">
                      {item.hint}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {secVal !== null && (
                    <span
                      data-numeric="true"
                      className="type-dashboard-number font-sans text-[11px] font-medium tabular-nums text-[#7E778B]"
                    >
                      {secondaryLabel}: {valuePrefix}
                      {secVal.toLocaleString("en-IN")}
                      {valueSuffix}
                    </span>
                  )}
                  <span
                    data-numeric="true"
                    data-typography-role="dashboard-number"
                    className="type-dashboard-number font-sans text-xs sm:text-[13px] font-semibold tabular-nums text-[#28252D]"
                  >
                    {valuePrefix}
                    {val.toLocaleString("en-IN")}
                    {valueSuffix}
                  </span>
                </div>
              </div>

              <div className="relative h-2.5 w-full rounded-full bg-[#E6E1EC] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: barFill,
                    transition: prefersReducedMotion
                      ? "none"
                      : "width 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
                {secPct !== null && (
                  <div
                    aria-hidden="true"
                    title={`${secondaryLabel}: ${valuePrefix}${secVal?.toLocaleString("en-IN")}${valueSuffix}`}
                    className="absolute inset-y-0 w-0.5 bg-[#2B5B84]"
                    style={{ left: `${secPct}%` }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Vertical Bar Chart (SVG)
  const svgW = 640;
  const svgH = Math.max(180, height);
  const padL = 36;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const innerW = svgW - padL - padR;
  const innerH = svgH - padT - padB;
  const slotW = innerW / Math.max(1, data.length);
  const barGroupW = Math.min(44, slotW * 0.62);
  const singleBarW = hasSecondary ? Math.max(8, barGroupW * 0.44) : barGroupW;
  const activeItem = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <div className={cn("relative w-full select-none", className)}>
      {activeItem && hoveredIdx !== null && (
        <div
          className="hidden sm:block absolute top-1 right-2 z-20"
          aria-live="polite"
        >
          <ChartTooltip
            title={activeItem.label}
            rows={[
              {
                label: primaryLabel,
                value: `${valuePrefix}${activeItem.value.toLocaleString("en-IN")}${valueSuffix}`,
                color: activeItem.color || primaryColor,
              },
              ...(typeof activeItem.secondaryValue === "number"
                ? [
                    {
                      label: secondaryLabel,
                      value: `${valuePrefix}${activeItem.secondaryValue.toLocaleString("en-IN")}${valueSuffix}`,
                      color: secondaryColor,
                    },
                  ]
                : []),
            ]}
            hint={activeItem.hint}
          />
        </div>
      )}

      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={`${primaryLabel} bar chart`}
      >
        {[0.25, 0.5, 0.75, 1].map((frac) => {
          const y = padT + innerH * (1 - frac);
          const tickVal = Math.round(scaleMax * frac);
          return (
            <g key={frac}>
              <line
                x1={padL}
                y1={y}
                x2={svgW - padR}
                y2={y}
                stroke={HIREVIX_VIZ_PALETTE.grid}
                strokeDasharray="3 3"
              />
              <text
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                fill={HIREVIX_VIZ_PALETTE.inkMuted}
                fontSize="10"
                fontFamily="var(--font-technical-label)"
              >
                {tickVal}
              </text>
            </g>
          );
        })}

        <line
          x1={padL}
          y1={padT + innerH}
          x2={svgW - padR}
          y2={padT + innerH}
          stroke={HIREVIX_VIZ_PALETTE.border}
        />

        {data.map((d, i) => {
          const centerX = padL + slotW * i + slotW / 2;
          const val = Math.max(0, d.value);
          const barH = Math.max(val > 0 ? 3 : 0, (val / scaleMax) * innerH);
          const barY = padT + innerH - barH;
          const fill = d.color || primaryColor;
          const secVal = typeof d.secondaryValue === "number" ? Math.max(0, d.secondaryValue) : null;
          const secH = secVal !== null ? Math.max(secVal > 0 ? 3 : 0, (secVal / scaleMax) * innerH) : 0;
          const isHovered = hoveredIdx === i;

          return (
            <g
              key={`${d.label}-${i}`}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={onBarClick ? () => onBarClick(d) : undefined}
              className={onBarClick ? "cursor-pointer" : "cursor-default"}
            >
              <rect
                x={padL + slotW * i}
                y={padT}
                width={slotW}
                height={innerH}
                fill={isHovered ? "#F7FAF9" : "transparent"}
                rx={6}
              />

              <rect
                x={hasSecondary ? centerX - singleBarW - 2 : centerX - singleBarW / 2}
                y={barY}
                width={singleBarW}
                height={barH}
                rx={4}
                fill={fill}
                opacity={hoveredIdx !== null && !isHovered ? 0.65 : 1}
              />

              {secVal !== null && (
                <rect
                  x={centerX + 2}
                  y={padT + innerH - secH}
                  width={singleBarW}
                  height={secH}
                  rx={4}
                  fill={secondaryColor}
                  opacity={hoveredIdx !== null && !isHovered ? 0.65 : 1}
                />
              )}

              <text
                x={centerX}
                y={svgH - 10}
                textAnchor="middle"
                fill={isHovered ? HIREVIX_VIZ_PALETTE.ink : HIREVIX_VIZ_PALETTE.inkMuted}
                fontSize="10"
                fontFamily="var(--font-technical-label)"
              >
                {d.label.length > 10 ? `${d.label.slice(0, 9)}…` : d.label}
              </text>
            </g>
          );
        })}
      </svg>

      {activeItem && (
        <div className="sm:hidden mt-2 rounded-xl border border-[#E5EEEC] bg-[#F7FAF9] px-3 py-2 flex items-center justify-between text-xs">
          <span className="font-medium text-[#28252D]">{activeItem.label}</span>
          <span className="type-dashboard-number font-semibold tabular-nums text-[#5F4A8B]">
            {valuePrefix}
            {activeItem.value.toLocaleString("en-IN")}
            {valueSuffix}
          </span>
        </div>
      )}
    </div>
  );
}
