"use client";

import React, { useState } from "react";
import {
  X,
  Check,
  Plus,
  Minus,
  ChevronDown,
  RotateCcw,
  Crown,
  AlignLeft,
  AlignCenter,
  Lock,
  AlignRight,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  FontSizeScale,
  ColumnLayoutVariant,
  ColumnRatioVariant,
  HeadingCaseVariant,
  DividerStyleVariant,
  SkillsStyleVariant,
  LanguageStyleVariant,
  HeaderAlignVariant,
} from "@/src/modules/templates/types/template-types";
import { DESIGN_PRESETS, ensureFontsLoaded } from "@/src/modules/templates/registry/font-library";
import { findResumeTemplateById, getTemplateAtsBadgeMeta } from "@/src/modules/templates/registry/template-registry";
import { BackgroundLibraryPicker } from "./BackgroundLibraryPicker";
import { FontLibraryControl } from "./FontLibraryControl";
import {
  useStudioEntitlement,
  computeEffectiveShowWatermark,
} from "../hooks/useStudioEntitlement";
import QRPaymentModal from "@/src/components/payment/QRPaymentModal";

interface DesignPanelProps {
  onClose?: () => void;
  embedded?: boolean;
}

const ENHANCV_COLORS = [
  { id: "forest", color: "#5F4A8B", ring: "#C7DCD2", label: "Hirevix Forest" },
  { id: "violet", color: "#6D28D9", ring: "#DDD6FE", label: "Royal Violet" },
  { id: "emerald", color: "#059669", ring: "#A7F3D0", label: "Emerald Green" },
  { id: "crimson", color: "#E11D48", ring: "#FECDD3", label: "Crimson Rose" },
  { id: "obsidian", color: "#28252D", ring: "#CBD5E1", label: "Obsidian Slate" },
  { id: "cerulean", color: "#0284C7", ring: "#BAE6FD", label: "Ocean Cerulean" },
  { id: "tangerine", color: "#EA580C", ring: "#FED7AA", label: "Sunset Amber" },
  { id: "magenta", color: "#C026D3", ring: "#F5D0FE", label: "Orchid Magenta" },
  { id: "teal", color: "#0D9488", ring: "#99F6E4", label: "Deep Teal" },
  { id: "gold", color: "#D97706", ring: "#FDE68A", label: "Warm Gold" },
];

interface TickSliderProps {
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  leftAdornment?: React.ReactNode;
  rightAdornment?: React.ReactNode;
  leftLabel?: string;
  rightLabel?: string;
}

