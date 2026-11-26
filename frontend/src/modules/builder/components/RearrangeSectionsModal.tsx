"use client";

import React, { useState } from "react";
import { X, Lock, GripVertical, RotateCcw, ArrowUp, ArrowDown, ArrowLeftRight } from "lucide-react";
import {
  useTemplateEngineStore,
  DEFAULT_LEFT_SECTIONS,
  DEFAULT_RIGHT_SECTIONS,
} from "@/src/modules/templates/store/useTemplateEngineStore";
import { CANONICAL_SECTION_METAS } from "./SectionNavRail";

interface RearrangeSectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sectionOrder: string[];
  onReorder: (newOrder: string[]) => void;
  hiddenSections: string[];
  onToggleVisibility: (sectionKey: string) => void;
  onEnableOnSheetRearrange?: () => void;
}

const SECTION_NAMES: Record<string, string> = {
  summary: "Summary",
  experience: "Experience",
  projects: "Key Projects",
  publications: "Publications",
  volunteer: "Volunteering",
  customSections: "Custom Sections",
  achievements: "Key Achievements",
  skills: "Skills",
  education: "Education",
  training: "Training / Courses",
  certifications: "Certifications",
  languages: "Languages",
  awards: "Awards",
  references: "References",
};

const TALL_SECTIONS = new Set(["experience", "achievements"]);

