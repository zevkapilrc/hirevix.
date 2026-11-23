"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  LayoutTemplate,
  Type,
  Palette,
  Check,
  Sparkles,
  Sliders,
  Columns,
  Maximize2,
  Minimize2,
  PenTool,
  CheckCircle2,
  FileText,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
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
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { TemplatePreview } from "@/src/modules/templates/components/TemplatePreview";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";

export type CustomizerInitialTab = "templates" | "typography" | "colors" | "layout" | "backgrounds" | "signature";

interface TemplateCustomizerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: CustomizerInitialTab;
  currentTemplateId: string;
  onSelectTemplate: (templateId: string) => void;
  currentThemeId: string;
  onSelectTheme: (themeId: string) => void;
  currentFont: TemplateFont;
  onSelectFont: (font: TemplateFont) => void;
  currentSpacing: TemplateSpacing;
  onSelectSpacing: (spacing: TemplateSpacing) => void;
}

const BACKGROUND_PATTERNS: { id: BackgroundPatternId; label: string; desc: string }[] = [
  { id: "plain", label: "Classic Crisp", desc: "Pure white minimalist" },
  { id: "subtle-dots", label: "Dot Matrix", desc: "Subtle micro-grid dots" },
  { id: "grid", label: "Technical Grid", desc: "Engineered blueprint grid" },
  { id: "diagonal", label: "Diagonal Hatch", desc: "Subtle 45° dynamic lines" },
  { id: "geometric", label: "Geometric Poly", desc: "Modern architectural accents" },
  { id: "header-tint", label: "Header Tint", desc: "Subtle brand accent wash" },
  { id: "sidebar-tint", label: "Sidebar Soft", desc: "Divided visual contrast" },
  { id: "soft-gradient", label: "Soft Gradient", desc: "Gentle vertical wash" },
  { id: "clean-border", label: "Clean Border", desc: "Elegant 1px margin border" },
  { id: "architectural", label: "Architectural", desc: "Drafting grid aesthetic" },
  { id: "tech-matrix", label: "Tech Matrix", desc: "Digital pattern density" },
  { id: "executive-band", label: "Executive Band", desc: "Distinguished top banding" },
  { id: "linen", label: "Executive Linen", desc: "Textured paper feel" },
  { id: "blueprint", label: "CAD Blueprint", desc: "Precision grid lines" },
  { id: "corporate-waves", label: "Modern Waves", desc: "Smooth subtle curves" },
  { id: "minimal-accent", label: "Corner Accent", desc: "Discreet brand notch" },
];

