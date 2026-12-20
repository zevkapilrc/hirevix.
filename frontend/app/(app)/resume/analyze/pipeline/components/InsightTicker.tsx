"use client";

import React, { useState, useEffect } from "react";
import {
  Terminal,
  ChevronUp,
  ChevronDown,
  Info,
} from "lucide-react";

interface InsightTickerProps {
  aiThinkingMessage: string;
  onToggleLog: () => void;
  isLogOpen: boolean;
}

const ATS_FACTS = [
  "75% of enterprise applicants are filtered prior to human recruiter review.",
  "Single-column formatting eliminates parser segmentation errors in Workday and Taleo.",
  "Quantified STAR bullet points generate a 2.3x higher screening-to-interview rate.",
  "Exact keyword alignment between job spec and skills catalog increases parser score.",
  "Nested tables, icons, and non-standard symbols cause parsing drops in older systems.",
];

export function InsightTicker({
  aiThinkingMessage,
  onToggleLog,
  isLogOpen,
}: InsightTickerProps) {
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % ATS_FACTS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-12 border-t border-white/[0.08] bg-[#07070A]/90  px-4 sm:px-8 flex items-center justify-between text-xs select-none relative z-30">
      {/* Left: Telemetry Status */}
      <div className="flex items-center gap-2.5 overflow-hidden mr-4">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#287A55]" />
        </span>
        <div className="truncate text-[#28252D] font-mono text-[11px] flex items-center gap-1.5">
          <span className="text-[#5F4A8B] font-bold tracking-wider">TASK:</span>
          <span className="text-[#575163]">{aiThinkingMessage}</span>
          <span className="inline-block w-1.5 h-3 bg-[#5F4A8B] animate-pulse ml-0.5" />
        </div>
      </div>

      {/* Center: ATS Benchmark Reference */}
      <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-[#575163] max-w-[460px] shrink-0 text-[11px] shadow-xs">
        <Info className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
        <span className="truncate">{ATS_FACTS[tipIndex]}</span>
      </div>

      {/* Right: Technical Event Log Toggle */}
      <div className="shrink-0">
        <button
          onClick={onToggleLog}
          className={`px-3 py-1 rounded-lg border text-[11px] font-mono transition-all flex items-center gap-1.5 cursor-pointer ${
            isLogOpen
              ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
              : "bg-[#FFFFFF] text-[#575163] hover:text-[#28252D] border-[#E6E1EC] hover:bg-[#F7F5F2]"
          }`}
        >
          <Terminal className={`w-3 h-3 ${isLogOpen ? "text-[#E6E1EC]" : "text-[#5F4A8B]"}`} />
          <span>{isLogOpen ? "Hide Console Log" : "View Console Log"}</span>
          {isLogOpen ? (
            <ChevronDown className="w-3 h-3 text-[#E6E1EC]" />
          ) : (
            <ChevronUp className="w-3 h-3" />
          )}
        </button>
      </div>
    </div>
  );
}
