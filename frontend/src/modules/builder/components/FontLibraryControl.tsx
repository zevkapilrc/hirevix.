"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Search,
  Star,
  Check,
  Sparkles,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Type,
  X,
} from "lucide-react";
import {
  FONT_CATEGORIES,
  FONT_LIBRARY,
  FontCategoryId,
  FontMetadata,
  TYPOGRAPHY_PRESETS,
  getFontMeta,
  ensureFontLoaded,
} from "@/src/modules/templates/registry/font-library";
import {
  FontWeightNumber,
  TemplateFont,
  TypographyElementKey,
} from "@/src/modules/templates/types/template-types";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";

const WEIGHT_LABELS: Record<FontWeightNumber, string> = {
  300: "Light",
  400: "Regular",
  500: "Medium",
  600: "SemiBold",
  700: "Bold",
  800: "ExtraBold",
};

const ELEMENT_LABELS: { key: TypographyElementKey; label: string; sample: string }[] = [
  { key: "nameHeader", label: "Candidate Name", sample: "Elsa" },
  { key: "headline", label: "Headline / Role", sample: "Senior Product Engineer" },
  { key: "sectionHeading", label: "Section Headings", sample: "EXPERIENCE & IMPACT" },
  { key: "body", label: "Body Text & Bullets", sample: "Architected scalable AI APIs" },
  { key: "jobTitle", label: "Job Titles", sample: "Staff Software Engineer" },
  { key: "companyName", label: "Company Names", sample: "ScaleFlow Systems" },
  { key: "skills", label: "Skill Badges & Tags", sample: "TypeScript â€¢ Python" },
  { key: "contact", label: "Contact Details", sample: "alex@hirevix.ai" },
  { key: "dates", label: "Dates & Metadata", sample: "2022 â€“ Present" },
];

