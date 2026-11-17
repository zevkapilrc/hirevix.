"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Download,
  Share2,
  RefreshCw,
  GitCompareArrows,
  Wrench,
  Sparkles,
  Check,
} from "lucide-react";

interface ResultStickyTopBarProps {
  fileName: string;
  analyzedDate: string;
  targetRole: string;
  currentVersion: string;
  versions: string[];
}

/**
 * ResultStickyTopBar — Canonical Audit Sticky Action Bar (Spec §49)
 * Glides smoothly below the global nav with unified --hx-* tokens and high-density telemetry.
 */
export function ResultStickyTopBar({
  fileName,
  analyzedDate,
  targetRole,
  currentVersion,
  versions,
}: ResultStickyTopBarProps) {
  const router = useRouter();
  const [versionOpen, setVersionOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="sticky top-0 z-40 bg-[var(--hx-card)]/95 backdrop-blur-md border-b border-[var(--hx-border)] shadow-xs transition-colors">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 gap-3">
          {/* Left side: Back + Document Context + Target Role + Version */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/resume/analyze"
              className="w-8 h-8 rounded-[var(--radius-btn)] bg-[var(--hx-bg-alt)] hover:bg-[var(--hx-border-light)] flex items-center justify-center text-[var(--hx-text-2)] hover:text-[var(--hx-text)] transition-colors shrink-0 no-underline border border-[var(--hx-border)]"
              aria-label="Back to audit studio"
            >
              <ArrowLeft size={16} />
            </Link>

            <div className="min-w-0 flex items-center gap-2.5">
              <span className="text-sm font-bold text-[var(--hx-text)] truncate max-w-[180px] sm:max-w-[280px]">
                {fileName}
              </span>
              <span className="hidden sm:flex items-center gap-1 text-[11px] text-[var(--hx-text-muted)] font-mono">
                <Calendar size={11} />
                {analyzedDate}
              </span>
              <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--hx-primary-soft)] text-[var(--hx-primary)] text-[11px] font-bold border border-[var(--hx-primary)]/20">
                <Sparkles size={11} />
                {targetRole}
              </span>

              {/* Version selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setVersionOpen(!versionOpen)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-btn)] bg-[var(--hx-bg-alt)] hover:bg-[var(--hx-border-light)] border border-[var(--hx-border)] text-xs font-bold text-[var(--hx-text-2)] hover:text-[var(--hx-text)] transition-colors cursor-pointer"
                >
                  <span className="font-mono">{currentVersion}</span>
                  <ChevronDown size={12} className={`transition-transform duration-150 ${versionOpen ? "rotate-180" : ""}`} />
                </button>
                {versionOpen && (
                  <div className="absolute top-full left-0 mt-1 bg-[var(--hx-card)] border border-[var(--hx-border)] rounded-[var(--radius-card)] shadow-[var(--hx-shadow-lg)] py-1 min-w-[100px] z-50">
                    {versions.map((v) => (
                      <button
                        key={v}
                        type="button"
                        className={`w-full text-left px-3 py-1.5 text-xs font-medium hover:bg-[var(--hx-bg-alt)] cursor-pointer border-0 bg-transparent transition-colors font-mono ${
                          v === currentVersion
                            ? "text-[var(--hx-primary)] font-bold bg-[var(--hx-primary-soft)]/50"
                            : "text-[var(--hx-text-2)]"
                        }`}
                        onClick={() => setVersionOpen(false)}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right side: Auxiliary actions + Fix in Builder CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => router.push("/resume/analyze")}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-btn)] text-xs font-semibold text-[var(--hx-text-2)] hover:text-[var(--hx-text)] hover:bg-[var(--hx-bg-alt)] transition-colors cursor-pointer border border-transparent hover:border-[var(--hx-border)] bg-transparent"
              title="Re-analyze resume"
            >
              <RefreshCw size={13} />
              <span className="hidden xl:inline">Re-analyze</span>
            </button>
            <button
              type="button"
              onClick={() => router.push("/resume/compare")}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-btn)] text-xs font-semibold text-[var(--hx-text-2)] hover:text-[var(--hx-text)] hover:bg-[var(--hx-bg-alt)] transition-colors cursor-pointer border border-transparent hover:border-[var(--hx-border)] bg-transparent"
              title="Compare versions"
            >
              <GitCompareArrows size={14} />
              <span className="hidden xl:inline">Compare</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden md:inline-flex items-center gap-1.5 p-2 rounded-[var(--radius-btn)] text-xs font-semibold text-[var(--hx-text-2)] hover:text-[var(--hx-text)] hover:bg-[var(--hx-bg-alt)] transition-colors cursor-pointer border border-transparent hover:border-[var(--hx-border)] bg-transparent"
              title="Download report PDF"
            >
              <Download size={15} />
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="hidden md:inline-flex items-center gap-1.5 p-2 rounded-[var(--radius-btn)] text-xs font-semibold text-[var(--hx-text-2)] hover:text-[var(--hx-text)] hover:bg-[var(--hx-bg-alt)] transition-colors cursor-pointer border border-transparent hover:border-[var(--hx-border)] bg-transparent"
              title={copied ? "Copied to clipboard!" : "Share report"}
            >
              {copied ? <Check size={15} className="text-[#16A34A]" /> : <Share2 size={15} />}
            </button>

            {/* Primary Action Button */}
            <Link
              href="/resume/builder"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-btn)] bg-[var(--hx-primary)] hover:bg-[var(--hx-primary-hover)] text-white text-xs font-bold transition-all no-underline shadow-xs hover:shadow-md cursor-pointer"
            >
              <Wrench size={13} />
              <span className="hidden sm:inline">Fix in Builder</span>
              <span className="sm:hidden">Fix</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
