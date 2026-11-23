"use client";

import React, { useState } from "react";
import {
  X,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  GripVertical,
  RotateCcw,
  Check,
  Layers,
} from "lucide-react";
import { CANONICAL_SECTION_METAS } from "./SectionNavRail";

interface RearrangeSectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sectionOrder: string[];
  onReorder: (newOrder: string[]) => void;
  hiddenSections: string[];
  onToggleVisibility: (sectionKey: string) => void;
}

const DEFAULT_ATS_ORDER = [
  "personalInfo",
  "summary",
  "experience",
  "projects",
  "skills",
  "education",
  "certifications",
  "achievements",
  "languages",
  "volunteer",
  "publications",
  "customSections",
];

export function RearrangeSectionsModal({
  isOpen,
  onClose,
  sectionOrder,
  onReorder,
  hiddenSections,
  onToggleVisibility,
}: RearrangeSectionsModalProps) {
  if (!isOpen) return null;

  const moveSection = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sectionOrder.length) return;

    const newOrder = [...sectionOrder];
    const [moved] = newOrder.splice(index, 1);
    newOrder.splice(targetIndex, 0, moved);
    onReorder(newOrder);
  };

  const handleResetToATS = () => {
    onReorder([...DEFAULT_ATS_ORDER]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rearrange-sections-title"
      className="fixed inset-0 bg-[#0E0C22]/50 backdrop-blur-xs z-[70] flex items-center justify-center p-4 animate-in fade-in duration-200"
    >
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-[#E9E2FF] flex flex-col max-h-[85vh] overflow-hidden animate-in zoom-in-95 duration-200 select-none">
        {/* ── Header ── */}
        <div className="p-4 sm:p-5 border-b border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#6941F5] text-white flex items-center justify-center shadow-xs">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 id="rearrange-sections-title" className="text-sm font-bold text-[#17143F]">
                Rearrange Resume Sections
              </h2>
              <p className="text-xs text-[#51607A]">
                Customize visual flow without deleting any content
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#E9E2FF]/60 transition-colors border-none bg-transparent cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Quick Reset Action ── */}
        <div className="px-5 py-2.5 bg-[#FAF8FF]/50 border-b border-[#E9E2FF] flex items-center justify-between">
          <span className="text-[11px] text-[#51607A]">
            ATS standard: Contact → Summary → Experience → Skills → Education
          </span>
          <button
            type="button"
            onClick={handleResetToATS}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6941F5] hover:underline cursor-pointer border-none bg-transparent"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Default ATS Order</span>
          </button>
        </div>

        {/* ── Section Reorder List ── */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {sectionOrder.map((secKey, index) => {
            const meta = CANONICAL_SECTION_METAS.find((m) => m.key === secKey);
            const isHidden = hiddenSections.includes(secKey);
            const isFixedHeader = secKey === "personalInfo";

            return (
              <div
                key={secKey}
                className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                  isHidden
                    ? "bg-gray-50 border-dashed border-gray-300 opacity-60"
                    : "bg-white border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-2xs"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <GripVertical className="w-4 h-4 text-gray-400 shrink-0" />
                  <span className="w-5 text-center text-xs font-mono font-bold text-[#51607A]">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17143F] truncate">
                      {meta?.label || secKey}
                    </p>
                    {isFixedHeader && (
                      <span className="text-[10px] text-[#6941F5] font-semibold">
                        Header Anchor
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {/* Visibility Button */}
                  {!isFixedHeader && (
                    <button
                      type="button"
                      onClick={() => onToggleVisibility(secKey)}
                      className={`p-1.5 rounded-lg border-none cursor-pointer transition-colors ${
                        isHidden
                          ? "bg-gray-100 text-gray-500 hover:bg-gray-200"
                          : "bg-[#FAF8FF] text-[#6941F5] hover:bg-[#F0ECFF]"
                      }`}
                      title={isHidden ? "Show section" : "Hide section"}
                    >
                      {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  )}

                  {/* Move Up */}
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveSection(index, "up")}
                    className="p-1.5 rounded-lg bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#51607A] hover:text-[#17143F] disabled:opacity-30 disabled:pointer-events-none transition-colors border-none cursor-pointer"
                    title="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>

                  {/* Move Down */}
                  <button
                    type="button"
                    disabled={index === sectionOrder.length - 1}
                    onClick={() => moveSection(index, "down")}
                    className="p-1.5 rounded-lg bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#51607A] hover:text-[#17143F] disabled:opacity-30 disabled:pointer-events-none transition-colors border-none cursor-pointer"
                    title="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Footer ── */}
        <div className="p-4 border-t border-[#E9E2FF] bg-[#FAF8FF] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all cursor-pointer border-none shadow-xs"
          >
            <Check className="w-4 h-4" />
            <span>Apply Arrangement</span>
          </button>
        </div>
      </div>
    </div>
  );
}
