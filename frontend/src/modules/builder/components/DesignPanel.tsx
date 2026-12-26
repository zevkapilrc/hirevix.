"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  AlignCenter,
  AlignLeft,
  AlignRight,
  Check,
  ChevronDown,
  Crown,
  Eraser,
  Lock,
  PenTool,
  Redo2,
  RotateCcw,
  Search,
  Trash2,
  Type,
  Undo2,
  Upload,
  X,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  BackgroundPatternId,
  ColumnLayoutVariant,
  DesignFontSizeStep,
  SignaturePosition,
  TemplateFont,
} from "@/src/modules/templates/types/template-types";
import {
  ensureFontsLoaded,
  FONT_LIBRARY,
  getFontMeta,
} from "@/src/modules/templates/registry/font-library";
import { BACKGROUND_LIBRARY } from "@/src/modules/templates/registry/background-library";
import { BackgroundThumbnail } from "@/src/modules/templates/components/BackgroundSvgLayer";
import {
  computeEffectiveShowWatermark,
  useStudioEntitlement,
} from "../hooks/useStudioEntitlement";
import QRPaymentModal from "@/src/components/payment/QRPaymentModal";
import { HirevixStudioWatermarkWordmark } from "./HirevixStudioWatermarkWordmark";
import {
  DESIGN_COLOR_SWATCHES,
  FONT_SIZE_STEPS,
  getContrastRatio,
  isLowContrastAccent,
  LINE_HEIGHT_MAX,
  LINE_HEIGHT_MIN,
  MARGIN_MAX_LEVEL,
  MARGIN_MIN_LEVEL,
  marginLevelToMm,
  normalizeHexColor,
  SPACING_MAX_LEVEL,
  SPACING_MIN_LEVEL,
} from "../utils/designSettingsHelpers";

export interface DesignPanelProps {
  onClose?: () => void;
  embedded?: boolean;
  canUndo?: boolean;
  canRedo?: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
  onBeforeHistoryChange?: () => void;
}

const FEATURED_FONT_IDS: readonly TemplateFont[] = [
  "Rubik",
  "Inter",
  "Lato",
  "Source Sans 3",
  "Merriweather",
  "EB Garamond",
];

const COLUMN_LAYOUT_OPTIONS: readonly {
  id: ColumnLayoutVariant;
  label: string;
  atsRisk: boolean;
}[] = [
  { id: "single", label: "Single", atsRisk: false },
  { id: "two-col-left", label: "Left Sidebar", atsRisk: true },
  { id: "two-col-balanced", label: "Balanced 2-Col", atsRisk: true },
  { id: "two-col-right", label: "Right Sidebar", atsRisk: true },
] as const;

const CURATED_SVG_BACKGROUND_IDS: readonly BackgroundPatternId[] = [
  "plain",
  "soft-ivory",
  "off-white",
  "light-grey",
  "cool-grey",
  "warm-beige",
  "sandstone",
  "minimal-header",
  "academic-classic",
  "executive-navy",
  "slate-blue",
  "minimal-grid",
  "subtle-geometric",
  "elegant-editorial",
  "modern-corporate",
  "technical-minimal",
  "ivory-ledger",
];

interface CollapsibleSectionProps {
  id: string;
  title: string;
  defaultOpen?: boolean;
  badge?: string;
  children: React.ReactNode;
}

function CollapsibleSection({
  id,
  title,
  defaultOpen = true,
  badge,
  children,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section
      data-testid={`design-section-${id}`}
      className="border-b border-[#E5E7EB] last:border-b-0"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`design-section-body-${id}`}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left bg-white hover:bg-[#F9FAFB] transition-colors cursor-pointer border-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#102844]"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[12px] font-semibold tracking-tight text-[#102844]">
            {title}
          </span>
          {badge && (
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563]">
              {badge}
            </span>
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#6B7280] shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div id={`design-section-body-${id}`} className="px-4 pb-4 pt-1 space-y-4">
          {children}
        </div>
      )}
    </section>
  );
}

