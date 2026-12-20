"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { ChartLegend, EmptyChartState } from "./VisualizationCard";
import { clampScore, HIREVIX_VIZ_PALETTE } from "./tokens";

export interface RadarAxisDatum {
  axis: string;
  value: number;
  benchmark?: number;
  hint?: string;
}

export interface PremiumRadarChartProps {
  data: RadarAxisDatum[];
  primaryLabel?: string;
  benchmarkLabel?: string;
  primaryColor?: string;
  benchmarkColor?: string;
  maxValue?: number;
  size?: number;
  className?: string;
}

export function PremiumRadarChart({
  data,
  primaryLabel = "Candidate",
  benchmarkLabel = "Role Benchmark",
  primaryColor = HIREVIX_VIZ_PALETTE.primary,
  benchmarkColor = HIREVIX_VIZ_PALETTE.cobalt,
  maxValue = 100,
  size = 300,
  className,
}: PremiumRadarChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!data || data.length < 3) {
    return (
      <EmptyChartState
        title="Multi-axis profile unavailable"
        description="At least 3 evaluated dimensions are required to render the radar comparison."
        height={220}
      />
    );
  }

  const center = size / 2;
  const radius = Math.round(size * 0.32);
  const numAxes = data.length;
  const hasBenchmark = data.some((d) => typeof d.benchmark === "number");

  const getCoord = (index: number, rawVal: number) => {
    const ratio = clampScore(rawVal, maxValue) / maxValue;
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / numAxes;
    return {
      x: center + radius * ratio * Math.cos(angle),
      y: center + radius * ratio * Math.sin(angle),
      labelX: center + (radius + 24) * Math.cos(angle),
      labelY: center + (radius + 22) * Math.sin(angle),
      angle,
    };
  };

  const primaryPoly = data
    .map((d, i) => {
      const { x, y } = getCoord(i, d.value);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const benchmarkPoly = hasBenchmark
    ? data
        .map((d, i) => {
          const { x, y } = getCoord(i, d.benchmark ?? 0);
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(" ")
    : "";

  const activeAxis = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ChartLegend
          items={[
            { label: primaryLabel, color: primaryColor },
            ...(hasBenchmark
              ? [{ label: benchmarkLabel, color: benchmarkColor, dashed: true }]
              : []),
          ]}
        />
        {activeAxis && (
          <span className="type-dashboard-number font-sans text-xs font-semibold tabular-nums text-[#5F4A8B]">
            {activeAxis.axis}: {Math.round(activeAxis.value)}/{maxValue}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 flex justify-center">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-full max-w-[300px] h-auto overflow-visible"
            role="img"
            aria-label={`${primaryLabel} competency radar chart`}
          >
            {[0.25, 0.5, 0.75, 1].map((ring) => {
              const pts = data
                .map((_, i) => {
                  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / numAxes;
                  const x = center + radius * ring * Math.cos(angle);
                  const y = center + radius * ring * Math.sin(angle);
                  return `${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(" ");
              return (
                <polygon
                  key={ring}
                  points={pts}
                  fill="none"
                  stroke={HIREVIX_VIZ_PALETTE.grid}
                  strokeWidth={1}
                />
              );
            })}

            {data.map((_, i) => {
              const angle = -Math.PI / 2 + (i * 2 * Math.PI) / numAxes;
              const x2 = center + radius * Math.cos(angle);
              const y2 = center + radius * Math.sin(angle);
              return (
                <line
                  key={i}
                  x1={center}
                  y1={center}
                  x2={x2}
                  y2={y2}
                  stroke={HIREVIX_VIZ_PALETTE.grid}
                  strokeWidth={1}
                />
              );
            })}

            {hasBenchmark && benchmarkPoly && (
              <polygon
                points={benchmarkPoly}
                fill={benchmarkColor}
                fillOpacity={0.06}
                stroke={benchmarkColor}
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
            )}

            <polygon
              points={primaryPoly}
              fill={primaryColor}
              fillOpacity={0.14}
              stroke={primaryColor}
              strokeWidth={2}
            />

            {data.map((d, i) => {
              const coord = getCoord(i, d.value);
              const isHovered = hoveredIdx === i;
              const cos = Math.cos(coord.angle);
              const anchor = Math.abs(cos) < 0.25 ? "middle" : cos > 0 ? "start" : "end";

              return (
                <g
                  key={d.axis}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r={isHovered ? 5.5 : 3.5}
                    fill={isHovered ? HIREVIX_VIZ_PALETTE.surface : primaryColor}
                    stroke={primaryColor}
                    strokeWidth={2}
                  />
                  <text
                    x={coord.labelX}
                    y={coord.labelY}
                    textAnchor={anchor}
                    dominantBaseline="middle"
                    fill={isHovered ? HIREVIX_VIZ_PALETTE.ink : HIREVIX_VIZ_PALETTE.inkSecondary}
                    fontSize="10"
                    fontFamily="var(--font-technical-label)"
                  >
                    {d.axis.length > 14 ? `${d.axis.slice(0, 13)}…` : d.axis}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Accessible tabular score breakdown */}
        <div className="md:col-span-5 space-y-2">
          {data.map((d, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <div
                key={d.axis}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={cn(
                  "rounded-xl border px-3 py-2 transition-colors",
                  isActive
                    ? "border-[#5F4A8B]/40 bg-[#ECF4F1]/50"
                    : "border-[#E5EEEC] bg-[#FFFFFF]"
                )}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-sans font-medium text-[#28252D] truncate">
                    {d.axis}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      data-numeric="true"
                      className="type-dashboard-number font-sans font-semibold tabular-nums text-[#28252D]"
                    >
                      {Math.round(d.value)}
                    </span>
                    {typeof d.benchmark === "number" && (
                      <span className="font-mono text-[10px] text-[#7E778B]">
                        / {Math.round(d.benchmark)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#E5EEEC] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, (d.value / maxValue) * 100)}%`,
                      backgroundColor: primaryColor,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
