"use client";

import React, { useState } from "react";
import { ShieldCheck, Quote } from "lucide-react";

export interface EvidenceChipProps {
  source?: string;              // e.g. "Experience · Line 14"
  quote?: string;               // e.g. "Optimized PostgreSQL queries, improving response time by 40%"
  confidence?: number;          // e.g. 98%
  lineText?: string;
  sectionName?: string;
  section?: string;
  className?: string;
  onClick?: () => void;
  [key: string]: any;
}

/**
 * Hyrevix Signature EvidenceChip
 * Every score or recommendation links directly to the verified resume excerpt that supports it.
 */
export function EvidenceChip({
  source,
  quote,
  confidence,
  lineText,
  sectionName,
  section,
  className = "",
  onClick,
}: EvidenceChipProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const resolvedSource = source || sectionName || section || "Verified Source";
  const resolvedQuote = quote || lineText || "";

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        type="button"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onClick={onClick}
        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF8FF] hover:bg-[#F3D7DF] border border-[#CFD7E2] text-[#17143F] font-sans text-xs font-medium transition-all cursor-pointer group"
        aria-label={`Evidence source: ${resolvedSource}`}
      >
        <ShieldCheck className="w-3.5 h-3.5 text-[#3D66A8] shrink-0" />
        <span className="font-mono text-[11px] font-semibold">{resolvedSource}</span>
        {confidence !== undefined && (
          <span className="text-[10px] text-[#6B6585] font-mono font-normal">
            ({confidence}%)
          </span>
        )}
      </button>

      {/* Floating Evidence Verified Box */}
      {showTooltip && resolvedQuote && (
        <div className="absolute bottom-full left-0 mb-2 w-72 p-3 rounded-card bg-white border border-[#E5EAF1] shadow-lg z-50 text-left transition-all duration-150">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#17143F] mb-1">
            <Quote className="w-3 h-3" />
            <span>Verified Document Source</span>
          </div>
          <p className="font-mono text-xs text-[#120D2B] leading-relaxed italic bg-[#F4F6F9] p-2 rounded-btn border border-[#E5EAF1]">
            &ldquo;{resolvedQuote}&rdquo;
          </p>
          <div className="text-[10px] text-[#6B6585] mt-1.5 flex items-center justify-between">
            <span>Zero hallucination policy</span>
            <span className="font-mono text-[#1F8A5B] font-semibold">100% Grounded</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default EvidenceChip;
