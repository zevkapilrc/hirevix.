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
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  TemplateFont,
  FontSizeScale,
  ColumnLayoutVariant,
  ColumnRatioVariant,
  HeadingCaseVariant,
  DividerStyleVariant,
  SkillsStyleVariant,
  LanguageStyleVariant,
  HeaderAlignVariant,
  BackgroundPatternId,
  TEMPLATE_FONTS,
} from "@/src/modules/templates/types/template-types";

interface DesignPanelProps {
  onClose?: () => void;
  embedded?: boolean;
}

const ENHANCV_COLORS = [
  { id: "indigo", color: "#4F46E5", ring: "#C7D2FE", label: "Electric Indigo" },
  { id: "violet", color: "#7C3AED", ring: "#DDD6FE", label: "Hyrevix Violet" },
  { id: "emerald", color: "#059669", ring: "#A7F3D0", label: "Emerald Green" },
  { id: "crimson", color: "#E11D48", ring: "#FECDD3", label: "Crimson Rose" },
  { id: "obsidian", color: "#1E293B", ring: "#CBD5E1", label: "Obsidian Slate" },
  { id: "cerulean", color: "#0284C7", ring: "#BAE6FD", label: "Ocean Cerulean" },
  { id: "tangerine", color: "#EA580C", ring: "#FED7AA", label: "Sunset Amber" },
  { id: "magenta", color: "#C026D3", ring: "#F5D0FE", label: "Orchid Magenta" },
  { id: "teal", color: "#0D9488", ring: "#99F6E4", label: "Deep Teal" },
  { id: "gold", color: "#D97706", ring: "#FDE68A", label: "Warm Gold" },
];

const BACKGROUND_TILES: { id: BackgroundPatternId; label: string }[] = [
  { id: "plain", label: "Plain White" },
  { id: "geometric", label: "Hexagons" },
  { id: "corporate-waves", label: "Contours" },
  { id: "architectural", label: "Isometric" },
  { id: "diagonal", label: "Fine Lines" },
  { id: "grid", label: "Perspective Grid" },
  { id: "subtle-dots", label: "Halftone Dots" },
  { id: "tech-matrix", label: "Diamond Ticks" },
  { id: "linen", label: "Mesh Ribbon" },
  { id: "blueprint", label: "Wave Dots" },
  { id: "minimal-accent", label: "Triangle Mesh" },
  { id: "clean-border", label: "Ripple Arcs" },
  { id: "blue-circuit", label: "Blue Circuit" },
  { id: "blue-brackets", label: "Blue Corner" },
  { id: "blue-chevrons", label: "Blue Chevrons" },
  { id: "rainbow-stripes", label: "Prism Stripes" },
  { id: "executive-band", label: "Silver Waves" },
  { id: "header-tint", label: "Soft Swirl" },
  { id: "sidebar-tint", label: "Minimal Sweep" },
  { id: "soft-gradient", label: "Pastel Mist" },
  { id: "cream-tint", label: "Warm Cream" },
  { id: "aurora-ribbon", label: "Aurora Silk" },
  { id: "terrazzo", label: "Terrazzo Dots" },
  { id: "silk-mesh", label: "Silk Mesh" },
  { id: "bauhaus-geo", label: "Bauhaus Geo" },
  { id: "prism-arcs", label: "Prism Arcs" },
  { id: "botanical-line", label: "Botanical Flow" },
  { id: "glass-facets", label: "Glass Facets" },
];

