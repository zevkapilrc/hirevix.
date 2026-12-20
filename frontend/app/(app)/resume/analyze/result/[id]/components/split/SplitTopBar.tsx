"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, Check, Download, RefreshCw, FileText } from "lucide-react";

interface SplitTopBarProps {
  fileName?: string;
  version?: string;
  onReanalyze?: () => void;
  onDownloadReport?: () => void;
  onFixAll?: () => void;
  appliedCount?: number;
  totalFixableCount?: number;
}

export function SplitTopBar({
  fileName = "Kapil_Resume.pdf",
  version = "v3",
  onReanalyze,
  onDownloadReport,
  onFixAll,
  appliedCount = 0,
  totalFixableCount = 7,
}: SplitTopBarProps) {
  const [selectedVersion, setSelectedVersion] = useState(version);
  const [isVersionMenuOpen, setIsVersionMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-14 bg-[#FFFFFF] border-b border-[#E6E1EC] px-4 sm:px-6 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      {/* Left: Back + Resume Analysis + Filename + Version */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <Link
          href="/resume"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7E778B] hover:text-[#1C1917] transition-colors"
          title="Back to Resume"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Back to Resume</span>
        </Link>

        <div className="h-4 w-px bg-[#E8DFF0] hidden sm:block" />

        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-semibold text-[#1C1917] hidden md:inline">
            Resume Analysis
          </span>
          <span className="text-[#575163] text-xs hidden md:inline">/</span>
          <FileText className="w-3.5 h-3.5 text-[#575163] shrink-0" />
          <span className="text-xs font-medium text-[#1C1917] truncate max-w-[160px] sm:max-w-[220px]">
            {fileName}
          </span>
        </div>

        {/* Small version selector: v3 */}
        <div className="relative">
          <button
            onClick={() => setIsVersionMenuOpen(!isVersionMenuOpen)}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold text-[#7E778B] bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-stone-200/60 transition-colors"
          >
            <span>{selectedVersion}</span>
            <ChevronDown className="w-3 h-3 text-[#575163]" />
          </button>

          {isVersionMenuOpen && (
            <div className="absolute left-0 mt-1 w-36 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] shadow-md py-1 z-50">
              <button
                onClick={() => {
                  setSelectedVersion("v3");
                  setIsVersionMenuOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-[#1C1917] hover:bg-[#FFFFFF] flex items-center justify-between"
              >
                <span className="font-semibold">v3 (Current)</span>
                {selectedVersion === "v3" && <Check className="w-3 h-3 text-[#5F4A8B]" />}
              </button>
              <button
                onClick={() => {
                  setSelectedVersion("v2");
                  setIsVersionMenuOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-[#7E778B] hover:bg-[#FFFFFF] flex items-center justify-between"
              >
                <span>v2 (Previous)</span>
                {selectedVersion === "v2" && <Check className="w-3 h-3 text-[#5F4A8B]" />}
              </button>
              <button
                onClick={() => {
                  setSelectedVersion("v1");
                  setIsVersionMenuOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-[#7E778B] hover:bg-[#FFFFFF] flex items-center justify-between"
              >
                <span>v1 (Initial)</span>
                {selectedVersion === "v1" && <Check className="w-3 h-3 text-[#5F4A8B]" />}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right: Re-analyze, Download, Fix with AI (Electric Cobalt #5F4A8B) */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onReanalyze}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#7E778B] hover:text-[#1C1917] hover:bg-[#FFFFFF] transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#575163]" />
          <span>Re-analyze</span>
        </button>

        <button
          onClick={onDownloadReport}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#7E778B] hover:text-[#1C1917] hover:bg-[#FFFFFF] border border-[#E6E1EC] transition-colors"
        >
          <Download className="w-3.5 h-3.5 text-[#575163]" />
          <span className="hidden sm:inline">Download</span>
        </button>

        <button
          onClick={onFixAll}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#5F4A8B] hover:bg-[#392A59] shadow-xs transition-colors"
        >
          <span>Fix with AI</span>
          {appliedCount < totalFixableCount && (
            <span className="px-1.5 py-0.2 bg-white/20 rounded-full text-[10px] font-bold">
              +{totalFixableCount - appliedCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
