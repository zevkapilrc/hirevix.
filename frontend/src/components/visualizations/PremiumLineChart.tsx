"use client";

import React, { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { ChartLegend, EmptyChartState } from "./VisualizationCard";
import { computeSeriesMax, HIREVIX_VIZ_PALETTE } from "./tokens";

export interface LineSeriesPoint {
  label: string;
  value: number;
  secondary?: number;
  hint?: string;
}

export interface PremiumLineChartProps {
  data: LineSeriesPoint[];
  primaryLabel: string;
  secondaryLabel?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  height?: number;
  primaryColor?: string;
  secondaryColor?: string;
  showArea?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

export function PremiumLineChart({
  data,
  primaryLabel,
  secondaryLabel,
  valuePrefix = "",
  valueSuffix = "",
  height = 220,
  primaryColor = HIREVIX_VIZ_PALETTE.primary,
  secondaryColor = HIREVIX_VIZ_PALETTE.cobalt,
  showArea = true,
  emptyTitle,
  emptyDescription,
  className,
}: PremiumLineChartProps) {
  const gradId = useId();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return (
      <EmptyChartState
        title={emptyTitle || `No ${primaryLabel.toLowerCase()} trend data yet`}
        description={
          emptyDescription ||
          "Historical points appear automatically once snapshots are recorded."
        }
        height={height}
      />
    );
  }

  const width = 640;
  const padL = 38;
  const padR = 14;
  const padT = 16;
  const padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const hasSecondary =
    Boolean(secondaryLabel) && data.some((d) => typeof d.secondary === "number");

  const maxVal = computeSeriesMax(
    data.flatMap((d) =>
      hasSecondary && typeof d.secondary === "number" ? [d.value, d.secondary] : [d.value]
    ),
    1
  );

  const getX = (idx: number) =>
    data.length <= 1 ? padL + innerW / 2 : padL + (idx / (data.length - 1)) * innerW;

  const getY = (val: number) =>
    padT + innerH - (Math.max(0, val || 0) / maxVal) * innerH;

  const primaryPoints = data.map((d, i) => `${getX(i)},${getY(d.value)}`).join(" ");
  const areaPath =
    data.length > 1
      ? `M ${getX(0)},${padT + innerH} L ${data
          .map((d, i) => `${getX(i)},${getY(d.value)}`)
          .join(" L ")} L ${getX(data.length - 1)},${padT + innerH} Z`
      : "";

  const secondaryPoints = hasSecondary
    ? data.map((d, i) => `${getX(i)},${getY(d.secondary || 0)}`).join(" ")
    : "";

  const activePoint = hoverIdx !== null ? data[hoverIdx] : data[data.length - 1];

  const xTickIndices = Array.from(
    new Set([0, Math.floor((data.length - 1) / 2), data.length - 1])
  );

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ChartLegend
          items={[
            {
              label: primaryLabel,
              color: primaryColor,
              value: `${valuePrefix}${(activePoint?.value ?? 0).toLocaleString("en-IN")}${valueSuffix}`,
            },
            ...(hasSecondary && secondaryLabel
              ? [
                  {
                    label: secondaryLabel,
                    color: secondaryColor,
                    dashed: true,
                    value: `${valuePrefix}${(activePoint?.secondary ?? 0).toLocaleString("en-IN")}${valueSuffix}`,
                  },
                ]
              : []),
          ]}
        />
        <span className="type-tech-label font-mono text-[11px] font-normal text-[#7E778B]">
          {activePoint?.label}
        </span>
      </div>

      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={`${primaryLabel} trend line chart`}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={primaryColor} stopOpacity="0.14" />
              <stop offset="100%" stopColor={primaryColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const y = padT + innerH * (1 - frac);
            const tickVal = Math.round(maxVal * frac);
            return (
              <g key={frac}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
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
            x2={width - padR}
            y2={padT + innerH}
            stroke={HIREVIX_VIZ_PALETTE.border}
          />

          {showArea && areaPath && <path d={areaPath} fill={`url(#${gradId})`} />}

          {data.length > 1 && (
            <polyline
              fill="none"
              stroke={primaryColor}
              strokeWidth={2.25}
              strokeLinecap="round"
              strokeLinejoin="round"
              points={primaryPoints}
            />
          )}

          {hasSecondary && data.length > 1 && (
            <polyline
              fill="none"
              stroke={secondaryColor}
              strokeWidth={1.75}
              strokeDasharray="4 3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={secondaryPoints}
            />
          )}

          {data.map((d, i) => {
            const x = getX(i);
            const y = getY(d.value);
            const isActive = hoverIdx === i;
            const colWidth = innerW / Math.max(1, data.length);
            return (
              <g
                key={`${d.label}-${i}`}
                onMouseEnter={() => setHoverIdx(i)}
                onMouseLeave={() => setHoverIdx(null)}
                className="cursor-crosshair"
              >
                <rect
                  x={x - colWidth / 2}
                  y={padT}
                  width={colWidth}
                  height={innerH}
                  fill="transparent"
                />
                {isActive && (
                  <line
                    x1={x}
                    y1={padT}
                    x2={x}
                    y2={padT + innerH}
                    stroke={primaryColor}
                    strokeOpacity={0.28}
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 4.5 : data.length === 1 ? 4.5 : 2.5}
                  fill={isActive ? HIREVIX_VIZ_PALETTE.surface : primaryColor}
                  stroke={primaryColor}
                  strokeWidth={isActive ? 2.5 : 0}
                />
              </g>
            );
          })}

          {xTickIndices.map((idx) => (
            <text
              key={idx}
              x={getX(idx)}
              y={height - 6}
              textAnchor={
                data.length === 1
                  ? "middle"
                  : idx === 0
                  ? "start"
                  : idx === data.length - 1
                  ? "end"
                  : "middle"
              }
              fill={HIREVIX_VIZ_PALETTE.inkMuted}
              fontSize="10"
              fontFamily="var(--font-technical-label)"
            >
              {data[idx].label}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}
