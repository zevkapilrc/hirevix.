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
    <nav
      aria-label="Mobile Studio Navigation"
      className={`md:hidden fixed bottom-0 left-0 right-0 min-h-[62px] pb-[env(safe-area-inset-bottom)] bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E6E1EC] px-2 flex items-center justify-around z-40 shadow-[0_-4px_20px_rgba(20,31,25,0.06)] select-none ${className}`}
    >
      {/* ── Mode 1: Preview (Default Mobile Workspace) ── */}
      <button
        type="button"
        data-testid="mobile-tab-preview"
        onClick={() => onSelectMode("preview")}
        className={`flex flex-col items-center justify-center flex-1 py-1.5 transition-all cursor-pointer border-none bg-transparent ${
          activeMode === "preview" ? "text-[#5F4A8B]" : "text-[#7E778B] hover:text-[#28252D]"
        }`}
      >
        <div
          className={`px-3 py-1 rounded-full transition-all ${
            activeMode === "preview"
              ? "bg-[#5F4A8B] text-white shadow-xs"
              : "bg-transparent text-[#7E778B]"
          }`}
        >
          <Eye className="w-[18px] h-[18px]" />
        </div>
        <span className={`text-[10px] mt-0.5 tracking-tight ${activeMode === "preview" ? "font-bold text-[#28252D]" : "font-semibold"}`}>
          Preview
        </span>
      </button>

      {/* ── Mode 2: Edit ── */}
      <button
        type="button"
        data-testid="mobile-tab-edit"
        onClick={() => onSelectMode("edit")}
        className={`flex flex-col items-center justify-center flex-1 py-1.5 transition-all cursor-pointer border-none bg-transparent ${
          activeMode === "edit" ? "text-[#5F4A8B]" : "text-[#7E778B] hover:text-[#28252D]"
        }`}
      >
        <div
          className={`px-3 py-1 rounded-full transition-all ${
            activeMode === "edit"
              ? "bg-[#5F4A8B] text-white shadow-xs"
              : "bg-transparent text-[#7E778B]"
          }`}
        >
          <FileEdit className="w-[18px] h-[18px]" />
        </div>
        <span className={`text-[10px] mt-0.5 tracking-tight ${activeMode === "edit" ? "font-bold text-[#28252D]" : "font-semibold"}`}>
          Edit
        </span>
      </button>

      {/* ── Mode 3: Customize / Design ── */}
      <button
        type="button"
        data-testid="mobile-tab-customize"
        onClick={() => onSelectMode("customize")}
        className={`flex flex-col items-center justify-center flex-1 py-1.5 transition-all cursor-pointer border-none bg-transparent ${
          activeMode === "customize" ? "text-[#5F4A8B]" : "text-[#7E778B] hover:text-[#28252D]"
        }`}
      >
        <div
          className={`px-3 py-1 rounded-full transition-all ${
            activeMode === "customize"
              ? "bg-[#5F4A8B] text-white shadow-xs"
              : "bg-transparent text-[#7E778B]"
          }`}
        >
          <Palette className="w-[18px] h-[18px]" />
        </div>
        <span className={`text-[10px] mt-0.5 tracking-tight ${activeMode === "customize" ? "font-bold text-[#28252D]" : "font-semibold"}`}>
          Design
        </span>
      </button>

      {/* ── AI Quick Trigger ── */}
      <button
        type="button"
        data-testid="mobile-tab-ai"
        onClick={onOpenAI}
        className="flex flex-col items-center justify-center flex-1 py-1.5 text-[#5F4A8B] hover:text-[#28252D] transition-all cursor-pointer border-none bg-transparent"
      >
        <div className="px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC]/60">
          <Sparkles className="w-[18px] h-[18px] text-[#5F4A8B]" />
        </div>
        <span className="text-[10px] font-semibold mt-0.5 tracking-tight text-[#5F4A8B]">AI Polish</span>
      </button>

      {/* ── Quality Peek ── */}
      <button
        type="button"
        data-testid="mobile-tab-quality"
        onClick={onOpenQuality}
        className="flex flex-col items-center justify-center flex-1 py-1.5 text-[#287A55] hover:text-[#392A59] transition-all cursor-pointer border-none bg-transparent"
      >
        <div className="px-2.5 py-1 rounded-full bg-[#ECF5F0] border border-[#CBE3D6]">
          <ShieldCheck className="w-[18px] h-[18px] text-[#287A55]" />
        </div>
        <span className="text-[10px] font-bold mt-0.5 tracking-tight tabular-nums">{qualityScore}/100</span>
      </button>
    </nav>
  );
}
