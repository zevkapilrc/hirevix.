"use client";

import React, { useState } from "react";
import {
  X,
  Palette,
  Type,
  Sliders,
  Columns,
  Check,
  Plus,
  PenTool,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  TemplateFont,
  TemplateSpacing,
  PageMargins,
  FontSizeScale,
  LineHeightScale,
  ColumnLayoutVariant,
  BackgroundPatternId,
  TEMPLATE_FONTS,
  RESUME_BUILDER_THEMES,
} from "@/src/modules/templates/types/template-types";

interface DesignPanelProps {
  onClose?: () => void;
}

const COLOR_PRESETS = [
  { id: "amber", color: "#F59E0B", label: "Warm Amber" },
  { id: "royal-blue", color: "#2563EB", label: "Royal Blue" },
  { id: "crimson", color: "#DC2626", label: "Crimson Red" },
  { id: "purple", color: "#7C3AED", label: "Vivid Purple" },
  { id: "teal", color: "#0D9488", label: "Deep Teal" },
  { id: "navy", color: "#1E293B", label: "Executive Navy" },
];

const BACKGROUND_SWATCHES: { id: BackgroundPatternId; label: string }[] = [
  { id: "plain", label: "Plain" },
  { id: "subtle-dots", label: "Dots" },
  { id: "grid", label: "Grid" },
  { id: "diagonal", label: "Diagonal" },
  { id: "geometric", label: "Geometric" },
  { id: "header-tint", label: "Header" },
  { id: "sidebar-tint", label: "Sidebar" },
  { id: "soft-gradient", label: "Gradient" },
  { id: "clean-border", label: "Border" },
  { id: "architectural", label: "Draft" },
  { id: "tech-matrix", label: "Matrix" },
  { id: "executive-band", label: "Band" },
  { id: "linen", label: "Linen" },
  { id: "blueprint", label: "Blueprint" },
  { id: "corporate-waves", label: "Waves" },
  { id: "minimal-accent", label: "Notch" },
];

