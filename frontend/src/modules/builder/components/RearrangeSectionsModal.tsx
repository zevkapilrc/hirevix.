"use client";

import React, { useState } from "react";
import {
  X,
  ArrowUp,
  ArrowDown,
  ArrowLeftRight,
  Eye,
  EyeOff,
  GripVertical,
  RotateCcw,
  Check,
  Layers,
  MousePointerClick,
} from "lucide-react";
import { CANONICAL_SECTION_METAS } from "./SectionNavRail";
import {
  useTemplateEngineStore,
  DEFAULT_LEFT_SECTIONS,
  DEFAULT_RIGHT_SECTIONS,
} from "@/src/modules/templates/store/useTemplateEngineStore";

interface RearrangeSectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sectionOrder: string[];
  onReorder: (newOrder: string[]) => void;
  hiddenSections: string[];
  onToggleVisibility: (sectionKey: string) => void;
  onEnableOnSheetRearrange?: () => void;
}

const FRIENDLY_NAMES: Record<string, string> = {
  summary: "Summary",
  experience: "Experience",
  projects: "Key Projects",
  publications: "Publications",
  volunteer: "Volunteer Experience",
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

export function RearrangeSectionsModal({
  isOpen,
  onClose,
  hiddenSections,
  onToggleVisibility,
  onReorder,
  onEnableOnSheetRearrange,
}: RearrangeSectionsModalProps) {
  const {
    leftSections,
    rightSections,
    moveSectionBetweenColumns,
    reorderSectionInColumn,
    resetSectionPlacement,
  } = useTemplateEngineStore();

  const [dragPayload, setDragPayload] = useState<{
    sectionKey: string;
    column: "left" | "right";
    index: number;
  } | null>(null);
  const [dragOverCol, setDragOverCol] = useState<"left" | "right" | null>(null);

  if (!isOpen) return null;

  const syncSectionOrder = (nextLeft: string[], nextRight: string[]) => {
    onReorder([
      "personalInfo",
      ...nextLeft.filter((k) => k !== "personalInfo"),
      ...nextRight.filter((k) => k !== "personalInfo"),
    ]);
  };

  const handleMoveInColumn = (col: "left" | "right", index: number, dir: "up" | "down") => {
    const list = col === "left" ? leftSections : rightSections;
    const to = dir === "up" ? index - 1 : index + 1;
    if (to < 0 || to >= list.length) return;
    reorderSectionInColumn(col, index, to);
    const nextList = [...list];
    const [m] = nextList.splice(index, 1);
    nextList.splice(to, 0, m);
    syncSectionOrder(
      col === "left" ? nextList : leftSections,
      col === "right" ? nextList : rightSections
    );
  };

  const handleMoveCrossColumn = (secKey: string, targetCol: "left" | "right", targetIndex?: number) => {
    moveSectionBetweenColumns(secKey, targetCol, targetIndex);
    const nextLeft =
      targetCol === "left"
        ? [...leftSections.filter((k) => k !== secKey)]
        : leftSections.filter((k) => k !== secKey);
    const nextRight =
      targetCol === "right"
        ? [...rightSections.filter((k) => k !== secKey)]
        : rightSections.filter((k) => k !== secKey);
    if (targetCol === "left") {
      if (typeof targetIndex === "number") nextLeft.splice(targetIndex, 0, secKey);
      else nextLeft.push(secKey);
    } else {
      if (typeof targetIndex === "number") nextRight.splice(targetIndex, 0, secKey);
      else nextRight.push(secKey);
    }
    syncSectionOrder(nextLeft, nextRight);
  };

  const handleReset = () => {
    resetSectionPlacement();
    syncSectionOrder([...DEFAULT_LEFT_SECTIONS], [...DEFAULT_RIGHT_SECTIONS]);
  };

  const getVisibilityKey = (secKey: string) =>
    secKey === "skills" ? "technicalSkills" : secKey;

  const renderColumnList = (col: "left" | "right", items: string[]) => {
    const title = col === "left" ? "Left Column (Main)" : "Right Column (Sidebar)";
    return (
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOverCol(col);
        }}
        onDragLeave={() => setDragOverCol(null)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOverCol(null);
          if (!dragPayload) return;
          if (dragPayload.column !== col) {
            handleMoveCrossColumn(dragPayload.sectionKey, col);
          }
          setDragPayload(null);
        }}
        className={`flex flex-col rounded-xl border p-3 transition-colors min-h-[260px] ${
          dragOverCol === col
            ? "border-[#2563EB] bg-[#EFF6FF]/60"
            : "border-[#E2E8F0] bg-[#F8FAFC]"
        }`}
      >
        <div className="flex items-center justify-between mb-2.5 px-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#334155]">
            {title}
          </span>
          <span className="text-[10px] font-semibold text-[#64748B] tabular-nums">
            {items.length} sections
          </span>
        </div>

        <div className="space-y-1.5 flex-1">
          {items.map((secKey, idx) => {
            const visKey = getVisibilityKey(secKey);
            const meta = CANONICAL_SECTION_METAS.find((m) => m.key === visKey || m.key === secKey);
            const label = FRIENDLY_NAMES[secKey] || meta?.label || secKey;
            const isHidden = hiddenSections.includes(visKey) || hiddenSections.includes(secKey);

            return (
              <div
                key={secKey}
                draggable
                onDragStart={() => setDragPayload({ sectionKey: secKey, column: col, index: idx })}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDragOverCol(null);
                  if (!dragPayload || dragPayload.sectionKey === secKey) return;
                  if (dragPayload.column === col) {
                    reorderSectionInColumn(col, dragPayload.index, idx);
                  } else {
                    handleMoveCrossColumn(dragPayload.sectionKey, col, idx);
                  }
                  setDragPayload(null);
                }}
                className={`p-2 rounded-lg border flex items-center justify-between gap-1.5 cursor-grab active:cursor-grabbing transition-all ${
                  isHidden
                    ? "bg-white/60 border-dashed border-[#CBD5E1] opacity-60"
                    : "bg-white border-[#E2E8F0] hover:border-[#93C5FD] shadow-2xs"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <GripVertical className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
                  <span className="text-xs font-semibold text-[#0F172A] truncate">
                    {label}
                  </span>
                </div>

                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleVisibility(visKey)}
                    className={`p-1 rounded border-none cursor-pointer transition-colors ${
                      isHidden
                        ? "bg-amber-50 text-amber-600"
                        : "bg-transparent text-[#64748B] hover:text-[#2563EB] hover:bg-[#EFF6FF]"
                    }`}
                    title={isHidden ? "Show section" : "Hide section"}
                  >
                    {isHidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  </button>

                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMoveInColumn(col, idx, "up")}
                    className="p-1 rounded bg-transparent hover:bg-[#F1F5F9] text-[#475569] disabled:opacity-30 border-none cursor-pointer"
                    title="Move up"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>

                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => handleMoveInColumn(col, idx, "down")}
                    className="p-1 rounded bg-transparent hover:bg-[#F1F5F9] text-[#475569] disabled:opacity-30 border-none cursor-pointer"
                    title="Move down"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleMoveCrossColumn(secKey, col === "left" ? "right" : "left")
                    }
                    className="p-1 rounded bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] border-none cursor-pointer"
                    title={col === "left" ? "Move to Right Column" : "Move to Left Column"}
                  >
                    <ArrowLeftRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rearrange-sections-title"
      className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-xs z-[70] flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#E2E8F0] flex flex-col max-h-[88vh] overflow-hidden select-none">
        {/* ── Header ── */}
        <div className="px-5 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shadow-xs">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 id="rearrange-sections-title" className="text-sm font-bold text-[#0F172A]">
                Rearrange A4 Layout &amp; Columns
              </h2>
              <p className="text-xs text-[#64748B]">
                Drag headings anywhere across Left or Right A4 columns without losing content
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0]/60 transition-colors border-none bg-transparent cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Top Actions Bar ── */}
        <div className="px-5 py-2.5 bg-white border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] text-[#475569]">
            <span className="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB] font-bold">
              Header Anchor
            </span>
            <span>Full Name &amp; Contact bar stays pinned at top of Page 1</span>
          </div>

          <div className="flex items-center gap-3">
            {onEnableOnSheetRearrange && (
              <button
                type="button"
                onClick={() => {
                  onEnableOnSheetRearrange();
                  onClose();
                }}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2563EB] hover:underline cursor-pointer border-none bg-transparent"
              >
                <MousePointerClick className="w-3.5 h-3.5" />
                <span>Drag Directly on A4 Sheet</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] hover:text-[#0F172A] cursor-pointer border-none bg-transparent"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Default</span>
            </button>
          </div>
        </div>

        {/* ── Two-Column A4 Visual Board ── */}
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white">
          {renderColumnList("left", leftSections)}
          {renderColumnList("right", rightSections)}
        </div>

        {/* ── Footer ── */}
        <div className="px-5 py-3.5 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
          <span className="text-[11px] text-[#64748B]">
            Changes apply immediately to your live A4 sheet &amp; PDF export
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-all cursor-pointer border-none shadow-xs"
          >
            <Check className="w-4 h-4" />
            <span>Done</span>
          </button>
        </div>
      </div>
    </div>
  );
}
