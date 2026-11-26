"use client";

import React, { useState } from "react";
import {
  X,
  Check,
  Plus,
  Minus,
  ChevronDown,
  RotateCcw,
  FileText,
  AlignLeft,
  AlignCenter,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  TemplateFont,
  TemplateSpacing,
  PageMargins,
  FontSizeScale,
  LineHeightScale,
  ColumnLayoutVariant,
  ColumnRatioVariant,
  HeadingCaseVariant,
  DividerStyleVariant,
  SkillsStyleVariant,
  LanguageStyleVariant,
  HeaderAlignVariant,
  TEMPLATE_FONTS,
} from "@/src/modules/templates/types/template-types";

interface DesignPanelProps {
  onClose?: () => void;
  embedded?: boolean;
}

const COLOR_PRESETS = [
  { id: "royal-blue", color: "#2563EB", label: "Royal Blue" },
  { id: "navy", color: "#1E293B", label: "Executive Navy" },
  { id: "emerald", color: "#059669", label: "Emerald Green" },
  { id: "crimson", color: "#DC2626", label: "Crimson Red" },
  { id: "indigo", color: "#1D4ED8", label: "Cobalt Blue" },
  { id: "purple", color: "#7C3AED", label: "Vivid Purple" },
  { id: "teal", color: "#0D9488", label: "Deep Teal" },
  { id: "amber", color: "#D97706", label: "Warm Ochre" },
];

