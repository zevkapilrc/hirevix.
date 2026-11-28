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
 * Hyrevix Signature Next Best Action Bar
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
      className={`w-full px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-white border border-[#E9E2FF] shadow-2xs flex items-center justify-between gap-2.5 transition-all ${className}`}
      style={{ borderLeftColor: accentColor, borderLeftWidth: 3 }}
    >
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <div className="w-6 h-6 rounded-lg bg-[#F0ECFF] flex items-center justify-center shrink-0 text-[#6941F5]">
          <Compass className="w-3.5 h-3.5 text-[#6941F5]" />
        </div>

        <div className="min-w-0 flex-1 flex items-center gap-2">
          <span className="hidden md:inline-flex font-mono text-[10px] font-bold uppercase tracking-wider text-[#6941F5] shrink-0">
            Next Action
          </span>
          {impactLabel && (
            <span className="hidden sm:inline-flex items-center text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-full bg-[#E8F8F0] text-[#059669] shrink-0">
              {impactLabel}
            </span>
          )}
          <p className="font-sans text-xs text-[#17143F] font-medium truncate m-0">
            {effectiveText}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {ctaHref ? (
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white font-sans text-[11px] font-bold transition-all no-underline whitespace-nowrap"
          >
            <span>{effectiveCta}</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white font-sans text-[11px] font-bold transition-all cursor-pointer border-none whitespace-nowrap"
          >
            <span>{effectiveCta}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="p-1 rounded-md text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] transition-colors cursor-pointer"
            aria-label="Dismiss action recommendation"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </aside>
  );
}

export default NextBestActionBar;
