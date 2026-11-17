"use client";

import React from "react";
import Link from "next/link";
import { Check, RotateCcw, Save, ArrowUpRight } from "lucide-react";

interface FloatingFixBarProps {
  appliedCount: number;
  initialScore: number;
  currentScore: number;
  onUndo: () => void;
  onSaveNewVersion: () => void;
}

export function FloatingFixBar({
  appliedCount,
  initialScore,
  currentScore,
  onUndo,
  onSaveNewVersion,
}: FloatingFixBarProps) {
  if (appliedCount === 0) return null;

  return (
    <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto bg-[#1C1917] text-white rounded-full px-4 py-2.5 shadow-xl border border-stone-800 flex items-center gap-3 sm:gap-4 text-xs animate-in slide-in-from-bottom-4 duration-200">
        {/* Status text */}
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-[#16A34A]/20 text-[#16A34A] flex items-center justify-center font-bold text-[11px]">
            <Check className="w-3 h-3" />
          </span>
          <span className="font-medium text-white">
            {appliedCount} {appliedCount === 1 ? "improvement" : "improvements"} applied
          </span>
          <span className="text-[#51607A]">•</span>
          <span className="font-mono text-stone-400 line-through">{initialScore}</span>
          <span className="text-[#51607A]">→</span>
          <span className="font-mono font-bold text-[#16A34A]">{currentScore}</span>
        </div>

        <div className="h-4 w-px bg-stone-700" />

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onUndo}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-300 hover:text-white px-2 py-1 rounded hover:bg-stone-800 transition-colors"
            title="Undo last change"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Undo</span>
          </button>

          <button
            onClick={onSaveNewVersion}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-white bg-stone-800 hover:bg-stone-700 px-2.5 py-1 rounded-full border border-stone-600 transition-colors"
          >
            <Save className="w-3 h-3" />
            <span>Save as v4</span>
          </button>

          <Link
            href="/resume/builder"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white bg-[#6941F5] hover:bg-[#5B3FD9] px-3.5 py-1 rounded-full shadow-xs transition-all hover:scale-105"
          >
            <span>Open Builder</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
