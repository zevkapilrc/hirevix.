"use client";

import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export interface HirevixIntelligencePanelProps {
  badgeTitle?: string;
  title?: string;
  insight?: string;
  improvements?: string[];
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  className?: string;
}

/**
 * Hirevix. Intelligence Panel (Spec §49)
 * Clean career intelligence synthesis panel aligned with the --hx-* token hierarchy.
 */
export default function HirevixIntelligencePanel({
  badgeTitle = "Hirevix. CAREER INTELLIGENCE",
  title = "Resume Executive Analysis",
  insight = "Your resume demonstrates strong technical depth in system architecture, but lacks measurable business impact across your recent roles.",
  improvements = [
    "Add quantified business metrics (e.g. latency reduced by 35%, cloud cost cut by ₹4.2L) to 3 experience bullets.",
    "Align distributed systems terminology with current Staff/Senior screening criteria.",
  ],
  actionLabel = "Remediate with AI",
  actionHref,
  onActionClick,
  className = "",
}: HirevixIntelligencePanelProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--hx-primary-border)] bg-[var(--hx-card)] p-6 text-[var(--hx-text)] shadow-[var(--hx-shadow-sm)] transition-all duration-200 hover:border-[var(--hx-primary)]/40 ${className}`}
    >
      {/* Subtle ambient burgundy glow */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--hx-primary-soft)]/50 blur-3xl"
        aria-hidden="true"
      />

      {/* Header with Signature Burgundy AI Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hx-border-light)] pb-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--hx-primary)]/20 bg-[var(--hx-primary-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--hx-primary)] shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[var(--hx-primary)]" />
          <span>{badgeTitle}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[var(--hx-text-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--hx-success)] animate-pulse" />
          <span>Real-time Synthesis</span>
        </div>
      </div>

      {/* Main Insight & Context */}
      <div className="mt-4 space-y-3">
        {title && (
          <h3 className="font-heading text-lg font-bold tracking-tight text-[var(--hx-text)]">
            {title}
          </h3>
        )}
        <p className="text-sm leading-relaxed text-[var(--hx-text-2)]">
          {insight}
        </p>

        {/* Improvement Action Items */}
        {improvements && improvements.length > 0 && (
          <div className="mt-4 space-y-2 rounded-[var(--radius-input)] border border-[var(--hx-border)] bg-[var(--hx-bg-alt)]/60 p-4 shadow-2xs">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--hx-primary)]">
              <span>Recommended Remediations</span>
            </div>
            <ul className="mt-2 space-y-2">
              {improvements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs leading-normal text-[var(--hx-text-2)]">
                  <span className="mt-0.5 text-xs text-[var(--hx-primary)] font-bold">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Action CTA Button */}
      <div className="mt-5 flex items-center justify-end">
        {actionHref ? (
          <Link
            href={actionHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-btn)] bg-[var(--hx-primary)] hover:bg-[var(--hx-primary-hover)] text-white text-xs font-bold transition-all shadow-sm no-underline group cursor-pointer"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={onActionClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-btn)] bg-[var(--hx-primary)] hover:bg-[var(--hx-primary-hover)] text-white text-xs font-bold transition-all shadow-sm group cursor-pointer"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        )}
      </div>
    </div>
  );
}
