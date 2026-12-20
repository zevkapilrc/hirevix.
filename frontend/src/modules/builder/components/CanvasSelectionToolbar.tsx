"use client";

import React from "react";
import {
  X,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Minus,
  Plus,
  Copy,
  Trash2,
  ArrowUp,
  ArrowDown,
  ArrowLeftRight,
  EyeOff,
  Sparkles,
  Paintbrush,
  Type,
  Sticker,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { FONT_LIBRARY } from "@/src/modules/templates/registry/font-library";
import {
  FontWeightNumber,
  TemplateFont,
  TypographyElementKey,
} from "@/src/modules/templates/types/template-types";
import { AIStudioMode } from "./AIStudioAssistantModal";

const QUICK_COLOR_SWATCHES = [
  "#171717",
  "#28252D",
  "#5F4A8B",
  "#174C3C",
  "#7A1C38",
  "#0284C7",
  "#0F172A",
  "#B45309",
];

const SECTION_TINT_SWATCHES = [
  { label: "Clear", color: "transparent" },
  { label: "Ivory", color: "#FAF8F3" },
  { label: "Lavender", color: "#F4F0FA" },
  { label: "Mint", color: "#F0FDF6" },
  { label: "Sky", color: "#F0F8FF" },
  { label: "Rose", color: "#FDF2F5" },
];

interface CanvasSelectionToolbarProps {
  onFocusSection?: (sectionKey: string) => void;
  onOpenAIAssistant?: (
    text: string,
    context: string,
    mode: AIStudioMode,
    onApply: (improved: string) => void
  ) => void;
  onToggleSectionVisibility?: (sectionKey: string) => void;
}

export function CanvasSelectionToolbar({
  onFocusSection,
  onOpenAIAssistant,
  onToggleSectionVisibility,
}: CanvasSelectionToolbarProps) {
  const {
    selectedCanvasItem,
    setSelectedCanvasItem,
    font,
    setFont,
    typographyMode,
    setTypographyMode,
    elementTypography,
    updateElementTypography,
    headerAlignment,
    setHeaderAlignment,
    fontSize,
    setFontSize,
    spacingLevel,
    setSpacingLevel,
    photoSizePx,
    setPhotoSizePx,
    customBackgroundConfig,
    setSectionBackground,
    leftSections,
    rightSections,
    columnLayout,
    reorderSectionInColumn,
    moveSectionBetweenColumns,
    customCanvasElements,
    addCanvasElement,
    updateCanvasElement,
    duplicateCanvasElement,
    deleteCanvasElement,
    resumeData,
  } = useTemplateEngineStore();

  if (!selectedCanvasItem) return null;

  const isPhoto = selectedCanvasItem.kind === "photo";
  const isCustomBlock = selectedCanvasItem.kind === "customBlock";
  const activeElementKey: TypographyElementKey =
    selectedCanvasItem.elementKey ||
    (selectedCanvasItem.sectionKey === "personalInfo" ? "nameHeader" : "body");

  const activeElemConfig = elementTypography?.[activeElementKey] || {};
  const activeElemFont = (activeElemConfig.fontFamily || font) as TemplateFont;
  const activeElemWeight = activeElemConfig.fontWeight || 400;
  const activeElemOffset = activeElemConfig.sizeOffsetPx || 0;
  const activeElemColor = activeElemConfig.color || "#171717";

  const activeSectionKey = selectedCanvasItem.sectionKey;
  const currentSectionBg =
    (activeSectionKey && customBackgroundConfig?.sectionBackgrounds?.[activeSectionKey]) ||
    "transparent";

  const activeBlock = isCustomBlock
    ? (customCanvasElements || []).find((c) => c.id === selectedCanvasItem.id)
    : undefined;

  const handleElementFontChange = (nextFont: TemplateFont) => {
    if (typographyMode !== "advanced") setTypographyMode("advanced");
    updateElementTypography(activeElementKey, { fontFamily: nextFont });
    if (activeElementKey === "body") {
      setFont(nextFont);
    }
  };

  const handleElementSizeDelta = (delta: number) => {
    if (typographyMode !== "advanced") setTypographyMode("advanced");
    const next = Math.max(-4, Math.min(8, activeElemOffset + delta));
    updateElementTypography(activeElementKey, { sizeOffsetPx: next });
  };

  const handleCycleWeight = () => {
    if (typographyMode !== "advanced") setTypographyMode("advanced");
    const nextW: FontWeightNumber =
      activeElemWeight >= 700 ? 400 : activeElemWeight >= 600 ? 700 : 600;
    updateElementTypography(activeElementKey, { fontWeight: nextW });
  };

  const handleElementColor = (color: string) => {
    if (typographyMode !== "advanced") setTypographyMode("advanced");
    updateElementTypography(activeElementKey, { color });
  };

  // Column placement helpers for selected sections
  const sectionColumn: "left" | "right" = activeSectionKey && rightSections.includes(activeSectionKey) ? "right" : "left";
  const columnList = sectionColumn === "right" ? rightSections : leftSections;
  const idxInCol = activeSectionKey ? columnList.indexOf(activeSectionKey) : -1;

  const handleAiPolishSection = () => {
    if (!onOpenAIAssistant) return;
    if (activeSectionKey === "summary") {
      onOpenAIAssistant(resumeData.summary || "", "Professional Summary", "executive_summary", () => {});
    } else {
      onOpenAIAssistant("", selectedCanvasItem.label, "star_bullet", () => {});
    }
  };

  return (
    <div
      data-testid="canvas-selection-toolbar"
      data-html2pdf-ignore="true"
      onClick={(e) => e.stopPropagation()}
      className="sticky top-2 z-30 mx-auto mb-3 max-w-[96%] bg-[#FFFFFF]/95 backdrop-blur-md border border-[#D8CBE8] rounded-2xl shadow-[0_12px_32px_-8px_rgba(40,37,45,0.22)] px-3 py-1.5 flex flex-wrap items-center gap-1.5 text-xs select-none print:hidden"
    >
      {/* Selected Target Pill */}
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#5F4A8B] text-[#FEF8D4] text-[11px] font-bold shrink-0">
        <Type className="w-3 h-3" />
        <span className="max-w-[130px] truncate">{selectedCanvasItem.label}</span>
      </div>

      {/* Photo Controls */}
      {isPhoto && (
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-xl bg-[#FAF8FC] border border-[#E6DFEE]">
          <span className="text-[10.5px] font-semibold text-[#575163]">Photo Size</span>
          <button
            type="button"
            onClick={() => setPhotoSizePx(photoSizePx - 8)}
            aria-label="Decrease photo size"
            className="w-6 h-6 rounded-md bg-white border border-[#E6DFEE] hover:border-[#5F4A8B] flex items-center justify-center cursor-pointer"
          >
            <Minus className="w-3 h-3 text-[#28252D]" />
          </button>
          <span className="text-[11px] font-mono font-bold text-[#28252D] w-9 text-center">
            {photoSizePx}px
          </span>
          <button
            type="button"
            onClick={() => setPhotoSizePx(photoSizePx + 8)}
            aria-label="Increase photo size"
            className="w-6 h-6 rounded-md bg-white border border-[#E6DFEE] hover:border-[#5F4A8B] flex items-center justify-center cursor-pointer"
          >
            <Plus className="w-3 h-3 text-[#28252D]" />
          </button>
        </div>
      )}

      {/* Custom Canvas Block Controls */}
      {isCustomBlock && activeBlock && (
        <>
          <input
            type="text"
            value={activeBlock.text}
            onChange={(e) => updateCanvasElement(activeBlock.id, { text: e.target.value })}
            aria-label="Edit callout badge text"
            className="px-2 py-1 rounded-lg border border-[#D8CFE2] bg-white text-[11px] text-[#28252D] w-40 focus:outline-none focus:border-[#5F4A8B]"
          />
          <button
            type="button"
            onClick={() => duplicateCanvasElement(activeBlock.id)}
            title="Duplicate element"
            className="p-1.5 rounded-lg hover:bg-[#F2ECF9] text-[#5F4A8B] cursor-pointer border-none bg-transparent"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => deleteCanvasElement(activeBlock.id)}
            title="Delete element (Del)"
            className="p-1.5 rounded-lg hover:bg-[#FEF2F2] text-[#B74747] cursor-pointer border-none bg-transparent"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </>
      )}

      {/* Text / Section Styling Controls */}
      {!isPhoto && !isCustomBlock && (
        <>
          {/* Font Picker */}
          <select
            aria-label="Selected element font"
            value={activeElemFont}
            onChange={(e) => handleElementFontChange(e.target.value as TemplateFont)}
            className="px-2 py-1 rounded-lg border border-[#E2DAE9] bg-[#FAF8FC] text-[11px] font-semibold text-[#28252D] max-w-[125px] focus:outline-none focus:border-[#5F4A8B] cursor-pointer"
          >
            {FONT_LIBRARY.slice(0, 32).map((f) => (
              <option key={f.id} value={f.id}>
                {f.id}
              </option>
            ))}
          </select>

          {/* Size -/+ */}
          <div className="inline-flex items-center rounded-lg border border-[#E2DAE9] bg-[#FAF8FC]">
            <button
              type="button"
              onClick={() => handleElementSizeDelta(-1)}
              title="Decrease text size"
              className="p-1 hover:bg-[#E8DFF0] rounded-l-lg cursor-pointer border-none bg-transparent text-[#28252D]"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="px-1.5 text-[10px] font-mono text-[#575163]">
              {activeElemOffset >= 0 ? `+${activeElemOffset}` : activeElemOffset}px
            </span>
            <button
              type="button"
              onClick={() => handleElementSizeDelta(1)}
              title="Increase text size"
              className="p-1 hover:bg-[#E8DFF0] rounded-r-lg cursor-pointer border-none bg-transparent text-[#28252D]"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Bold / Weight Toggle */}
          <button
            type="button"
            onClick={handleCycleWeight}
            title={`Weight: ${activeElemWeight} (click to cycle)`}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              activeElemWeight >= 600
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                : "bg-[#FAF8FC] text-[#28252D] border-[#E2DAE9] hover:border-[#5F4A8B]"
            }`}
          >
            <Bold className="w-3.5 h-3.5" />
          </button>

          {/* Header Alignment (Left · Center · Right) */}
          {(activeElementKey === "nameHeader" || activeElementKey === "headline") && (
            <div className="inline-flex items-center rounded-lg border border-[#E2DAE9] bg-[#FAF8FC]">
              <button
                type="button"
                data-testid="toolbar-align-left"
                onClick={() => setHeaderAlignment("left")}
                title="Align Header Left"
                className={`p-1 rounded-l-lg cursor-pointer border-none ${
                  headerAlignment === "left" ? "bg-[#174C3C] text-white" : "bg-transparent text-[#575163]"
                }`}
              >
                <AlignLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                data-testid="toolbar-align-center"
                onClick={() => setHeaderAlignment("center")}
                title="Align Header Center"
                className={`p-1 cursor-pointer border-none ${
                  headerAlignment === "center" ? "bg-[#174C3C] text-white" : "bg-transparent text-[#575163]"
                }`}
              >
                <AlignCenter className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                data-testid="toolbar-align-right"
                onClick={() => setHeaderAlignment("right")}
                title="Align Header Right"
                className={`p-1 rounded-r-lg cursor-pointer border-none ${
                  headerAlignment === "right" ? "bg-[#174C3C] text-white" : "bg-transparent text-[#575163]"
                }`}
              >
                <AlignRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Element Text Color Swatches */}
          <div className="hidden md:flex items-center gap-1 px-1.5 py-1 rounded-lg border border-[#E2DAE9] bg-[#FAF8FC]">
            {QUICK_COLOR_SWATCHES.slice(0, 5).map((sw) => (
              <button
                key={sw}
                type="button"
                onClick={() => handleElementColor(sw)}
                style={{ backgroundColor: sw }}
                title={`Color ${sw}`}
                className={`w-3.5 h-3.5 rounded-full cursor-pointer border ${
                  activeElemColor.toLowerCase() === sw.toLowerCase()
                    ? "ring-2 ring-[#5F4A8B] ring-offset-1 border-white"
                    : "border-black/15"
                }`}
              />
            ))}
          </div>

          {/* Section Background Tint */}
          {activeSectionKey && activeSectionKey !== "personalInfo" && (
            <div className="hidden lg:flex items-center gap-1 px-1.5 py-1 rounded-lg border border-[#E2DAE9] bg-[#FAF8FC]">
              <Paintbrush className="w-3 h-3 text-[#5F4A8B] mr-0.5" />
              {SECTION_TINT_SWATCHES.map((tint) => (
                <button
                  key={tint.label}
                  type="button"
                  onClick={() => setSectionBackground(activeSectionKey, tint.color)}
                  title={`Section background: ${tint.label}`}
                  style={{
                    backgroundColor: tint.color === "transparent" ? "#FFFFFF" : tint.color,
                  }}
                  className={`w-3.5 h-3.5 rounded-full cursor-pointer border ${
                    currentSectionBg === tint.color
                      ? "ring-2 ring-[#5F4A8B] ring-offset-1 border-[#5F4A8B]"
                      : "border-[#C9BFD6]"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Section Reorder / Visibility */}
          {activeSectionKey && idxInCol >= 0 && (
            <div className="inline-flex items-center gap-0.5 rounded-lg border border-[#E2DAE9] bg-[#FAF8FC] p-0.5">
              <button
                type="button"
                disabled={idxInCol <= 0}
                onClick={() => reorderSectionInColumn(sectionColumn, idxInCol, idxInCol - 1)}
                title="Move section up"
                className="p-1 rounded hover:bg-[#E8DFF0] disabled:opacity-30 cursor-pointer border-none bg-transparent text-[#28252D]"
              >
                <ArrowUp className="w-3 h-3" />
              </button>
              <button
                type="button"
                disabled={idxInCol >= columnList.length - 1}
                onClick={() => reorderSectionInColumn(sectionColumn, idxInCol, idxInCol + 1)}
                title="Move section down"
                className="p-1 rounded hover:bg-[#E8DFF0] disabled:opacity-30 cursor-pointer border-none bg-transparent text-[#28252D]"
              >
                <ArrowDown className="w-3 h-3" />
              </button>
              {columnLayout !== "single" && (
                <button
                  type="button"
                  onClick={() =>
                    moveSectionBetweenColumns(
                      activeSectionKey,
                      sectionColumn === "left" ? "right" : "left"
                    )
                  }
                  title="Swap column"
                  className="p-1 rounded hover:bg-[#E8DFF0] cursor-pointer border-none bg-transparent text-[#28252D]"
                >
                  <ArrowLeftRight className="w-3 h-3" />
                </button>
              )}
              {onToggleSectionVisibility && (
                <button
                  type="button"
                  onClick={() => onToggleSectionVisibility(activeSectionKey)}
                  title="Hide section from document"
                  className="p-1 rounded hover:bg-[#FEE2E2] text-[#B74747] cursor-pointer border-none bg-transparent"
                >
                  <EyeOff className="w-3 h-3" />
                </button>
              )}
            </div>
          )}

          {/* Global density nudge */}
          <button
            type="button"
            onClick={() => setFontSize(fontSize === "large" ? "standard" : fontSize === "standard" ? "medium" : "standard")}
            title="Cycle document scale"
            className="hidden xl:inline-flex px-2 py-1 rounded-lg border border-[#E2DAE9] bg-[#FAF8FC] text-[10px] font-bold text-[#575163] hover:text-[#28252D] cursor-pointer"
          >
            Scale: {fontSize}
          </button>

          {/* Spacing nudge */}
          <button
            type="button"
            onClick={() => setSpacingLevel(spacingLevel >= 5 ? 2 : spacingLevel + 1)}
            title="Cycle section spacing"
            className="hidden xl:inline-flex px-2 py-1 rounded-lg border border-[#E2DAE9] bg-[#FAF8FC] text-[10px] font-bold text-[#575163] hover:text-[#28252D] cursor-pointer"
          >
            Gap: {spacingLevel}
          </button>
        </>
      )}

      {/* Quick Actions: AI Polish, Add Decorative Callout Badge, Focus in Left Panel, Escape */}
      <div className="flex items-center gap-1 ml-auto pl-1 border-l border-[#E6DFEE]">
        <button
          type="button"
          onClick={() =>
            addCanvasElement({
              kind: "badge",
              text: "Immediate Availability • Portfolio Ready",
              accentColor: "#5F4A8B",
              bgColor: "#F4F0FA",
              fontSizePx: 11,
            })
          }
          title="Add decorative status callout badge to canvas (automatically excluded in ATS-Safe mode)"
          className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#E2DAE9] bg-[#FAF8FC] hover:bg-[#E8DFF0] text-[10.5px] font-semibold text-[#49376F] cursor-pointer"
        >
          <Sticker className="w-3 h-3" />
          <span>+ Badge</span>
        </button>

        {onOpenAIAssistant && (
          <button
            type="button"
            onClick={handleAiPolishSection}
            title="Open AI Polish for this section"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FEF8D4] border border-[#E5D89B] text-[#49376F] text-[10.5px] font-bold hover:bg-[#FDF0A6] cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-[#5F4A8B]" />
            <span>AI</span>
          </button>
        )}

        {activeSectionKey && onFocusSection && (
          <button
            type="button"
            onClick={() => onFocusSection(activeSectionKey)}
            title="Edit in Left Content Panel"
            className="px-2 py-1 rounded-lg bg-[#F2ECF9] text-[#5F4A8B] text-[10.5px] font-bold hover:bg-[#E8DFF0] cursor-pointer border-none"
          >
            Form
          </button>
        )}

        <button
          type="button"
          onClick={() => setSelectedCanvasItem(null)}
          title="Deselect (Esc)"
          aria-label="Deselect canvas element"
          className="p-1 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#EFEAF4] cursor-pointer border-none bg-transparent"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
