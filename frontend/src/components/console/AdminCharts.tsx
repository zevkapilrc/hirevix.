"use client";

import React from "react";
import {
  PremiumLineChart,
  PremiumDonutChart,
  PremiumBarChart,
  HIREVIX_VIZ_PALETTE,
  type BarDatum,
} from "@/src/components/visualizations";

export interface SeriesPoint {
  label: string;
  value: number;
  secondary?: number;
  hint?: string;
}

interface AdminAreaChartProps {
  data: SeriesPoint[];
  primaryLabel: string;
  secondaryLabel?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  height?: number;
  primaryColor?: string;
  secondaryColor?: string;
}

/**
 * Stripe/Linear-inspired minimalist SVG line + area visualization powered by
 * the unified Hirevix Visualization Design System.
 */
export function AdminAreaChart({
  data,
  primaryLabel,
  secondaryLabel,
  valuePrefix = "",
  valueSuffix = "",
  height = 200,
  primaryColor = HIREVIX_VIZ_PALETTE.primary,
  secondaryColor = HIREVIX_VIZ_PALETTE.cobalt,
}: AdminAreaChartProps) {
  return (
    <PremiumLineChart
      data={data}
      primaryLabel={primaryLabel}
      secondaryLabel={secondaryLabel}
      valuePrefix={valuePrefix}
      valueSuffix={valueSuffix}
      height={height}
      primaryColor={primaryColor}
      secondaryColor={secondaryColor}
      emptyTitle="No telemetry data for this window"
      emptyDescription="Try expanding the observation range or refresh platform metrics."
    />
  );
}

interface DonutSlice {
  label: string;
  count: number;
  color?: string;
}

export function AdminDonutBreakdown({
  slices,
  centerLabel,
  valuePrefix = "",
  valueSuffix = "",
}: {
  slices: DonutSlice[];
  centerLabel?: string;
  valuePrefix?: string;
  valueSuffix?: string;
}) {
  return (
    <PremiumDonutChart
      slices={(slices || []).map((s) => ({
        label: s.label,
        value: s.count,
        color: s.color,
      }))}
      centerLabel={centerLabel}
      valuePrefix={valuePrefix}
      valueSuffix={valueSuffix}
    />
  );
}

export function AdminBarComparison({
  data,
  primaryLabel,
  valuePrefix = "",
  valueSuffix = "",
  layout = "horizontal",
  height = 210,
}: {
  data: BarDatum[];
  primaryLabel: string;
  valuePrefix?: string;
  valueSuffix?: string;
  layout?: "horizontal" | "vertical";
  height?: number;
}) {
  return (
    <PremiumBarChart
      data={data}
      primaryLabel={primaryLabel}
      valuePrefix={valuePrefix}
      valueSuffix={valueSuffix}
      layout={layout}
      height={height}
    />
  );
}

export function AdminSkeletonGrid({ cards = 4 }: { cards?: number }) {
  return (
    <div className="space-y-6 animate-pulse motion-reduce:animate-none">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: cards }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 space-y-3"
          >
            <div className="h-3 w-24 rounded bg-[#E6E1EC]" />
            <div className="h-7 w-32 rounded bg-[#F7FAF9]" />
            <div className="h-2.5 w-40 rounded bg-[#F7FAF9]" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="h-64 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6" />
        <div className="h-64 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6" />
      </div>
    </div>
  );
}