export function FontLibraryControl() {
  const {
    font,
    setFont,
    fontWeight,
    setFontWeight,
    typographyMode,
    setTypographyMode,
    typographyPresetId,
    applyTypographyPreset,
    elementTypography,
    updateElementTypography,
    favoriteFontIds,
    recentFontIds,
    toggleFavoriteFont,
  } = useTemplateEngineStore();

  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    FontCategoryId | "favorites" | "recent"
  >("all");
  const [activeElementKey, setActiveElementKey] =
    useState<TypographyElementKey>("nameHeader");
  const [showPresets, setShowPresets] = useState(false);

  const currentMeta = useMemo(() => getFontMeta(font), [font]);

  // Lazy-load fonts visible in the expanded picker (max 14 at a time to keep network snappy)
  const filteredFonts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FONT_LIBRARY.filter((f) => {
      if (activeCategory === "favorites" && !favoriteFontIds.includes(f.id)) return false;
      if (activeCategory === "recent" && !recentFontIds.includes(f.id)) return false;
      if (
        activeCategory !== "all" &&
        activeCategory !== "favorites" &&
        activeCategory !== "recent" &&
        f.category !== activeCategory
      ) {
        return false;
      }
      if (
        q &&
        !f.name.toLowerCase().includes(q) &&
        !f.categoryLabel.toLowerCase().includes(q) &&
        !f.styleGroup.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery, favoriteFontIds, recentFontIds]);

  useEffect(() => {
    if (!isPickerOpen) return;
    filteredFonts.slice(0, 14).forEach((meta) => {
      ensureFontLoaded(meta.id);
    });
  }, [isPickerOpen, filteredFonts]);

  const handleSelectFont = (meta: FontMetadata) => {
    ensureFontLoaded(meta.id);
    if (typographyMode === "advanced") {
      updateElementTypography(activeElementKey, { fontFamily: meta.id });
    } else {
      setFont(meta.id);
    }
  };

  const activeTargetFontId: TemplateFont =
    typographyMode === "advanced"
      ? elementTypography?.[activeElementKey]?.fontFamily || font
      : font;

  const activeTargetMeta = useMemo(
    () => getFontMeta(activeTargetFontId),
    [activeTargetFontId]
  );

  const activeTargetWeight: FontWeightNumber =
    typographyMode === "advanced"
      ? elementTypography?.[activeElementKey]?.fontWeight ?? fontWeight
      : fontWeight;

  const handleWeightChange = (w: FontWeightNumber) => {
    if (typographyMode === "advanced") {
      updateElementTypography(activeElementKey, { fontWeight: w });
    } else {
      setFontWeight(w);
    }
  };

  return (
    <div className="space-y-2.5" data-testid="font-library-control">
      {/* Mode Switcher: Global vs Advanced Per-Element */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#28252D]">
          Font Family ({FONT_LIBRARY.length})
        </span>
        <div className="inline-flex items-center rounded-lg bg-[#F5F2F8] p-0.5 border border-[#E6E1EC]">
          <button
            type="button"
            data-testid="typography-mode-global"
            onClick={() => setTypographyMode("global")}
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border-none cursor-pointer transition-all ${
              typographyMode === "global"
                ? "bg-[#5F4A8B] text-white shadow-2xs"
                : "bg-transparent text-[#575163] hover:text-[#28252D]"
            }`}
          >
            Global
          </button>
          <button
            type="button"
            data-testid="typography-mode-advanced"
            onClick={() => setTypographyMode("advanced")}
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border-none cursor-pointer transition-all inline-flex items-center gap-1 ${
              typographyMode === "advanced"
                ? "bg-[#5F4A8B] text-white shadow-2xs"
                : "bg-transparent text-[#575163] hover:text-[#28252D]"
            }`}
          >
            <SlidersHorizontal className="w-2.5 h-2.5" />
            <span>9 Elements</span>
          </button>
        </div>
      </div>

      {/* Advanced Element Target Selector */}
      {typographyMode === "advanced" && (
        <div className="p-2 rounded-xl bg-[#FAF8FC] border border-[#E6E1EC] space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#5F4A8B]">
              Editing Element
            </span>
            <button
              type="button"
              onClick={() => setTypographyMode("global")}
              className="text-[9.5px] font-semibold text-[#7E778B] hover:text-[#28252D] bg-transparent border-none cursor-pointer inline-flex items-center gap-0.5"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span>Unified Mode</span>
            </button>
          </div>
          <div
            data-lenis-prevent="true"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5"
          >
            {ELEMENT_LABELS.map((el) => {
              const active = activeElementKey === el.key;
              const customFont = elementTypography?.[el.key]?.fontFamily;
              return (
                <button
                  key={el.key}
                  type="button"
                  data-testid={`adv-typo-el-${el.key}`}
                  onClick={() => setActiveElementKey(el.key)}
                  className={`px-2 py-1 rounded-md text-[10px] font-semibold whitespace-nowrap border cursor-pointer transition-all shrink-0 ${
                    active
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                      : customFont
                      ? "bg-[#F2ECF9] text-[#49376F] border-[#5F4A8B]/30"
                      : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                  }`}
                >
                  {el.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected Font Trigger Button */}
      <button
        type="button"
        data-testid="font-picker-trigger"
        onClick={() => setIsPickerOpen((p) => !p)}
        className="w-full h-9 px-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] flex items-center justify-between gap-2 cursor-pointer transition-colors"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Type className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
          <span
            data-resume-paper="true"
            className="text-[12px] font-semibold text-[#28252D] truncate"
            style={{ fontFamily: activeTargetMeta.cssStack }}
          >
            {activeTargetMeta.name}
          </span>
          <span className="text-[9.5px] font-medium px-1.5 py-0.5 rounded bg-[#F5F2F8] text-[#575163] shrink-0">
            {activeTargetMeta.styleGroup}
          </span>
        </div>
        {isPickerOpen ? (
          <ChevronUp className="w-3.5 h-3.5 text-[#7E778B] shrink-0" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 text-[#7E778B] shrink-0" />
        )}
      </button>

      {/* Expandable Searchable Categorized Font Drawer */}
      {isPickerOpen && (
        <div
          data-testid="font-picker-panel"
          className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-md space-y-2"
        >
          {/* Search Input */}
          <div className="relative">
            <Search className="w-3 h-3 text-[#7E778B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 61 resume fonts..."
              data-testid="font-search-input"
              className="w-full h-7 pl-7 pr-7 text-[11px] font-medium text-[#28252D] bg-[#FAF8FC] border border-[#E6E1EC] rounded-lg focus:outline-none focus:bg-[#FFFFFF] focus:border-[#5F4A8B]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#7E778B] hover:text-[#28252D] bg-transparent border-none cursor-pointer p-0.5"
                aria-label="Clear font search"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Categories + Favorites + Recent */}
          <div
            data-lenis-prevent="true"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5"
          >
            <button
              type="button"
              onClick={() => setActiveCategory("favorites")}
              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold whitespace-nowrap border cursor-pointer shrink-0 inline-flex items-center gap-1 ${
                activeCategory === "favorites"
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                  : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]"
              }`}
            >
              <Star className="w-2.5 h-2.5" />
              <span>Saved ({favoriteFontIds.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory("recent")}
              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold whitespace-nowrap border cursor-pointer shrink-0 ${
                activeCategory === "recent"
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                  : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]"
              }`}
            >
              Recent
            </button>
            {FONT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                data-testid={`font-cat-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold whitespace-nowrap border cursor-pointer shrink-0 ${
                  activeCategory === cat.id
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                    : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:text-[#28252D]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Font List */}
          <div
            data-lenis-prevent="true"
            className="max-h-56 overflow-y-auto space-y-1 pr-0.5"
          >
            {filteredFonts.length === 0 ? (
              <div className="py-4 text-center text-[11px] text-[#7E778B]">
                No matching fonts found.
              </div>
            ) : (
              filteredFonts.map((meta) => {
                const isSelected = activeTargetFontId === meta.id;
                const isFav = favoriteFontIds.includes(meta.id);
                return (
                  <div
                    key={meta.id}
                    onMouseEnter={() => ensureFontLoaded(meta.id)}
                    className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border transition-colors ${
                      isSelected
                        ? "bg-[#F2ECF9] border-[#5F4A8B]"
                        : "bg-[#FFFFFF] border-transparent hover:bg-[#FAF8FC] hover:border-[#E6E1EC]"
                    }`}
                  >
                    <button
                      type="button"
                      data-testid={`font-option-${meta.id}`}
                      onClick={() => handleSelectFont(meta)}
                      className="flex-1 text-left bg-transparent border-none p-0 cursor-pointer min-w-0"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          data-resume-paper="true"
                          className="text-[12.5px] font-semibold text-[#28252D] truncate"
                          style={{ fontFamily: meta.cssStack }}
                        >
                          {meta.name}
                        </span>
                        {isSelected && (
                          <Check className="w-3 h-3 text-[#5F4A8B] shrink-0" />
                        )}
                      </div>
                      <div className="text-[9.5px] text-[#7E778B] truncate">
                        {meta.categoryLabel} Â· {meta.description}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleFavoriteFont(meta.id)}
                      aria-label={isFav ? `Unfavorite ${meta.name}` : `Favorite ${meta.name}`}
                      className="p-1 rounded bg-transparent border-none cursor-pointer text-[#7E778B] hover:text-amber-500 shrink-0"
                    >
                      <Star
                        className={`w-3 h-3 ${
                          isFav ? "fill-amber-400 text-amber-500" : ""
                        }`}
                      />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Supported Font Weights */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163]">
            Weight ({WEIGHT_LABELS[activeTargetWeight] || activeTargetWeight})
          </span>
          <span className="text-[9.5px] text-[#7E778B]">
            {activeTargetMeta.weights.length} supported
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {activeTargetMeta.weights.map((w) => {
            const active = activeTargetWeight === w;
            return (
              <button
                key={w}
                type="button"
                data-testid={`font-weight-${w}`}
                onClick={() => handleWeightChange(w)}
                className={`px-2 py-1 rounded-md text-[10px] font-semibold border cursor-pointer transition-all ${
                  active
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                    : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/50"
                }`}
              >
                {WEIGHT_LABELS[w]} ({w})
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsible 12 Curated Typography Presets */}
      <div className="pt-1 border-t border-[#E6E1EC]">
        <button
          type="button"
          data-testid="toggle-typography-presets"
          onClick={() => setShowPresets((p) => !p)}
          className="w-full py-1 flex items-center justify-between text-left bg-transparent border-none cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-[#28252D]">
            <Sparkles className="w-3 h-3 text-[#5F4A8B]" />
            <span>Curated Font Pairings ({TYPOGRAPHY_PRESETS.length})</span>
          </span>
          {showPresets ? (
            <ChevronUp className="w-3.5 h-3.5 text-[#7E778B]" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-[#7E778B]" />
          )}
        </button>

        {showPresets && (
          <div className="mt-1.5 grid grid-cols-1 gap-1.5 max-h-52 overflow-y-auto pr-0.5">
            {TYPOGRAPHY_PRESETS.map((preset) => {
              const isCurrent = typographyPresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  data-testid={`typography-preset-${preset.id}`}
                  onClick={() => {
                    ensureFontLoaded(preset.headingFont);
                    ensureFontLoaded(preset.bodyFont);
                    applyTypographyPreset(preset.id);
                  }}
                  className={`p-2 rounded-lg border text-left transition-all cursor-pointer ${
                    isCurrent
                      ? "bg-[#F2ECF9] border-[#5F4A8B]"
                      : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#5F4A8B]/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#28252D]">
                      {preset.name}
                    </span>
                    <span className="text-[9.5px] font-medium text-[#5F4A8B]">
                      {preset.headingFont} + {preset.bodyFont}
                    </span>
                  </div>
                  <div className="text-[9.5px] text-[#7E778B] mt-0.5">
                    {preset.description}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
