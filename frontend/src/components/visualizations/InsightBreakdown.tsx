"use client";

import React from "react";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { EmptyChartState } from "./VisualizationCard";

export type InsightStatus = "matched" | "partial" | "missing";

export interface InsightRequirementItem {
  label: string;
  status: InsightStatus;
  evidence?: string;
  detail?: string;
  tag?: string;
}

const STATUS_STYLE_MAP: Record<
  InsightStatus,
  {
    label: string;
    bg: string;
    border: string;
    text: string;
    Icon: React.ComponentType<{ size?: number | string; className?: string }>;
  }
> = {
  matched: {
    label: "Matched",
    bg: "bg-[#ECF4F1]",
    border: "border-[#C5DBD2]",
    text: "text-[#5F4A8B]",
    Icon: CheckCircle2,
  },
  partial: {
    label: "Partial",
    bg: "bg-[#FEF7EC]",
    border: "border-[#F3D9B1]",
    text: "text-[#B45309]",
    Icon: AlertTriangle,
  },
  missing: {
    label: "Missing",
    bg: "bg-[#FEF2F2]",
    border: "border-[#FECACA]",
    text: "text-[#B42318]",
    Icon: XCircle,
  },
};

export function InsightBreakdown({
  items,
  emptyTitle,
  emptyDescription,
  className,
}: {
  items: InsightRequirementItem[];
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}) {
  if (!items || items.length === 0) {
    return (
      <EmptyChartState
        title={emptyTitle || "No evidence items recorded"}
        description={
          emptyDescription ||
          "Requirements and verified source evidence will appear here once analyzed."
        }
        height={140}
      />
    );
  }

  return (
    <div className={cn("space-y-2.5", className)} role="list">
      {items.map((item, idx) => {
        const meta = STATUS_STYLE_MAP[item.status] || STATUS_STYLE_MAP.partial;
        const Icon = meta.Icon;
        return (
          <div
            key={`${item.label}-${idx}`}
            role="listitem"
            className="rounded-xl border border-[#E5EEEC] bg-[#FFFFFF] p-3.5 transition-colors hover:border-[#E6E1EC]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <span
                  className={cn(
                    "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                    meta.bg,
                    meta.border,
                    meta.text
                  )}
                >
                  <Icon size={12} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-[13px] font-medium text-[#28252D]">
                      {item.label}
                    </span>
                    {item.tag && (
                      <span className="type-tech-label font-mono text-[10px] rounded border border-[#E6E1EC] bg-[#F7FAF9] px-1.5 py-0.5 text-[#575163]">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  {item.detail && (
                    <p className="mt-1 font-sans text-xs text-[#7E778B] leading-relaxed m-0">
                      {item.detail}
                    </p>
                  )}
                  {item.evidence && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#575163] bg-[#F7FAF9] border border-[#E5EEEC] rounded-md px-2.5 py-1 inline-block m-0 max-w-full break-words">
                      {item.evidence}
                    </p>
                  )}
                </div>
              </div>

              <span
                className={cn(
                  "shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium",
                  meta.bg,
                  meta.border,
                  meta.text
                )}
              >
                {meta.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