function ColumnThumbnailSvg({ id, active }: { id: ColumnLayoutVariant; active: boolean }) {
  const accent = active ? "#102844" : "#9CA3AF";
  const muted = active ? "#CBD5E1" : "#E5E7EB";
  return (
    <svg viewBox="0 0 48 36" className="w-11 h-8 shrink-0" aria-hidden="true">
      <rect x="1" y="1" width="46" height="34" rx="3" fill="#FFFFFF" stroke={muted} strokeWidth="1.5" />
      {id === "single" && (
        <>
          <rect x="6" y="6" width="36" height="4" rx="1" fill={accent} />
          <rect x="6" y="13" width="36" height="3" rx="1" fill={muted} />
          <rect x="6" y="19" width="30" height="3" rx="1" fill={muted} />
          <rect x="6" y="25" width="34" height="3" rx="1" fill={muted} />
        </>
      )}
      {id === "two-col-left" && (
        <>
          <rect x="5" y="5" width="13" height="26" rx="1.5" fill={accent} fillOpacity="0.16" />
          <rect x="7" y="8" width="9" height="3" rx="1" fill={accent} />
          <rect x="7" y="14" width="9" height="2.5" rx="1" fill={muted} />
          <rect x="21" y="6" width="21" height="4" rx="1" fill={accent} />
          <rect x="21" y="13" width="21" height="3" rx="1" fill={muted} />
          <rect x="21" y="19" width="18" height="3" rx="1" fill={muted} />
          <rect x="21" y="25" width="20" height="3" rx="1" fill={muted} />
        </>
      )}
      {id === "two-col-right" && (
        <>
          <rect x="6" y="6" width="21" height="4" rx="1" fill={accent} />
          <rect x="6" y="13" width="21" height="3" rx="1" fill={muted} />
          <rect x="6" y="19" width="18" height="3" rx="1" fill={muted} />
          <rect x="6" y="25" width="20" height="3" rx="1" fill={muted} />
          <rect x="30" y="5" width="13" height="26" rx="1.5" fill={accent} fillOpacity="0.16" />
          <rect x="32" y="8" width="9" height="3" rx="1" fill={accent} />
          <rect x="32" y="14" width="9" height="2.5" rx="1" fill={muted} />
        </>
      )}
      {id === "two-col-balanced" && (
        <>
          <rect x="5" y="5" width="38" height="7" rx="1.5" fill={accent} />
          <rect x="5" y="15" width="18" height="15" rx="1.5" fill={muted} fillOpacity="0.65" />
          <rect x="25" y="15" width="18" height="15" rx="1.5" fill={muted} />
        </>
      )}
    </svg>
  );
}

