"use client";

import React, { useState } from "react";
import { Check, X, AlertCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type IssueSeverity = "high" | "medium" | "low";

export interface ResumeIssue {
  id: string;
  title: string;
  severity: IssueSeverity;
  pointsGain?: number;
  currentQuote: string;
  line?: number;
  whyItMatters: string;
  suggestedText: string;
}

export interface IssueCardProps {
  id: string;
  title: string;
  severity: IssueSeverity;
  pointsGain?: number;
  currentQuote: string;
  line?: number;
  whyItMatters: string;
  suggestedText: string;
  onApply?: (id: string) => void;
  onIgnore?: (id: string) => void;
  className?: string;
}

export function IssueCard({
  id,
  title,
  severity,
  pointsGain = 3,
  currentQuote,
  line,
  whyItMatters,
  suggestedText,
  onApply,
  onIgnore,
  className,
}: IssueCardProps) {
  const [status, setStatus] = useState<"open" | "applied" | "ignored">("open");

  const severityDot =
    severity === "high"
      ? "bg-[#DC2626]"
      : severity === "medium"
      ? "bg-[#D97706]"
      : "bg-[#16A34A]";

  const severityText =
    severity === "high"
      ? "text-[#DC2626] bg-[#FAF8FF]"
      : severity === "medium"
      ? "text-[#D97706] bg-[#FAF8FF]"
      : "text-[#16A34A] bg-[#FAF8FF]";

  const handleApply = () => {
    setStatus("applied");
    onApply?.(id);
  };

  const handleIgnore = () => {
    setStatus("ignored");
    onIgnore?.(id);
  };

  return (
    <div
      className={cn(
        "rounded-[14px] bg-[#FFFCF7] border border-[#E7E3F5] p-5 shadow-xs transition-all",
        status === "applied" && "border-[#16A34A]/40 bg-[#FAF8FF]/20",
        status === "ignored" && "opacity-50",
        className
      )}
    >
      {/* Top Header: Severity + Line Number + Points */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className={cn("w-2 h-2 rounded-full", severityDot)} />
          <span className={cn("font-mono text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full", severityText)}>
            {severity} priority
          </span>
          {line && <span className="font-mono text-xs text-[#6B6585]">Line {line}</span>}
        </div>

        {pointsGain > 0 && (
          <span className="font-mono text-xs font-bold text-[#16A34A] bg-[#FAF8FF] px-2 py-0.5 rounded-md border border-[#16A34A]/20">
            +{pointsGain} pts
          </span>
        )}
      </div>

      {/* Title */}
      <h4 className="font-ui font-semibold text-base text-[#1B1535] tracking-tight mb-2">
        {title}
      </h4>

      {/* Quote Block */}
      <div className="rounded-lg bg-[#EEE9E0] border border-[#E7E3F5] p-3 text-xs font-mono text-[#1B1535] mb-3">
        <span className="text-[#6B6585] block text-[10px] font-bold uppercase mb-1">Current wording:</span>
        <span className="italic line-through decoration-[#DC2626] text-[#6B6585]">&ldquo;{currentQuote}&rdquo;</span>
      </div>

      {/* Why It Matters */}
      <p className="font-ui text-xs text-[#6B6585] leading-relaxed mb-3">
        <strong className="text-[#1B1535]">Why it matters:</strong> {whyItMatters}
      </p>

      {/* Suggested Fix */}
      {status !== "applied" && (
        <div className="rounded-lg bg-[#FAF8FF] border border-[#E7E3F5]/40 p-3 text-xs mb-4">
          <span className="text-[#6B6585] font-bold block text-[10.5px] uppercase tracking-wider mb-1">
            Suggested improvement:
          </span>
          <span className="text-[#1B1535] font-medium">&ldquo;{suggestedText}&rdquo;</span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-[#E7E3F5]/70">
        {status === "open" ? (
          <>
            <button
              onClick={handleApply}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-ui font-semibold bg-[#6941F5] hover:bg-[#1B1535] text-white shadow-xs transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Apply Fix</span>
            </button>
            <button
              onClick={handleIgnore}
              className="font-ui text-xs font-medium text-[#6B6585] hover:text-[#1B1535] px-2 py-1 transition-colors cursor-pointer"
            >
              Ignore
            </button>
          </>
        ) : status === "applied" ? (
          <div className="flex items-center gap-1.5 text-xs font-ui font-semibold text-[#16A34A]">
            <Check className="w-4 h-4" />
            <span>Improvement applied to draft</span>
          </div>
        ) : (
          <span className="text-xs font-ui text-[#6B6585]">Issue ignored</span>
        )}
      </div>
    </div>
  );
}

export default IssueCard;
