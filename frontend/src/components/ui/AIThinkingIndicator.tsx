"use client";

import React from "react";
import { Sparkles, CheckCircle2, AlertTriangle, ArrowUpRight, ShieldCheck } from "lucide-react";
import { cn } from "@/src/lib/utils";

export interface AIThinkingIndicatorProps {
  label?: string;
  provider?: string;
  className?: string;
}

/**
 * Crisp Royal Purple & Butter Cream thinking status bar for real AI operations.
 */
export function AIThinkingIndicator({
  label = "Analyzing verified context",
  provider,
  className,
}: AIThinkingIndicatorProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-[#D9CEE6] bg-[#F3EEF8] px-3.5 py-1.5 text-xs text-[#49376F]",
        className
      )}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5F4A8B] opacity-65 motion-reduce:hidden" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5F4A8B]" />
      </span>
      <span className="font-medium text-[#28252D]">{label}</span>
      {provider ? (
        <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.08em] rounded-full bg-[#FEF8D4] border border-[#EDE3AE] px-2 py-0.5 text-[#4A3D18]">
          {provider}
        </span>
      ) : null}
    </div>
  );
}

export interface AIInsightPanelProps {
  title: string;
  summary: string;
  badge?: string;
  status?: "verified" | "caution" | "neutral";
  evidence?: string[];
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
  className?: string;
}

export function AIInsightPanel({
  title,
  summary,
  badge = "AI Guidance",
  status = "neutral",
  evidence,
  actionLabel,
  onAction,
  actionHref,
  className,
}: AIInsightPanelProps) {
  const StatusIcon =
    status === "verified" ? CheckCircle2 : status === "caution" ? AlertTriangle : Sparkles;

  const badgeClass =
    status === "verified"
      ? "bg-[#E7F4EE] border-[#C9DFD2] text-[#247A57]"
      : status === "caution"
      ? "bg-[#FEF8D4] border-[#EDE3AE] text-[#4A3D18]"
      : "bg-[#E8DFF0] border-[#D9CEE6] text-[#49376F]";

  return (
    <div
      className={cn(
        "rounded-[16px] border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(40,37,45,0.04)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[10px] bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B] flex items-center justify-center shrink-0">
            <StatusIcon className="w-4 h-4" strokeWidth={1.75} />
          </div>
          <h3 className="m-0 type-section-heading font-heading text-[15px] font-semibold text-[#28252D]">
            {title}
          </h3>
        </div>
        <span
          className={cn(
            "type-tech-label font-mono text-[10px] uppercase tracking-[0.08em] px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1",
            badgeClass
          )}
        >
          <ShieldCheck className="w-3 h-3" strokeWidth={1.75} />
          {badge}
        </span>
      </div>

      <p className="m-0 text-sm leading-[1.6] text-[#575163]">{summary}</p>

      {evidence && evidence.length > 0 && (
        <div className="mt-3.5 pt-3 border-t border-[#E6E1EC] space-y-1.5">
          <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.08em] text-[#7E778B] block">
            Grounded Evidence
          </span>
          <div className="flex flex-wrap gap-1.5">
            {evidence.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="text-[11px] font-mono text-[#49376F] bg-[#F7F5F2] border border-[#E6E1EC] rounded-md px-2 py-0.5"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {actionLabel && (actionHref || onAction) && (
        <div className="mt-4 flex justify-end">
          {actionHref ? (
            <a
              href={actionHref}
              className="type-button inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] hover:text-[#392A59] no-underline transition-colors"
            >
              <span>{actionLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </a>
          ) : (
            <button
              type="button"
              onClick={onAction}
              className="type-button inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] hover:text-[#392A59] bg-transparent border-none p-0 cursor-pointer transition-colors"
            >
              <span>{actionLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default AIThinkingIndicator;
