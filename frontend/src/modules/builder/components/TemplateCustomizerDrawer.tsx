"use client";

import React, { useState, useEffect, useRef } from "react";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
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
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import {
  buildPrefilledResumeData,
  getSampleCandidateForTemplate,
} from "@/src/modules/templates/utils/usePersonalizedResumeData";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";

function DrawerTemplateThumbnail({
  templateId,
  themeId,
  font,
  spacing,
  industryLabel,
}: {
  templateId: string;
  themeId: string;
  font: TemplateFont;
  spacing: TemplateSpacing;
  industryLabel: string;
}) {
  const resumeData = useTemplateEngineStore((s) => s.resumeData);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.24);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / 794);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-white">
      <div
        className="absolute top-0 left-0 origin-top-left pointer-events-none select-none"
        style={{
          width: "794px",
          minHeight: "1123px",
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        <ResumeTemplateRenderer
          data={getSampleCandidateForTemplate(templateId)}
          templateId={templateId}
          themeId={themeId}
          font={font}
          spacing={spacing}
          scale={1}
          isThumbnail={true}
          className="border-none shadow-none rounded-none"
        />
      </div>
    </div>
  );
}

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

import { BackgroundLibraryPicker } from "./BackgroundLibraryPicker";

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

  const [hexInput, setHexInput] = useState(customColor || "#5F4A8B");
  const [signatureText, setSignatureText] = useState(
    resumeData.personalInfo?.fullName || "Elsa"
  );
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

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
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-drawer-title"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 bg-[#0E0C22]/40  z-[70] flex justify-end animate-in fade-in duration-200 overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FFFFFF] w-full max-w-xl h-full shadow-2xl flex flex-col border-l border-[#E6E1EC] animate-in slide-in-from-right duration-250 select-none"
      >
        {/* â”€â”€ Drawer Header â”€â”€ */}
        <div className="p-4 sm:p-5 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] flex items-center justify-center text-white shadow-xs">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 id="customizer-drawer-title" className="text-sm font-bold text-[#28252D]">
                Design, Font & Template Studio
              </h2>
              <p className="text-xs text-[#575163]">
                Full layout formatting, typography & visual styling
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="template-drawer-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#E6E1EC]/60 transition-colors border-none bg-transparent cursor-pointer"
            aria-label="Close customizer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* â”€â”€ Tab Selector (Matching Reference Video 1) â”€â”€ */}
        <div className="px-4 py-2 bg-[#FFFFFF] border-b border-[#E6E1EC] flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("templates")}
            className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border whitespace-nowrap ${
              activeTab === "templates"
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-2xs"
                : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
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
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-2xs"
                : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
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
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-2xs"
                : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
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
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-2xs"
                : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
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
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-2xs"
                : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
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
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-2xs"
                : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Signature</span>
          </button>
        </div>

        {/* â”€â”€ Content Area â”€â”€ */}
        <div data-lenis-prevent="true" className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-6">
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
                        ? "bg-[#5F4A8B] text-white border-[#000000]"
                        : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-gray-400"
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
                          ? "bg-[#E8DFF0]/40 border-[#5F4A8B] ring-2 ring-[#5F4A8B]/20 shadow-sm"
                          : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#5F4A8B]/50 hover:shadow-xs"
                      }`}
                    >
                      <div>
                        {/* Visual Template Preview Thumbnail */}
                        <div className="w-full aspect-[794/1123] mb-2.5 rounded-lg overflow-hidden border border-[#E6E1EC] bg-[#FFFFFF] relative shadow-2xs group-hover:border-[#174C3C]/45 transition-colors">
                          <DrawerTemplateThumbnail
                            templateId={t.id}
                            themeId={t.defaultTheme || currentThemeId}
                            font={t.renderPreset?.defaultFont || currentFont}
                            spacing={t.renderPreset?.spacing || "compact"}
                            industryLabel={`${t.industry} ${t.categoryLabel}`}
                          />
                        </div>

                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-[#28252D] truncate">{t.name}</span>
                          {isSelected && (
                            <span className="px-1.5 py-0.5 rounded-md bg-[#5F4A8B] text-white text-[9px] font-bold shrink-0">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#575163] line-clamp-2 leading-relaxed">
                          {t.tagline || t.aiMatchReason}
                        </p>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-[#E6E1EC]/80 flex items-center justify-between text-[10px]">
                        <span className="font-semibold text-[#10B981]">{t.atsScore}% ATS</span>
                        <span className="text-[#575163] font-medium">{t.layoutType}</span>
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
                <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block mb-2">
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
                            ? "bg-[#E8DFF0]/40 border-[#5F4A8B] text-[#28252D] ring-1 ring-[#5F4A8B]/20 font-bold"
                            : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163] hover:border-[#5F4A8B]/40"
                        }`}
                      >
                        <div>
                          <span className="text-xs block" style={{ fontFamily: f.id }}>
                            {f.name}
                          </span>
                          <span className="text-[10px] text-[#28252D]/75">{f.category}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#5F4A8B]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Font Size Stepper (-A <---> +A) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#28252D]">
                    Font Size Scaling
                  </label>
                  <span className="text-xs font-semibold text-[#5F4A8B] capitalize">{fontSize}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {(["small", "medium", "standard", "large"] as FontSizeScale[]).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setFontSize(sz)}
                      className={`py-2 px-2.5 rounded-xl border text-xs font-bold capitalize transition-all cursor-pointer text-center ${
                        fontSize === sz
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                          : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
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
                  <label className="text-xs font-bold uppercase tracking-wider text-[#28252D]">
                    Line Height & Readability
                  </label>
                  <span className="text-xs font-semibold text-[#5F4A8B] capitalize">{lineHeight}</span>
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
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                          : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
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
              <div className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block">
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
                    className="w-10 h-10 rounded-xl cursor-pointer border border-[#E6E1EC] p-0.5 bg-[#FFFFFF]"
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
                    placeholder="#5F4A8B"
                    className="px-3 py-2 rounded-xl border border-[#E6E1EC] text-xs font-mono font-bold text-[#28252D] bg-[#FFFFFF] w-28 focus:outline-none focus:ring-1 focus:ring-[#5F4A8B]"
                  />
                  {customColor && (
                    <button
                      type="button"
                      onClick={() => {
                        setCustomColor(undefined);
                        setHexInput("#5F4A8B");
                      }}
                      className="text-xs font-bold text-[#5F4A8B] hover:underline cursor-pointer border-none bg-transparent"
                    >
                      Reset to Theme
                    </button>
                  )}
                </div>
              </div>

              {/* Curated Theme Palettes */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block mb-2">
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
                            ? "bg-[#E8DFF0]/30 border-[#5F4A8B] ring-2 ring-[#5F4A8B]/20"
                            : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#5F4A8B]/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            style={{ backgroundColor: th.primary }}
                            className="w-5 h-5 rounded-full border border-black/10 shadow-2xs shrink-0"
                          />
                          <span className="text-xs font-semibold text-[#28252D] capitalize">
                            {th.name || th.id.replace("-", " ")}
                          </span>
                        </div>

                        {isSelected && <Check className="w-4 h-4 text-[#5F4A8B]" />}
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
                <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block mb-2">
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
                            ? "bg-[#E8DFF0]/50 border-[#5F4A8B] ring-1 ring-[#5F4A8B]"
                            : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                        }`}
                      >
                        {/* Mini visual icon of column layout */}
                        <div className="w-12 h-14 bg-[#FFFFFF] border border-[#E6E1EC] rounded p-1 mb-2 flex gap-1">
                          {cl.id === "single" && <div className="w-full bg-[#5F4A8B]/40 rounded-xs" />}
                          {cl.id === "two-col-left" && (
                            <>
                              <div className="w-2/3 bg-[#5F4A8B]/40 rounded-xs" />
                              <div className="w-1/3 bg-[#5F4A8B]/20 rounded-xs" />
                            </>
                          )}
                          {cl.id === "two-col-balanced" && (
                            <>
                              <div className="w-1/2 bg-[#5F4A8B]/40 rounded-xs" />
                              <div className="w-1/2 bg-[#5F4A8B]/20 rounded-xs" />
                            </>
                          )}
                          {cl.id === "two-col-right" && (
                            <>
                              <div className="w-1/3 bg-[#5F4A8B]/20 rounded-xs" />
                              <div className="w-2/3 bg-[#5F4A8B]/40 rounded-xs" />
                            </>
                          )}
                        </div>

                        <span className="text-xs font-bold text-[#28252D]">{cl.label}</span>
                        <span className="text-[10px] text-[#575163] mt-0.5">{cl.split}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Page Margins */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#28252D]">
                    Page Margins
                  </label>
                  <span className="text-xs font-semibold text-[#5F4A8B] capitalize">{margins}</span>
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
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                          : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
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
                  <label className="text-xs font-bold uppercase tracking-wider text-[#28252D]">
                    Section Spacing
                  </label>
                  <span className="text-xs font-semibold text-[#5F4A8B] capitalize">{currentSpacing}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["compact", "normal", "relaxed"] as TemplateSpacing[]).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => onSelectSpacing(sp)}
                      className={`p-3 rounded-xl border text-center text-xs font-bold capitalize transition-all cursor-pointer ${
                        currentSpacing === sp
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                          : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                      }`}
                    >
                      {sp}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: BACKGROUNDS */}
          {activeTab === "backgrounds" && (
            <BackgroundLibraryPicker gridClassName="grid-cols-2 sm:grid-cols-4 gap-2.5" />
          )}

          {/* TAB 6: DIGITAL SIGNATURE */}
          {activeTab === "signature" && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-3">
                <h4 className="text-xs font-bold text-[#28252D]">Digital Signature Verification</h4>
                <p className="text-xs text-[#575163] leading-relaxed">
                  Add an executive digital signature to the conclusion of your resume for formal verification.
                </p>

                {/* Signature Text Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#28252D]">Signer Full Name</label>
                  <input
                    type="text"
                    value={signatureText}
                    onChange={(e) => setSignatureText(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E6E1EC] text-xs font-medium bg-[#FFFFFF] focus:outline-none focus:ring-1 focus:ring-[#5F4A8B]"
                  />
                </div>

                {/* Signature Preview */}
                <div className="p-4 rounded-xl border border-dashed border-[#5F4A8B]/40 bg-[#FFFFFF] text-center">
                  <span className="text-[10px] uppercase font-bold text-[#7E778B] block mb-1">
                    Cursive Signature Preview
                  </span>
                  <span
                    className="text-2xl text-[#28252D] italic font-serif"
                    style={{ fontFamily: "'Dancing Script', 'Caveat', cursive, serif" }}
                  >
                    {signatureText || "Elsa"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSignatureType("typed");
                      setSignatureUrl(signatureText);
                    }}
                    className="flex-1 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition-all cursor-pointer border-none shadow-2xs"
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
                      className="px-3 py-2 rounded-xl border border-[#F2D2D2]/50 text-[#B74747] text-xs font-bold hover:bg-[#FDF0F0] transition-all cursor-pointer bg-[#FFFFFF]"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* â”€â”€ Footer â”€â”€ */}
        <div className="p-4 border-t border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between text-xs shrink-0">
          <span className="text-[#575163] text-[11px]">All styling updates dynamically with zero data loss</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#5F4A8B] text-white font-bold hover:bg-[#49376F] transition-all cursor-pointer border-none shadow-xs"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
}
