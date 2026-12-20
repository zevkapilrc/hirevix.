"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { computeDonutSegments, DonutSliceInput } from "./tokens";
import { EmptyChartState } from "./VisualizationCard";

export interface PremiumDonutChartProps {
  slices: DonutSliceInput[];
  centerLabel?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

export function PremiumDonutChart({
  slices,
  centerLabel = "Total",
  valuePrefix = "",
  valueSuffix = "",
  emptyTitle,
  emptyDescription,
  className,
}: PremiumDonutChartProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const { total, segments } = computeDonutSegments(slices, circumference);

  if (!slices || slices.length === 0 || total === 0) {
    return (
      <EmptyChartState
        title={emptyTitle || "No distribution data yet"}
        description={emptyDescription || "Counts appear here once records are accumulated."}
        height={160}
      />
    );
  }

  const activeSeg = activeIdx !== null ? segments[activeIdx] : null;

  return (
    <div className={cn("flex flex-col sm:flex-row items-center gap-6", className)}>
      <div className="relative h-36 w-36 shrink-0 flex items-center justify-center">
        <svg
          viewBox="0 0 116 116"
          className="h-36 w-36 -rotate-90"
          role="img"
          aria-label={`${centerLabel} distribution donut chart`}
        >
          <circle
            cx="58"
            cy="58"
            r={radius}
            fill="none"
            stroke="#E5EEEC"
            strokeWidth="12"
          />
          {segments.map((seg, idx) => {
            if (seg.value <= 0) return null;
            const isDimmed = activeIdx !== null && activeIdx !== idx;
            return (
              <circle
                key={`${seg.label}-${idx}`}
                cx="58"
                cy="58"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={activeIdx === idx ? 14 : 12}
                strokeDasharray={`${seg.dashLength} ${circumference}`}
                strokeDashoffset={seg.dashOffset}
                opacity={isDimmed ? 0.38 : 1}
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3 pointer-events-none">
          <span
            data-numeric="true"
            data-typography-role="dashboard-number"
            className="type-dashboard-number font-sans text-xl font-semibold tabular-nums leading-none text-[#28252D]"
          >
            {valuePrefix}
            {(activeSeg ? activeSeg.value : total).toLocaleString("en-IN")}
            {valueSuffix}
          </span>
          <span className="type-tech-label mt-1 font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-[#7E778B] truncate max-w-[84px]">
            {activeSeg ? activeSeg.label : centerLabel}
          </span>
        </div>
      </div>

      <div className="flex-1 w-full space-y-2.5 min-w-0">
        {segments.map((seg, idx) => {
          const isHovered = activeIdx === idx;
          return (
            <div
              key={`${seg.label}-${idx}`}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              className={cn(
                "space-y-1 rounded-lg px-2 py-1 -mx-2 transition-colors cursor-default",
                isHovered && "bg-[#F7FAF9]"
              )}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 font-sans font-medium text-[#28252D] truncate">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-[3px] shrink-0"
                    style={{ backgroundColor: seg.color }}
                  />
                  <span className="truncate">{seg.label}</span>
                </span>
                <span
                  data-numeric="true"
                  className="type-dashboard-number font-sans font-semibold tabular-nums text-[#28252D] shrink-0"
                >
                  {valuePrefix}
                  {seg.value.toLocaleString("en-IN")}
                  {valueSuffix}{" "}
                  <span className="text-[#7E778B] font-normal">({seg.percentage}%)</span>
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#E5EEEC] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${seg.percentage}%`, backgroundColor: seg.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