function TickSlider({
  value,
  min,
  max,
  onChange,
  leftAdornment,
  rightAdornment,
  leftLabel,
  rightLabel,
}: TickSliderProps) {
  const steps = max - min;
  const pct = steps > 0 ? ((value - min) / steps) * 100 : 0;

  return (
    <div>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="w-8 h-8 sm:w-6 sm:h-6 rounded-lg bg-[#F7FAF9] hover:bg-[#F7F5F2] border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] disabled:opacity-35 cursor-pointer inline-flex items-center justify-center shrink-0 transition-colors"
          aria-label="Decrease"
        >
          <Minus className="w-3 h-3" />
          {leftAdornment}
        </button>

        <div className="relative flex-1 h-6 flex items-center">
          {/* Sleek Mist Track + Forest Filled Progress */}
          <div className="w-full h-2 bg-[#F7F5F2] border border-[#E6E1EC]/70 rounded-full relative overflow-hidden">
            <div
              style={{ width: `${pct}%` }}
              className="h-full bg-[#5F4A8B] rounded-full transition-all duration-150"
            />
          </div>

          {/* Crisp Tactile Knob */}
          <div
            style={{ left: `${pct}%` }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#FFFFFF] border-2 border-[#5F4A8B] shadow-sm pointer-events-none transition-all duration-100"
          />

          {/* Native Interactive Input Overlay */}
          <input
            type="range"
            min={min}
            max={max}
            step={1}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer m-0"
          />
        </div>

        <button
          type="button"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          className="w-8 h-8 sm:w-6 sm:h-6 rounded-lg bg-[#F7FAF9] hover:bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] hover:text-[#5F4A8B] disabled:opacity-35 cursor-pointer inline-flex items-center justify-center shrink-0 transition-colors"
          aria-label="Increase"
        >
          <Plus className="w-3 h-3" />
          {rightAdornment}
        </button>
      </div>

      {(leftLabel || rightLabel) && (
        <div className="flex justify-between text-[10px] font-medium text-[#7E778B] mt-1 px-8">
          <span>{leftLabel}</span>
          <span>{rightLabel}</span>
        </div>
      )}
    </div>
  );
}

export function DesignPanel({ onClose, embedded = false }: DesignPanelProps) {
  const {
    marginLevel,
    setMarginLevel,
    spacingLevel,
    setSpacingLevel,
    themeId,
    setThemeId,
    customColor,
    setCustomColor,
    font,
    setFont,
    fontSize,
    setFontSize,
    lineHeightLevel,
    setLineHeightLevel,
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
    backgroundPattern,
    setBackgroundPattern,
    showWatermark,
    setShowWatermark,
    signatureUrl,
    setSignatureUrl,
    setSignatureType,
    resetDesignSettings,
    resumeData,
    letterSpacing,
    setLetterSpacing,
    paragraphSpacing,
    setParagraphSpacing,
    designPresetId,
    applyDesignPreset,
    templateId,
  } = useTemplateEngineStore();

  const currentTplMeta = findResumeTemplateById(templateId);
  const supportedLayouts = currentTplMeta?.supportedColumnLayouts || [
    "single",
    "two-col-left",
    "two-col-balanced",
    "two-col-right",
  ];
  const currentAtsMeta = currentTplMeta ? getTemplateAtsBadgeMeta(currentTplMeta) : null;
  const { isPro, isLoading: isEntitlementLoading, refreshEntitlement } = useStudioEntitlement();
  const effectiveShowWatermark = computeEffectiveShowWatermark(isPro, showWatermark);
  const [showWatermarkUpgradeModal, setShowWatermarkUpgradeModal] = useState(false);

  const [showAllDesignPresets, setShowAllDesignPresets] = useState(false);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [openGroups, setOpenGroups] = useState<{
    presets: boolean;
    colors: boolean;
    typography: boolean;
    layout: boolean;
    extras: boolean;
  }>({
    presets: true,
    colors: true,
    typography: true,
    layout: true,
    extras: false,
  });

  const toggleGroup = (key: keyof typeof openGroups) =>
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));

  const fontSizes: FontSizeScale[] = ["small", "medium", "standard", "large"];
  const currentFontSizeIndex = Math.max(0, fontSizes.indexOf(fontSize));

  const currentColor = customColor || "#2563EB";
  const fontSizeLabel =
    fontSize === "small"
      ? "EXTRA SMALL"
      : fontSize === "medium"
      ? "SMALL"
      : fontSize === "standard"
      ? "MEDIUM"
      : "LARGE";

  const activeColorMeta = ENHANCV_COLORS.find(
    (c) => c.color.toLowerCase() === currentColor.toLowerCase() || c.id === themeId
  );

  const visibleDesignPresets = showAllDesignPresets ? DESIGN_PRESETS : DESIGN_PRESETS.slice(0, 4);

  const body = (
    <div
      data-lenis-prevent="true"
      className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-[#FAF9FB] text-[#28252D] flex flex-col p-3 sm:p-2.5 space-y-2.5 sm:space-y-2 pb-16 sm:pb-8"
    >
      {/* ── QUICK DESIGN BAR (Live Style Summary + One-Tap Reset) ── */}
      <div className="rounded-xl border border-[#E6E1EC] bg-white px-2.5 py-2 flex items-center justify-between gap-2 shadow-[0_1px_2px_rgba(24,24,27,0.03)]">
        <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
          <span
            className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
            style={{ backgroundColor: currentColor }}
            title={`Accent: ${activeColorMeta?.label || currentColor}`}
          />
          <span className="text-[11px] font-semibold text-[#28252D] truncate max-w-[92px]">
            {font}
          </span>
          <span className="px-1.5 py-0.5 rounded bg-[#F7F5F2] border border-[#E6E1EC] text-[9.5px] font-mono text-[#575163]">
            {fontSizeLabel}
          </span>
          <span
            className={`px-1.5 py-0.5 rounded text-[9.5px] font-semibold ${
              effectiveShowWatermark
                ? "bg-[#EEF4F1] text-[#174C3C] border border-[#C7DCD2]"
                : "bg-[#F3F4F6] text-[#6B7280] border border-[#E5E7EB]"
            }`}
          >
            {effectiveShowWatermark ? "Watermark ON" : "Clean PDF"}
          </span>
        </div>
        <button
          type="button"
          onClick={resetDesignSettings}
          title="Reset design settings to template default"
          className="h-7 px-2 rounded-lg bg-[#FAF8F5] hover:bg-[#EFEBF5] border border-[#E6E1EC] text-[10.5px] font-semibold text-[#575163] hover:text-[#28252D] inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* ── DESIGN PRESETS (15 Complete Themes) ── */}
      <div className="rounded-xl border border-[#E6E1EC] bg-white p-2 sm:p-2.5 space-y-1.5 sm:space-y-2">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => toggleGroup("presets")}
            className="flex items-center gap-1.5 bg-transparent border-none p-0 cursor-pointer text-left"
          >
            <span className="w-1.5 h-3 rounded-full bg-[#5F4A8B]" />
            <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#28252D]">
              Design Presets ({DESIGN_PRESETS.length})
            </span>
            <ChevronDown
              className={`w-3 h-3 text-[#7E778B] transition-transform ${openGroups.presets ? "rotate-180" : ""}`}
            />
          </button>
          <button
            type="button"
            data-testid="design-reset-btn"
            onClick={resetDesignSettings}
            className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#7E778B] hover:text-[#28252D] bg-transparent border-none cursor-pointer p-0"
            title="Reset all style settings"
          >
            <RotateCcw className="w-2.5 h-2.5" />
            <span>Reset</span>
          </button>
        </div>

        {openGroups.presets && (
          <div className="space-y-1.5">
            <div className="grid grid-cols-2 gap-1.5">
              {visibleDesignPresets.map((preset) => {
                const isSelected = designPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={`design-preset-${preset.id}`}
                    onClick={() => {
                      ensureFontsLoaded([preset.headingFont, preset.bodyFont]);
                      applyDesignPreset(preset.id);
                    }}
                    title={`${preset.name}: ${preset.headingFont} + ${preset.bodyFont}`}
                    className={`px-2 py-1.5 rounded-lg border text-left transition-colors cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#F4F0FA] border-[#5F4A8B]"
                        : "bg-[#FAF8F5] hover:bg-white border-[#E6E1EC]"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/10"
                      style={{ backgroundColor: preset.accentColor }}
                    />
                    <div className="min-w-0">
                      <div className="text-[10.5px] font-semibold text-[#28252D] truncate leading-tight">
                        {preset.name}
                      </div>
                      <div className="text-[9px] text-[#7E778B] truncate leading-tight">
                        {preset.headingFont}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              data-testid="toggle-all-design-presets"
              onClick={() => setShowAllDesignPresets((p) => !p)}
              className="w-full py-1 rounded-lg bg-[#FAF8FC] hover:bg-[#F2ECF9] text-[10px] font-semibold text-[#5F4A8B] border border-[#E6E1EC] cursor-pointer transition-colors"
            >
              {showAllDesignPresets ? "Show Top 4 Presets" : `Browse All ${DESIGN_PRESETS.length} Design Presets`}
            </button>
          </div>
        )}
      </div>

      {/* â”€â”€ BLOCK 1: COLORS (Compact Swatches + Custom Hex) â”€â”€ */}
      <div className="rounded-xl border border-[#E6E1EC] bg-white p-2.5 space-y-2">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => toggleGroup("colors")}
            className="flex items-center gap-1.5 bg-transparent border-none p-0 cursor-pointer text-left"
          >
            <span className="w-1.5 h-3 rounded-full bg-[#4F46E5]" />
            <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#28252D]">
              Accent Palette
            </span>
            <ChevronDown
              className={`w-3 h-3 text-[#7E778B] transition-transform ${openGroups.colors ? "rotate-180" : ""}`}
            />
          </button>
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#FAF8F5] border border-[#E6E1EC] text-[#575163]">
            {activeColorMeta?.label || "Custom"}
          </span>
        </div>

        {openGroups.colors && (
          <>
            <div className="grid grid-cols-5 gap-2">
              {ENHANCV_COLORS.map((preset) => {
                const isSelected =
                  currentColor.toLowerCase() === preset.color.toLowerCase() ||
                  themeId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setCustomColor(preset.color);
                      setThemeId(preset.id);
                    }}
                    className={`w-7 h-7 rounded-full p-[3px] transition-transform cursor-pointer flex items-center justify-center border-none mx-auto ${
                      isSelected ? "scale-105 ring-2 ring-offset-1 ring-[#5F4A8B]" : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: preset.ring }}
                    title={preset.label}
                  >
                    <span
                      className="w-full h-full rounded-full flex items-center justify-center"
                      style={{ backgroundColor: preset.color }}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-1 flex items-center justify-between gap-2 border-t border-[#EFEBF5]">
              <label className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#FAF8F5] hover:bg-[#EFEBF5] text-[10.5px] font-semibold text-[#5F4A8B] cursor-pointer transition-colors">
                <span
                  className="w-2.5 h-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: currentColor }}
                />
                <span>Custom Color</span>
                <input
                  type="color"
                  value={currentColor}
                  onChange={(e) => setCustomColor(e.target.value)}
                  className="opacity-0 w-0 h-0 absolute"
                />
              </label>
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-[#FAF8F5] border border-[#E6E1EC] text-[#575163] uppercase">
                {currentColor}
              </span>
            </div>
          </>
        )}
      </div>

      {/* â”€â”€ BLOCK 2: TYPOGRAPHY (Font, Size Pills & Line Height) â”€â”€ */}
      <div className="rounded-xl border border-[#E6E1EC] bg-white p-2.5 space-y-2.5">
        <button
          type="button"
          onClick={() => toggleGroup("typography")}
          className="w-full flex items-center justify-between pb-1 border-b border-[#EFEBF5] bg-transparent border-x-0 border-t-0 p-0 cursor-pointer text-left"
        >
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-3 rounded-full bg-[#0891B2]" />
            <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#28252D]">
              Typography
            </span>
          </span>
          <ChevronDown
            className={`w-3 h-3 text-[#7E778B] transition-transform ${openGroups.typography ? "rotate-180" : ""}`}
          />
        </button>

        {openGroups.typography && (
          <>
            <FontLibraryControl />

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B]">
                  Font Size
                </label>
                <span className="text-[10px] font-bold text-[#0E7490] bg-[#ECFEFF] px-2 py-0.5 rounded-full">
                  {fontSizeLabel}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1 bg-[#F7FAF9] p-1 rounded-xl border border-[#E6E1EC]/70">
                {[
                  { id: "small" as FontSizeScale, label: "XS" },
                  { id: "medium" as FontSizeScale, label: "S" },
                  { id: "standard" as FontSizeScale, label: "M" },
                  { id: "large" as FontSizeScale, label: "L" },
                ].map((sz) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => setFontSize(sz.id)}
                    className={`h-7 rounded-lg text-[11px] font-bold transition-all cursor-pointer border-none ${
                      fontSize === sz.id
                        ? "bg-[#5F4A8B] text-white shadow-2xs"
                        : "bg-transparent text-[#7E778B] hover:text-[#28252D]"
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B]">
                  Line Height
                </label>
                <span className="text-[10px] font-bold text-[#5F4A8B] tabular-nums">
                  {lineHeightLevel} / 5
                </span>
              </div>
              <TickSlider
                value={lineHeightLevel}
                min={1}
                max={5}
                onChange={setLineHeightLevel}
                leftLabel="condensed"
                rightLabel="spacious"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <label className="block text-[9.5px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                  Letter Spacing
                </label>
                <div className="grid grid-cols-3 gap-1 bg-[#F7FAF9] p-0.5 rounded-lg border border-[#E6E1EC]">
                  {(["tight", "normal", "wide"] as const).map((ls) => (
                    <button
                      key={ls}
                      type="button"
                      data-testid={`letter-spacing-${ls}`}
                      onClick={() => setLetterSpacing(ls)}
                      className={`h-6 rounded-md text-[10px] font-semibold capitalize border-none cursor-pointer ${
                        letterSpacing === ls
                          ? "bg-[#5F4A8B] text-white"
                          : "bg-transparent text-[#575163]"
                      }`}
                    >
                      {ls}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[9.5px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                  Paragraph Gap
                </label>
                <div className="grid grid-cols-3 gap-1 bg-[#F7FAF9] p-0.5 rounded-lg border border-[#E6E1EC]">
                  {(["compact", "normal", "relaxed"] as const).map((ps) => (
                    <button
                      key={ps}
                      type="button"
                      data-testid={`paragraph-gap-${ps}`}
                      onClick={() => setParagraphSpacing(ps)}
                      className={`h-6 rounded-md text-[10px] font-semibold capitalize border-none cursor-pointer ${
                        paragraphSpacing === ps
                          ? "bg-[#5F4A8B] text-white"
                          : "bg-transparent text-[#575163]"
                      }`}
                    >
                      {ps === "compact" ? "Tight" : ps === "normal" ? "Med" : "Airy"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* â”€â”€ BLOCK 3: LAYOUT, MARGINS & SPACING â”€â”€ */}
      <div className="rounded-xl border border-[#E6E1EC] bg-white p-2.5 space-y-2.5">
        <div className="flex items-center gap-1.5 pb-1 border-b border-[#EFEBF5]">
          <span className="w-1.5 h-3 rounded-full bg-[#059669]" />
          <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#28252D]">
            Layout &amp; Spacing
          </span>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B]">
              Column Architecture
            </label>
            {currentAtsMeta && (
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#FAF8FC] border border-[#E6E1EC] text-[#5F4A8B]">
                {currentAtsMeta.label}
              </span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { id: "single", label: "1-Col", left: "w-full bg-[#F7F5F2]", right: "" },
              { id: "two-col-left", label: "Main L", left: "w-2/3 bg-[#F7F5F2]", right: "w-1/3 bg-[#E6E1EC]" },
              { id: "two-col-balanced", label: "50 / 50", left: "w-1/2 bg-[#F7F5F2]", right: "w-1/2 bg-[#E6E1EC]" },
              { id: "two-col-right", label: "Main R", left: "w-1/3 bg-[#E6E1EC]", right: "w-2/3 bg-[#F7F5F2]" },
            ]
              .filter((col) => supportedLayouts.includes(col.id as ColumnLayoutVariant))
              .map((col) => {
              const isSelected = columnLayout === col.id;
              return (
                <div key={col.id} className="flex flex-col items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setColumnLayout(col.id as ColumnLayoutVariant)}
                    className={`w-full h-11 rounded-xl p-1.5 flex gap-1 items-stretch transition-all cursor-pointer bg-[#FFFFFF] ${
                      isSelected
                        ? "border-2 border-[#5F4A8B] ring-2 ring-[#5F4A8B]/15 shadow-xs"
                        : "border border-[#E6E1EC] hover:border-[#5F4A8B]/50"
                    }`}
                    title={col.label}
                  >
                    <div className={`${col.left} rounded-[4px] ${isSelected && !col.right ? "!bg-[#5F4A8B]" : ""}`} />
                    {col.right && (
                      <div
                        className={`${col.right} rounded-[4px] ${
                          isSelected ? "!bg-[#5F4A8B]" : ""
                        }`}
                      />
                    )}
                  </button>
                  <span className={`text-[10px] font-bold ${isSelected ? "text-[#5F4A8B]" : "text-[#7E778B]"}`}>
                    {col.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B]">
              Page Margins
            </label>
            <span className="text-[10px] font-bold text-[#047857] tabular-nums">
              Level {marginLevel}
            </span>
          </div>
          <TickSlider
            value={marginLevel}
            min={1}
            max={6}
            onChange={setMarginLevel}
            leftLabel="narrow"
            rightLabel="wide"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B]">
              Section Spacing
            </label>
            <span className="text-[10px] font-bold text-[#047857] tabular-nums">
              Level {spacingLevel}
            </span>
          </div>
          <TickSlider
            value={spacingLevel}
            min={1}
            max={6}
            onChange={setSpacingLevel}
            leftLabel="compact"
            rightLabel="airy"
          />
        </div>

        {/* Always-Visible Header Alignment (Left Â· Center Â· Right) */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
            Header Alignment
          </label>
          <div className="grid grid-cols-3 gap-1 bg-[#F7FAF9] p-1 rounded-lg border border-[#E6E1EC]/60">
            {(["left", "center", "right"] as HeaderAlignVariant[]).map((align) => (
              <button
                key={align}
                type="button"
                data-testid={`design-header-align-${align}`}
                onClick={() => setHeaderAlignment(align)}
                title={`Align Header ${align}`}
                className={`py-1.5 px-1.5 rounded-md text-[10.5px] font-bold inline-flex items-center justify-center gap-1 border-none cursor-pointer transition-colors ${
                  headerAlignment === align
                    ? "bg-[#174C3C] text-white shadow-2xs"
                    : "bg-transparent text-[#575163] hover:text-[#28252D]"
                }`}
              >
                {align === "left" ? (
                  <AlignLeft className="w-3 h-3 shrink-0" />
                ) : align === "center" ? (
                  <AlignCenter className="w-3 h-3 shrink-0" />
                ) : (
                  <AlignRight className="w-3 h-3 shrink-0" />
                )}
                <span className="capitalize">{align}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Fine Style Controls Accordion */}
        <div className="pt-2 border-t border-[#F7F5F2]">
          <button
            type="button"
            onClick={() => setShowMoreOptions((s) => !s)}
            className="w-full px-2.5 py-1.5 rounded-xl bg-[#F7FAF9] hover:bg-[#F7F5F2] flex items-center justify-between text-[11px] font-bold text-[#5F4A8B] border border-[#E6E1EC]/70 cursor-pointer transition-colors"
          >
            <span>Fine Style Controls</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${showMoreOptions ? "rotate-180" : ""}`}
            />
          </button>

          {showMoreOptions && (
            <div className="mt-2.5 space-y-3">
              {(columnLayout === "two-col-left" || columnLayout === "two-col-right") && (
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                    Column Split Ratio
                  </label>
                  <div className="grid grid-cols-3 gap-1">
                    {[
                      { id: "60-40", label: "60/40" },
                      { id: "65-35", label: "65/35" },
                      { id: "70-30", label: "70/30" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setColumnRatio(opt.id as ColumnRatioVariant)}
                        className={`py-1.5 rounded-lg text-[10px] font-bold border cursor-pointer ${
                          columnRatio === opt.id
                            ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                            : "bg-[#F7FAF9] text-[#575163] border-[#E6E1EC]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                  Heading Case
                </label>
                <div className="grid grid-cols-2 gap-1 bg-[#F7FAF9] p-1 rounded-lg border border-[#E6E1EC]/60">
                  {[
                    { id: "uppercase", label: "CAPS" },
                    { id: "titlecase", label: "Title" },
                  ].map((hc) => (
                    <button
                      key={hc.id}
                      type="button"
                      onClick={() => setHeadingCase(hc.id as HeadingCaseVariant)}
                      className={`py-1 rounded text-[10px] font-bold border-none cursor-pointer ${
                        headingCase === hc.id
                          ? "bg-[#5F4A8B] text-white shadow-2xs"
                          : "bg-transparent text-[#7E778B]"
                      }`}
                    >
                      {hc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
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
                        className={`py-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                          skillsStyle === sk.id
                            ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                            : "bg-[#F7FAF9] text-[#575163] border-[#E6E1EC]"
                        }`}
                      >
                        {sk.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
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
                        className={`py-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                          languageStyle === lg.id
                            ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                            : "bg-[#F7FAF9] text-[#575163] border-[#E6E1EC]"
                        }`}
                      >
                        {lg.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                  Section Dividers
                </label>
                <div className="grid grid-cols-5 gap-1">
                  {[
                    { id: "left-bar", label: "Bar" },
                    { id: "accent", label: "Accent" },
                    { id: "subtle", label: "Thin" },
                    { id: "solid", label: "Line" },
                    { id: "none", label: "None" },
                  ].map((div) => (
                    <button
                      key={div.id}
                      type="button"
                      onClick={() => setDividerStyle(div.id as DividerStyleVariant)}
                      className={`py-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                        dividerStyle === div.id
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                          : "bg-[#F7FAF9] text-[#575163] border-[#E6E1EC]"
                      }`}
                    >
                      {div.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* â”€â”€ BLOCK 4: PAPER BACKGROUNDS â”€â”€ */}
      <div className="rounded-xl border border-[#E6E1EC] bg-white p-2.5">
        <BackgroundLibraryPicker />
      </div>

      {/* â”€â”€ BLOCK 5: HIREVIX STUDIO WATERMARK & SIGNATURE â”€â”€ */}
      <div className="rounded-xl border border-[#E6E1EC] bg-white p-2.5 space-y-3">
        {/* Hirevix Studio Watermark Control */}
        <div
          data-testid="design-watermark-control-card"
          className="p-3 rounded-xl border border-[#E6E1EC] bg-[#FAF9FC] space-y-2.5"
        >
          <div className="flex items-start justify-between gap-2.5">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="w-1.5 h-3.5 rounded-full bg-[#174C3C] shrink-0" />
                <span className="text-[11.5px] font-bold text-[#28252D] leading-tight">
                  Hirevix Studio Watermark
                </span>
                {isPro ? (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#49376F] text-[9px] font-bold uppercase tracking-wide">
                    <Crown className="w-2.5 h-2.5" />
                    Pro
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#F1ECEE] text-[#716A6D] text-[9px] font-bold uppercase tracking-wide">
                    <Lock className="w-2.5 h-2.5" />
                    Free · Always On
                  </span>
                )}
              </div>
              <p className="text-[10.5px] text-[#575163] leading-snug mt-1">
                {isPro
                  ? "Shown at 50% opacity on bottom-right. Toggle off for clean Pro exports."
                  : "Shown at 50% opacity on bottom-right of your resume. Upgrade to Pro to hide."}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              data-testid="watermark-toggle-switch"
              aria-checked={effectiveShowWatermark}
              aria-disabled={!isPro}
              disabled={!isPro || isEntitlementLoading}
              onClick={() => {
                if (!isPro) return;
                setShowWatermark(!effectiveShowWatermark);
              }}
              title={
                isPro
                  ? effectiveShowWatermark
                    ? "Turn off Hirevix Studio footer watermark"
                    : "Turn on Hirevix Studio footer watermark"
                  : "Upgrade to Hirevix Pro to turn off the Hirevix Studio watermark"
              }
              className={`relative inline-flex h-6 w-10 sm:h-5 sm:w-9 shrink-0 rounded-full border transition-colors ${
                effectiveShowWatermark
                  ? "bg-[#174C3C] border-[#174C3C]"
                  : "bg-[#E6E1EC] border-[#D5CEE0]"
              } ${
                !isPro || isEntitlementLoading
                  ? "opacity-65 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 sm:h-4 sm:w-4 rounded-full bg-white shadow-sm transform transition-transform mt-[1px] ${
                  effectiveShowWatermark ? "translate-x-[17px]" : "translate-x-[1px]"
                }`}
              />
            </button>
          </div>

          <div className="px-2.5 py-1.5 rounded-lg bg-white border border-[#E6E1EC] flex items-center justify-between gap-2">
            <span className="text-[9.5px] font-medium text-[#7E778B]">
              2+ pages: Page X of Y (left)
            </span>
            <span className="inline-flex items-center gap-1 opacity-50 select-none">
              <span className="font-bold tracking-[-0.02em] text-[#18181B] text-[10px]">
                hirevix<span className="text-[#174C3C]">.</span>
              </span>
              <span className="px-1 py-[1px] rounded bg-[#18181B] text-white text-[7px] font-bold tracking-[0.14em] uppercase leading-none">
                STUDIO
              </span>
            </span>
          </div>

          {!isPro && (
            <div className="pt-1 border-t border-[#EAE5E7] flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium text-[#716A6D]">
                Pro users can turn watermark off
              </span>
              <button
                type="button"
                data-testid="watermark-upgrade-pro-btn"
                onClick={() => setShowWatermarkUpgradeModal(true)}
                className="px-2.5 py-1.5 sm:py-1 rounded-md bg-[#5F4A8B] hover:bg-[#49376F] text-white text-[10px] font-bold cursor-pointer border-none shrink-0 transition-colors"
              >
                Upgrade to Pro
              </button>
            </div>
          )}
        </div>

        <div className="h-px bg-[#EAE5E7]" />

        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-3.5 rounded-full bg-[#D97706]" />
            <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#28252D]">
              Signature &amp; Footer
            </label>
          </div>
          {signatureUrl ? (
            <div className="space-y-1.5 p-2.5 rounded-xl border border-[#E6E1EC] bg-[#F7FAF9]">
              <input
                type="text"
                value={signatureUrl}
                onChange={(e) => setSignatureUrl(e.target.value)}
                placeholder="Type your signature..."
                className="w-full px-2.5 py-1.5 text-xs font-medium text-[#28252D] bg-[#FFFFFF] border border-[#E6E1EC] rounded-lg focus:outline-none focus:border-[#5F4A8B]"
              />
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#7E778B]">Bottom of final A4 page</span>
                <button
                  type="button"
                  onClick={() => {
                    setSignatureUrl(undefined);
                    setSignatureType("none");
                  }}
                  className="text-[11px] font-semibold text-[#B74747] hover:underline cursor-pointer border-none bg-transparent"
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
                setSignatureUrl(resumeData?.personalInfo?.fullName || "Elsa");
              }}
              className="w-full h-10 rounded-xl bg-[#F7F5F2]/75 hover:bg-[#F7F5F2] border border-dashed border-[#5F4A8B]/35 transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-[#5F4A8B] text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Add Typed Signature</span>
            </button>
          )}
        </div>
      </div>

      <QRPaymentModal
        isOpen={showWatermarkUpgradeModal}
        onClose={() => setShowWatermarkUpgradeModal(false)}
        defaultPlanId="PRO_99"
        onSuccess={() => {
          refreshEntitlement();
          setShowWatermarkUpgradeModal(false);
        }}
      />
    </div>
  );

  if (embedded) return body;

  return (
    <aside
      aria-label="Design and Font Studio"
      data-lenis-prevent="true"
      className="w-[290px] xl:w-[320px] shrink-0 border-l border-[#E6E1EC] bg-[#FFFFFF] flex flex-col h-full min-h-0 overflow-hidden select-none z-10"
    >
      <div className="h-11 px-4 border-b border-[#E6E1EC] flex items-center justify-between shrink-0 bg-[#FFFFFF]">
        <span className="w-4" />
        <h2 className="text-[13px] font-semibold text-[#28252D] tracking-tight">
          Design &amp; Font
        </h2>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] transition-colors cursor-pointer border-none bg-transparent"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <span className="w-4" />
        )}
      </div>
      {body}
    </aside>
  );
}
