"use client";

import React from "react";
import { X, GitCompare, ArrowRight, Check } from "lucide-react";
import { VERSION_COMPARISON_DATA } from "../../data/mockSplitViewData";

interface VersionCompareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * VersionCompareModal (Spec §49)
 * Side-by-side version comparison modal aligned with the --hx-* token hierarchy.
 */
export function VersionCompareModal({ isOpen, onClose }: VersionCompareModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--hx-dark)]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in-50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-[var(--hx-card)] rounded-[var(--radius-card)] border border-[var(--hx-border)] shadow-[var(--hx-shadow-lg)] max-w-2xl w-full p-6 space-y-5 animate-in zoom-in-95 select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-[var(--hx-border-light)]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[var(--radius-btn)] bg-[var(--hx-primary-soft)] text-[var(--hx-primary)] flex items-center justify-center border border-[var(--hx-primary)]/20">
              <GitCompare className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--hx-text)] tracking-tight m-0">
                Version Comparison: {VERSION_COMPARISON_DATA.prevVersion} vs {VERSION_COMPARISON_DATA.currVersion}
              </h3>
              <p className="text-[11px] text-[var(--hx-text-muted)] m-0">
                Delta audit comparing validated ATS criteria and keyword density
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-[var(--radius-btn)] text-[var(--hx-text-muted)] hover:text-[var(--hx-text)] hover:bg-[var(--hx-bg-alt)] transition-colors cursor-pointer border-0 bg-transparent"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dimension Deltas */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {VERSION_COMPARISON_DATA.deltas.map((d) => (
            <div
              key={d.dimension}
              className="p-3 rounded-[var(--radius-input)] border border-[var(--hx-border)] bg-[var(--hx-bg-alt)] space-y-1 shadow-2xs"
            >
              <div className="text-[11px] font-semibold text-[var(--hx-text-muted)]">{d.dimension}</div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-sm text-[var(--hx-text-muted)] line-through">{d.from}</span>
                <span className="text-xs text-[var(--hx-text-muted)]">→</span>
                <span className="font-mono text-base font-bold text-[var(--hx-success)]">{d.to}</span>
              </div>
              <div className="text-[10px] font-bold text-[var(--hx-success)]">{d.label}</div>
            </div>
          ))}
        </div>

        {/* Meaningful Editorial Changes */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--hx-text)] font-mono">
            Validated Changes in {VERSION_COMPARISON_DATA.currVersion}
          </h4>
          <div className="divide-y divide-[var(--hx-border-light)] rounded-[var(--radius-input)] border border-[var(--hx-border)] bg-[var(--hx-card)] text-xs">
            {VERSION_COMPARISON_DATA.notableChanges.map((change, idx) => (
              <div key={idx} className="p-3 flex items-start gap-2.5">
                <Check className="w-3.5 h-3.5 text-[var(--hx-success)] shrink-0 mt-0.5" />
                <span className="text-[var(--hx-text-2)] leading-relaxed">{change}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 flex items-center justify-between border-t border-[var(--hx-border-light)]">
          <span className="text-[11px] text-[var(--hx-text-muted)]">
            Original {VERSION_COMPARISON_DATA.prevVersion} snapshot preserved in version history
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[var(--hx-primary)] hover:bg-[var(--hx-primary-hover)] text-white rounded-[var(--radius-btn)] text-xs font-semibold shadow-xs transition-colors cursor-pointer border-0"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
}
