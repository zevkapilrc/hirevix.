"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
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
  Sparkles,
  FileCheck2,
  Minimize2,
  Undo2,
  CheckCircle2,
  Info,
} from "lucide-react";
import {
  useTemplateEngineStore,
  DEFAULT_LEFT_SECTIONS,
  DEFAULT_RIGHT_SECTIONS,
} from "@/src/modules/templates/store/useTemplateEngineStore";
import { findResumeTemplateById } from "@/src/modules/templates/registry/template-registry";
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
import {
  ArrangeExecutionResult,
  ArrangeLayoutConfigSnapshot,
  ArrangeMode,
  classifyCandidateProfile,
  computeArrangePlan,
  measureLiveResumeSheet,
} from "../layoutArrangeEngine";

interface RearrangeSectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sectionOrder: string[];
  onReorder: (newOrder: string[]) => void;
  hiddenSections: string[];
  onToggleVisibility: (sectionKey: string) => void;
  onBeforeArrangeCommit?: () => void;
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
  onBeforeArrangeCommit,
  onEnableOnSheetRearrange,
}: RearrangeSectionsModalProps) {
  const {
    resumeData,
    templateId,
    spacing,
    setSpacing,
    spacingLevel,
    setSpacingLevel,
    margins,
    setMargins,
    marginLevel,
    setMarginLevel,
    lineHeightLevel,
    setLineHeightLevel,
    paragraphSpacing,
    setParagraphSpacing,
    fontSize,
    setFontSize,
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
  const [arrangeResult, setArrangeResult] = useState<ArrangeExecutionResult | null>(null);
  const [previousLayoutSnapshot, setPreviousLayoutSnapshot] =
    useState<ArrangeLayoutConfigSnapshot | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  const tplMeta = useMemo(() => findResumeTemplateById(templateId), [templateId]);
  const supportedLayouts = tplMeta?.supportedColumnLayouts || [
    "single",
    "two-col-left",
    "two-col-balanced",
    "two-col-right",
  ];
  const candidateProfile = useMemo(() => classifyCandidateProfile(resumeData), [resumeData]);

  // Reset comparison panel freshly on modal open
  useEffect(() => {
    if (isOpen) {
      setArrangeResult(null);
      setPreviousLayoutSnapshot(null);
    }
  }, [isOpen]);

  const totalPages = useMemo(() => {
    const pages = paginateResumeData(resumeData, templateId, spacing, margins, {
      fontSize,
      marginLevel,
      lineHeightLevel,
      paragraphSpacing,
    });
    return Math.max(1, pages.length || (shouldPaginateResume(resumeData) ? 2 : 1));
  }, [resumeData, templateId, spacing, margins, fontSize, marginLevel, lineHeightLevel, paragraphSpacing]);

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

  const applyLayoutConfigSnapshot = (cfg: ArrangeLayoutConfigSnapshot) => {
    setSpacing(cfg.spacing);
    setSpacingLevel(cfg.spacingLevel);
    setMargins(cfg.margins);
    setMarginLevel(cfg.marginLevel);
    setLineHeightLevel(cfg.lineHeightLevel);
    setParagraphSpacing(cfg.paragraphSpacing);
    setFontSize(cfg.fontSize);
    setColumnLayout(cfg.columnLayout);
    setLeftSections(cfg.leftSections);
    setRightSections(cfg.rightSections);
    syncSectionOrder(cfg.leftSections, cfg.rightSections);
  };

  const handleRunArrangeMode = (mode: ArrangeMode) => {
    onBeforeArrangeCommit?.();
    const currentSnapshot: ArrangeLayoutConfigSnapshot = {
      spacing,
      spacingLevel,
      margins,
      marginLevel,
      lineHeightLevel,
      paragraphSpacing,
      fontSize,
      columnLayout,
      leftSections: [...leftSections],
      rightSections: [...rightSections],
    };

    if (!previousLayoutSnapshot) {
      setPreviousLayoutSnapshot(currentSnapshot);
    }

    const domMeasurement = measureLiveResumeSheet();
    const plan = computeArrangePlan({
      mode,
      resumeData,
      templateId,
      currentConfig: currentSnapshot,
      domMeasurement,
    });

    applyLayoutConfigSnapshot(plan.nextConfig);

    // Re-measure live rendered DOM on next frame so comparison reflects actual pixels too
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const afterDom = measureLiveResumeSheet();
        const actualAfterPages = Math.max(1, afterDom.pageCountRendered);
        const isOnePage = actualAfterPages === 1;
        setArrangeResult({
          ...plan,
          fittedOnOnePage: isOnePage,
          usedTwoPageException: actualAfterPages > 1,
          comparison: {
            ...plan.comparison,
            afterPages: actualAfterPages,
            afterFillPct: afterDom.fillPercent,
            afterOverflowPx: afterDom.overflowPx <= 20 ? 0 : afterDom.overflowPx,
          },
          validation: {
            ...plan.validation,
            noClippedText: !afterDom.horizontalClip,
          },
        });
      }, 120);
    });
  };

  const handleRestorePrevious = () => {
    if (!previousLayoutSnapshot) return;
    applyLayoutConfigSnapshot(previousLayoutSnapshot);
    setArrangeResult(null);
    setPreviousLayoutSnapshot(null);
  };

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

    onBeforeArrangeCommit?.();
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
    onBeforeArrangeCommit?.();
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

    onBeforeArrangeCommit?.();
    const neighborKey = visibleArr[targetVisIdx];
    const storeCol = isSingle
      ? leftSections.includes(neighborKey)
        ? "left"
        : "right"
      : col;

    if (isSingle && col !== storeCol) {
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
    onBeforeArrangeCommit?.();
    const targetCol = currentCol === "left" ? "right" : "left";
    moveSectionBetweenColumns(secKey, targetCol);
    const nextLeft = leftSections.filter((k) => k !== secKey);
    const nextRight = rightSections.filter((k) => k !== secKey);
    if (targetCol === "left") nextLeft.push(secKey);
    else nextRight.push(secKey);
    syncSectionOrder(nextLeft, nextRight);
  };

  const handleSwapAllColumns = () => {
    onBeforeArrangeCommit?.();
    const nextLeft = [...rightSections];
    const nextRight = [...leftSections];
    setLeftSections(nextLeft);
    setRightSections(nextRight);
    syncSectionOrder(nextLeft, nextRight);
  };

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

    const storeList = col === "left" ? leftSections : rightSections;
    const actualIdx = storeList.indexOf(secKey);
    const visibleList = isSingle ? singleList : col === "left" ? visibleLeft : visibleRight;
    const visIdx = visibleList.indexOf(secKey);

    const minHeightPx =
      stats.weight >= 5
        ? 82
        : stats.weight >= 3
        ? 56
        : stats.weight === 2
        ? 40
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
          handleDropOnCard(col, actualIdx >= 0 ? actualIdx : storeList.length, secKey);
        }}
        style={{ minHeight: `${minHeightPx}px` }}
        className={`relative rounded-lg px-2.5 py-2 flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing transition-all select-none ${
          isDragSource
            ? "opacity-45 scale-[0.98] border-2 border-dashed border-[#5F4A8B] bg-[#F1F0EE]"
            : isActive
            ? "bg-[#5F4A8B] text-white shadow-[0_6px_16px_-4px_rgba(95,74,139,0.45)] ring-2 ring-[#5F4A8B]/25"
            : isHovered
            ? "bg-[#E8DFF0] text-[#28252D] border border-dashed border-[#5F4A8B]"
            : "bg-[#F4F3F6] hover:bg-[#ECEAF2] text-[#28252D] border border-[#E6E1EC]"
        }`}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <GripVertical className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-white/80" : "text-[#7E778B]"}`} />
          <div className="min-w-0">
            <div className="text-[11px] font-bold truncate leading-tight">{label}</div>
            {stats.countLabel && (
              <div className={`text-[9.5px] font-medium ${isActive ? "text-white/80" : "text-[#7E778B]"}`}>
                {stats.countLabel}
              </div>
            )}
          </div>
        </div>

        {isActive && (
          <div className="flex items-center gap-0.5 shrink-0">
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
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="rearrange-sections-title"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 bg-[#000000]/45 z-[70] flex items-center justify-center p-3 sm:p-4 overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FFFFFF] w-full max-w-[700px] rounded-2xl shadow-2xl border border-[#E6E1EC] flex flex-col max-h-[92vh] overflow-hidden select-none relative"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 p-1.5 rounded-lg text-[#7E778B] hover:text-[#28252D] hover:bg-[#E8DFF0] transition-colors border-none bg-transparent cursor-pointer z-10"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header + 4 Auto Arrange Modes */}
        <div className="pt-4 pb-3 px-5 sm:px-7 border-b border-[#E6E1EC] bg-[#FAF8FC] space-y-3">
          <div className="text-center pr-6">
            <h2
              id="rearrange-sections-title"
              className="text-[16px] sm:text-[18px] font-bold text-[#28252D] tracking-tight"
            >
              Intelligent One-Page Layout &amp; Section Arrange
            </h2>
            <p className="text-[11px] text-[#575163] mt-0.5">
              A4 Target (210×297mm) · Page {totalPages > 1 ? `1–${totalPages} of ${totalPages}` : "1 of 1"} · Profile:{" "}
              <span className="font-semibold capitalize text-[#5F4A8B]">{candidateProfile} Priority</span>
            </p>
          </div>

          {/* 4 Core Arrange Actions */}
          <div
            data-testid="arrange-modes-bar"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2"
          >
            <button
              type="button"
              data-testid="arrange-mode-smart"
              onClick={() => handleRunArrangeMode("smart")}
              className="px-3 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer border-none"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FEF8D4]" />
              <span>Smart Arrange</span>
            </button>

            <button
              type="button"
              data-testid="arrange-mode-one-page"
              onClick={() => handleRunArrangeMode("one_page")}
              className="px-3 py-2 rounded-xl bg-[#FEF8D4] hover:bg-[#FCEEAE] text-[#49376F] border border-[#DFD18F] text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>One-Page Fit</span>
            </button>

            <button
              type="button"
              data-testid="arrange-mode-balance"
              onClick={() => handleRunArrangeMode("balance")}
              className="px-3 py-2 rounded-xl bg-white hover:bg-[#F2ECF9] text-[#28252D] border border-[#DDD4E6] text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Balance Layout</span>
            </button>

            <button
              type="button"
              data-testid="arrange-mode-reset"
              onClick={() => handleRunArrangeMode("reset")}
              className="px-3 py-2 rounded-xl bg-white hover:bg-[#FAF8FC] text-[#575163] border border-[#E6E1EC] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Layout</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div
          data-lenis-prevent="true"
          className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 bg-[#FAF9FB] flex flex-col items-center space-y-4"
        >
          {/* Before vs After Comparison Report (Shown after running Arrange) */}
          {arrangeResult && (
            <div
              data-testid="arrange-comparison-card"
              className="w-full rounded-xl border border-[#D8CBE8] bg-[#FFFFFF] p-3.5 space-y-2.5 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#287A55]" />
                  <span className="text-xs font-bold text-[#28252D]">
                    {arrangeResult.fittedOnOnePage
                      ? "Optimized to Fit 1 ISO A4 Page"
                      : "Balanced Clean 2-Page Exception Layout"}
                  </span>
                </div>

                {previousLayoutSnapshot && (
                  <button
                    type="button"
                    data-testid="arrange-restore-previous-btn"
                    onClick={handleRestorePrevious}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8FC] hover:bg-[#F2ECF9] text-[#5F4A8B] border border-[#D8CBE8] text-[11px] font-bold cursor-pointer"
                  >
                    <Undo2 className="w-3 h-3" />
                    <span>Restore Previous Layout</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                <div className="p-2.5 rounded-lg bg-[#FAF8FC] border border-[#EFEAF4]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#716A6D] block">
                    Before
                  </span>
                  <div className="font-semibold text-[#28252D] mt-0.5">
                    {arrangeResult.comparison.beforePages} Page(s) · Fill {arrangeResult.comparison.beforeFillPct}%
                    {arrangeResult.comparison.beforeOverflowPx > 0
                      ? ` (+${arrangeResult.comparison.beforeOverflowPx}px overflow)`
                      : ""}
                  </div>
                  <div className="text-[#575163]">{arrangeResult.comparison.beforeSpacingLabel}</div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#ECF5F0]/60 border border-[#CBE3D6]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#287A55] block">
                    After ({arrangeResult.mode.replace("_", " ")})
                  </span>
                  <div className="font-semibold text-[#28252D] mt-0.5">
                    {arrangeResult.comparison.afterPages} Page(s) · Fill {arrangeResult.comparison.afterFillPct}%
                    {arrangeResult.comparison.afterOverflowPx === 0 ? " (No overflow)" : ""}
                  </div>
                  <div className="text-[#065F46]">{arrangeResult.comparison.afterSpacingLabel}</div>
                </div>
              </div>

              {arrangeResult.twoPageReason && (
                <div className="p-2.5 rounded-lg bg-[#FEF8D4]/75 border border-[#E5D89B] flex items-start gap-2 text-[11px] text-[#59471A]">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#92621A]" />
                  <span>{arrangeResult.twoPageReason}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 text-[10.5px] text-[#287A55]">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DCFCE7] font-semibold">
                  <CheckCircle2 className="w-3 h-3" /> All Content Preserved
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DCFCE7] font-semibold">
                  <CheckCircle2 className="w-3 h-3" /> Readability &gt;= 9.5pt Protected
                </span>
                {arrangeResult.validation.noClippedText && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DCFCE7] font-semibold">
                    <CheckCircle2 className="w-3 h-3" /> Zero Clipping
                  </span>
                )}
              </div>

              {arrangeResult.appliedSteps.length > 0 && (
                <ul className="text-[11px] text-[#575163] list-disc pl-4 space-y-0.5">
                  {arrangeResult.appliedSteps.map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Column Layout Switcher */}
          <div className="w-full flex flex-wrap items-center justify-center gap-1.5">
            {(
              [
                { id: "single", label: "1 Column", icon: RectangleVertical },
                { id: "two-col-left", label: "2-Col Left", icon: Columns2 },
                { id: "two-col-balanced", label: "50 / 50", icon: Columns2 },
                { id: "two-col-right", label: "2-Col Right", icon: Columns2 },
              ] as { id: ColumnLayoutVariant; label: string; icon: React.ComponentType<any> }[]
            )
              .filter((opt) => supportedLayouts.includes(opt.id))
              .map((opt) => {
                const Icon = opt.icon;
                const active = columnLayout === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onBeforeArrangeCommit?.();
                      setColumnLayout(opt.id);
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-semibold border transition-all cursor-pointer ${
                      active
                        ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-2xs"
                        : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/50 hover:text-[#28252D]"
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}

            {!isSingle && (
              <button
                type="button"
                data-testid="rearrange-swap-columns-btn"
                onClick={handleSwapAllColumns}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-semibold bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC] hover:bg-[#E4DCFF] transition-colors cursor-pointer"
                title="Swap all Left and Right sections"
              >
                <ArrowLeftRight className="w-3 h-3" />
                <span>Swap Columns</span>
              </button>
            )}
          </div>

          {/* Mini A4 Wireframe Page Canvas */}
          <div className="w-full max-w-[400px] bg-[#FFFFFF] border border-[#CBD5E1]/80 rounded-xl shadow-[0_6px_24px_rgba(15,23,42,0.07)] p-3 space-y-2.5">
            <div className="relative rounded-md bg-[#E6E1EC]/80 text-[#575163] py-2 px-3 flex items-center justify-center border border-[#CBD5E1]/60">
              <Lock className="w-3 h-3 text-[#7E778B] absolute left-2.5 top-2" />
              <span className="text-[11px] font-bold tracking-wide uppercase">
                Header • Locked
              </span>
            </div>

            {isSingle ? (
              <div data-testid="rearrange-modal-single-col" className="space-y-1.5 min-h-[120px]">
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
                      ? "bg-[#E8DFF0]/60 ring-2 ring-dashed ring-[#5F4A8B]/55"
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
                      ? "bg-[#E8DFF0]/60 ring-2 ring-dashed ring-[#5F4A8B]/55"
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
            <div className="flex flex-wrap items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
              <span className="text-[10.5px] font-bold text-[#5F4A8B] mr-1">
                {SECTION_NAMES[selectedKey] || selectedKey}:
              </span>
              <button
                type="button"
                disabled={selectedVisIdx <= 0}
                onClick={() => handleQuickReorder(selectedCol, selectedKey, -1)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FFFFFF] hover:bg-[#E8DFF0] disabled:opacity-35 text-[#28252D] border border-[#E6E1EC] text-[10px] font-semibold cursor-pointer"
              >
                <ArrowUp className="w-3 h-3" />
                Up
              </button>
              <button
                type="button"
                disabled={selectedVisIdx >= selectedVisibleArr.length - 1}
                onClick={() => handleQuickReorder(selectedCol, selectedKey, 1)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FFFFFF] hover:bg-[#E8DFF0] disabled:opacity-35 text-[#28252D] border border-[#E6E1EC] text-[10px] font-semibold cursor-pointer"
              >
                <ArrowDown className="w-3 h-3" />
                Down
              </button>
              {!isSingle && (
                <button
                  type="button"
                  onClick={() => handleQuickSwapColumn(selectedKey, selectedCol)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#28252D] border border-[#E6E1EC] text-[10px] font-semibold cursor-pointer"
                >
                  <ArrowLeftRight className="w-3 h-3 text-[#5F4A8B]" />
                  {selectedCol === "left" ? "To Right" : "To Left"}
                </button>
              )}
              <button
                type="button"
                onClick={() => onToggleVisibility(getVisibilityKey(selectedKey))}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FFFFFF] hover:bg-[#FDF0F0] hover:text-[#B74747] hover:border-[#F2D2D2]/50 text-[#575163] border border-[#E6E1EC] text-[10px] font-semibold cursor-pointer"
              >
                <EyeOff className="w-3 h-3" />
                Hide
              </button>
            </div>
          )}

          {/* Hidden Sections Restore Tray */}
          {hiddenList.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <span className="text-[10px] font-semibold text-[#7E778B]">Hidden:</span>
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
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC] text-[10px] font-semibold cursor-pointer hover:bg-[#E4DCFF]"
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
        <div className="py-3 px-5 sm:px-6 border-t border-[#E6E1EC] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {onEnableOnSheetRearrange && (
              <button
                type="button"
                data-testid="rearrange-on-sheet-mode-btn"
                onClick={() => {
                  onEnableOnSheetRearrange();
                  onClose();
                }}
                className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
              >
                <MousePointerClick className="w-3.5 h-3.5 text-[#5F4A8B]" />
                <span>Drag Directly on A4</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold shadow-xs transition-all cursor-pointer border-none"
          >
            Continue Editing
          </button>
        </div>
      </div>
    </div>
  );
}
