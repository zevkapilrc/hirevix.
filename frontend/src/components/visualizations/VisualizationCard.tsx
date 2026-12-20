"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { BarChart3 } from "lucide-react";

export interface VisualizationCardProps {
  children: React.ReactNode;
  className?: string;
  padded?: boolean;
  ariaLabel?: string;
}

export function VisualizationCard({
  children,
  className,
  padded = true,
  ariaLabel,
}: VisualizationCardProps) {
  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-[0_1px_2px_rgba(20,31,25,0.03)] transition-colors",
        padded && "p-4 sm:p-5 lg:p-6",
        className
      )}
    >
      {children}
    </section>
  );
}

export interface ChartHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  provenance?: "Deterministic Engine" | "Verified Evidence" | "AI Estimate" | "Live Telemetry";
  className?: string;
}

export function ChartHeader({
  eyebrow,
  title,
  subtitle,
  badge,
  actions,
  provenance,
  className,
}: ChartHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between pb-3.5 mb-4 border-b border-[#E5EEEC]",
        className
      )}
    >
      <div className="min-w-0 space-y-1">
        {(eyebrow || provenance) && (
          <div className="flex flex-wrap items-center gap-2">
            {eyebrow && (
              <span className="type-tech-label font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-[#5F4A8B]">
                {eyebrow}
              </span>
            )}
            {provenance && (
              <span className="type-tech-label inline-flex items-center gap-1 rounded-md border border-[#E6E1EC] bg-[#F7FAF9] px-2 py-0.5 font-mono text-[10px] font-normal text-[#575163]">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    provenance === "AI Estimate" ? "bg-[#B45309]" : "bg-[#5F4A8B]"
                  )}
                />
                {provenance}
              </span>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <h3
            data-typography-role="section-heading"
            className="type-section-heading font-heading text-base sm:text-lg font-semibold tracking-tight text-[#28252D] m-0"
          >
            {title}
          </h3>
          {badge}
        </div>

        {subtitle && (
          <p className="type-body font-sans text-xs sm:text-[13px] font-normal text-[#7E778B] leading-relaxed m-0">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>
      )}
    </div>
  );
}

export interface ChartLegendItem {
  label: string;
  color: string;
  value?: string | number;
  dashed?: boolean;
}

export function ChartLegend({
  items,
  className,
}: {
  items: ChartLegendItem[];
  className?: string;
}) {
  if (!items || items.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-1.5", className)}>
      {items.map((item) => (
        <span
          key={item.label}
          className="inline-flex items-center gap-1.5 text-xs text-[#575163]"
        >
          {item.dashed ? (
            <span
              aria-hidden="true"
              className="w-3.5 border-t-2 border-dashed shrink-0"
              style={{ borderColor: item.color }}
            />
          ) : (
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-[3px] shrink-0"
              style={{ backgroundColor: item.color }}
            />
          )}
          <span className="font-sans font-normal text-[#575163]">{item.label}</span>
          {item.value !== undefined && (
            <span className="type-dashboard-number font-sans font-semibold tabular-nums text-[#28252D]">
              {item.value}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

export interface ChartTooltipRow {
  label: string;
  value: string | number;
  color?: string;
}

export function ChartTooltip({
  title,
  rows,
  hint,
  className,
}: {
  title: string;
  rows: ChartTooltipRow[];
  hint?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={cn(
        "rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2.5 shadow-[0_8px_24px_rgba(20,31,25,0.10)] text-left min-w-[148px] pointer-events-none z-20",
        className
      )}
    >
      <div className="type-tech-label font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-[#7E778B] pb-1 mb-1 border-b border-[#E5EEEC]">
        {title}
      </div>
      <div className="space-y-1">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#575163]">
              {r.color && (
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: r.color }}
                />
              )}
              {r.label}
            </span>
            <span className="type-dashboard-number font-sans font-semibold tabular-nums text-[#28252D]">
              {r.value}
            </span>
          </div>
        ))}
      </div>
      {hint && (
        <p className="mt-1.5 pt-1 border-t border-[#E5EEEC] text-[11px] text-[#7E778B] leading-snug m-0">
          {hint}
        </p>
      )}
    </div>
  );
}

export function EmptyChartState({
  title = "No recorded data yet",
  description = "Complete an evaluation or sync telemetry to populate this chart with verified metrics.",
  action,
  height = 180,
  className,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  height?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E6E1EC] bg-[#F7FAF9] px-5 py-6 text-center",
        className
      )}
      style={{ minHeight: height }}
    >
      <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#5F4A8B]">
        <BarChart3 size={16} />
      </div>
      <p className="font-heading text-sm font-semibold text-[#28252D] m-0">{title}</p>
      <p className="mt-1 max-w-sm text-xs font-normal text-[#7E778B] leading-relaxed m-0">
        {description}
      </p>
      {action && <div className="mt-3.5">{action}</div>}
    </div>
  );
}

export function ChartLoadingState({
  height = 200,
  className,
}: {
  height?: number;
  className?: string;
}) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading visualization"
      className={cn(
        "rounded-xl border border-[#E5EEEC] bg-[#F7FAF9] p-4 flex flex-col justify-between",
        className
      )}
      style={{ height }}
    >
      <div className="flex items-center justify-between">
        <div className="h-3 w-28 rounded bg-[#E6E1EC]" />
        <div className="h-3 w-16 rounded bg-[#E6E1EC]" />
      </div>
      <div className="grid grid-cols-6 gap-2.5 items-end h-[65%] pt-4">
        {[38, 62, 48, 78, 56, 84].map((pct, i) => (
          <div
            key={i}
            className="rounded-t-md bg-[#DDE8E3] animate-pulse motion-reduce:animate-none"
            style={{ height: `${pct}%` }}
          />
        ))}
      </div>
    </div>
  );
}
