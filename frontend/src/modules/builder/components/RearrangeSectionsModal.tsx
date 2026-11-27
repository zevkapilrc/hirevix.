"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  X,
  Lock,
  GripVertical,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  ArrowLeftRight,
  Columns2,
  RectangleVertical,
  Scale,
  MousePointerClick,
  Plus,
  EyeOff,
} from "lucide-react";
import {
  useTemplateEngineStore,
  DEFAULT_LEFT_SECTIONS,
  DEFAULT_RIGHT_SECTIONS,
} from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  hasSummary,
  hasExperience,
  hasProjects,
  hasPublications,
  hasVolunteer,
  hasCustomSections,
  hasAchievements,
  hasSkills,
  hasEducation,
  hasTraining,
  hasCertifications,
  hasLanguages,
} from "@/src/modules/templates/engine/templates/TemplateHelpers";
import {
  shouldPaginateResume,
  paginateResumeData,
} from "@/src/modules/templates/utils/resumePaginator";
import {
  ColumnLayoutVariant,
  ResumeData,
} from "@/src/modules/templates/types/template-types";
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

function getVisibilityKey(secKey: string) {
  return secKey === "skills" ? "technicalSkills" : secKey;
}

function getSectionStats(secKey: string, data: ResumeData): { hasData: boolean; countLabel?: string; weight: number } {
  switch (secKey) {
    case "summary":
      return {
        hasData: hasSummary(data.summary),
        countLabel: data.summary?.trim() ? `${data.summary.trim().split(/\s+/).length}w` : undefined,
        weight: 2,
      };
    case "experience": {
      const n = data.experience?.length || 0;
      return {
        hasData: hasExperience(data.experience),
        countLabel: n ? `${n} ${n === 1 ? "role" : "roles"}` : undefined,
        weight: Math.min(6, Math.max(3, n * 2)),
      };
    }
    case "projects": {
      const n = data.projects?.length || 0;
      return {
        hasData: hasProjects(data.projects),
        countLabel: n ? `${n}` : undefined,
        weight: Math.min(4, Math.max(2, n)),
      };
    }
    case "education": {
      const n = data.education?.length || 0;
      return {
        hasData: hasEducation(data.education),
        countLabel: n ? `${n}` : undefined,
        weight: Math.min(3, Math.max(1, n)),
      };
    }
    case "skills": {
      const total =
        (data.skills?.technical?.length || 0) +
        (data.skills?.frameworks?.length || 0) +
        (data.skills?.tools?.length || 0) +
        (data.skills?.soft?.length || 0);
      return {
        hasData: hasSkills(data.skills),
        countLabel: total ? `${total}` : undefined,
        weight: total > 8 ? 3 : 2,
      };
    }
    case "achievements": {
      const n = data.achievements?.length || 0;
      return {
        hasData: hasAchievements(data.achievements),
        countLabel: n ? `${n}` : undefined,
        weight: Math.min(4, Math.max(2, n)),
      };
    }
    case "certifications": {
      const n = data.certifications?.length || 0;
      return {
        hasData: hasCertifications(data.certifications),
        countLabel: n ? `${n}` : undefined,
        weight: Math.min(3, Math.max(1, n)),
      };
    }
    case "training": {
      const n = data.training?.length || 0;
      return {
        hasData: hasTraining(data.training),
        countLabel: n ? `${n}` : undefined,
        weight: Math.min(3, Math.max(1, n)),
      };
    }
    case "languages": {
      const n = data.languages?.length || 0;
      return {
        hasData: hasLanguages(data.languages),
        countLabel: n ? `${n}` : undefined,
        weight: 1,
      };
    }
    case "publications": {
      const n = data.publications?.length || 0;
      return {
        hasData: hasPublications(data.publications),
        countLabel: n ? `${n}` : undefined,
        weight: Math.max(1, n),
      };
    }
    case "volunteer": {
      const n = data.volunteer?.length || 0;
      return {
        hasData: hasVolunteer(data.volunteer),
        countLabel: n ? `${n}` : undefined,
        weight: Math.max(1, n),
      };
    }
    case "customSections": {
      const n = data.customSections?.length || 0;
      return {
        hasData: hasCustomSections(data.customSections),
        countLabel: n ? `${n}` : undefined,
        weight: Math.max(1, n),
      };
    }
    default:
      return { hasData: false, weight: 1 };
  }
}

