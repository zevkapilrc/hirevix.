"use client";

import React from "react";
import { X } from "lucide-react";

interface ScorePeekProps {
  score: number;
  verdict: string;
  isOpen: boolean;
  onDismiss: () => void;
}

export function ScorePeek({ score, verdict, isOpen, onDismiss }: ScorePeekProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#28252D]/30 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-sm p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-level-3 text-center relative overflow-hidden">
        <button
          onClick={onDismiss}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] text-[11px] font-mono uppercase tracking-wider mb-3 font-semibold">
          <span>Interim Scoring Result</span>
        </div>

        <div className="my-3">
          <div className="text-5xl font-black text-[#5F4A8B] font-mono tracking-tight tabular-nums">
            {score}
          </div>
          <div className="text-xs text-[#7E778B] font-mono mt-0.5">out of 100 points</div>
        </div>

        <div className="text-sm font-bold text-[#28252D] bg-[#F7F5F2] py-1.5 px-3 rounded-lg border border-[#E6E1EC] inline-block">
          {verdict}
        </div>
        <p className="text-xs text-[#575163] mt-2.5 leading-relaxed">
          Scoring models completed. Finalizing prioritized remediation checklist...
        </p>

        <button
          onClick={onDismiss}
          className="mt-5 w-full py-2.5 px-4 rounded-lg text-xs font-bold bg-[#5F4A8B] hover:bg-[#49376F] text-white shadow-level-1 transition-all cursor-pointer"
        >
          Continue to Final Summary
        </button>
      </div>
    </div>
  );
}
