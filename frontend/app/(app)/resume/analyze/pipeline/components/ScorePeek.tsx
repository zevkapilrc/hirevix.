"use client";

import React from "react";
import { X, ArrowRight } from "lucide-react";

interface ScorePeekProps {
  score: number;
  verdict: string;
  isOpen: boolean;
  onDismiss: () => void;
}

export function ScorePeek({ score, verdict, isOpen, onDismiss }: ScorePeekProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-sm p-6 rounded-2xl bg-[#120D2B] border border-white/[0.12] shadow-[0_25px_70px_rgba(0,0,0,0.95)] text-center relative overflow-hidden">
        {/* Top subtle radiant glow */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-44 h-20 bg-rose-600/25 blur-2xl pointer-events-none" />

        <button
          onClick={onDismiss}
          className="absolute top-4 right-4 p-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] font-mono uppercase tracking-wider mb-3">
          <span>Interim Scoring Result</span>
        </div>

        {/* Clean calibrated score indicator */}
        <div className="my-3">
          <div className="text-5xl font-black text-white font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-300">
            {score}
          </div>
          <div className="text-xs text-zinc-400 font-mono mt-0.5">out of 100 points</div>
        </div>

        <div className="text-sm font-bold text-white bg-white/[0.04] py-1.5 px-3 rounded-lg border border-white/[0.06] inline-block">
          {verdict}
        </div>
        <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed">
          Scoring models completed. Finalizing prioritized remediation checklist...
        </p>

        <button
          onClick={onDismiss}
          className="mt-5 w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white shadow-md shadow-rose-950/60 transition-all cursor-pointer"
        >
          Continue to Final Summary
        </button>
      </div>
    </div>
  );
}