function BackgroundTilePreview({ id }: { id: BackgroundPatternId }) {
  switch (id) {
    case "plain":
      return <div className="w-full h-full bg-white" />;
    case "geometric":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M10 4 L18 9 L18 18 L10 23 L2 18 L2 9 Z M26 4 L34 9 L34 18 L26 23 L18 18 L18 9 Z M18 18 L26 23 L26 32 L18 37 L10 32 L10 23 Z" fill="none" stroke="#CBD5E1" strokeWidth="1" />
        </svg>
      );
    case "corporate-waves":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M0 10 Q15 2 30 14 T40 10 M0 18 Q15 10 30 22 T40 18 M0 26 Q15 18 30 30 T40 26 M0 34 Q15 26 30 38 T40 34" fill="none" stroke="#CBD5E1" strokeWidth="0.9" />
        </svg>
      );
    case "architectural":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M0 20 L20 0 L40 20 M0 32 L20 12 L40 32 M8 0 L8 40 M20 0 L20 40 M32 0 L32 40" fill="none" stroke="#CBD5E1" strokeWidth="0.8" />
        </svg>
      );
    case "diagonal":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M-4 8 L32 44 M0 0 L40 40 M8 -4 L44 32 M16 -4 L44 24" stroke="#CBD5E1" strokeWidth="0.9" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M0 10 L40 16 M0 22 L40 26 M0 34 L40 34 M12 0 L6 40 M26 0 L30 40" stroke="#CBD5E1" strokeWidth="0.9" />
        </svg>
      );
    case "subtle-dots":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          {[6, 14, 22, 30, 36].map((x) =>
            [8, 16, 24, 32].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="0.9" fill="#94A3B8" />
            ))
          )}
        </svg>
      );
    case "tech-matrix":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M8 10 l4 -4 M20 10 l4 -4 M32 10 l4 -4 M14 22 l4 -4 M26 22 l4 -4 M8 34 l4 -4 M20 34 l4 -4 M32 34 l4 -4" stroke="#CBD5E1" strokeWidth="1.1" />
        </svg>
      );
    case "linen":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M0 32 Q18 12 40 16 M0 36 Q20 16 40 20 M0 28 Q16 8 40 12" fill="none" stroke="#CBD5E1" strokeWidth="0.85" />
        </svg>
      );
    case "blueprint":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          {[8, 14, 20, 26, 32].map((x, idx) =>
            [18, 24, 30, 36].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y - (idx % 2) * 2} r="0.85" fill="#94A3B8" />
            ))
          )}
        </svg>
      );
    case "minimal-accent":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <polygon points="0,0 20,20 0,40" fill="#F1F5F9" />
          <polygon points="40,0 20,20 40,40" fill="#F8FAFC" />
          <path d="M0 0 L40 40 M40 0 L0 40" stroke="#E2E8F0" strokeWidth="0.8" />
        </svg>
      );
    case "clean-border":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <circle cx="4" cy="36" r="14" fill="none" stroke="#CBD5E1" strokeWidth="0.9" />
          <circle cx="4" cy="36" r="22" fill="none" stroke="#CBD5E1" strokeWidth="0.9" />
          <circle cx="4" cy="36" r="30" fill="none" stroke="#E2E8F0" strokeWidth="0.9" />
        </svg>
      );
    case "blue-circuit":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M0 24 Q16 4 36 18" fill="none" stroke="#7DD3FC" strokeWidth="1.2" />
          <circle cx="20" cy="14" r="2" fill="#38BDF8" />
          <path d="M0 30 Q18 10 38 24" fill="none" stroke="#BAE6FD" strokeWidth="0.9" />
        </svg>
      );
    case "blue-brackets":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M8 6 V14 H16 M18 12 V20 H26" fill="none" stroke="#7DD3FC" strokeWidth="2.5" />
          <path d="M26 26 V32 H32" fill="none" stroke="#BAE6FD" strokeWidth="2" />
        </svg>
      );
    case "blue-chevrons":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M6 12 l4 4 l4 -4 M24 10 l4 4 l4 -4 M15 24 l4 4 l4 -4" fill="none" stroke="#93C5FD" strokeWidth="2.2" />
        </svg>
      );
    case "rainbow-stripes":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <g transform="rotate(-35 28 10)">
            <rect x="14" y="-4" width="4" height="30" fill="#FB7185" opacity="0.7" />
            <rect x="20" y="-4" width="4" height="30" fill="#FBBF24" opacity="0.75" />
            <rect x="26" y="-4" width="4" height="30" fill="#34D399" opacity="0.7" />
            <rect x="32" y="-4" width="4" height="30" fill="#60A5FA" opacity="0.75" />
          </g>
        </svg>
      );
    case "executive-band":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-[#E5E7EB]">
          <path d="M0 14 Q20 6 40 16 M0 26 Q20 18 40 28" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
      );
    case "header-tint":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-[#F8FAFC]">
          <path d="M4 40 Q14 20 8 0 M16 40 Q26 18 18 0" fill="none" stroke="#CBD5E1" strokeWidth="1.1" />
        </svg>
      );
    case "sidebar-tint":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M0 0 Q18 28 40 32 L40 40 L0 40 Z" fill="#EEF2F6" />
        </svg>
      );
    case "soft-gradient":
      return (
        <div
          className="w-full h-full"
          style={{
            background: "linear-gradient(135deg, #D1FAE5 0%, #E0F2FE 55%, #FDE68A 100%)",
          }}
        />
      );
    case "cream-tint":
      return <div className="w-full h-full bg-[#FDF5E2]" />;
    case "aurora-ribbon":
      return (
        <div
          className="w-full h-full"
          style={{
            background: "radial-gradient(circle at 80% 20%, #DDD6FE 0%, transparent 55%), radial-gradient(circle at 20% 80%, #BAE6FD 0%, #FFFFFF 60%)",
          }}
        />
      );
    case "terrazzo":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <polygon points="6,8 12,5 10,13" fill="#FCA5A5" />
          <polygon points="24,6 30,10 25,14" fill="#93C5FD" />
          <polygon points="15,22 22,19 20,27" fill="#A7F3D0" />
          <polygon points="30,26 36,24 34,32" fill="#FDE68A" />
          <circle cx="9" cy="30" r="2.5" fill="#C4B5FD" />
        </svg>
      );
    case "silk-mesh":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M0 10 C12 2, 24 22, 40 8 M0 20 C14 10, 26 30, 40 16 M0 30 C16 20, 28 38, 40 24" fill="none" stroke="#A5B4FC" strokeWidth="1.2" />
        </svg>
      );
    case "bauhaus-geo":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <circle cx="30" cy="10" r="7" fill="#FDE68A" opacity="0.85" />
          <path d="M0 40 L20 20 L20 40 Z" fill="#BFDBFE" opacity="0.8" />
          <rect x="4" y="6" width="10" height="10" rx="2" fill="none" stroke="#94A3B8" strokeWidth="1" />
        </svg>
      );
    case "prism-arcs":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <circle cx="40" cy="40" r="22" fill="none" stroke="#C4B5FD" strokeWidth="3" opacity="0.7" />
          <circle cx="40" cy="40" r="15" fill="none" stroke="#7DD3FC" strokeWidth="3" opacity="0.7" />
          <circle cx="40" cy="40" r="8" fill="none" stroke="#A7F3D0" strokeWidth="3" opacity="0.7" />
        </svg>
      );
    case "botanical-line":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <path d="M6 38 Q14 20 34 6 M14 28 Q22 24 26 16 M18 20 Q12 16 14 8" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "glass-facets":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full bg-white">
          <polygon points="0,0 24,0 14,18 0,14" fill="#E0E7FF" opacity="0.7" />
          <polygon points="24,0 40,0 40,22 14,18" fill="#FCE7F3" opacity="0.65" />
          <polygon points="0,14 14,18 28,40 0,40" fill="#ECFDF5" opacity="0.7" />
        </svg>
      );
    default:
      return <div className="w-full h-full bg-white" />;
  }
}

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
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="text-[#475569] hover:text-[#0F172A] disabled:opacity-30 bg-transparent border-none cursor-pointer p-0.5 inline-flex items-center gap-0.5 shrink-0"
          aria-label="Decrease"
        >
          <Minus className="w-3.5 h-3.5" />
          {leftAdornment}
        </button>

        <div className="relative flex-1 h-6 flex items-center">
          {/* Dark Track Line */}
          <div className="w-full h-[2.5px] bg-[#1E293B] rounded-full relative">
            {/* Subtle Ticks */}
            {Array.from({ length: steps + 1 }).map((_, idx) => {
              const tickPct = (idx / steps) * 100;
              return (
                <span
                  key={idx}
                  style={{ left: `${tickPct}%` }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[1.5px] h-2 bg-[#475569]/55 pointer-events-none"
                />
              );
            })}
          </div>

          {/* Hyrevix Purple Pill Thumb */}
          <div
            style={{ left: `${pct}%` }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-[19px] rounded-full bg-[#6941F5] border border-[#5427D9] shadow-xs flex items-center justify-center pointer-events-none transition-all duration-100"
          >
            <span className="w-[2px] h-2 rounded-full bg-white/95" />
          </div>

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
          className="text-[#0F172A] hover:text-[#6941F5] disabled:opacity-30 bg-transparent border-none cursor-pointer p-0.5 inline-flex items-center gap-0.5 shrink-0"
          aria-label="Increase"
        >
          <Plus className="w-3.5 h-3.5" />
          {rightAdornment}
        </button>
      </div>

      {(leftLabel || rightLabel) && (
        <div className="flex justify-between text-[10px] font-medium text-[#64748B] mt-0.5 px-5">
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
  } = useTemplateEngineStore();

  const [isFontDropdownOpen, setIsFontDropdownOpen] = useState(false);
  const [showMoreOptions, setShowMoreOptions] = useState(false);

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

  const body = (
    <div
      data-lenis-prevent="true"
      className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-white text-[#0F172A] flex flex-col"
    >
      {/* ── BLOCK 1: PAGE MARGINS & SECTION SPACING ── */}
      <div className="px-4 py-3.5 border-b border-[#E2E8F0] space-y-4">
        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
            PAGE MARGINS: {marginLevel}
          </label>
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
          <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
            SECTION SPACING: {spacingLevel}
          </label>
          <TickSlider
            value={spacingLevel}
            min={1}
            max={6}
            onChange={setSpacingLevel}
            leftLabel="compact"
            rightLabel="more space"
          />
        </div>
      </div>

      {/* ── BLOCK 2: COLORS (2x5 Dual-Ring Swatches + Use custom color) ── */}
      <div className="px-4 py-3.5 border-b border-[#E2E8F0]">
        <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
          COLORS
        </label>
        <div className="grid grid-cols-5 gap-2.5">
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
                className={`w-9 h-9 rounded-full p-[3.5px] transition-transform cursor-pointer flex items-center justify-center border-none mx-auto ${
                  isSelected ? "scale-105 ring-2 ring-offset-1 ring-[#6941F5]" : "hover:scale-105"
                }`}
                style={{ backgroundColor: preset.ring }}
                title={preset.label}
              >
                <span
                  className="w-full h-full rounded-full flex items-center justify-center"
                  style={{ backgroundColor: preset.color }}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 flex items-center gap-2">
          <label className="inline-flex items-center text-[11px] font-semibold text-[#6D28D9] hover:text-[#5B21B6] underline cursor-pointer">
            <span>Use custom color</span>
            <input
              type="color"
              value={currentColor}
              onChange={(e) => setCustomColor(e.target.value)}
              className="opacity-0 w-0 h-0 absolute"
            />
          </label>
          {customColor && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[#475569] uppercase">
              {customColor}
            </span>
          )}
        </div>
      </div>

      {/* ── BLOCK 3: FONT STYLE, FONT SIZE, LINE HEIGHT ── */}
      <div className="px-4 py-3.5 border-b border-[#E2E8F0] space-y-3.5">
        <div className="relative">
          <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1.5">
            FONT STYLE
          </label>
          <button
            type="button"
            data-testid="design-font-dropdown-btn"
            onClick={() => setIsFontDropdownOpen(!isFontDropdownOpen)}
            className="w-full h-9 px-3 rounded-md border border-[#CBD5E1] bg-white flex items-center justify-between text-xs font-medium text-[#0F172A] hover:border-[#94A3B8] transition-colors cursor-pointer"
          >
            <span style={{ fontFamily: font }}>{font}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#64748B] transition-transform ${
                isFontDropdownOpen ? "rotate-180" : ""
              }`}
            />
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
                        ? "bg-[#FAF8FF] text-[#6941F5] font-bold"
                        : "bg-transparent hover:bg-[#F8FAFC] text-[#0F172A]"
                    }`}
                  >
                    <span style={{ fontFamily: f.id }}>{f.name}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#6941F5]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
            FONT SIZE: {fontSizeLabel}
          </label>
          <TickSlider
            value={currentFontSizeIndex}
            min={0}
            max={3}
            onChange={(idx) => setFontSize(fontSizes[idx] || "standard")}
            leftAdornment={<span className="text-[10px] font-semibold text-[#64748B] ml-0.5">A</span>}
            rightAdornment={<span className="text-[13px] font-semibold text-[#475569] ml-0.5">A</span>}
          />
        </div>

        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
            LINE HEIGHT: {lineHeightLevel}
          </label>
          <TickSlider
            value={lineHeightLevel}
            min={1}
            max={5}
            onChange={setLineHeightLevel}
            leftLabel="condensed"
            rightLabel="spacious"
          />
        </div>
      </div>

      {/* ── BLOCK 4: COLUMN LAYOUT (1 2 3 4 Cards matching Reference) ── */}
      <div className="px-4 py-3.5 border-b border-[#E2E8F0] space-y-2.5">
        <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
          COLUMN LAYOUT
        </label>
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: "single", num: "1", left: "w-3/4 bg-[#E2E8F0]", right: "w-1/4 bg-white" },
            { id: "two-col-left", num: "2", left: "w-3/4 bg-[#F1F5F9]", right: "w-1/4 bg-[#94A3B8]" },
            { id: "two-col-balanced", num: "3", left: "w-1/2 bg-[#E2E8F0]", right: "w-1/2 bg-[#CBD5E1]" },
            { id: "two-col-right", num: "4", left: "w-1/3 bg-[#F1F5F9]", right: "w-2/3 bg-[#CBD5E1]" },
          ].map((col) => {
            const isSelected = columnLayout === col.id;
            return (
              <div key={col.id} className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => setColumnLayout(col.id as ColumnLayoutVariant)}
                  className={`w-full h-11 rounded-md p-1 flex gap-1 items-stretch transition-all cursor-pointer bg-white ${
                    isSelected
                      ? "border-2 border-[#6941F5] ring-2 ring-[#6941F5]/20"
                      : "border border-[#CBD5E1] hover:border-[#94A3B8]"
                  }`}
                  title={`Layout ${col.num}`}
                >
                  <div className={`${col.left} rounded-[2px]`} />
                  <div
                    className={`${col.right} rounded-[2px] ${
                      isSelected ? "!bg-[#6941F5]" : ""
                    }`}
                  />
                </button>
                <span className="text-[10.5px] font-bold text-[#0F172A]">{col.num}</span>
              </div>
            );
          })}
        </div>

        {/* Subtle Accordion for Extra Typography & Ratio Tools */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowMoreOptions((s) => !s)}
            className="w-full flex items-center justify-between text-[10.5px] font-semibold text-[#64748B] hover:text-[#0F172A] bg-transparent border-none cursor-pointer p-0"
          >
            <span>More Style Controls</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${showMoreOptions ? "rotate-180" : ""}`}
            />
          </button>

          {showMoreOptions && (
            <div className="mt-2.5 pt-2.5 border-t border-[#F1F5F9] space-y-3">
              {(columnLayout === "two-col-left" || columnLayout === "two-col-right") && (
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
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
                        className={`py-1 rounded text-[10px] font-semibold border cursor-pointer ${
                          columnRatio === opt.id
                            ? "bg-[#ECFDF5] text-[#059669] border-[#10B981]"
                            : "bg-white text-[#475569] border-[#E2E8F0]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                    Header Align
                  </label>
                  <div className="grid grid-cols-2 gap-1 bg-[#F1F5F9] p-0.5 rounded">
                    {(["left", "center"] as HeaderAlignVariant[]).map((align) => (
                      <button
                        key={align}
                        type="button"
                        onClick={() => setHeaderAlignment(align)}
                        className={`py-1 rounded text-[10px] font-semibold inline-flex items-center justify-center gap-1 border-none cursor-pointer ${
                          headerAlignment === align
                            ? "bg-white text-[#059669] shadow-2xs"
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
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                    Heading Case
                  </label>
                  <div className="grid grid-cols-2 gap-1 bg-[#F1F5F9] p-0.5 rounded">
                    {[
                      { id: "uppercase", label: "CAPS" },
                      { id: "titlecase", label: "Title" },
                    ].map((hc) => (
                      <button
                        key={hc.id}
                        type="button"
                        onClick={() => setHeadingCase(hc.id as HeadingCaseVariant)}
                        className={`py-1 rounded text-[10px] font-semibold border-none cursor-pointer ${
                          headingCase === hc.id
                            ? "bg-white text-[#059669] shadow-2xs"
                            : "bg-transparent text-[#64748B]"
                        }`}
                      >
                        {hc.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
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
                        className={`py-1 rounded text-[10px] font-semibold border cursor-pointer ${
                          skillsStyle === sk.id
                            ? "bg-[#ECFDF5] text-[#059669] border-[#10B981]"
                            : "bg-white text-[#475569] border-[#E2E8F0]"
                        }`}
                      >
                        {sk.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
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
                        className={`py-1 rounded text-[10px] font-semibold border cursor-pointer ${
                          languageStyle === lg.id
                            ? "bg-[#ECFDF5] text-[#059669] border-[#10B981]"
                            : "bg-white text-[#475569] border-[#E2E8F0]"
                        }`}
                      >
                        {lg.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1">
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
                      className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border cursor-pointer ${
                        dividerStyle === div.id
                          ? "bg-[#ECFDF5] text-[#059669] border-[#10B981]"
                          : "bg-white text-[#475569] border-[#E2E8F0]"
                      }`}
                    >
                      {div.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  data-testid="design-reset-btn"
                  onClick={resetDesignSettings}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-[#64748B] hover:text-[#0F172A] bg-transparent border-none cursor-pointer p-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── BLOCK 5: BACKGROUNDS (21 Miniature Swatch Tiles) ── */}
      <div className="px-4 py-3.5 border-b border-[#E2E8F0]">
        <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
          BACKGROUNDS
        </label>
        <div className="grid grid-cols-4 gap-2">
          {BACKGROUND_TILES.map((bg) => {
            const isSelected = backgroundPattern === bg.id;
            return (
              <button
                key={bg.id}
                type="button"
                onClick={() => setBackgroundPattern(bg.id)}
                className={`aspect-square rounded-[4px] overflow-hidden transition-all cursor-pointer p-0 bg-white ${
                  isSelected
                    ? "ring-2 ring-[#6941F5] border border-[#6941F5]"
                    : "border border-[#E2E8F0] hover:border-[#94A3B8]"
                }`}
                title={bg.label}
                aria-label={bg.label}
              >
                <BackgroundTilePreview id={bg.id} />
              </button>
            );
          })}
        </div>
      </div>

      {/* ── BLOCK 6: SIGNATURE ── */}
      <div className="px-4 py-3.5 border-b border-[#E2E8F0]">
        <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">
          SIGNATURE
        </label>
        {signatureUrl ? (
          <div className="space-y-1.5 p-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
            <input
              type="text"
              value={signatureUrl}
              onChange={(e) => setSignatureUrl(e.target.value)}
              placeholder="Type your signature..."
              className="w-full px-2 py-1 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#10B981]"
            />
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#64748B]">Bottom of final A4 page</span>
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
            className="w-full flex flex-col items-center gap-1.5 bg-transparent border-none cursor-pointer p-0 group"
          >
            <span className="w-full h-11 rounded-[4px] bg-[#E5EAF2] group-hover:bg-[#DCE3EE] transition-colors flex items-center justify-center text-white">
              <Plus className="w-5 h-5 stroke-[2.5] text-white" />
            </span>
            <span className="text-[11px] font-medium text-[#334155] group-hover:text-[#0F172A]">
              Add New
            </span>
          </button>
        )}
      </div>

      {/* ── BLOCK 7: ALWAYS-ON HYREVIX STUDIO BRANDING FOOTER ── */}
      <div className="px-4 py-3.5 pb-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Crown className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]/30 shrink-0" />
          <div className="min-w-0">
            <span className="text-[11.5px] font-bold text-[#0F172A] block truncate">
              Made in Hyrevix Studio
            </span>
            <span className="text-[9.5px] font-medium text-[#64748B] block">
              Branding • Always On
            </span>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={true}
          disabled
          onClick={() => setShowWatermark(true)}
          className="w-9 h-5 rounded-full p-0.5 transition-colors cursor-default border-none bg-[#6941F5] shrink-0"
          title="Made in Hyrevix Studio branding is always active"
        >
          <div className="w-4 h-4 rounded-full bg-white shadow-2xs translate-x-4" />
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
        <span className="w-4" />
        <h2 className="text-[13px] font-semibold text-[#0F172A] tracking-tight">
          Design &amp; Font
        </h2>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer border-none bg-transparent"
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