export function DesignPanel({ onClose, embedded = false }: DesignPanelProps) {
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
    columnRatio,
    setColumnRatio,
    headingCase,
    setHeadingCase,
    dividerStyle,
    setDividerStyle,
    skillsStyle,
    setSkillsStyle,
    languageStyle,
    setLanguageStyle,
    headerAlignment,
    setHeaderAlignment,
    showWatermark,
    setShowWatermark,
    signatureUrl,
    setSignatureUrl,
    setSignatureType,
    resetDesignSettings,
    resumeData,
  } = useTemplateEngineStore();

  const [isFontDropdownOpen, setIsFontDropdownOpen] = useState(false);

  const marginValues: PageMargins[] = ["narrow", "balanced", "wide"];
  const currentMarginIndex = Math.max(0, marginValues.indexOf(margins));

  const spacingValues: TemplateSpacing[] = ["compact", "normal", "relaxed"];
  const currentSpacingIndex = Math.max(0, spacingValues.indexOf(spacing));

  const fontSizes: FontSizeScale[] = ["small", "medium", "standard", "large"];
  const currentFontSizeIndex = Math.max(0, fontSizes.indexOf(fontSize));

  const lineHeights: LineHeightScale[] = ["condensed", "normal", "spacious"];
  const currentLineHeightIndex = Math.max(0, lineHeights.indexOf(lineHeight));

  const currentColor = customColor || "#2563EB";
  const fontSizeDisplay =
    fontSize === "small"
      ? "EXTRA SMALL"
      : fontSize === "medium"
      ? "SMALL"
      : fontSize === "standard"
      ? "MEDIUM"
      : "LARGE";

  const body = (
    <div
      data-lenis-prevent="true"
      className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 pb-10 space-y-5 text-[#0F172A]"
    >
      {/* ── PERMANENT A4 SHEET & RESET BAR ── */}
      <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
        <div className="flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
          <span className="text-[10.5px] font-bold text-[#334155]">
            A4 • 210 × 297 mm
          </span>
        </div>
        <button
          type="button"
          data-testid="design-reset-btn"
          onClick={resetDesignSettings}
          className="inline-flex items-center gap-1 text-[10px] font-bold text-[#64748B] hover:text-[#2563EB] bg-transparent border-none cursor-pointer p-0"
          title="Reset all design tools to default"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* ── 1. PAGE MARGINS ── */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#475569]">
            Page Margins: {currentMarginIndex + 1}
          </label>
          <span className="text-[10px] font-semibold text-[#64748B] capitalize">{margins}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentMarginIndex === 0}
            onClick={() => setMargins(marginValues[Math.max(0, currentMarginIndex - 1)])}
            className="p-1 rounded border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] disabled:opacity-35 cursor-pointer"
            aria-label="Narrower margins"
          >
            <Minus className="w-3 h-3" />
          </button>
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={currentMarginIndex}
            onChange={(e) => setMargins(marginValues[Number(e.target.value)] || "balanced")}
            className="flex-1 h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
          />
          <button
            type="button"
            disabled={currentMarginIndex === 2}
            onClick={() => setMargins(marginValues[Math.min(2, currentMarginIndex + 1)])}
            className="p-1 rounded border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] disabled:opacity-35 cursor-pointer"
            aria-label="Wider margins"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
        <div className="flex justify-between text-[10px] font-medium text-[#64748B] mt-1 px-6">
          <span>narrow</span>
          <span>wide</span>
        </div>
      </div>

      {/* ── 2. SECTION SPACING ── */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#475569]">
            Section Spacing: {currentSpacingIndex + 1}
          </label>
          <span className="text-[10px] font-semibold text-[#64748B] capitalize">{spacing}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentSpacingIndex === 0}
            onClick={() => setSpacing(spacingValues[Math.max(0, currentSpacingIndex - 1)])}
            className="p-1 rounded border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] disabled:opacity-35 cursor-pointer"
            aria-label="Tighter section spacing"
          >
            <Minus className="w-3 h-3" />
          </button>
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={currentSpacingIndex}
            onChange={(e) => setSpacing(spacingValues[Number(e.target.value)] || "normal")}
            className="flex-1 h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
          />
          <button
            type="button"
            disabled={currentSpacingIndex === 2}
            onClick={() => setSpacing(spacingValues[Math.min(2, currentSpacingIndex + 1)])}
            className="p-1 rounded border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] disabled:opacity-35 cursor-pointer"
            aria-label="More section spacing"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
        <div className="flex justify-between text-[10px] font-medium text-[#64748B] mt-1 px-6">
          <span>compact</span>
          <span>more space</span>
        </div>
      </div>

      {/* ── 3. COLORS ── */}
      <div>
        <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#475569] mb-2">
          Colors
        </label>
        <div className="flex items-center gap-2 flex-wrap">
          {COLOR_PRESETS.map((preset) => {
            const isSelected = currentColor.toLowerCase() === preset.color.toLowerCase() || themeId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setCustomColor(preset.color);
                  setThemeId(preset.id);
                }}
                className={`w-7 h-7 rounded-full transition-transform cursor-pointer relative shadow-xs flex items-center justify-center border-2 border-white ${
                  isSelected ? "ring-2 ring-offset-1 ring-[#0F172A] scale-105" : "hover:scale-105"
                }`}
                style={{ backgroundColor: preset.color }}
                title={preset.label}
              >
                {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 flex items-center gap-2">
          <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
            <span>Use custom color</span>
            <input
              type="color"
              value={currentColor}
              onChange={(e) => setCustomColor(e.target.value)}
              className="opacity-0 w-0 h-0 absolute"
            />
          </label>
          <span className="text-[10.5px] font-mono px-2 py-0.5 rounded bg-[#F1F5F9] text-[#475569] uppercase">
            {currentColor}
          </span>
        </div>
      </div>

      {/* ── 4. FONT STYLE ── */}
      <div className="relative">
        <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
          Font Style
        </label>
        <button
          type="button"
          data-testid="design-font-dropdown-btn"
          onClick={() => setIsFontDropdownOpen(!isFontDropdownOpen)}
          className="w-full h-9 px-3 rounded-lg border border-[#CBD5E1] bg-white flex items-center justify-between text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] transition-colors cursor-pointer"
        >
          <span style={{ fontFamily: font }}>{font}</span>
          <ChevronDown className={`w-3.5 h-3.5 text-[#64748B] transition-transform ${isFontDropdownOpen ? "rotate-180" : ""}`} />
        </button>

        {isFontDropdownOpen && (
          <div
            data-lenis-prevent="true"
            className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#CBD5E1] rounded-lg shadow-xl z-30 max-h-56 overflow-y-auto overscroll-contain p-1 space-y-0.5"
          >
            {TEMPLATE_FONTS.map((f) => {
              const isSelected = font === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFont(f.id as TemplateFont);
                    setIsFontDropdownOpen(false);
                  }}
                  className={`w-full px-3 py-1.5 rounded-md text-left text-xs flex items-center justify-between transition-colors cursor-pointer border-none ${
                    isSelected
                      ? "bg-[#EFF6FF] text-[#2563EB] font-bold"
                      : "bg-transparent hover:bg-[#F8FAFC] text-[#0F172A]"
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

      {/* ── 5. FONT SIZE ── */}
      <div>
        <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
          Font Size: {fontSizeDisplay}
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentFontSizeIndex === 0}
            onClick={() => setFontSize(fontSizes[Math.max(0, currentFontSizeIndex - 1)])}
            className="px-1.5 py-0.5 rounded border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[10px] font-bold text-[#475569] disabled:opacity-35 cursor-pointer"
          >
            A-
          </button>
          <input
            type="range"
            min={0}
            max={3}
            step={1}
            value={currentFontSizeIndex}
            onChange={(e) => setFontSize(fontSizes[Number(e.target.value)] || "standard")}
            className="flex-1 h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
          />
          <button
            type="button"
            disabled={currentFontSizeIndex === 3}
            onClick={() => setFontSize(fontSizes[Math.min(3, currentFontSizeIndex + 1)])}
            className="px-1.5 py-0.5 rounded border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[11px] font-bold text-[#475569] disabled:opacity-35 cursor-pointer"
          >
            A+
          </button>
        </div>
      </div>

      {/* ── 6. LINE HEIGHT ── */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#475569]">
            Line Height: {currentLineHeightIndex + 1}
          </label>
          <span className="text-[10px] font-semibold text-[#64748B] capitalize">{lineHeight}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentLineHeightIndex === 0}
            onClick={() => setLineHeight(lineHeights[Math.max(0, currentLineHeightIndex - 1)])}
            className="p-1 rounded border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] disabled:opacity-35 cursor-pointer"
            aria-label="Tighter line height"
          >
            <Minus className="w-3 h-3" />
          </button>
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={currentLineHeightIndex}
            onChange={(e) => setLineHeight(lineHeights[Number(e.target.value)] || "normal")}
            className="flex-1 h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
          />
          <button
            type="button"
            disabled={currentLineHeightIndex === 2}
            onClick={() => setLineHeight(lineHeights[Math.min(2, currentLineHeightIndex + 1)])}
            className="p-1 rounded border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] disabled:opacity-35 cursor-pointer"
            aria-label="Looser line height"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
        <div className="flex justify-between text-[10px] font-medium text-[#64748B] mt-1 px-6">
          <span>condensed</span>
          <span>spacious</span>
        </div>
      </div>

      {/* ── 7. COLUMN LAYOUT & SPLIT RATIO ── */}
      <div className="space-y-3">
        <div>
          <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#475569] mb-2">
            Column Layout
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { id: "single", label: "Single", bars: ["w-full"] },
              { id: "two-col-left", label: "Left", bars: ["w-3/5", "w-2/5"] },
              { id: "two-col-right", label: "Right", bars: ["w-2/5", "w-3/5"] },
              { id: "two-col-balanced", label: "50/50", bars: ["w-1/2", "w-1/2"] },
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
                  <div className="flex gap-1 h-4 w-full items-stretch">
                    {col.bars.map((w, idx) => (
                      <div
                        key={idx}
                        className={`${w} rounded-xs ${isSelected ? "bg-[#2563EB]" : "bg-[#CBD5E1]"}`}
                      />
                    ))}
                  </div>
                  <span className="text-[9px] font-semibold text-center truncate block text-[#475569]">
                    {col.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {(columnLayout === "two-col-left" || columnLayout === "two-col-right") && (
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
              Column Split Ratio
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: "60-40", label: "60 / 40" },
                { id: "65-35", label: "65 / 35" },
                { id: "70-30", label: "70 / 30" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setColumnRatio(opt.id as ColumnRatioVariant)}
                  className={`py-1.5 rounded-md text-[10.5px] font-semibold border cursor-pointer transition-all ${
                    columnRatio === opt.id
                      ? "bg-[#EFF6FF] text-[#2563EB] border-[#2563EB]"
                      : "bg-white text-[#475569] border-[#E2E8F0] hover:bg-[#F8FAFC]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── 8. DOCUMENT TYPOGRAPHY & SECTION DETAILS ── */}
      <div className="pt-2 border-t border-[#E2E8F0] space-y-3.5">
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
              Header Align
            </label>
            <div className="grid grid-cols-2 gap-1 bg-[#F1F5F9] p-0.5 rounded-lg">
              {(["left", "center"] as HeaderAlignVariant[]).map((align) => (
                <button
                  key={align}
                  type="button"
                  onClick={() => setHeaderAlignment(align)}
                  className={`py-1 rounded-md text-[10.5px] font-semibold inline-flex items-center justify-center gap-1 border-none cursor-pointer transition-all ${
                    headerAlignment === align
                      ? "bg-white text-[#2563EB] shadow-2xs"
                      : "bg-transparent text-[#64748B]"
                  }`}
                >
                  {align === "left" ? <AlignLeft className="w-3 h-3" /> : <AlignCenter className="w-3 h-3" />}
                  <span className="capitalize">{align}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
              Heading Case
            </label>
            <div className="grid grid-cols-2 gap-1 bg-[#F1F5F9] p-0.5 rounded-lg">
              {[
                { id: "uppercase", label: "CAPS" },
                { id: "titlecase", label: "Title" },
              ].map((hc) => (
                <button
                  key={hc.id}
                  type="button"
                  onClick={() => setHeadingCase(hc.id as HeadingCaseVariant)}
                  className={`py-1 rounded-md text-[10.5px] font-semibold border-none cursor-pointer transition-all ${
                    headingCase === hc.id
                      ? "bg-white text-[#2563EB] shadow-2xs"
                      : "bg-transparent text-[#64748B]"
                  }`}
                >
                  {hc.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
            Section Divider
          </label>
          <div className="grid grid-cols-4 gap-1">
            {[
              { id: "solid", label: "Solid" },
              { id: "accent", label: "Accent" },
              { id: "subtle", label: "Thin" },
              { id: "none", label: "None" },
            ].map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => setDividerStyle(div.id as DividerStyleVariant)}
                className={`py-1 rounded-md text-[10.5px] font-semibold border cursor-pointer transition-all ${
                  dividerStyle === div.id
                    ? "bg-[#EFF6FF] text-[#2563EB] border-[#2563EB]"
                    : "bg-white text-[#475569] border-[#E2E8F0] hover:bg-[#F8FAFC]"
                }`}
              >
                {div.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
              Skills Style
            </label>
            <div className="grid grid-cols-3 gap-1">
              {[
                { id: "underline", label: "Line" },
                { id: "pills", label: "Pills" },
                { id: "compact", label: "Dots" },
              ].map((sk) => (
                <button
                  key={sk.id}
                  type="button"
                  onClick={() => setSkillsStyle(sk.id as SkillsStyleVariant)}
                  className={`py-1 rounded-md text-[10px] font-semibold border cursor-pointer transition-all ${
                    skillsStyle === sk.id
                      ? "bg-[#EFF6FF] text-[#2563EB] border-[#2563EB]"
                      : "bg-white text-[#475569] border-[#E2E8F0]"
                  }`}
                >
                  {sk.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
              Languages
            </label>
            <div className="grid grid-cols-3 gap-1">
              {[
                { id: "bars", label: "Bars" },
                { id: "dots", label: "Dots" },
                { id: "text", label: "Text" },
              ].map((lg) => (
                <button
                  key={lg.id}
                  type="button"
                  onClick={() => setLanguageStyle(lg.id as LanguageStyleVariant)}
                  className={`py-1 rounded-md text-[10px] font-semibold border cursor-pointer transition-all ${
                    languageStyle === lg.id
                      ? "bg-[#EFF6FF] text-[#2563EB] border-[#2563EB]"
                      : "bg-white text-[#475569] border-[#E2E8F0]"
                  }`}
                >
                  {lg.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 9. SIGNATURE ── */}
      <div className="pt-2 border-t border-[#E2E8F0]">
        <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
          Signature
        </label>
        {signatureUrl ? (
          <div className="space-y-1.5 p-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
            <input
              type="text"
              value={signatureUrl}
              onChange={(e) => setSignatureUrl(e.target.value)}
              placeholder="Type your signature..."
              className="w-full px-2 py-1 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#2563EB]"
            />
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#64748B]">Shown at bottom of final A4 page</span>
              <button
                type="button"
                onClick={() => {
                  setSignatureUrl(undefined);
                  setSignatureType("none");
                }}
                className="text-[11px] font-semibold text-rose-600 hover:underline cursor-pointer border-none bg-transparent"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setSignatureType("typed");
              setSignatureUrl(resumeData?.personalInfo?.fullName || "Alex Morgan");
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
          <span className="text-xs font-bold text-[#0F172A] block">Branding</span>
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
  );

  if (embedded) return body;

  return (
    <aside
      aria-label="Design and Font Studio"
      data-lenis-prevent="true"
      className="w-[290px] xl:w-[320px] shrink-0 border-l border-[#E2E8F0] bg-white flex flex-col h-full min-h-0 overflow-hidden select-none z-10"
    >
      <div className="h-11 px-4 border-b border-[#E2E8F0] flex items-center justify-between shrink-0 bg-white">
        <h2 className="text-[13px] font-bold text-[#0F172A] tracking-tight">
          Design &amp; Font
        </h2>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer border-none bg-transparent"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {body}
    </aside>
  );
}
