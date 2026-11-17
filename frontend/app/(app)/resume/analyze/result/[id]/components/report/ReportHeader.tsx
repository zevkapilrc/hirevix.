"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Download,
  Share2,
  RefreshCw,
  FileText,
  ChevronDown,
  ArrowRight,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  Columns,
  Check,
} from "lucide-react";

interface ReportHeaderProps {
  currentScore: number;
  fileName?: string;
  targetRole?: string;
  candidateName?: string;
  onImproveClick: () => void;
  onReanalyze: () => void;
  onDownload: () => void;
  onShare: () => void;
  onOpenOriginalVsHirevix?: () => void;
}

export function ReportHeader({
  currentScore,
  fileName = "Resume.pdf",
  targetRole = "Software Engineer",
  candidateName = "Candidate",
  onImproveClick,
  onReanalyze,
  onDownload,
  onShare,
  onOpenOriginalVsHirevix,
}: ReportHeaderProps) {
  const [version, setVersion] = useState("v2");
  const [isVersionMenuOpen, setIsVersionMenuOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const handleShareClick = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
    onShare();
  };

  return (
    <header className="sticky top-0 z-40 h-14 bg-[var(--surface)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 sm:px-6 flex items-center justify-between shadow-[var(--shadow-soft)] select-none">
      
      {/* Left: Back Link & Document File Pill */}
      <div className="flex items-center gap-3 min-w-0">
        <Link
          href="/resume/analyze"
          className="p-1.5 rounded-full hover:bg-[var(--surface-2)] text-[var(--text-2)] hover:text-[var(--text)] transition-colors no-underline flex items-center gap-1.5"
          title="Return to upload"
        >
          <ArrowLeft size={16} />
          <span className="text-xs font-semibold hidden md:inline">Upload</span>
        </Link>

        <span className="text-[var(--border)] text-sm hidden sm:inline">/</span>

        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface-2)] border border-[var(--border)] text-xs font-semibold text-[var(--text)] truncate max-w-[180px] sm:max-w-[260px]">
            <FileText size={13} className="text-[var(--wine-600)] shrink-0" />
            <span className="truncate">{fileName}</span>
          </div>

          {/* Target Role Badge */}
          <span className="hidden lg:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--wine-50)] text-[var(--wine-800)] border border-[var(--wine-200)] truncate">
            {targetRole}
          </span>
        </div>

        {/* Version dropdown */}
        <div className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => setIsVersionMenuOpen(!isVersionMenuOpen)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold text-[var(--text)] bg-[var(--surface-2)] hover:bg-[var(--border)] border border-[var(--border)] transition-colors cursor-pointer"
          >
            <span>{version}</span>
            <ChevronDown size={12} className="text-[var(--text-2)]" />
          </button>

          {isVersionMenuOpen && (
            <div className="absolute left-0 mt-1 w-32 rounded-xl bg-[var(--surface)] border border-[var(--border)] shadow-lg py-1 z-50 animate-in fade-in">
              {["v2 (Latest)", "v1 (Baseline)"].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    setVersion(v.split(" ")[0]);
                    setIsVersionMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                    v.startsWith(version)
                      ? "font-bold text-[var(--wine-600)] bg-[var(--wine-50)]"
                      : "text-[var(--text-2)] hover:bg-[var(--surface-2)]"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: Score Pill & Utility Buttons */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        
        {/* Score Quick Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--wine-50)] border border-[var(--wine-200)] text-xs font-mono font-bold text-[var(--wine-800)] tabular-nums shadow-2xs">
          <span>Score:</span>
          <span className="text-[var(--wine-600)]">{currentScore}</span>
          <span className="text-[var(--text-3)] font-normal">/ 100</span>
        </div>

        {/* Re-analyze */}
        <button
          type="button"
          onClick={onReanalyze}
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] border border-[var(--border)] transition-colors cursor-pointer"
        >
          <RefreshCw size={13} />
          <span>Re-scan</span>
        </button>

        {/* Share Button with copied tooltip */}
        <button
          type="button"
          onClick={handleShareClick}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-2)] hover:text-[var(--text)] bg-[var(--surface)] hover:bg-[var(--surface-2)] border border-[var(--border)] transition-colors cursor-pointer shadow-2xs"
          title="Copy shareable link"
        >
          {copiedShare ? (
            <>
              <Check size={13} className="text-[var(--success)]" />
              <span className="text-[var(--success)]">Copied!</span>
            </>
          ) : (
            <>
              <Share2 size={13} />
              <span className="hidden sm:inline">Share</span>
            </>
          )}
        </button>

        {/* Download PDF */}
        <button
          type="button"
          onClick={onDownload}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text)] hover:text-white hover:bg-[var(--wine-600)] border border-[var(--border)] hover:border-[var(--wine-600)] transition-colors cursor-pointer shadow-2xs"
        >
          <Download size={13} />
          <span className="hidden sm:inline">Download PDF</span>
          <span className="sm:hidden">PDF</span>
        </button>

        {/* Primary Pill Button */}
        <button
          type="button"
          onClick={onImproveClick}
          className="px-4 py-1.5 rounded-full bg-[var(--wine-600)] hover:bg-[var(--wine-700)] text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Sparkles size={13} />
          <span>Fix with AI</span>
        </button>

      </div>

    </header>
  );
}