export function TemplateCustomizerDrawer({
  isOpen,
  onClose,
  initialTab = "templates",
  currentTemplateId,
  onSelectTemplate,
  currentThemeId,
  onSelectTheme,
  currentFont,
  onSelectFont,
  currentSpacing,
  onSelectSpacing,
}: TemplateCustomizerDrawerProps) {
  const [activeTab, setActiveTab] = useState<CustomizerInitialTab>(initialTab);
  const [templateCategory, setTemplateCategory] = useState<string>("all");

  const {
    margins,
    setMargins,
    fontSize,
    setFontSize,
    lineHeight,
    setLineHeight,
    columnLayout,
    setColumnLayout,
    customColor,
    setCustomColor,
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

  const [hexInput, setHexInput] = useState(customColor || "#6941F5");
  const [signatureText, setSignatureText] = useState(
    resumeData.personalInfo?.fullName || "Alex Morgan"
  );

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const categories = [
    { id: "all", label: "All Templates" },
    { id: "ats", label: "ATS High-Score" },
    { id: "executive", label: "Executive & Senior" },
    { id: "modern", label: "Modern & Clean" },
    { id: "academic", label: "Academic & Tech" },
    { id: "creative", label: "Creative" },
  ];

  const filteredTemplates = RESUME_TEMPLATES_REGISTRY.filter((t) => {
    if (templateCategory === "all") return true;
    return (
      t.category === templateCategory ||
      (t.categories && t.categories.includes(templateCategory))
    );
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-drawer-title"
      className="fixed inset-0 bg-[#0E0C22]/40 backdrop-blur-xs z-[70] flex justify-end animate-in fade-in duration-200"
    >
      <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col border-l border-[#E9E2FF] animate-in slide-in-from-right duration-250 select-none">
        {/* ── Drawer Header ── */}
        <div className="p-4 sm:p-5 border-b border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#6941F5] flex items-center justify-center text-white shadow-xs">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 id="customizer-drawer-title" className="text-sm font-bold text-[#17143F]">
                Design, Font & Template Studio
              </h2>
              <p className="text-xs text-[#51607A]">
                Full layout formatting, typography & visual styling
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="template-drawer-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#E9E2FF]/60 transition-colors border-none bg-transparent cursor-pointer"
            aria-label="Close customizer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Tab Selector (Matching Reference Video 1) ── */}
        <div className="px-4 py-2 bg-white border-b border-[#E9E2FF] flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("templates")}
            className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border whitespace-nowrap ${
              activeTab === "templates"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            <LayoutTemplate className="w-3.5 h-3.5" />
            <span>Templates</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("typography")}
            className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border whitespace-nowrap ${
              activeTab === "typography"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            <span>Typography</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("colors")}
            className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border whitespace-nowrap ${
              activeTab === "colors"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Colors</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("layout")}
            className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border whitespace-nowrap ${
              activeTab === "layout"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Layout & Margins</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("backgrounds")}
            className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border whitespace-nowrap ${
              activeTab === "backgrounds"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Backgrounds</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("signature")}
            className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border whitespace-nowrap ${
              activeTab === "signature"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Signature</span>
          </button>
        </div>

        {/* ── Content Area ── */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* TAB 1: TEMPLATES */}
          {activeTab === "templates" && (
            <div className="space-y-4">
              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setTemplateCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                      templateCategory === cat.id
                        ? "bg-[#17143F] text-white border-[#17143F]"
                        : "bg-white text-[#51607A] border-[#E9E2FF] hover:border-gray-400"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Template Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {filteredTemplates.map((t) => {
                  const isSelected = currentTemplateId === t.id;
                  return (
                    <div
                      key={t.id}
                      onClick={() => onSelectTemplate(t.id)}
                      className={`group p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#F0ECFF]/40 border-[#6941F5] ring-2 ring-[#6941F5]/20 shadow-sm"
                          : "bg-white border-[#E9E2FF] hover:border-[#6941F5]/50 hover:shadow-xs"
                      }`}
                    >
                      <div>
                        {/* Visual Template Preview Thumbnail */}
                        <div className="w-full aspect-[1/1.3] mb-2.5 rounded-lg overflow-hidden border border-[#E9E2FF] bg-[#FAF8FF] relative shadow-2xs group-hover:border-[#6941F5]/40 transition-colors">
                          <TemplatePreview
                            id={t.id}
                            name={t.name}
                            category="resume"
                            defaultTheme={t.defaultTheme}
                            previewUrl={`/templates/previews/${t.id}.svg`}
                            forceImage={true}
                          />
                        </div>

                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-[#17143F] truncate">{t.name}</span>
                          {isSelected && (
                            <span className="px-1.5 py-0.5 rounded-md bg-[#6941F5] text-white text-[9px] font-bold shrink-0">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#51607A] line-clamp-2 leading-relaxed">
                          {t.tagline || t.aiMatchReason}
                        </p>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-[#E9E2FF]/80 flex items-center justify-between text-[10px]">
                        <span className="font-semibold text-[#10B981]">{t.atsScore}% ATS</span>
                        <span className="text-[#51607A] font-medium">{t.layoutType}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: TYPOGRAPHY */}
          {activeTab === "typography" && (
            <div className="space-y-6">
              {/* Font Family Selection */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block mb-2">
                  Font Family
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {TEMPLATE_FONTS.map((f) => {
                    const isSelected = currentFont === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => onSelectFont(f.id)}
                        className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#F0ECFF]/40 border-[#6941F5] text-[#17143F] ring-1 ring-[#6941F5]/20 font-bold"
                            : "bg-white border-[#E9E2FF] text-[#51607A] hover:border-[#6941F5]/40"
                        }`}
                      >
                        <div>
                          <span className="text-xs block" style={{ fontFamily: f.id }}>
                            {f.name}
                          </span>
                          <span className="text-[10px] text-[#51607A]/75">{f.category}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#6941F5]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Font Size Stepper (-A <---> +A) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#17143F]">
                    Font Size Scaling
                  </label>
                  <span className="text-xs font-semibold text-[#6941F5] capitalize">{fontSize}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {(["small", "medium", "standard", "large"] as FontSizeScale[]).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setFontSize(sz)}
                      className={`py-2 px-2.5 rounded-xl border text-xs font-bold capitalize transition-all cursor-pointer text-center ${
                        fontSize === sz
                          ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                          : "bg-white text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
                      }`}
                    >
                      {sz === "small"
                        ? "Compact (9pt)"
                        : sz === "medium"
                        ? "Regular (10pt)"
                        : sz === "standard"
                        ? "Standard (11pt)"
                        : "Large (12pt)"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Line Height Stepper */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#17143F]">
                    Line Height & Readability
                  </label>
                  <span className="text-xs font-semibold text-[#6941F5] capitalize">{lineHeight}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "condensed", label: "Condensed (1.25)", desc: "Maximum content density" },
                      { id: "normal", label: "Normal (1.45)", desc: "Optimal reading rhythm" },
                      { id: "spacious", label: "Spacious (1.7)", desc: "Airy editorial presentation" },
                    ] as const
                  ).map((lh) => (
                    <button
                      key={lh.id}
                      type="button"
                      onClick={() => setLineHeight(lh.id as LineHeightScale)}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        lineHeight === lh.id
                          ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                          : "bg-white text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
                      }`}
                    >
                      <p className="text-xs font-bold">{lh.label}</p>
                      <p className="text-[10px] opacity-75 mt-0.5">{lh.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: COLORS & CUSTOM PICKER */}
          {activeTab === "colors" && (
            <div className="space-y-6">
              {/* Custom Hex Color Picker */}
              <div className="p-4 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                  Custom Hex Accent Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={hexInput}
                    onChange={(e) => {
                      setHexInput(e.target.value);
                      setCustomColor(e.target.value);
                    }}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-[#E9E2FF] p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={hexInput}
                    onChange={(e) => {
                      setHexInput(e.target.value);
                      if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
                        setCustomColor(e.target.value);
                      }
                    }}
                    placeholder="#6941F5"
                    className="px-3 py-2 rounded-xl border border-[#E9E2FF] text-xs font-mono font-bold text-[#17143F] bg-white w-28 focus:outline-none focus:ring-1 focus:ring-[#6941F5]"
                  />
                  {customColor && (
                    <button
                      type="button"
                      onClick={() => {
                        setCustomColor(undefined);
                        setHexInput("#6941F5");
                      }}
                      className="text-xs font-bold text-[#6941F5] hover:underline cursor-pointer border-none bg-transparent"
                    >
                      Reset to Theme
                    </button>
                  )}
                </div>
              </div>

              {/* Curated Theme Palettes */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block mb-2">
                  15 Curated Professional Palettes
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {RESUME_BUILDER_THEMES.map((th) => {
                    const isSelected = currentThemeId === th.id && !customColor;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => {
                          setCustomColor(undefined);
                          onSelectTheme(th.id);
                        }}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#F0ECFF]/30 border-[#6941F5] ring-2 ring-[#6941F5]/20"
                            : "bg-white border-[#E9E2FF] hover:border-[#6941F5]/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            style={{ backgroundColor: th.primary }}
                            className="w-5 h-5 rounded-full border border-black/10 shadow-2xs shrink-0"
                          />
                          <span className="text-xs font-semibold text-[#17143F] capitalize">
                            {th.name || th.id.replace("-", " ")}
                          </span>
                        </div>

                        {isSelected && <Check className="w-4 h-4 text-[#6941F5]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: LAYOUT & MARGINS */}
          {activeTab === "layout" && (
            <div className="space-y-6">
              {/* 4-Column Layout Architecture */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block mb-2">
                  Column Architecture (4 Layout Variants)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(
                    [
                      { id: "single", label: "Single Column", split: "100%" },
                      { id: "two-col-left", label: "Left Heavy", split: "65% / 35%" },
                      { id: "two-col-balanced", label: "Balanced", split: "50% / 50%" },
                      { id: "two-col-right", label: "Right Heavy", split: "35% / 65%" },
                    ] as const
                  ).map((cl) => {
                    const isSelected = columnLayout === cl.id;
                    return (
                      <button
                        key={cl.id}
                        type="button"
                        onClick={() => setColumnLayout(cl.id as ColumnLayoutVariant)}
                        className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-between ${
                          isSelected
                            ? "bg-[#F0ECFF]/50 border-[#6941F5] ring-1 ring-[#6941F5]"
                            : "bg-white border-[#E9E2FF] hover:border-[#6941F5]/40"
                        }`}
                      >
                        {/* Mini visual icon of column layout */}
                        <div className="w-12 h-14 bg-white border border-[#E9E2FF] rounded p-1 mb-2 flex gap-1">
                          {cl.id === "single" && <div className="w-full bg-[#6941F5]/40 rounded-xs" />}
                          {cl.id === "two-col-left" && (
                            <>
                              <div className="w-2/3 bg-[#6941F5]/40 rounded-xs" />
                              <div className="w-1/3 bg-[#6941F5]/20 rounded-xs" />
                            </>
                          )}
                          {cl.id === "two-col-balanced" && (
                            <>
                              <div className="w-1/2 bg-[#6941F5]/40 rounded-xs" />
                              <div className="w-1/2 bg-[#6941F5]/20 rounded-xs" />
                            </>
                          )}
                          {cl.id === "two-col-right" && (
                            <>
                              <div className="w-1/3 bg-[#6941F5]/20 rounded-xs" />
                              <div className="w-2/3 bg-[#6941F5]/40 rounded-xs" />
                            </>
                          )}
                        </div>

                        <span className="text-xs font-bold text-[#17143F]">{cl.label}</span>
                        <span className="text-[10px] text-[#51607A] mt-0.5">{cl.split}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Page Margins */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#17143F]">
                    Page Margins
                  </label>
                  <span className="text-xs font-semibold text-[#6941F5] capitalize">{margins}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "narrow", label: "Narrow (0.5 in)", desc: "Max content on 1 page" },
                      { id: "balanced", label: "Balanced (0.75 in)", desc: "Standard recruiter format" },
                      { id: "wide", label: "Wide (1.0 in)", desc: "Executive presentation" },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMargins(m.id as PageMargins)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        margins === m.id
                          ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                          : "bg-white text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
                      }`}
                    >
                      <p className="text-xs font-bold">{m.label}</p>
                      <p className="text-[10px] opacity-75 mt-0.5">{m.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Section Spacing */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#17143F]">
                    Section Spacing
                  </label>
                  <span className="text-xs font-semibold text-[#6941F5] capitalize">{currentSpacing}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["compact", "normal", "relaxed"] as TemplateSpacing[]).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => onSelectSpacing(sp)}
                      className={`p-3 rounded-xl border text-center text-xs font-bold capitalize transition-all cursor-pointer ${
                        currentSpacing === sp
                          ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                          : "bg-white text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
                      }`}
                    >
                      {sp}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hirevix Watermark Branding Toggle */}
              <div className="p-4 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#17143F]">Hirevix Branding Watermark</h4>
                  <p className="text-[11px] text-[#51607A]">
                    Subtle "Created with Hirevix" footer stamp
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showWatermark}
                    onChange={(e) => setShowWatermark(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6941F5]" />
                </label>
              </div>
            </div>
          )}

          {/* TAB 5: BACKGROUNDS */}
          {activeTab === "backgrounds" && (
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                16 Texture & Pattern Backgrounds
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {BACKGROUND_PATTERNS.map((p) => {
                  const isSelected = backgroundPattern === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setBackgroundPattern(p.id)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#F0ECFF]/50 border-[#6941F5] ring-2 ring-[#6941F5]/20 shadow-xs"
                          : "bg-white border-[#E9E2FF] hover:border-[#6941F5]/40"
                      }`}
                    >
                      <div className="w-full h-12 rounded-lg bg-gray-50 border border-[#E9E2FF] mb-2 flex items-center justify-center overflow-hidden">
                        {p.id === "plain" && <span className="text-[10px] text-gray-400">Pure White</span>}
                        {p.id === "subtle-dots" && <span className="text-xs text-gray-400">••••</span>}
                        {p.id === "grid" && <span className="text-xs text-gray-400">⊞⊞</span>}
                        {p.id === "diagonal" && <span className="text-xs text-gray-400">///</span>}
                        {p.id === "header-tint" && <div className="w-full h-3 bg-[#6941F5]/20 mb-auto" />}
                        {p.id === "clean-border" && <div className="w-full h-full border border-gray-400 m-1 rounded-xs" />}
                        {p.id !== "plain" && p.id !== "subtle-dots" && p.id !== "grid" && p.id !== "diagonal" && p.id !== "header-tint" && p.id !== "clean-border" && (
                          <Sparkles className="w-4 h-4 text-[#6941F5]" />
                        )}
                      </div>
                      <span className="text-xs font-bold text-[#17143F]">{p.label}</span>
                      <span className="text-[10px] text-[#51607A] truncate mt-0.5">{p.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 6: DIGITAL SIGNATURE */}
          {activeTab === "signature" && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-3">
                <h4 className="text-xs font-bold text-[#17143F]">Digital Signature Verification</h4>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Add an executive digital signature to the conclusion of your resume for formal verification.
                </p>

                {/* Signature Text Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#17143F]">Signer Full Name</label>
                  <input
                    type="text"
                    value={signatureText}
                    onChange={(e) => setSignatureText(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E9E2FF] text-xs font-medium bg-white focus:outline-none focus:ring-1 focus:ring-[#6941F5]"
                  />
                </div>

                {/* Signature Preview */}
                <div className="p-4 rounded-xl border border-dashed border-[#6941F5]/40 bg-white text-center">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">
                    Cursive Signature Preview
                  </span>
                  <span
                    className="text-2xl text-[#17143F] italic font-serif"
                    style={{ fontFamily: "'Dancing Script', 'Caveat', cursive, serif" }}
                  >
                    {signatureText || "Alex Morgan"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSignatureType("typed");
                      setSignatureUrl(signatureText);
                    }}
                    className="flex-1 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9] transition-all cursor-pointer border-none shadow-2xs"
                  >
                    Apply Signature to Resume
                  </button>
                  {signatureType !== "none" && (
                    <button
                      type="button"
                      onClick={() => {
                        setSignatureType("none");
                        setSignatureUrl(undefined);
                      }}
                      className="px-3 py-2 rounded-xl border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50 transition-all cursor-pointer bg-white"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Footer ── */}
        <div className="p-4 border-t border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between text-xs shrink-0">
          <span className="text-[#51607A] text-[11px]">All styling updates dynamically with zero data loss</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#6941F5] text-white font-bold hover:bg-[#5427D9] transition-all cursor-pointer border-none shadow-xs"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
}