export function DesignPanel({
  onClose,
  embedded = false,
  canUndo = false,
  canRedo = false,
  onUndo,
  onRedo,
  onBeforeHistoryChange,
}: DesignPanelProps) {
  const {
    marginLevel,
    setMarginLevel,
    spacingLevel,
    setSpacingLevel,
    font,
    setFont,
    fontSizeStep,
    setFontSizeStep,
    bodyFontSizePt,
    lineHeightValue,
    setLineHeightValue,
    columnLayout,
    setColumnLayout,
    customColor,
    setCustomColor,
    backgroundPattern,
    setBackgroundPattern,
    atsSafeMode,
    setAtsSafeMode,
    showWatermark,
    setShowWatermark,
    signatureUrl,
    setSignatureUrl,
    signatureType,
    setSignatureType,
    signatureWidthPx,
    setSignatureWidthPx,
    signaturePosition,
    setSignaturePosition,
    resetDesignSettings,
  } = useTemplateEngineStore();

  const { isPro, refreshEntitlement } = useStudioEntitlement();
  const effectiveShowWatermark = computeEffectiveShowWatermark(isPro, showWatermark);

  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  // Slider drag checkpoint guard (1 slider drag = 1 undo step)
  const sliderDraggingRef = useRef(false);
  const beginSliderDrag = useCallback(() => {
    if (!sliderDraggingRef.current) {
      sliderDraggingRef.current = true;
      onBeforeHistoryChange?.();
    }
  }, [onBeforeHistoryChange]);
  const endSliderDrag = useCallback(() => {
    sliderDraggingRef.current = false;
  }, []);

  // Color + HEX state
  const activeHex = useMemo(
    () => normalizeHexColor(customColor || "#102844") || "#102844",
    [customColor]
  );
  const [hexInput, setHexInput] = useState(activeHex);
  useEffect(() => {
    setHexInput(activeHex);
  }, [activeHex]);

  const contrastRatio = useMemo(() => getContrastRatio(activeHex, "#FFFFFF"), [activeHex]);
  const hasLowContrast = useMemo(() => isLowContrastAccent(activeHex, "#FFFFFF"), [activeHex]);

  // Searchable Font Dropdown
  const [fontDropdownOpen, setFontDropdownOpen] = useState(false);
  const [fontQuery, setFontQuery] = useState("");
  const fontDropdownRef = useRef<HTMLDivElement | null>(null);

  const orderedFonts = useMemo(() => {
    const featured = FEATURED_FONT_IDS.map((id) => getFontMeta(id));
    const rest = FONT_LIBRARY.filter((f) => !FEATURED_FONT_IDS.includes(f.id));
    const all = [...featured, ...rest];
    const q = fontQuery.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.categoryLabel.toLowerCase().includes(q)
    );
  }, [fontQuery]);

  useEffect(() => {
    ensureFontsLoaded([...FEATURED_FONT_IDS, font]);
  }, [font]);

  useEffect(() => {
    if (!fontDropdownOpen) return;
    ensureFontsLoaded(orderedFonts.slice(0, 20).map((f) => f.id));
    const handleOutside = (e: MouseEvent) => {
      if (
        fontDropdownRef.current &&
        !fontDropdownRef.current.contains(e.target as Node)
      ) {
        setFontDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [fontDropdownOpen, orderedFonts]);

  // Curated "None" + 16 SVG Backgrounds
  const backgroundOptions = useMemo(() => {
    const map = new Map(BACKGROUND_LIBRARY.map((b) => [b.id, b]));
    return CURATED_SVG_BACKGROUND_IDS.map((id) => map.get(id)).filter(
      (item): item is NonNullable<typeof item> => Boolean(item)
    );
  }, []);

  // Signature state
  const [sigTab, setSigTab] = useState<"draw" | "type" | "upload">(
    signatureType === "typed"
      ? "type"
      : signatureType === "uploaded"
        ? "upload"
        : "draw"
  );
  const [typedSignature, setTypedSignature] = useState(
    signatureType === "typed" && signatureUrl ? signatureUrl : ""
  );
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    isDrawingRef.current = true;
    ctx.strokeStyle = "#102844";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const finishDraw = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    onBeforeHistoryChange?.();
    setSignatureType("drawn");
    setSignatureUrl(canvas.toDataURL("image/png"));
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    onBeforeHistoryChange?.();
    setSignatureType("none");
    setSignatureUrl(undefined);
  };

  const handleUploadSignature = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onBeforeHistoryChange?.();
        setSignatureType("uploaded");
        setSignatureUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteSignature = () => {
    onBeforeHistoryChange?.();
    setSignatureType("none");
    setSignatureUrl(undefined);
    setTypedSignature("");
  };

  const activeFontMeta = useMemo(() => getFontMeta(font), [font]);
  const currentMarginMm = marginLevelToMm(marginLevel);
  const hasAtsLayoutWarning = !atsSafeMode && columnLayout !== "single";
  const hasAtsBgWarning = !atsSafeMode && backgroundPattern !== "plain";

  return (
    <aside
      data-testid="design-font-panel"
      aria-label="Design and Font settings"
      className={`flex flex-col h-full min-h-0 overflow-hidden bg-white text-[#111827] font-sans ${
        embedded ? "w-full" : "w-full md:w-[340px] border-l border-[#E5E7EB]"
      }`}
    >
      {/* Sticky Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-[#E5E7EB] px-4 py-3 flex items-center justify-between gap-2 shrink-0">
        <h2 className="type-section-heading text-[14px] font-semibold tracking-tight text-[#102844] m-0">
          Design &amp; Font
        </h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            data-testid="design-undo-btn"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo"
            aria-label="Undo design change"
            className="w-7 h-7 rounded-md inline-flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] disabled:opacity-35 disabled:pointer-events-none bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102844]"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            data-testid="design-redo-btn"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo"
            aria-label="Redo design change"
            className="w-7 h-7 rounded-md inline-flex items-center justify-center text-[#374151] hover:bg-[#F3F4F6] disabled:opacity-35 disabled:pointer-events-none bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102844]"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            data-testid="design-reset-btn"
            onClick={() => {
              onBeforeHistoryChange?.();
              resetDesignSettings();
            }}
            title="Reset design"
            aria-label="Reset all design settings"
            className="px-2 h-7 rounded-md inline-flex items-center gap-1 text-[11px] font-medium text-[#4B5563] hover:bg-[#F3F4F6] bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102844]"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
          {onClose && (
            <button
              type="button"
              data-testid="design-close-btn"
              onClick={onClose}
              title="Close panel"
              aria-label="Close Design and Font panel"
              className="w-7 h-7 rounded-md inline-flex items-center justify-center text-[#4B5563] hover:bg-[#F3F4F6] bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102844]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Scrollable Controls Body */}
      <div
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain divide-y divide-[#E5E7EB] pb-10"
      >
        {/* 1. Layout & Spacing */}
        <CollapsibleSection id="layout" title="Layout & Spacing" defaultOpen>
          {/* Page Margins (1-9 -> 8-24mm) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[12px]">
              <label htmlFor="design-margin-slider" className="font-medium text-[#374151]">
                Page margins
              </label>
              <span
                data-testid="design-margin-value"
                className="font-mono text-[11px] text-[#102844] font-semibold"
              >
                {currentMarginMm} mm ({marginLevel}/{MARGIN_MAX_LEVEL})
              </span>
            </div>
            <input
              id="design-margin-slider"
              data-testid="design-margin-slider"
              type="range"
              min={MARGIN_MIN_LEVEL}
              max={MARGIN_MAX_LEVEL}
              step={1}
              value={marginLevel}
              onPointerDown={beginSliderDrag}
              onPointerUp={endSliderDrag}
              onKeyDown={beginSliderDrag}
              onKeyUp={endSliderDrag}
              onChange={(e) => setMarginLevel(Number(e.target.value))}
              className="w-full accent-[#102844] cursor-pointer h-1.5 bg-[#E5E7EB] rounded-lg"
            />
          </div>

          {/* Section Spacing (1-7) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[12px]">
              <label htmlFor="design-spacing-slider" className="font-medium text-[#374151]">
                Section spacing
              </label>
              <span
                data-testid="design-spacing-value"
                className="font-mono text-[11px] text-[#102844] font-semibold"
              >
                {spacingLevel} / {SPACING_MAX_LEVEL}
              </span>
            </div>
            <input
              id="design-spacing-slider"
              data-testid="design-spacing-slider"
              type="range"
              min={SPACING_MIN_LEVEL}
              max={SPACING_MAX_LEVEL}
              step={1}
              value={spacingLevel}
              onPointerDown={beginSliderDrag}
              onPointerUp={endSliderDrag}
              onKeyDown={beginSliderDrag}
              onKeyUp={endSliderDrag}
              onChange={(e) => setSpacingLevel(Number(e.target.value))}
              className="w-full accent-[#102844] cursor-pointer h-1.5 bg-[#E5E7EB] rounded-lg"
            />
          </div>

          {/* Column Layout (4 thumbnails) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#374151]">
                Column layout
              </span>
              <span className="text-[10.5px] text-[#6B7280]">Preserves content</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {COLUMN_LAYOUT_OPTIONS.map((opt) => {
                const active = columnLayout === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`design-col-${opt.id}`}
                    onClick={() => {
                      onBeforeHistoryChange?.();
                      setColumnLayout(opt.id);
                    }}
                    className={`p-2 rounded-lg border text-left flex items-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102844] ${
                      active
                        ? "border-[#102844] bg-[#F8FAFC]"
                        : "border-[#E5E7EB] bg-white hover:border-[#CBD5E1]"
                    }`}
                  >
                    <ColumnThumbnailSvg id={opt.id} active={active} />
                    <span className="text-[11px] font-medium text-[#111827] leading-tight">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {hasAtsLayoutWarning && (
              <div
                data-testid="design-ats-layout-warning"
                className="p-2 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-2 text-[11px] text-[#92400E]"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                <span>
                  Multi-column layouts can confuse legacy ATS parsers. Switch to Single column or enable ATS-Safe mode for strict portals.
                </span>
              </div>
            )}
          </div>
        </CollapsibleSection>

        {/* 2. Color & Typography */}
        <CollapsibleSection id="typography" title="Color & Typography" defaultOpen>
          {/* Colors: 10 swatches + Custom Picker + HEX + Low-Contrast Warning */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-[#374151]">Accent color</span>
              <span className="font-mono text-[11px] text-[#6B7280]">
                {contrastRatio}:1 contrast
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2.5 place-items-center py-1">
              {DESIGN_COLOR_SWATCHES.map((swatch) => {
                const selected = activeHex === swatch.color.toUpperCase();
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    data-testid={`design-swatch-${swatch.id}`}
                    title={swatch.label}
                    aria-label={swatch.label}
                    aria-pressed={selected}
                    onClick={() => {
                      onBeforeHistoryChange?.();
                      setCustomColor(swatch.color);
                    }}
                    style={{ backgroundColor: swatch.color }}
                    className={`w-9 h-9 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all duration-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_2px_6px_rgba(16,40,68,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#102844] ${
                      selected
                        ? "border-white ring-2 ring-offset-2 ring-[#102844] scale-105"
                        : "border-white/60 hover:scale-110 hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),0_4px_10px_rgba(16,40,68,0.22)]"
                    }`}
                  >
                    {selected && <Check className="w-4 h-4 text-white drop-shadow-sm" strokeWidth={2.5} />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <label
                htmlFor="design-color-picker"
                className="text-[11px] font-medium text-[#4B5563] shrink-0"
              >
                Custom
              </label>
              <input
                id="design-color-picker"
                data-testid="design-color-picker"
                type="color"
                value={activeHex}
                onChange={(e) => setCustomColor(e.target.value.toUpperCase())}
                className="w-8 h-7 p-0.5 rounded border border-[#D1D5DB] bg-white cursor-pointer shrink-0"
              />
              <input
                data-testid="design-hex-input"
                type="text"
                value={hexInput}
                maxLength={7}
                aria-label="Custom HEX color"
                onChange={(e) => {
                  const val = e.target.value;
                  setHexInput(val);
                  const normalized = normalizeHexColor(val);
                  if (normalized) {
                    setCustomColor(normalized);
                  }
                }}
                className="flex-1 min-w-0 h-7 px-2 rounded border border-[#D1D5DB] text-[12px] font-mono text-[#111827] bg-white focus:outline-none focus:border-[#102844]"
                placeholder="#102844"
              />
            </div>

            {hasLowContrast && (
              <div
                data-testid="design-low-contrast-warning"
                className="p-2 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-2 text-[11px] text-[#92400E]"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                <span>
                  Low contrast ({contrastRatio}:1) against white paper. Choose a darker color (≥ 4.5:1) for clear print readability.
                </span>
              </div>
            )}
          </div>

          {/* Searchable Font Dropdown */}
          <div className="space-y-1.5" ref={fontDropdownRef}>
            <label className="block text-[12px] font-medium text-[#374151]">
              Font family
            </label>
            <div className="relative">
              <button
                type="button"
                data-testid="design-font-trigger"
                aria-expanded={fontDropdownOpen}
                onClick={() => setFontDropdownOpen((prev) => !prev)}
                className="w-full h-9 px-3 rounded-lg border border-[#D1D5DB] bg-white hover:border-[#9CA3AF] flex items-center justify-between gap-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102844]"
              >
                <span
                  className="text-[13px] text-[#111827] truncate"
                  style={{ fontFamily: activeFontMeta.cssStack }}
                >
                  {activeFontMeta.name}
                </span>
                <ChevronDown className="w-4 h-4 text-[#6B7280] shrink-0" />
              </button>

              {fontDropdownOpen && (
                <div
                  data-testid="design-font-menu"
                  className="absolute left-0 right-0 mt-1 z-30 bg-white border border-[#E5E7EB] rounded-lg shadow-lg overflow-hidden"
                >
                  <div className="p-2 border-b border-[#E5E7EB] flex items-center gap-1.5">
                    <Search className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                    <input
                      data-testid="design-font-search"
                      type="text"
                      value={fontQuery}
                      onChange={(e) => setFontQuery(e.target.value)}
                      placeholder="Search fonts (Rubik, Inter, Lato...)"
                      className="w-full text-[12px] text-[#111827] bg-transparent border-none focus:outline-none"
                      autoFocus
                    />
                  </div>
                  <div
                    data-lenis-prevent="true"
                    className="max-h-52 overflow-y-auto divide-y divide-[#F3F4F6]"
                  >
                    {orderedFonts.map((f) => {
                      const active = f.id === font;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          data-testid={`design-font-option-${f.id}`}
                          onClick={() => {
                            onBeforeHistoryChange?.();
                            setFont(f.id);
                            setFontDropdownOpen(false);
                          }}
                          className={`w-full px-3 py-2 flex items-center justify-between gap-2 text-left border-none cursor-pointer transition-colors ${
                            active
                              ? "bg-[#F1F5F9] text-[#102844]"
                              : "bg-white hover:bg-[#F9FAFB] text-[#111827]"
                          }`}
                        >
                          <span
                            className="text-[13px] truncate"
                            style={{ fontFamily: f.cssStack }}
                          >
                            {f.name}
                          </span>
                          <span className="text-[10px] text-[#6B7280] shrink-0">
                            {f.categoryLabel}
                          </span>
                        </button>
                      );
                    })}
                    {orderedFonts.length === 0 && (
                      <div className="px-3 py-4 text-center text-[11px] text-[#6B7280]">
                        No matching fonts
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Font Size: XS-XL (9-12pt) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-[#374151]">Font size</span>
              <span
                data-testid="design-fontsize-value"
                className="font-mono text-[11px] text-[#102844] font-semibold"
              >
                {fontSizeStep} ({bodyFontSizePt}pt)
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1 p-1 rounded-lg bg-[#F3F4F6]">
              {FONT_SIZE_STEPS.map((item) => {
                const active = fontSizeStep === item.step;
                return (
                  <button
                    key={item.step}
                    type="button"
                    data-testid={`design-fontsize-${item.step}`}
                    onClick={() => {
                      onBeforeHistoryChange?.();
                      setFontSizeStep(item.step as DesignFontSizeStep);
                    }}
                    className={`h-7 rounded-md text-[11px] font-semibold border-none cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102844] ${
                      active
                        ? "bg-[#102844] text-white shadow-2xs"
                        : "bg-transparent text-[#4B5563] hover:text-[#111827]"
                    }`}
                  >
                    {item.step}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Line Height: 1.1-1.7 */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[12px]">
              <label htmlFor="design-lineheight-slider" className="font-medium text-[#374151]">
                Line height
              </label>
              <span
                data-testid="design-lineheight-value"
                className="font-mono text-[11px] text-[#102844] font-semibold"
              >
                {lineHeightValue.toFixed(2)}
              </span>
            </div>
            <input
              id="design-lineheight-slider"
              data-testid="design-lineheight-slider"
              type="range"
              min={LINE_HEIGHT_MIN}
              max={LINE_HEIGHT_MAX}
              step={0.05}
              value={lineHeightValue}
              onPointerDown={beginSliderDrag}
              onPointerUp={endSliderDrag}
              onKeyDown={beginSliderDrag}
              onKeyUp={endSliderDrag}
              onChange={(e) => setLineHeightValue(Number(e.target.value))}
              className="w-full accent-[#102844] cursor-pointer h-1.5 bg-[#E5E7EB] rounded-lg"
            />
          </div>
        </CollapsibleSection>

        {/* 3. Page Background */}
        <CollapsibleSection
          id="background"
          title="Page Background"
          badge="None + 16"
          defaultOpen={false}
        >
          {/* ATS-Safe Mode Switch */}
          <div className="p-2.5 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-between gap-2">
            <div>
              <div className="text-[12px] font-medium text-[#111827]">
                ATS-Safe Mode
              </div>
              <div className="text-[10.5px] text-[#6B7280]">
                Enforce plain white paper &amp; clean structure
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={atsSafeMode}
              data-testid="design-ats-safe-toggle"
              onClick={() => {
                onBeforeHistoryChange?.();
                setAtsSafeMode(!atsSafeMode);
              }}
              className={`w-9 h-5 rounded-full p-0.5 border-none cursor-pointer transition-colors shrink-0 ${
                atsSafeMode ? "bg-[#102844]" : "bg-[#D1D5DB]"
              }`}
            >
              <span
                className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                  atsSafeMode ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {hasAtsBgWarning && (
            <div
              data-testid="design-ats-bg-warning"
              className="p-2 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-2 text-[11px] text-[#92400E]"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
              <span>
                Background graphics may reduce OCR readability in older ATS portals. Use None for strict text extraction.
              </span>
            </div>
          )}

          {/* None + 16 Subtle SVG Pattern Cards */}
          <div className="grid grid-cols-3 gap-2">
            {backgroundOptions.map((bg) => {
              const selected = backgroundPattern === bg.id;
              return (
                <button
                  key={bg.id}
                  type="button"
                  data-testid={`design-bg-${bg.id}`}
                  onClick={() => {
                    onBeforeHistoryChange?.();
                    setBackgroundPattern(bg.id);
                  }}
                  className={`p-1.5 rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102844] ${
                    selected
                      ? "border-[#102844] bg-[#F8FAFC] ring-1 ring-[#102844]"
                      : "border-[#E5E7EB] bg-white hover:border-[#CBD5E1]"
                  }`}
                >
                  <div className="h-11 rounded overflow-hidden border border-[#E5E7EB] mb-1 bg-white">
                    <BackgroundThumbnail pattern={bg.id} primaryColor={activeHex} />
                  </div>
                  <div className="text-[10px] font-medium text-[#111827] truncate">
                    {bg.id === "plain" ? "None" : bg.name}
                  </div>
                </button>
              );
            })}
          </div>
        </CollapsibleSection>

        {/* 4. Signature & Branding */}
        <CollapsibleSection id="signature" title="Signature" defaultOpen={false}>
          {/* Signature Mode Tabs */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#374151]">
                Candidate signature
              </span>
              {signatureType !== "none" && signatureUrl && (
                <button
                  type="button"
                  data-testid="design-sig-delete"
                  onClick={handleDeleteSignature}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B91C1C] hover:underline bg-transparent border-none cursor-pointer p-0"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#F3F4F6]">
              {(
                [
                  { id: "draw", label: "Draw", icon: PenTool },
                  { id: "type", label: "Type", icon: Type },
                  { id: "upload", label: "Upload PNG", icon: Upload },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = sigTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-testid={`design-sig-tab-${tab.id}`}
                    onClick={() => setSigTab(tab.id)}
                    className={`h-7 rounded-md text-[11px] font-medium inline-flex items-center justify-center gap-1 border-none cursor-pointer transition-colors ${
                      active
                        ? "bg-white text-[#102844] shadow-2xs"
                        : "bg-transparent text-[#4B5563]"
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {sigTab === "draw" && (
              <div className="space-y-1.5">
                <canvas
                  ref={canvasRef}
                  width={290}
                  height={92}
                  data-testid="design-sig-canvas"
                  onPointerDown={startDraw}
                  onPointerMove={moveDraw}
                  onPointerUp={finishDraw}
                  onPointerLeave={finishDraw}
                  className="w-full h-[92px] rounded-lg border border-dashed border-[#CBD5E1] bg-[#FAFAFA] touch-none cursor-crosshair"
                />
                <div className="flex items-center justify-between text-[10.5px] text-[#6B7280]">
                  <span>Draw above to apply</span>
                  <button
                    type="button"
                    onClick={clearCanvas}
                    className="inline-flex items-center gap-1 text-[#374151] hover:text-[#102844] bg-transparent border-none cursor-pointer p-0"
                  >
                    <Eraser className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                </div>
              </div>
            )}

            {sigTab === "type" && (
              <div className="space-y-1.5">
                <input
                  data-testid="design-sig-type-input"
                  type="text"
                  value={typedSignature}
                  onChange={(e) => {
                    const val = e.target.value;
                    setTypedSignature(val);
                    if (val.trim()) {
                      setSignatureType("typed");
                      setSignatureUrl(val);
                    } else {
                      setSignatureType("none");
                      setSignatureUrl(undefined);
                    }
                  }}
                  placeholder="Type your full name"
                  className="w-full h-8 px-2.5 rounded-lg border border-[#D1D5DB] text-[12px] text-[#111827] focus:outline-none focus:border-[#102844]"
                />
              </div>
            )}

            {sigTab === "upload" && (
              <label className="w-full h-16 rounded-lg border border-dashed border-[#CBD5E1] bg-[#FAFAFA] hover:bg-[#F3F4F6] flex flex-col items-center justify-center gap-1 cursor-pointer text-[11px] text-[#4B5563]">
                <Upload className="w-4 h-4 text-[#102844]" />
                <span>Choose PNG signature image</span>
                <input
                  data-testid="design-sig-upload-input"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleUploadSignature}
                  className="hidden"
                />
              </label>
            )}

            {/* Resize + Position Controls */}
            {signatureType !== "none" && signatureUrl && (
              <div className="pt-2 space-y-2.5 border-t border-[#F3F4F6]">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#4B5563]">Signature width</span>
                    <span className="font-mono text-[#102844] font-semibold">
                      {signatureWidthPx}px
                    </span>
                  </div>
                  <input
                    data-testid="design-sig-size-slider"
                    type="range"
                    min={80}
                    max={260}
                    step={5}
                    value={signatureWidthPx}
                    onPointerDown={beginSliderDrag}
                    onPointerUp={endSliderDrag}
                    onChange={(e) => setSignatureWidthPx(Number(e.target.value))}
                    className="w-full accent-[#102844] cursor-pointer h-1.5 bg-[#E5E7EB] rounded-lg"
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#4B5563]">Position</span>
                  <div className="inline-flex rounded-md bg-[#F3F4F6] p-0.5">
                    {(
                      [
                        { pos: "left", icon: AlignLeft },
                        { pos: "center", icon: AlignCenter },
                        { pos: "right", icon: AlignRight },
                      ] as const
                    ).map((item) => {
                      const Icon = item.icon;
                      const active = signaturePosition === item.pos;
                      return (
                        <button
                          key={item.pos}
                          type="button"
                          data-testid={`design-sig-pos-${item.pos}`}
                          aria-label={`Align signature ${item.pos}`}
                          onClick={() => {
                            onBeforeHistoryChange?.();
                            setSignaturePosition(item.pos as SignaturePosition);
                          }}
                          className={`w-7 h-6 rounded inline-flex items-center justify-center border-none cursor-pointer ${
                            active
                              ? "bg-white text-[#102844] shadow-2xs"
                              : "bg-transparent text-[#6B7280]"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </CollapsibleSection>

        {/* 5. Hirevix Watermark (Placed at Bottom, Default Open, Default ON, Pro-only OFF, Premium Golden Logo) */}
        <CollapsibleSection id="watermark" title="Hirevix Watermark" badge="PRO" defaultOpen>
          <div className="p-3 rounded-xl border border-[#F59E0B]/40 bg-gradient-to-br from-[#FFFBEB] via-white to-[#FEF3C7]/45 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-[#FCD34D] via-[#F59E0B] to-[#B45309] shadow-sm ring-1 ring-[#D97706]/40 shrink-0">
                    <Crown className="w-3.5 h-3.5 text-white drop-shadow-sm" />
                  </span>
                  <span className="text-[12.5px] font-semibold text-[#111827]">
                    Show Watermark
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#F59E0B] text-white shadow-sm">
                    PRO
                  </span>
                </div>
                <p className="text-[10.5px] text-[#78350F] mt-1 mb-0">
                  {isPro
                    ? "Verified Pro — toggle Hirevix footer watermark on or off."
                    : "On by default. Upgrade to Pro to turn off watermark."}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={effectiveShowWatermark}
                data-testid="design-branding-toggle"
                onClick={() => {
                  if (!isPro) {
                    setIsUpgradeModalOpen(true);
                    return;
                  }
                  onBeforeHistoryChange?.();
                  setShowWatermark(!showWatermark);
                }}
                className={`w-11 h-6 rounded-full p-0.5 border-none cursor-pointer transition-colors shrink-0 inline-flex items-center ${
                  effectiveShowWatermark
                    ? "bg-gradient-to-r from-[#B45309] to-[#D97706]"
                    : "bg-[#D1D5DB]"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform inline-flex items-center justify-center ${
                    effectiveShowWatermark ? "translate-x-5" : "translate-x-0"
                  }`}
                >
                  {!isPro && <Lock className="w-3 h-3 text-[#B45309]" />}
                </span>
              </button>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-white/90 border border-[#FDE68A] flex items-center justify-between">
              <span className="text-[10px] font-medium text-[#92400E]">Preview</span>
              <HirevixStudioWatermarkWordmark />
            </div>
          </div>
        </CollapsibleSection>
      </div>

      {isUpgradeModalOpen && (
        <QRPaymentModal
          isOpen={isUpgradeModalOpen}
          onClose={() => setIsUpgradeModalOpen(false)}
          onSuccess={() => {
            setIsUpgradeModalOpen(false);
            refreshEntitlement();
          }}
        />
      )}
    </aside>
  );
}
