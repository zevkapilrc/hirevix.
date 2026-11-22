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
  CheckCircle2
} from "lucide-react";
import {
  TemplateFont,
  TemplateSpacing,
  TEMPLATE_FONTS,
  RESUME_BUILDER_THEMES,
} from "@/src/modules/templates/types/template-types";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { TemplatePreview } from "@/src/modules/templates/components/TemplatePreview";

interface TemplateCustomizerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentTemplateId: string;
  onSelectTemplate: (templateId: string) => void;
  currentThemeId: string;
  onSelectTheme: (themeId: string) => void;
  currentFont: TemplateFont;
  onSelectFont: (font: TemplateFont) => void;
  currentSpacing: TemplateSpacing;
  onSelectSpacing: (spacing: TemplateSpacing) => void;
}

type TabType = "templates" | "typography" | "colors";

export function TemplateCustomizerDrawer({
  isOpen,
  onClose,
  currentTemplateId,
  onSelectTemplate,
  currentThemeId,
  onSelectTheme,
  currentFont,
  onSelectFont,
  currentSpacing,
  onSelectSpacing,
}: TemplateCustomizerDrawerProps) {
  const [activeTab, setActiveTab] = useState<TabType>("templates");
  const [templateCategory, setTemplateCategory] = useState<string>("all");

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
    { id: "ats", label: "ATS-Friendly" },
    { id: "executive", label: "Executive" },
    { id: "modern", label: "Modern" },
    { id: "academic", label: "Academic" },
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
      className="fixed inset-0 bg-[#0E0C22]/40 backdrop-blur-xs z-50 flex justify-end animate-in fade-in duration-200"
    >
      <div className="bg-white w-full max-w-lg h-full shadow-2xl flex flex-col border-l border-[#E9E2FF] animate-in slide-in-from-right duration-250 select-none">
        {/* ── Drawer Header ── */}
        <div className="p-5 border-b border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#6941F5] flex items-center justify-center text-white shadow-xs">
              <LayoutTemplate className="w-5 h-5" />
            </div>
            <div>
              <h2 id="customizer-drawer-title" className="text-sm font-bold text-[#17143F]">
                Template & Design Studio
              </h2>
              <p className="text-xs text-[#51607A]">
                Switch layouts and typography with zero data loss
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

        {/* ── Tab Selector ── */}
        <div className="px-5 py-2.5 bg-white border-b border-[#E9E2FF] flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("templates")}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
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
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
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
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
              activeTab === "colors"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Palettes</span>
          </button>
        </div>

        {/* ── Content Area ── */}
        <div className="flex-1 overflow-y-auto p-5">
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

          {/* TAB 2: TYPOGRAPHY & SPACING */}
          {activeTab === "typography" && (
            <div className="space-y-6">
              {/* Spacing Density */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block mb-2">
                  Document Spacing Density
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["compact", "normal", "relaxed"] as TemplateSpacing[]).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => onSelectSpacing(sp)}
                      className={`py-2 px-3 rounded-xl border text-xs font-bold capitalize transition-all cursor-pointer ${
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

              {/* Font Family Selection */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block mb-2">
                  Font Family
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {TEMPLATE_FONTS.map((f) => {
                    const isSelected = currentFont === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => onSelectFont(f.id)}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#F0ECFF]/40 border-[#6941F5] text-[#17143F] ring-1 ring-[#6941F5]/20 font-bold"
                            : "bg-white border-[#E9E2FF] text-[#51607A] hover:border-[#6941F5]/40"
                        }`}
                      >
                        <div>
                          <span className="text-xs block">{f.name}</span>
                          <span className="text-[10px] text-[#51607A]/75">{f.category}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#6941F5]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PALETTES */}
          {activeTab === "colors" && (
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                Accent & Heading Color Schemes
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {RESUME_BUILDER_THEMES.map((th) => {
                  const isSelected = currentThemeId === th.id;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => onSelectTheme(th.id)}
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
          )}
        </div>

        {/* ── Footer ── */}
        <div className="p-4 border-t border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between text-xs">
          <span className="text-[#51607A] text-[11px]">All content automatically reformatted</span>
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
