"use client";

import React from "react";
import { FileEdit, Eye, Palette, Sparkles, ShieldCheck } from "lucide-react";

export type MobileStudioMode = "edit" | "preview" | "customize";

interface MobileBottomActionBarProps {
  activeMode: MobileStudioMode;
  onSelectMode: (mode: MobileStudioMode) => void;
  onOpenAI: () => void;
  qualityScore: number;
  onOpenQuality: () => void;
  className?: string;
}

export function MobileBottomActionBar({
  activeMode,
  onSelectMode,
  onOpenAI,
  qualityScore,
  onOpenQuality,
  className = "",
}: MobileBottomActionBarProps) {
  return (
    <div
      aria-label="Mobile Studio Navigation"
      className={`md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md border-t border-[#E9E2FF] px-1.5 sm:px-4 flex items-center justify-around z-40 shadow-lg select-none ${className}`}
    >
      {/* ── Mode 1: Edit ── */}
      <button
        type="button"
        data-testid="mobile-tab-edit"
        onClick={() => onSelectMode("edit")}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all cursor-pointer border-none bg-transparent ${
          activeMode === "edit" ? "text-[#6941F5]" : "text-[#51607A] hover:text-[#17143F]"
        }`}
      >
        <div
          className={`p-1 rounded-xl transition-all ${
            activeMode === "edit" ? "bg-[#F0ECFF]" : "bg-transparent"
          }`}
        >
          <FileEdit className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-bold mt-0.5">Edit</span>
      </button>

      {/* ── Mode 2: Preview ── */}
      <button
        type="button"
        data-testid="mobile-tab-preview"
        onClick={() => onSelectMode("preview")}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all cursor-pointer border-none bg-transparent ${
          activeMode === "preview" ? "text-[#6941F5]" : "text-[#51607A] hover:text-[#17143F]"
        }`}
      >
        <div
          className={`p-1 rounded-xl transition-all ${
            activeMode === "preview" ? "bg-[#F0ECFF]" : "bg-transparent"
          }`}
        >
          <Eye className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-bold mt-0.5">Preview</span>
      </button>

      {/* ── Mode 3: Customize ── */}
      <button
        type="button"
        data-testid="mobile-tab-customize"
        onClick={() => onSelectMode("customize")}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all cursor-pointer border-none bg-transparent ${
          activeMode === "customize" ? "text-[#6941F5]" : "text-[#51607A] hover:text-[#17143F]"
        }`}
      >
        <div
          className={`p-1 rounded-xl transition-all ${
            activeMode === "customize" ? "bg-[#F0ECFF]" : "bg-transparent"
          }`}
        >
          <Palette className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-bold mt-0.5">Customize</span>
      </button>

      {/* ── AI Quick Trigger ── */}
      <button
        type="button"
        data-testid="mobile-tab-ai"
        onClick={onOpenAI}
        className="flex flex-col items-center justify-center flex-1 py-1 text-[#6941F5] hover:text-[#5427D9] transition-all cursor-pointer border-none bg-transparent"
      >
        <div className="p-1 rounded-xl bg-[#F0ECFF]">
          <Sparkles className="w-5 h-5 text-[#6941F5]" />
        </div>
        <span className="text-[10px] font-bold mt-0.5">AI Polish</span>
      </button>

      {/* ── Quality Peek ── */}
      <button
        type="button"
        data-testid="mobile-tab-quality"
        onClick={onOpenQuality}
        className="flex flex-col items-center justify-center flex-1 py-1 text-[#10B981] hover:text-[#065F46] transition-all cursor-pointer border-none bg-transparent"
      >
        <div className="p-1 rounded-xl bg-emerald-50">
          <ShieldCheck className="w-5 h-5 text-[#10B981]" />
        </div>
        <span className="text-[10px] font-bold mt-0.5">{qualityScore}/100</span>
      </button>
    </div>
  );
}
