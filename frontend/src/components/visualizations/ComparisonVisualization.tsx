"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { clampScore, HIREVIX_VIZ_PALETTE } from "./tokens";
import { EmptyChartState } from "./VisualizationCard";

export interface ComparisonRow {
  label: string;
  current: number;
  baseline?: number;
  target?: number;
  unit?: string;
  note?: string;
}

export interface ComparisonVisualizationProps {
  items: ComparisonRow[];
  currentLabel?: string;
  baselineLabel?: string;
  maxValue?: number;
  className?: string;
}

export function ComparisonVisualization({
  items,
  currentLabel = "Current",
  baselineLabel = "Target",
  maxValue = 100,
  className,
}: ComparisonVisualizationProps) {
  if (!items || items.length === 0) {
    return (
      <EmptyChartState
        title="No comparison records available"
        description="Run a comparison scan or target role match to inspect side-by-side metrics."
        height={160}
      />
    );
  }

  return (
    <div className={cn("space-y-3.5", className)}>
      {items.map((item) => {
        const cur = clampScore(item.current, maxValue);
        const curPct = Math.round((cur / maxValue) * 100);
        const base =
          typeof item.baseline === "number" && Number.isFinite(item.baseline)
            ? clampScore(item.baseline, maxValue)
            : typeof item.target === "number" && Number.isFinite(item.target)
            ? clampScore(item.target, maxValue)
            : null;
        const basePct = base !== null ? Math.round((base / maxValue) * 100) : null;
        const delta = base !== null ? Math.round(cur - base) : null;
        const unit = item.unit ?? "%";

        return (
          <div
            key={item.label}
            className="rounded-xl border border-[#E5EEEC] bg-[#FFFFFF] p-3.5 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="font-sans text-[13px] font-medium text-[#28252D]">
                  {item.label}
                </span>
                {item.note && (
                  <p className="font-sans text-[11px] text-[#7E778B] m-0 mt-0.5">
                    {item.note}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {delta !== null && (
                  <span
                    data-numeric="true"
                    className={cn(
                      "type-dashboard-number rounded-md border px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                      delta >= 0
                        ? "bg-[#ECF4F1] border-[#C5DBD2] text-[#5F4A8B]"
                        : "bg-[#FEF7EC] border-[#F3D9B1] text-[#B45309]"
                    )}
                  >
                    {delta >= 0 ? `+${delta}` : delta}
                    {unit} vs {baselineLabel}
                  </span>
                )}
                <span
                  data-numeric="true"
                  className="type-dashboard-number font-sans text-sm font-semibold tabular-nums text-[#28252D]"
                >
                  {Math.round(cur)}
                  {unit}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="type-tech-label w-16 shrink-0 font-mono text-[10px] text-[#7E778B]">
                  {currentLabel}
                </span>
                <div className="h-2 flex-1 rounded-full bg-[#E5EEEC] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${curPct}%`,
                      backgroundColor: HIREVIX_VIZ_PALETTE.primary,
                    }}
                  />
                </div>
              </div>

              {basePct !== null && (
                <div className="flex items-center gap-2">
                  <span className="type-tech-label w-16 shrink-0 font-mono text-[10px] text-[#7E778B] truncate">
                    {baselineLabel}
                  </span>
                  <div className="h-1.5 flex-1 rounded-full bg-[#E5EEEC] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${basePct}%`,
                        backgroundColor: HIREVIX_VIZ_PALETTE.cobalt,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