export function RearrangeSectionsModal({
  isOpen,
  onClose,
  hiddenSections,
  onToggleVisibility,
  onReorder,
}: RearrangeSectionsModalProps) {
  const {
    leftSections,
    rightSections,
    columnLayout,
    moveSectionBetweenColumns,
    reorderSectionInColumn,
    resetSectionPlacement,
  } = useTemplateEngineStore();

  const [selectedKey, setSelectedKey] = useState<string>("experience");
  const [dragState, setDragState] = useState<{
    sectionKey: string;
    column: "left" | "right";
    index: number;
  } | null>(null);
  const [dragOverKey, setDragOverKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const isSingle = columnLayout === "single";
  const isRightPrimary = columnLayout === "two-col-right";

  const getVisibilityKey = (secKey: string) =>
    secKey === "skills" ? "technicalSkills" : secKey;

  const syncSectionOrder = (nextLeft: string[], nextRight: string[]) => {
    onReorder([
      "personalInfo",
      ...nextLeft.filter((k) => k !== "personalInfo"),
      ...nextRight.filter((k) => k !== "personalInfo"),
    ]);
  };

  const handleDropOnCard = (
    targetCol: "left" | "right",
    targetIndex: number,
    targetKey: string
  ) => {
    setDragOverKey(null);
    if (!dragState || dragState.sectionKey === targetKey) return;
    if (dragState.column === targetCol) {
      reorderSectionInColumn(targetCol, dragState.index, targetIndex);
      const list = [...(targetCol === "left" ? leftSections : rightSections)];
      const [m] = list.splice(dragState.index, 1);
      list.splice(targetIndex, 0, m);
      syncSectionOrder(
        targetCol === "left" ? list : leftSections,
        targetCol === "right" ? list : rightSections
      );
    } else {
      moveSectionBetweenColumns(dragState.sectionKey, targetCol, targetIndex);
      const nextLeft = leftSections.filter((k) => k !== dragState.sectionKey);
      const nextRight = rightSections.filter((k) => k !== dragState.sectionKey);
      if (targetCol === "left") nextLeft.splice(targetIndex, 0, dragState.sectionKey);
      else nextRight.splice(targetIndex, 0, dragState.sectionKey);
      syncSectionOrder(nextLeft, nextRight);
    }
    setSelectedKey(dragState.sectionKey);
    setDragState(null);
  };

  const handleDropOnColumnEnd = (targetCol: "left" | "right") => {
    setDragOverKey(null);
    if (!dragState) return;
    moveSectionBetweenColumns(dragState.sectionKey, targetCol);
    const nextLeft = leftSections.filter((k) => k !== dragState.sectionKey);
    const nextRight = rightSections.filter((k) => k !== dragState.sectionKey);
    if (targetCol === "left") nextLeft.push(dragState.sectionKey);
    else nextRight.push(dragState.sectionKey);
    syncSectionOrder(nextLeft, nextRight);
    setSelectedKey(dragState.sectionKey);
    setDragState(null);
  };

  const handleQuickReorder = (col: "left" | "right", secKey: string, delta: -1 | 1) => {
    const list = col === "left" ? leftSections : rightSections;
    const fromIdx = list.indexOf(secKey);
    const toIdx = fromIdx + delta;
    if (fromIdx < 0 || toIdx < 0 || toIdx >= list.length) return;
    reorderSectionInColumn(col, fromIdx, toIdx);
    const next = [...list];
    const [m] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, m);
    syncSectionOrder(col === "left" ? next : leftSections, col === "right" ? next : rightSections);
  };

  const handleQuickSwapColumn = (secKey: string, currentCol: "left" | "right") => {
    const targetCol = currentCol === "left" ? "right" : "left";
    moveSectionBetweenColumns(secKey, targetCol);
    const nextLeft = leftSections.filter((k) => k !== secKey);
    const nextRight = rightSections.filter((k) => k !== secKey);
    if (targetCol === "left") nextLeft.push(secKey);
    else nextRight.push(secKey);
    syncSectionOrder(nextLeft, nextRight);
  };

  const handleReset = () => {
    resetSectionPlacement();
    syncSectionOrder([...DEFAULT_LEFT_SECTIONS], [...DEFAULT_RIGHT_SECTIONS]);
  };

  const visibleLeft = leftSections.filter(
    (k) => !hiddenSections.includes(k) && !hiddenSections.includes(getVisibilityKey(k))
  );
  const visibleRight = rightSections.filter(
    (k) => !hiddenSections.includes(k) && !hiddenSections.includes(getVisibilityKey(k))
  );

  const renderSectionCard = (secKey: string, col: "left" | "right", idx: number) => {
    const label = SECTION_NAMES[secKey] || secKey;
    const isActive = selectedKey === secKey;
    const isHovered = dragOverKey === secKey;
    const isTall = TALL_SECTIONS.has(secKey);
    const visKey = getVisibilityKey(secKey);
    const fullList = col === "left" ? leftSections : rightSections;
    const actualIdx = fullList.indexOf(secKey);

    return (
      <div
        key={secKey}
        draggable
        data-testid={`rearrange-box-${secKey}`}
        onClick={() => setSelectedKey(secKey)}
        onDragStart={(e) => {
          setDragState({ sectionKey: secKey, column: col, index: actualIdx >= 0 ? actualIdx : idx });
          setSelectedKey(secKey);
          e.dataTransfer.setData("text/plain", secKey);
          e.dataTransfer.effectAllowed = "move";
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOverKey(secKey);
        }}
        onDragLeave={() => setDragOverKey(null)}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleDropOnCard(col, actualIdx >= 0 ? actualIdx : idx, secKey);
        }}
        className={`relative rounded-[4px] px-3 flex flex-col items-center justify-center text-center cursor-grab active:cursor-grabbing transition-all select-none ${
          isTall ? "min-h-[76px]" : "min-h-[36px]"
        } ${
          isActive
            ? "bg-[#6941F5] text-white shadow-sm ring-2 ring-[#6941F5]/30"
            : "bg-[#EEF2FA] hover:bg-[#E2E8F0] text-[#0F172A]"
        } ${isHovered ? "ring-2 ring-[#2563EB] scale-[1.01]" : ""}`}
      >
        <GripVertical
          className={`w-3 h-3 absolute top-1.5 left-1.5 ${
            isActive ? "text-white/90" : "text-[#475569]"
          }`}
        />

        {isActive && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleVisibility(visKey);
            }}
            className="absolute top-1 right-1.5 p-0.5 text-white/90 hover:text-white bg-transparent border-none cursor-pointer leading-none"
            title={`Hide ${label}`}
            aria-label={`Hide ${label}`}
          >
            <X className="w-3 h-3 stroke-[2.5]" />
          </button>
        )}

        <span className="text-[11px] font-medium leading-snug px-3 break-words">
          {label}
        </span>

        {isActive && (
          <div className="flex items-center gap-1 mt-1">
            <button
              type="button"
              disabled={actualIdx <= 0}
              onClick={(e) => {
                e.stopPropagation();
                handleQuickReorder(col, secKey, -1);
              }}
              className="p-0.5 rounded bg-white/20 hover:bg-white/30 disabled:opacity-30 text-white border-none cursor-pointer"
              title="Move up"
            >
              <ArrowUp className="w-2.5 h-2.5" />
            </button>
            <button
              type="button"
              disabled={actualIdx >= fullList.length - 1}
              onClick={(e) => {
                e.stopPropagation();
                handleQuickReorder(col, secKey, 1);
              }}
              className="p-0.5 rounded bg-white/20 hover:bg-white/30 disabled:opacity-30 text-white border-none cursor-pointer"
              title="Move down"
            >
              <ArrowDown className="w-2.5 h-2.5" />
            </button>
            {!isSingle && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleQuickSwapColumn(secKey, col);
                }}
                className="p-0.5 rounded bg-white/20 hover:bg-white/30 text-white border-none cursor-pointer"
                title={col === "left" ? "Move to Right Column" : "Move to Left Column"}
              >
                <ArrowLeftRight className="w-2.5 h-2.5" />
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  const hiddenList = Array.from(new Set([...leftSections, ...rightSections])).filter(
    (k) => hiddenSections.includes(k) || hiddenSections.includes(getVisibilityKey(k))
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rearrange-sections-title"
      className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-xs z-[70] flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-[600px] rounded-xl shadow-2xl border border-[#E2E8F0] flex flex-col max-h-[90vh] overflow-hidden select-none relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors border-none bg-transparent cursor-pointer z-10"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pt-8 pb-3 px-6 text-center">
          <h2
            id="rearrange-sections-title"
            className="text-[20px] sm:text-[22px] font-semibold text-[#0F172A] tracking-tight"
          >
            Hold &amp; Drag the boxes to rearrange the sections
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-4 flex flex-col items-center">
          <div className="text-[11px] font-medium text-[#475569] mb-2">
            Page 1 of 1
          </div>

          <div className="w-full max-w-[340px] bg-white border border-[#E2E8F0] rounded-lg shadow-[0_2px_12px_rgba(15,23,42,0.06)] p-2.5 space-y-2">
            <div className="relative rounded-[4px] bg-[#D8DCE4] text-[#0F172A] py-2 px-3 flex items-center justify-center">
              <Lock className="w-3 h-3 text-[#475569] absolute left-2 top-1.5" />
              <span className="text-[11.5px] font-medium">Header</span>
            </div>

            {isSingle ? (
              <div className="space-y-1.5">
                {[...visibleLeft, ...visibleRight].map((secKey, idx) =>
                  renderSectionCard(secKey, visibleLeft.includes(secKey) ? "left" : "right", idx)
                )}
              </div>
            ) : (
              <div
                className="gap-2 items-start"
                style={{
                  display: "grid",
                  gridTemplateColumns: isRightPrimary ? "1fr 1.35fr" : "1.35fr 1fr",
                }}
              >
                <div
                  data-testid="rearrange-modal-left-col"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDropOnColumnEnd("left")}
                  style={{ order: isRightPrimary ? 2 : 1 }}
                  className="space-y-1.5 min-h-[100px]"
                >
                  {visibleLeft.map((secKey, idx) => renderSectionCard(secKey, "left", idx))}
                </div>

                <div
                  data-testid="rearrange-modal-right-col"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDropOnColumnEnd("right")}
                  style={{ order: isRightPrimary ? 1 : 2 }}
                  className="space-y-1.5 min-h-[100px]"
                >
                  {visibleRight.map((secKey, idx) => renderSectionCard(secKey, "right", idx))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {hiddenList.map((hk) => {
              const label =
                SECTION_NAMES[hk] ||
                CANONICAL_SECTION_METAS.find((m) => m.key === hk)?.label ||
                hk;
              return (
                <button
                  key={hk}
                  type="button"
                  onClick={() => onToggleVisibility(getVisibilityKey(hk))}
                  className="px-2 py-0.5 rounded-full bg-[#F5F3FF] text-[#6941F5] border border-[#DDD6FE] text-[10px] font-semibold cursor-pointer hover:bg-[#EDE9FE]"
                >
                  + Show {label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#64748B] hover:text-[#6941F5] bg-transparent border-none cursor-pointer px-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Layout</span>
            </button>
          </div>
        </div>

        <div className="pb-6 pt-2 px-6 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="px-7 py-2.5 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold shadow-sm transition-all cursor-pointer border-none"
          >
            Continue Editing
          </button>
        </div>
      </div>
    </div>
  );
}