export function DesignPanel({ onClose }: DesignPanelProps) {
  const {
    margins,
    setMargins,
    spacing,
    setSpacing,
    themeId,
    setThemeId,
    customColor,
    setCustomColor,
    font,
    setFont,
    fontSize,
    setFontSize,
    lineHeight,
    setLineHeight,
    columnLayout,
    setColumnLayout,
    backgroundPattern,
    setBackgroundPattern,
    showWatermark,
    setShowWatermark,
    signatureUrl,
    setSignatureUrl,
    signatureType,
    setSignatureType,
    resumeData,
  } = useTemplateEngineStore();

  const [isFontDropdownOpen, setIsFontDropdownOpen] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Slider helpers:
  // 1. PAGE SPACING (margins: narrow, balanced, wide)
  const marginValues: PageMargins[] = ["narrow", "balanced", "wide"];
  const currentMarginIndex = Math.max(0, marginValues.indexOf(margins));

  const handleMarginChange = (index: number) => {
    setMargins(marginValues[index] || "balanced");
  };

  // 2. SECTION SPACING (spacing: compact, normal, relaxed)
  const spacingValues: TemplateSpacing[] = ["compact", "normal", "relaxed"];
  const currentSpacingIndex = Math.max(0, spacingValues.indexOf(spacing));

  const handleSpacingChange = (index: number) => {
    setSpacing(spacingValues[index] || "normal");
  };

  // 3. FONT SIZE (small, medium, standard, large)
  const fontSizes: FontSizeScale[] = ["small", "medium", "standard", "large"];
  const currentFontSizeIndex = Math.max(0, fontSizes.indexOf(fontSize));

  const handleFontSizeChange = (index: number) => {
    setFontSize(fontSizes[index] || "standard");
  };

  // 4. LINE HEIGHT (condensed, normal, spacious)
  const lineHeights: LineHeightScale[] = ["condensed", "normal", "spacious"];
  const currentLineHeightIndex = Math.max(0, lineHeights.indexOf(lineHeight));

  const handleLineHeightChange = (index: number) => {
    setLineHeight(lineHeights[index] || "normal");
  };

  const currentColor = customColor || "#2563EB";

  return (
    <aside
      aria-label="Design and Font Studio"
      className="w-[280px] sm:w-[310px] xl:w-[330px] shrink-0 border-r border-[#E2E8F0] bg-white flex flex-col h-full select-none shadow-xs z-10"
    >
      {/* ── Header ── */}
      <div className="h-11 px-4 border-b border-[#E2E8F0] flex items-center justify-between shrink-0 bg-white">
        <h2 className="text-[13px] font-bold text-[#0F172A] tracking-tight">
          Design &amp; Font
        </h2>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer border-none bg-transparent"
            title="Close Design & Font panel"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* ── Scrollable Body with all 10 Features ── */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 scrollbar-thin text-[#0F172A]">
        {/* ── 1. PAGE SPACING ── */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
            Page Spacing
          </label>
          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={2}
              step={1}
              value={currentMarginIndex}
              onChange={(e) => handleMarginChange(Number(e.target.value))}
              className="w-full h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
            />
            <div className="flex justify-between text-[10px] font-medium text-[#64748B]">
              <span>narrow</span>
              <span>wide</span>
            </div>
          </div>
        </div>

        {/* ── 2. SECTION SPACING ── */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
            Section Spacing
          </label>
          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={2}
              step={1}
              value={currentSpacingIndex}
              onChange={(e) => handleSpacingChange(Number(e.target.value))}
              className="w-full h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
            />
            <div className="flex justify-between text-[10px] font-medium text-[#64748B]">
              <span>compact</span>
              <span>more space</span>
            </div>
          </div>
        </div>

        {/* ── 3. COLORS ── */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-2">
            Colors
          </label>
          <div className="flex items-center gap-2 flex-wrap">
            {COLOR_PRESETS.map((preset) => {
              const isSelected = customColor === preset.color;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setCustomColor(preset.color);
                    setThemeId(preset.id);
                  }}
                  className={`w-7 h-7 rounded-full transition-transform cursor-pointer relative shadow-xs flex items-center justify-center ${
                    isSelected ? "ring-2 ring-offset-2 ring-[#2563EB] scale-110" : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: preset.color }}
                  title={preset.label}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                </button>
              );
            })}
          </div>

          {/* + ADD COLOR PICKER */}
          <div className="mt-2.5 flex items-center gap-2">
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer">
              <Plus className="w-3.5 h-3.5" />
              <span>Add Color Picker</span>
              <input
                type="color"
                value={currentColor}
                onChange={(e) => setCustomColor(e.target.value)}
                className="opacity-0 w-0 h-0 absolute"
              />
            </label>
            {customColor && (
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F1F5F9] text-[#475569] uppercase">
                {customColor}
              </span>
            )}
          </div>
        </div>

        {/* ── 4. FONT TITLE ── */}
        <div className="relative">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
            Font Title
          </label>
          <button
            type="button"
            onClick={() => setIsFontDropdownOpen(!isFontDropdownOpen)}
            className="w-full h-9 px-3 rounded-lg border border-[#CBD5E1] bg-white flex items-center justify-between text-xs font-medium text-[#0F172A] hover:border-[#2563EB] transition-colors cursor-pointer"
          >
            <span style={{ fontFamily: font }}>{font}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#64748B]" />
          </button>

          {isFontDropdownOpen && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#CBD5E1] rounded-lg shadow-lg z-30 max-h-56 overflow-y-auto p-1 space-y-0.5">
              {TEMPLATE_FONTS.map((f) => {
                const isSelected = font === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setFont(f.id);
                      setIsFontDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 rounded-md text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#EFF6FF] text-[#2563EB] font-bold"
                        : "hover:bg-[#F8FAFC] text-[#0F172A]"
                    }`}
                  >
                    <span style={{ fontFamily: f.id }}>{f.name}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#2563EB]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ── 5. FONT SIZE MEDIUM ── */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
            Font Size Medium
          </label>
          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={3}
              step={1}
              value={currentFontSizeIndex}
              onChange={(e) => handleFontSizeChange(Number(e.target.value))}
              className="w-full h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
            />
            <div className="flex justify-between text-[11px] font-bold text-[#64748B]">
              <span>A-</span>
              <span>A+</span>
            </div>
          </div>
        </div>

        {/* ── 6. LINE HEIGHT ── */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
            Line Height
          </label>
          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={2}
              step={1}
              value={currentLineHeightIndex}
              onChange={(e) => handleLineHeightChange(Number(e.target.value))}
              className="w-full h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
            />
            <div className="flex justify-between text-[10px] font-medium text-[#64748B]">
              <span>condensed</span>
              <span>more space</span>
            </div>
          </div>
        </div>

        {/* ── 7. COLUMN LAYOUT ── */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-2">
            Column Layout
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[
              { id: "single", label: "Single", bars: ["w-full"] },
              { id: "two-col-left", label: "Left Rail", bars: ["w-2/5", "w-3/5"] },
              { id: "two-col-right", label: "Right Rail", bars: ["w-3/5", "w-2/5"] },
              { id: "two-col-balanced", label: "Balanced", bars: ["w-1/2", "w-1/2"] },
            ].map((col) => {
              const isSelected = columnLayout === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setColumnLayout(col.id as ColumnLayoutVariant)}
                  className={`h-11 rounded-lg border p-1.5 flex flex-col justify-between transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#2563EB] bg-[#EFF6FF] ring-2 ring-[#2563EB]/20"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                  }`}
                  title={col.label}
                >
                  <div className="flex gap-1 h-5 w-full items-stretch">
                    {col.bars.map((w, idx) => (
                      <div
                        key={idx}
                        className={`${w} rounded-xs ${
                          isSelected ? "bg-[#2563EB]" : "bg-[#CBD5E1]"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[9px] font-medium text-center truncate block text-[#64748B]">
                    {col.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 8. BACKGROUNDS ── */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-2">
            Backgrounds
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {BACKGROUND_SWATCHES.map((pat) => {
              const isSelected = backgroundPattern === pat.id;
              return (
                <button
                  key={pat.id}
                  type="button"
                  onClick={() => setBackgroundPattern(pat.id)}
                  className={`aspect-square rounded-md border p-1 flex flex-col items-center justify-between text-center transition-all cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? "border-[#2563EB] ring-2 ring-[#2563EB]/25 bg-[#EFF6FF]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                  }`}
                  title={pat.label}
                >
                  <div
                    className="w-full flex-1 rounded-xs"
                    style={{
                      background:
                        pat.id === "plain"
                          ? "#FFFFFF"
                          : pat.id === "subtle-dots"
                          ? "radial-gradient(#94A3B8 1px, transparent 1px) 0 0/4px 4px"
                          : pat.id === "grid"
                          ? "linear-gradient(#E2E8F0 1px, transparent 1px) 0 0/4px 4px, linear-gradient(90deg, #E2E8F0 1px, transparent 1px) 0 0/4px 4px"
                          : pat.id === "diagonal"
                          ? "repeating-linear-gradient(45deg, #F1F5F9, #F1F5F9 2px, #FFFFFF 2px, #FFFFFF 4px)"
                          : pat.id === "header-tint"
                          ? "linear-gradient(180deg, #EFF6FF 40%, #FFFFFF 40%)"
                          : pat.id === "sidebar-tint"
                          ? "linear-gradient(90deg, #EFF6FF 35%, #FFFFFF 35%)"
                          : "#F8FAFC",
                    }}
                  />
                  <span className="text-[8px] font-medium text-[#64748B] truncate w-full mt-0.5">
                    {pat.label}
                  </span>
                  {isSelected && (
                    <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-[#2563EB]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 9. SIGNATURE ── */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
            Signature
          </label>
          {signatureUrl ? (
            <div className="flex items-center justify-between p-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
              <span className="text-xs font-semibold text-[#0F172A] truncate">
                Signature Active
              </span>
              <button
                type="button"
                onClick={() => {
                  setSignatureUrl(undefined);
                  setSignatureType("none");
                }}
                className="text-xs text-rose-600 hover:underline cursor-pointer border-none bg-transparent"
              >
                Remove
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSignatureType("typed");
                setSignatureUrl(`signature-${Date.now()}`);
              }}
              className="w-full h-9 rounded-lg border border-dashed border-[#CBD5E1] hover:border-[#2563EB] bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New</span>
            </button>
          )}
        </div>

        {/* ── 10. BRANDING ── */}
        <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#0F172A] block">
              Branding
            </span>
            <span className="text-[10px] text-[#64748B]">
              Show &quot;Created with Hirevix&quot; watermark
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showWatermark}
            onClick={() => setShowWatermark(!showWatermark)}
            className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer border-none ${
              showWatermark ? "bg-[#2563EB]" : "bg-[#CBD5E1]"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                showWatermark ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>
    </aside>
  );
}
