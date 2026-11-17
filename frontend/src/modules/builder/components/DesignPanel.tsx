"use client";

import React, { useState } from "react";
import {
  Palette,
  Type,
  LayoutGrid,
  Check,
  Sparkles,
  Sliders,
  ShieldCheck,
  Columns,
  Maximize2,
  Minimize2,
} from "lucide-react";
import {
  useTemplateEngineStore,
} from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  RESUME_TEMPLATES_REGISTRY,
} from "@/src/modules/templates/registry/template-registry";
import {
  RESUME_BUILDER_THEMES,
  TemplateFont,
  TemplateSpacing,
  TEMPLATE_FONTS,
} from "@/src/modules/templates/types/template-types";

const CATEGORIES = [
  { id: "all", label: "All Templates" },
  { id: "ats", label: "ATS High-Score" },
  { id: "modern", label: "Modern & Clean" },
  { id: "executive", label: "Executive & C-Suite" },
  { id: "two-column", label: "Two Column" },
  { id: "academic", label: "Academic & Tech" },
];

export function DesignPanel() {
  const {
    templateId,
    setTemplateId,
    themeId,
    setThemeId,
    font,
    setFont,
    spacing,
    setSpacing,
  } = useTemplateEngineStore();

  const [activeCategory, setActiveCategory] = useState("all");
  const [activeSubTab, setActiveSubTab] = useState<"templates" | "typography" | "colors" | "layout">("templates");

  const filteredTemplates = RESUME_TEMPLATES_REGISTRY.filter((t) => {
    if (activeCategory === "all") return true;
    if (t.categories && t.categories.includes(activeCategory)) return true;
    return t.category === activeCategory;
  });

  return (
    <div className="flex flex-col h-full bg-[#FFFFFF]">
      {/* Sub-tab Navigation */}
      <div className="flex items-center border-b border-[#E9E2FF] bg-[#FFFFFF] px-2 py-1.5 shrink-0 gap-1 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => setActiveSubTab("templates")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeSubTab === "templates"
              ? "bg-white text-[#6941F5] shadow-2xs border border-[#E9E2FF]"
              : "text-[#536174] hover:text-[#172B45] hover:bg-black/5"
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#6941F5]" />
          Templates
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab("typography")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeSubTab === "typography"
              ? "bg-white text-[#6941F5] shadow-2xs border border-[#E9E2FF]"
              : "text-[#536174] hover:text-[#172B45] hover:bg-black/5"
          }`}
        >
          <Type className="w-3.5 h-3.5 text-[#245FA8]" />
          Typography
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab("colors")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeSubTab === "colors"
              ? "bg-white text-[#6941F5] shadow-2xs border border-[#E9E2FF]"
              : "text-[#536174] hover:text-[#172B45] hover:bg-black/5"
          }`}
        >
          <Palette className="w-3.5 h-3.5 text-[#9A6700]" />
          Colors
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab("layout")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeSubTab === "layout"
              ? "bg-white text-[#6941F5] shadow-2xs border border-[#E9E2FF]"
              : "text-[#536174] hover:text-[#172B45] hover:bg-black/5"
          }`}
        >
          <Sliders className="w-3.5 h-3.5 text-[#18794E]" />
          Layout
        </button>
      </div>

      {/* Sub-tab Body */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
        {/* ────────── 1. TEMPLATES ────────── */}
        {activeSubTab === "templates" && (
          <div className="space-y-3">
            {/* Category pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-[#6941F5] text-white shadow-2xs"
                      : "bg-[#FFFFFF] text-[#536174] border border-[#E9E2FF] hover:border-[#6941F5]/30"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Template Grid - 2 columns */}
            <div className="grid grid-cols-2 gap-2.5">
              {filteredTemplates.map((tpl) => {
                const isSelected = templateId === tpl.id;
                return (
                  <div
                    key={tpl.id}
                    onClick={() => setTemplateId(tpl.id)}
                    className={`group relative rounded-xl border p-2 cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                      isSelected
                        ? "border-[#6941F5] bg-[#F0ECFF]/50 shadow-sm ring-1 ring-[#6941F5]"
                        : "border-[#E9E2FF] bg-white hover:border-[#6941F5]/30 hover:shadow-2xs"
                    }`}
                  >
                    {/* Simulated A4 Mini-Thumbnail Preview */}
                    <div className="w-full aspect-1/1.3 rounded-lg bg-[#FFFFFF] border border-[#E9E2FF] p-2 flex flex-col justify-between overflow-hidden relative shadow-2xs mb-2 group-hover:border-[#6941F5]/30">
                      {/* Top Header skeleton */}
                      <div className="space-y-1">
                        <div
                          className="h-1.5 rounded w-2/3"
                          style={{
                            backgroundColor: isSelected ? "#6941F5" : "#172B45",
                          }}
                        />
                        <div className="h-1 bg-[#E9E2FF] rounded w-1/2" />
                      </div>

                      {/* Middle layout visual representation */}
                      {tpl.categories?.includes("two-column") ? (
                        <div className="grid grid-cols-5 gap-1 my-1 flex-1">
                          <div className="col-span-3 space-y-1">
                            <div className="h-1 bg-[#E9E2FF] rounded w-3/4" />
                            <div className="h-1 bg-[#FAF8FF] rounded w-full" />
                            <div className="h-1 bg-[#FAF8FF] rounded w-5/6" />
                            <div className="h-1 bg-[#E9E2FF] rounded w-2/3 mt-1.5" />
                            <div className="h-1 bg-[#FAF8FF] rounded w-full" />
                          </div>
                          <div className="col-span-2 bg-[#F0ECFF]/60 rounded p-1 space-y-1">
                            <div className="h-1 bg-[#6941F5]/50 rounded w-full" />
                            <div className="h-1 bg-[#6941F5]/25 rounded w-4/5" />
                            <div className="h-1 bg-[#6941F5]/25 rounded w-full" />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-1 my-1 flex-1">
                          <div className="h-1 bg-[#E9E2FF] rounded w-3/3" />
                          <div className="h-0.5 bg-[#FAF8FF] rounded w-full" />
                          <div className="h-0.5 bg-[#FAF8FF] rounded w-11/12" />
                          <div className="h-1 bg-[#E9E2FF] rounded w-2/5 mt-1.5" />
                          <div className="h-0.5 bg-[#FAF8FF] rounded w-full" />
                          <div className="h-0.5 bg-[#FAF8FF] rounded w-4/5" />
                        </div>
                      )}

                      {/* Bottom mini skeleton */}
                      <div className="flex gap-1 pt-1 border-t border-[#E9E2FF]">
                        <div className="h-1 bg-[#E9E2FF] rounded w-1/3" />
                        <div className="h-1 bg-[#E9E2FF] rounded w-1/3" />
                      </div>

                      {/* Selected Badge */}
                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 bg-[#6941F5] text-white p-0.5 rounded-full shadow-sm">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </div>

                    {/* Template Info */}
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-[#172B45] truncate">
                          {tpl.name}
                        </span>
                        {tpl.atsScore >= 98 && (
                          <span className="inline-flex items-center gap-0.5 px-1 py-0.2 rounded text-[9px] font-bold bg-[#F0FDF4] text-[#18794E] shrink-0">
                            <ShieldCheck className="w-2.5 h-2.5" />
                            ATS
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-[#536174] truncate mt-0.5">
                        {tpl.layoutType}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ────────── 2. TYPOGRAPHY ────────── */}
        {activeSubTab === "typography" && (
          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-[#536174] uppercase tracking-wider mb-2">
                Font Family
              </label>
              <div className="space-y-1.5">
                {TEMPLATE_FONTS.map((f) => {
                  const isSelected = font === f.id;
                  return (
                    <div
                      key={f.id}
                      onClick={() => setFont(f.id)}
                      className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? "border-[#6941F5] bg-[#F0ECFF]/50 font-semibold ring-1 ring-[#6941F5]"
                          : "border-[#E9E2FF] bg-white hover:border-[#6941F5]/30"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="text-xs text-[#172B45]"
                          style={{ fontFamily: f.id }}
                        >
                          {f.name}
                        </span>
                        <span className="text-[10px] text-[#536174] px-1.5 py-0.5 bg-[#FFFFFF] rounded border border-[#E9E2FF]">
                          {f.category}
                        </span>
                      </div>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#6941F5]" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ────────── 3. COLORS ────────── */}
        {activeSubTab === "colors" && (
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[11px] font-bold text-[#536174] uppercase tracking-wider">
                  Brand & Accent Colors
                </label>
                <span className="text-[11px] text-[#536174]">
                  15 curated palettes
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {RESUME_BUILDER_THEMES.map((thm) => {
                  const isSelected = themeId === thm.id;
                  return (
                    <button
                      key={thm.id}
                      type="button"
                      onClick={() => setThemeId(thm.id)}
                      className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#6941F5] bg-[#F0ECFF]/50 ring-1 ring-[#6941F5]"
                          : "border-[#E9E2FF] bg-white hover:border-[#6941F5]/30"
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-black/10 shrink-0 shadow-2xs"
                        style={{ backgroundColor: thm.primary }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#172B45] truncate">
                          {thm.name}
                        </p>
                      </div>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#6941F5] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E9E2FF] text-[11px] text-[#536174] space-y-1">
              <p className="font-semibold text-[#172B45] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#6941F5]" />
                Professional Contrast Standard
              </p>
              <p>
                Accent colors are applied with restraint to titles, lines, and metrics to retain maximum ATS machine readability and clean printing.
              </p>
            </div>
          </div>
        )}

        {/* ────────── 4. LAYOUT & SPACING ────────── */}
        {activeSubTab === "layout" && (
          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-[#536174] uppercase tracking-wider mb-2">
                Document Spacing
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "compact", label: "Compact", desc: "Best for 1-page fit" },
                    { id: "normal", label: "Normal", desc: "Balanced standard" },
                    { id: "comfortable", label: "Relaxed", desc: "Generous margins" },
                  ] as const
                ).map((sp) => {
                  const isSelected = spacing === sp.id;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => setSpacing(sp.id as TemplateSpacing)}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#6941F5] bg-[#F0ECFF]/50 ring-1 ring-[#6941F5]"
                          : "border-[#E9E2FF] bg-white hover:border-[#6941F5]/30"
                      }`}
                    >
                      <p className="text-xs font-bold text-[#172B45]">{sp.label}</p>
                      <p className="text-[10px] text-[#536174] mt-0.5">{sp.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#536174] uppercase tracking-wider mb-2">
                Page Margins & Density
              </label>
              <div className="p-3 rounded-xl border border-[#E9E2FF] bg-white space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#536174]">Standard A4 Margins</span>
                  <span className="font-semibold text-[#172B45]">18mm - 22mm</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#536174]">Column Architecture</span>
                  <span className="font-semibold text-[#172B45]">
                    {templateId.includes("column") || templateId === "elegant"
                      ? "Two Columns (65/35)"
                      : "Single Column Full-Width"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
