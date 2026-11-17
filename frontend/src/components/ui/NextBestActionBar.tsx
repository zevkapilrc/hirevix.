"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, X, Compass, ChevronRight } from "lucide-react";

export interface NextBestActionBarProps {
  actionText?: string;
  title?: string;
  description?: string;
  actionLabel?: string;
  impactLabel?: string;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  onDismiss?: () => void;
  module?: "resume" | "career" | "jobs" | "interview" | "learning";
  className?: string;
}

const MODULE_BORDER_COLORS: Record<string, string> = {
  resume: "#6941F5",
  career: "#5427D9",
  jobs: "#10B981",
  interview: "#FF8A3D",
  learning: "#E0508F",
};

/**
 * Hirevix Signature Next Best Action Bar
 * Persistent, slim card always answering "What should I do next?" with one focused CTA.
 */
export function NextBestActionBar({
  actionText,
  title,
  description,
  actionLabel,
  impactLabel = "+6 ATS points",
  ctaText = "Fix bullet",
  ctaHref = "/resume/analyze",
  onCtaClick,
  onDismiss,
  module = "resume",
  className = "",
}: NextBestActionBarProps) {
  const effectiveText =
    actionText ||
    description ||
    title ||
    "Add quantified metrics to your Zoho Software Engineer bullet to gain +6 ATS points.";
  const effectiveCta = ctaText || actionLabel || "Fix bullet";
  const accentColor = MODULE_BORDER_COLORS[module] || "#6941F5";

  return (
    <aside
      aria-label="Next best career action"
      className={`w-full p-3 sm:px-4 sm:py-3 rounded-[16px] bg-white border border-[#E9E2FF] shadow-soft-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-all ${className}`}
      style={{ borderLeftColor: accentColor, borderLeftWidth: 4 }}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0 w-full">
        <div className="w-8 h-8 rounded-xl bg-[#F0ECFF] flex items-center justify-center shrink-0 text-[#6941F5]">
          <Compass className="w-4 h-4 text-[#6941F5]" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#6941F5]">
              Next Best Action
            </span>
            {impactLabel && (
              <span className="inline-flex items-center text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#E8F8F0] text-[#10B981]">
                {impactLabel}
              </span>
            )}
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#17143F] font-medium truncate max-w-full">
            {effectiveText}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
        {ctaHref ? (
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white font-sans text-xs font-semibold transition-all shadow-soft-sm no-underline"
          >
            <span>{effectiveCta}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white font-sans text-xs font-semibold transition-all shadow-soft-sm cursor-pointer border-none"
          >
            <span>{effectiveCta}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="p-1.5 rounded-lg text-[#4A5578] hover:text-[#0B1535] hover:bg-[#F5F7FC] transition-colors cursor-pointer"
            aria-label="Dismiss action recommendation"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
}

export default NextBestActionBar;
