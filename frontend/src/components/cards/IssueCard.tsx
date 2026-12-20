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
      ? "text-[#DC2626] bg-[#FFFFFF]"
      : severity === "medium"
      ? "text-[#5F4A8B] bg-[#FFFFFF]"
      : "text-[#16A34A] bg-[#FFFFFF]";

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
        "rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] p-5 shadow-xs transition-all",
        status === "applied" && "border-[#16A34A]/40 bg-[#FFFFFF]/20",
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
          {line && <span className="font-mono text-xs text-[#7E778B]">Line {line}</span>}
        </div>

        {pointsGain > 0 && (
          <span className="font-mono text-xs font-bold text-[#16A34A] bg-[#FFFFFF] px-2 py-0.5 rounded-md border border-[#16A34A]/20">
            +{pointsGain} pts
          </span>
        )}
      </div>

      {/* Title */}
      <h4 className="font-ui font-bold text-base text-[#28252D] tracking-tight mb-2">
        {title}
      </h4>

      {/* Quote Block */}
      <div className="rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] p-3 text-xs font-mono text-[#28252D] mb-3">
        <span className="text-[#7E778B] block text-[10px] font-bold uppercase mb-1">Current wording:</span>
        <span className="italic line-through decoration-[#DC2626] text-[#7E778B]">&ldquo;{currentQuote}&rdquo;</span>
      </div>

      {/* Why It Matters */}
      <p className="font-ui text-xs text-[#7E778B] leading-relaxed mb-3">
        <strong className="text-[#28252D]">Why it matters:</strong> {whyItMatters}
      </p>

      {/* Suggested Fix */}
      {status !== "applied" && (
        <div className="rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]/40 p-3 text-xs mb-4">
          <span className="text-[#7E778B] font-bold block text-[10.5px] uppercase tracking-wider mb-1">
            Suggested improvement:
          </span>
          <span className="text-[#28252D] font-medium">&ldquo;{suggestedText}&rdquo;</span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-[#E6E1EC]/70">
        {status === "open" ? (
          <>
            <button
              onClick={handleApply}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-ui font-semibold bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white shadow-xs transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Apply Fix</span>
            </button>
            <button
              onClick={handleIgnore}
              className="font-ui text-xs font-medium text-[#7E778B] hover:text-[#28252D] px-2 py-1 transition-colors cursor-pointer"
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
          <span className="text-xs font-ui text-[#7E778B]">Issue ignored</span>
        )}
      </div>
    </div>
  );
}

export default IssueCard;