export function RearrangeSectionsModal({
  isOpen,
  onClose,
  hiddenSections,
  onToggleVisibility,
  onReorder,
  onEnableOnSheetRearrange,
}: RearrangeSectionsModalProps) {
  const {
    resumeData,
    templateId,
    spacing,
    margins,
    fontSize,
    marginLevel,
    lineHeightLevel,
    leftSections,
    rightSections,
    columnLayout,
    setColumnLayout,
    setLeftSections,
    setRightSections,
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
  const [dragOverCol, setDragOverCol] = useState<"left" | "right" | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const totalPages = useMemo(() => {
    const pages = paginateResumeData(resumeData, templateId, spacing, margins, {
      fontSize,
      marginLevel,
      lineHeightLevel,
    });
    return Math.max(1, pages.length || (shouldPaginateResume(resumeData) ? 2 : 1));
  }, [resumeData, templateId, spacing, margins, fontSize, marginLevel, lineHeightLevel]);

  if (!isOpen) return null;

  const isSingle = columnLayout === "single";
  const isRightPrimary = columnLayout === "two-col-right";
  const isBalanced = columnLayout === "two-col-balanced";

  const syncSectionOrder = (nextLeft: string[], nextRight: string[]) => {
    onReorder([
      "personalInfo",
      ...nextLeft.filter((k) => k !== "personalInfo"),
      ...nextRight.filter((k) => k !== "personalInfo"),
    ]);
  };

  // Active populated + unhidden sections shown inside the A4 wireframe
  const filterVisiblePopulated = (keys: string[]) =>
    keys.filter((k) => {
      const visKey = getVisibilityKey(k);
      if (hiddenSections.includes(k) || hiddenSections.includes(visKey)) return false;
      return getSectionStats(k, resumeData).hasData;
    });

  const visibleLeft = filterVisiblePopulated(leftSections);
  const visibleRight = filterVisiblePopulated(rightSections);

  const singleList = [...visibleLeft, ...visibleRight];

  const handleDropOnCard = (
    targetCol: "left" | "right",
    targetIndexInStore: number,
    targetKey: string
  ) => {
    setDragOverKey(null);
    setDragOverCol(null);
    if (!dragState || dragState.sectionKey === targetKey) {
      setDragState(null);
      return;
    }

    if (dragState.column === targetCol) {
      reorderSectionInColumn(targetCol, dragState.index, targetIndexInStore);
      const list = [...(targetCol === "left" ? leftSections : rightSections)];
      const [m] = list.splice(dragState.index, 1);
      list.splice(targetIndexInStore, 0, m);
      syncSectionOrder(
        targetCol === "left" ? list : leftSections,
        targetCol === "right" ? list : rightSections
      );
    } else {
      moveSectionBetweenColumns(dragState.sectionKey, targetCol, targetIndexInStore);
      const nextLeft = leftSections.filter((k) => k !== dragState.sectionKey);
      const nextRight = rightSections.filter((k) => k !== dragState.sectionKey);
      if (targetCol === "left") nextLeft.splice(targetIndexInStore, 0, dragState.sectionKey);
      else nextRight.splice(targetIndexInStore, 0, dragState.sectionKey);
      syncSectionOrder(nextLeft, nextRight);
    }

    setSelectedKey(dragState.sectionKey);
    setDragState(null);
  };

  const handleDropOnColumnEnd = (targetCol: "left" | "right") => {
    setDragOverKey(null);
    setDragOverCol(null);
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
    const visibleArr = isSingle ? singleList : col === "left" ? visibleLeft : visibleRight;
    const visIdx = visibleArr.indexOf(secKey);
    const targetVisIdx = visIdx + delta;
    if (visIdx < 0 || targetVisIdx < 0 || targetVisIdx >= visibleArr.length) return;

    const neighborKey = visibleArr[targetVisIdx];
    const storeCol = isSingle
      ? leftSections.includes(neighborKey)
        ? "left"
        : "right"
      : col;

    if (isSingle && col !== storeCol) {
      // Crossed boundary between stored leftSections and rightSections while in single mode
      const targetList = storeCol === "left" ? leftSections : rightSections;
      const toIdx = targetList.indexOf(neighborKey);
      moveSectionBetweenColumns(secKey, storeCol, toIdx >= 0 ? toIdx : targetList.length);
      const nextLeft = leftSections.filter((k) => k !== secKey);
      const nextRight = rightSections.filter((k) => k !== secKey);
      if (storeCol === "left") nextLeft.splice(Math.max(0, toIdx), 0, secKey);
      else nextRight.splice(Math.max(0, toIdx), 0, secKey);
      syncSectionOrder(nextLeft, nextRight);
      return;
    }

    const list = storeCol === "left" ? leftSections : rightSections;
    const fromIdx = list.indexOf(secKey);
    const toIdx = list.indexOf(neighborKey);
    if (fromIdx < 0 || toIdx < 0) return;

    reorderSectionInColumn(storeCol, fromIdx, toIdx);
    const next = [...list];
    const [m] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, m);
    syncSectionOrder(
      storeCol === "left" ? next : leftSections,
      storeCol === "right" ? next : rightSections
    );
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

  const handleSwapAllColumns = () => {
    const nextLeft = [...rightSections];
    const nextRight = [...leftSections];
    setLeftSections(nextLeft);
    setRightSections(nextRight);
    syncSectionOrder(nextLeft, nextRight);
  };

  const handleAutoBalanceColumns = () => {
    const allKeys = Array.from(new Set([...leftSections, ...rightSections]));
    const activeKeys = allKeys.filter((k) => {
      const visKey = getVisibilityKey(k);
      return !hiddenSections.includes(k) && !hiddenSections.includes(visKey) && getSectionStats(k, resumeData).hasData;
    });
    const inactiveKeys = allKeys.filter((k) => !activeKeys.includes(k));

    // Greedy two-bucket weight balancer
    const nextLeft: string[] = [];
    const nextRight: string[] = [];
    let leftWeight = 0;
    let rightWeight = 0;

    // Keep summary & experience in primary column first
    for (const k of activeKeys) {
      const w = getSectionStats(k, resumeData).weight;
      if (k === "summary" || k === "experience") {
        nextLeft.push(k);
        leftWeight += w;
      } else if (leftWeight <= rightWeight + 1) {
        nextLeft.push(k);
        leftWeight += w;
      } else {
        nextRight.push(k);
        rightWeight += w;
      }
    }

    // Preserve remaining inactive defaults in right/left
    inactiveKeys.forEach((k) => {
      if (DEFAULT_RIGHT_SECTIONS.includes(k)) nextRight.push(k);
      else nextLeft.push(k);
    });

    setLeftSections(nextLeft);
    setRightSections(nextRight);
    syncSectionOrder(nextLeft, nextRight);
  };

  const handleReset = () => {
    resetSectionPlacement();
    syncSectionOrder([...DEFAULT_LEFT_SECTIONS], [...DEFAULT_RIGHT_SECTIONS]);
  };

  // Hidden sections (user explicitly hid them)
  const hiddenList = Array.from(new Set([...leftSections, ...rightSections])).filter((k) => {
    const visKey = getVisibilityKey(k);
    return (
      (hiddenSections.includes(k) || hiddenSections.includes(visKey)) &&
      getSectionStats(k, resumeData).hasData
    );
  });

  const selectedCol: "left" | "right" = leftSections.includes(selectedKey) ? "left" : "right";
  const selectedVisibleArr = isSingle ? singleList : selectedCol === "left" ? visibleLeft : visibleRight;
  const selectedVisIdx = selectedVisibleArr.indexOf(selectedKey);
  const selectedIsVisible = selectedVisIdx >= 0;

  const renderSectionCard = (secKey: string, col: "left" | "right") => {
    const label = SECTION_NAMES[secKey] || secKey;
    const stats = getSectionStats(secKey, resumeData);
    const isActive = selectedKey === secKey;
    const isDragSource = dragState?.sectionKey === secKey;
    const isHovered = dragOverKey === secKey && !isDragSource;
    const visKey = getVisibilityKey(secKey);

    const storeList = col === "left" ? leftSections : rightSections;
    const actualIdx = storeList.indexOf(secKey);
    const visibleList = isSingle ? singleList : col === "left" ? visibleLeft : visibleRight;
    const visIdx = visibleList.indexOf(secKey);

    // Proportional card height matching content weight smoothly
    const minHeightPx =
      stats.weight >= 5
        ? 86
        : stats.weight >= 3
        ? 60
        : stats.weight === 2
        ? 42
        : 34;

    return (
      <motion.div
        layout="position"
        transition={{ type: "spring", stiffness: 460, damping: 34 }}
        key={secKey}
        draggable
        data-testid={`rearrange-box-${secKey}`}
        onClick={() => setSelectedKey(secKey)}
        onDragStart={(e: any) => {
          setDragState({ sectionKey: secKey, column: col, index: actualIdx >= 0 ? actualIdx : 0 });
          setSelectedKey(secKey);
          if (e.dataTransfer) {
            e.dataTransfer.setData("text/plain", secKey);
            e.dataTransfer.effectAllowed = "move";
          }
        }}
        onDragEnd={() => {
          setDragState(null);
          setDragOverKey(null);
          setDragOverCol(null);
        }}
        onDragOver={(e: any) => {
          e.preventDefault();
          setDragOverKey(secKey);
        }}
        onDragLeave={() => {
          if (dragOverKey === secKey) setDragOverKey(null);
        }}
        onDrop={(e: any) => {
          e.preventDefault();
          e.stopPropagation();
          handleDropOnCard(col, actualIdx >= 0 ? actualIdx : 0, secKey);
        }}
        style={{ minHeight: `${minHeightPx}px` }}
        className={`group relative rounded-md px-2 py-1.5 flex flex-col items-center justify-center cursor-grab active:cursor-grabbing select-none transition-colors ${
          isDragSource ? "opacity-45 scale-[0.98]" : ""
        } ${
          isActive
            ? "bg-[#6941F5] text-white shadow-md ring-2 ring-[#6941F5]/30"
            : "bg-[#F1F5F9] hover:bg-[#E9E2FF]/70 text-[#17143F] border border-[#E2E8F0]"
        }`}
      >
        {/* Insertion Bar Highlight when dragging over */}
        {isHovered && (
          <div className="absolute -top-1.5 left-1 right-1 h-1 rounded-full bg-[#6941F5] shadow-[0_0_8px_rgba(105,65,245,0.65)] pointer-events-none z-20" />
        )}

        <div className="w-full flex items-center justify-between gap-1">
          <GripVertical
            className={`w-3 h-3 shrink-0 ${
              isActive ? "text-white/85" : "text-[#64748B]"
            }`}
          />

          <span className="flex-1 min-w-0 text-[10.5px] sm:text-[11px] font-semibold leading-tight text-center">
            {label}
          </span>

          <div className="flex items-center gap-0.5 shrink-0">
            {stats.countLabel && (
              <span
                className={`text-[8.5px] font-mono px-1.5 py-0.2 rounded-full leading-tight ${
                  isActive ? "hidden sm:inline-block bg-white/20 text-white" : "bg-white text-[#64748B] border border-[#E2E8F0]"
                }`}
              >
                {stats.countLabel}
              </span>
            )}
            {isActive && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleVisibility(visKey);
                }}
                className="p-0.5 text-white/85 hover:text-white bg-transparent border-none cursor-pointer leading-none rounded"
                title={`Hide ${label}`}
                aria-label={`Hide ${label}`}
              >
                <X className="w-3 h-3 stroke-[2.5]" />
              </button>
            )}
          </div>
        </div>

        {isActive && (
          <div className="flex items-center gap-1 mt-1">
            <button
              type="button"
              disabled={visIdx <= 0}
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
              disabled={visIdx >= visibleList.length - 1}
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
      </motion.div>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rearrange-sections-title"
      onClick={onClose}
      className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-xs z-[70] flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-[640px] rounded-2xl shadow-2xl border border-[#E9E2FF] flex flex-col max-h-[92vh] overflow-hidden select-none relative"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 p-1.5 rounded-lg text-[#64748B] hover:text-[#17143F] hover:bg-[#F0ECFF] transition-colors border-none bg-transparent cursor-pointer z-10"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="pt-5 pb-3 px-10 sm:px-12 text-center border-b border-[#F1F5F9]">
          <h2
            id="rearrange-sections-title"
            className="text-[17px] sm:text-[19px] font-bold text-[#17143F] tracking-tight"
          >
            Hold &amp; Drag boxes to rearrange sections
          </h2>
          <p className="text-[11px] text-[#64748B] mt-0.5">
            Changes sync live to your resume layout • Page {totalPages > 1 ? `1–${totalPages} of ${totalPages}` : "1 of 1"}
          </p>

          {/* Quick Layout & Smart Actions Strip */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
            {(
              [
                { id: "single", label: "1 Column", icon: RectangleVertical },
                { id: "two-col-left", label: "2-Col Left", icon: Columns2 },
                { id: "two-col-balanced", label: "50 / 50", icon: Columns2 },
                { id: "two-col-right", label: "2-Col Right", icon: Columns2 },
              ] as { id: ColumnLayoutVariant; label: string; icon: React.ComponentType<any> }[]
            ).map((opt) => {
              const Icon = opt.icon;
              const active = columnLayout === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setColumnLayout(opt.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-semibold border transition-all cursor-pointer ${
                    active
                      ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                      : "bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#6941F5]/50 hover:text-[#17143F]"
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{opt.label}</span>
                </button>
              );
            })}

            {!isSingle && (
              <>
                <button
                  type="button"
                  data-testid="rearrange-swap-columns-btn"
                  onClick={handleSwapAllColumns}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-semibold bg-[#F0ECFF] text-[#6941F5] border border-[#E9E2FF] hover:bg-[#E4DCFF] transition-colors cursor-pointer"
                  title="Swap all Left and Right sections"
                >
                  <ArrowLeftRight className="w-3 h-3" />
                  <span>Swap Columns</span>
                </button>
                <button
                  type="button"
                  data-testid="rearrange-auto-balance-btn"
                  onClick={handleAutoBalanceColumns}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-semibold bg-white text-[#17143F] border border-[#E2E8F0] hover:border-[#6941F5]/50 transition-colors cursor-pointer"
                  title="Auto-balance section sizes across both columns"
                >
                  <Scale className="w-3 h-3 text-[#6941F5]" />
                  <span>Auto Balance</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Scrollable Mini A4 Sheet Wireframe */}
        <div
          data-lenis-prevent="true"
          className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-4 flex flex-col items-center bg-[#F8FAFC]"
          style={{
            backgroundImage: "radial-gradient(#CBD5E1 1.1px, transparent 1.1px)",
            backgroundSize: "16px 16px",
          }}
        >
          <div className="w-full max-w-[380px] bg-white border border-[#CBD5E1]/80 rounded-xl shadow-[0_6px_24px_rgba(15,23,42,0.07)] p-3 space-y-2.5">
            {/* Locked Header Bar */}
            <div className="relative rounded-md bg-[#E2E8F0]/80 text-[#334155] py-2 px-3 flex items-center justify-center border border-[#CBD5E1]/60">
              <Lock className="w-3 h-3 text-[#64748B] absolute left-2.5 top-2" />
              <span className="text-[11px] font-bold tracking-wide uppercase">
                Header • Locked
              </span>
            </div>

            {isSingle ? (
              <div
                data-testid="rearrange-modal-single-col"
                className="space-y-1.5 min-h-[120px]"
              >
                {singleList.map((secKey) =>
                  renderSectionCard(secKey, leftSections.includes(secKey) ? "left" : "right")
                )}
              </div>
            ) : (
              <div
                className="gap-2.5 items-start"
                style={{
                  display: "grid",
                  gridTemplateColumns: isBalanced
                    ? "1fr 1fr"
                    : isRightPrimary
                    ? "1fr 1.38fr"
                    : "1.38fr 1fr",
                }}
              >
                <div
                  data-testid="rearrange-modal-left-col"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverCol("left");
                  }}
                  onDragLeave={() => setDragOverCol(null)}
                  onDrop={() => handleDropOnColumnEnd("left")}
                  style={{ order: isRightPrimary ? 2 : 1 }}
                  className={`space-y-1.5 min-h-[120px] rounded-lg p-1 transition-all ${
                    dragOverCol === "left"
                      ? "bg-[#F0ECFF]/60 ring-2 ring-dashed ring-[#6941F5]/55"
                      : ""
                  }`}
                >
                  <div className="text-[9px] font-bold uppercase tracking-wider text-[#94A3B8] text-center pb-0.5">
                    {isRightPrimary ? "Right Column" : "Left Column"}
                  </div>
                  {visibleLeft.map((secKey) => renderSectionCard(secKey, "left"))}
                </div>

                <div
                  data-testid="rearrange-modal-right-col"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverCol("right");
                  }}
                  onDragLeave={() => setDragOverCol(null)}
                  onDrop={() => handleDropOnColumnEnd("right")}
                  style={{ order: isRightPrimary ? 1 : 2 }}
                  className={`space-y-1.5 min-h-[120px] rounded-lg p-1 transition-all ${
                    dragOverCol === "right"
                      ? "bg-[#F0ECFF]/60 ring-2 ring-dashed ring-[#6941F5]/55"
                      : ""
                  }`}
                >
                  <div className="text-[9px] font-bold uppercase tracking-wider text-[#94A3B8] text-center pb-0.5">
                    {isRightPrimary ? "Left Column" : "Right Column"}
                  </div>
                  {visibleRight.map((secKey) => renderSectionCard(secKey, "right"))}
                </div>
              </div>
            )}
          </div>

          {/* Touch & Precision Action Dock for Selected Section */}
          {selectedIsVisible && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E9E2FF] shadow-2xs">
              <span className="text-[10.5px] font-bold text-[#6941F5] mr-1">
                {SECTION_NAMES[selectedKey] || selectedKey}:
              </span>
              <button
                type="button"
                disabled={selectedVisIdx <= 0}
                onClick={() => handleQuickReorder(selectedCol, selectedKey, -1)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F8FAFC] hover:bg-[#F0ECFF] disabled:opacity-35 text-[#17143F] border border-[#E2E8F0] text-[10px] font-semibold cursor-pointer"
              >
                <ArrowUp className="w-3 h-3" />
                Up
              </button>
              <button
                type="button"
                disabled={selectedVisIdx >= selectedVisibleArr.length - 1}
                onClick={() => handleQuickReorder(selectedCol, selectedKey, 1)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F8FAFC] hover:bg-[#F0ECFF] disabled:opacity-35 text-[#17143F] border border-[#E2E8F0] text-[10px] font-semibold cursor-pointer"
              >
                <ArrowDown className="w-3 h-3" />
                Down
              </button>
              {!isSingle && (
                <button
                  type="button"
                  onClick={() => handleQuickSwapColumn(selectedKey, selectedCol)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F8FAFC] hover:bg-[#F0ECFF] text-[#17143F] border border-[#E2E8F0] text-[10px] font-semibold cursor-pointer"
                >
                  <ArrowLeftRight className="w-3 h-3 text-[#6941F5]" />
                  {selectedCol === "left" ? "To Right" : "To Left"}
                </button>
              )}
              <button
                type="button"
                onClick={() => onToggleVisibility(getVisibilityKey(selectedKey))}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F8FAFC] hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-[#475569] border border-[#E2E8F0] text-[10px] font-semibold cursor-pointer"
              >
                <EyeOff className="w-3 h-3" />
                Hide
              </button>
            </div>
          )}

          {/* Hidden Sections Restore Tray */}
          {hiddenList.length > 0 && (
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
              <span className="text-[10px] font-semibold text-[#64748B]">Hidden:</span>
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
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F0ECFF] text-[#6941F5] border border-[#E9E2FF] text-[10px] font-semibold cursor-pointer hover:bg-[#E4DCFF]"
                  >
                    <Plus className="w-2.5 h-2.5" />
                    {label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="py-3.5 px-5 sm:px-6 border-t border-[#F1F5F9] bg-white flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] hover:text-[#6941F5] bg-transparent border-none cursor-pointer px-1.5 py-1 rounded-md hover:bg-[#F8FAFC]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Layout</span>
            </button>

            {onEnableOnSheetRearrange && (
              <button
                type="button"
                data-testid="rearrange-on-sheet-mode-btn"
                onClick={() => {
                  onEnableOnSheetRearrange();
                  onClose();
                }}
                className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#17143F] hover:text-[#6941F5] bg-[#F8FAFC] hover:bg-[#F0ECFF] border border-[#E2E8F0] px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
              >
                <MousePointerClick className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Drag Directly on A4</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold shadow-xs transition-all cursor-pointer border-none"
          >
            Continue Editing
          </button>
        </div>
      </div>
    </div>
  );
}
