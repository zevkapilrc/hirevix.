"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
  useDroppable,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
import {
  X,
  Lock,
  GripVertical,
  MoreHorizontal,
  ArrowUp,
  ArrowDown,
  ArrowLeftRight,
  Sparkles,
  Minimize2,
  Scale,
  RotateCcw,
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
import { ResumeData } from "@/src/modules/templates/types/template-types";
import {
  ArrangeLayoutConfigSnapshot,
  ArrangeMode,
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

function getSectionStats(
  secKey: string,
  data: ResumeData
): { hasData: boolean; weight: number } {
  switch (secKey) {
    case "summary":
      return {
        hasData: hasSummary(data.summary),
        weight: 2,
      };
    case "experience": {
      const n = data.experience?.length || 0;
      return {
        hasData: hasExperience(data.experience),
        weight: Math.min(6, Math.max(3, n * 2)),
      };
    }
    case "projects": {
      const n = data.projects?.length || 0;
      return {
        hasData: hasProjects(data.projects),
        weight: Math.min(4, Math.max(2, n)),
      };
    }
    case "education": {
      const n = data.education?.length || 0;
      return {
        hasData: hasEducation(data.education),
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
        weight: total > 8 ? 3 : 2,
      };
    }
    case "achievements": {
      const n = data.achievements?.length || 0;
      return {
        hasData: hasAchievements(data.achievements),
        weight: Math.min(4, Math.max(2, n)),
      };
    }
    case "certifications": {
      const n = data.certifications?.length || 0;
      return {
        hasData: hasCertifications(data.certifications),
        weight: Math.min(3, Math.max(1, n)),
      };
    }
    case "training": {
      const n = data.training?.length || 0;
      return {
        hasData: hasTraining(data.training),
        weight: Math.min(3, Math.max(1, n)),
      };
    }
    case "languages": {
      return {
        hasData: hasLanguages(data.languages),
        weight: 1,
      };
    }
    case "publications": {
      const n = data.publications?.length || 0;
      return {
        hasData: hasPublications(data.publications),
        weight: Math.max(1, n),
      };
    }
    case "volunteer": {
      const n = data.volunteer?.length || 0;
      return {
        hasData: hasVolunteer(data.volunteer),
        weight: Math.max(1, n),
      };
    }
    case "customSections": {
      const n = data.customSections?.length || 0;
      return {
        hasData: hasCustomSections(data.customSections),
        weight: Math.max(1, n),
      };
    }
    default:
      return { hasData: false, weight: 1 };
  }
}

interface SortableSectionBoxProps {
  secKey: string;
  label: string;
  weight: number;
  column: "left" | "right";
  canMoveUp: boolean;
  canMoveDown: boolean;
  canSwapColumn: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onSwapColumn: () => void;
}

function SortableSectionBox({
  secKey,
  label,
  weight,
  canMoveUp,
  canMoveDown,
  canSwapColumn,
  onMoveUp,
  onMoveDown,
  onSwapColumn,
}: SortableSectionBoxProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: secKey });

  const minHeightPx = Math.max(42, Math.min(132, 34 + weight * 16));

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: transition || "transform 150ms cubic-bezier(0.2, 0, 0, 1)",
    minHeight: `${minHeightPx}px`,
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        data-testid={`rearrange-placeholder-${secKey}`}
        className="w-full rounded-lg border-2 border-dashed border-[#6D28D9] bg-[#F5F3FF]/80"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      data-testid={`rearrange-box-${secKey}`}
      className="w-full rounded-lg border border-[#E4E4E7] bg-white hover:border-[#6D28D9]/60 shadow-[0_1px_2px_rgba(24,24,27,0.04)] px-2.5 py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-2 select-none group"
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Drag ${label}`}
        className="w-full md:flex-1 min-w-0 min-h-[32px] md:min-h-[36px] flex items-center gap-2 text-left bg-transparent border-none p-0 cursor-grab active:cursor-grabbing touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded"
      >
        <GripVertical className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#6D28D9] shrink-0" />
        <span className="text-xs font-medium text-[#18181B] truncate">
          {label}
        </span>
      </button>

      {/* Mobile fallback touch buttons (44px targets) */}
      <div className="flex md:hidden items-center justify-end gap-1 shrink-0 pt-1 border-t border-[#F4F4F5]">
        <button
          type="button"
          data-testid={`rearrange-mobile-up-${secKey}`}
          disabled={!canMoveUp}
          onClick={onMoveUp}
          aria-label={`Move ${label} up`}
          className="min-w-[44px] min-h-[44px] rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] text-[#18181B] disabled:opacity-30 flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
        <button
          type="button"
          data-testid={`rearrange-mobile-down-${secKey}`}
          disabled={!canMoveDown}
          onClick={onMoveDown}
          aria-label={`Move ${label} down`}
          className="min-w-[44px] min-h-[44px] rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] text-[#18181B] disabled:opacity-30 flex items-center justify-center cursor-pointer"
        >
          <ArrowDown className="w-4 h-4" />
        </button>
        {canSwapColumn && (
          <button
            type="button"
            data-testid={`rearrange-mobile-swap-${secKey}`}
            onClick={onSwapColumn}
            aria-label={`Move ${label} to other column`}
            className="min-w-[44px] min-h-[44px] rounded-lg bg-[#F5F3FF] border border-[#DDD6FE] text-[#6D28D9] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

function DroppableColumn({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div
      ref={setNodeRef}
      data-testid={`rearrange-drop-${id}`}
      className={`flex flex-col gap-2 min-h-[72px] rounded-lg p-1.5 transition-colors duration-150 ${
        isOver ? "bg-[#F5F3FF]/70 ring-1 ring-[#6D28D9]/40" : "bg-[#FAFAFA]/70"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function RearrangeSectionsModal({
  isOpen,
  onClose,
  hiddenSections,
  onReorder,
  onBeforeArrangeCommit,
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
    resetSectionPlacement,
  } = useTemplateEngineStore();

  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [preDragSnapshot, setPreDragSnapshot] = useState<{
    left: string[];
    right: string[];
  } | null>(null);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  useEffect(() => {
    if (!moreMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [moreMenuOpen]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const tplMeta = useMemo(() => findResumeTemplateById(templateId), [templateId]);

  const totalPages = useMemo(() => {
    const pages = paginateResumeData(resumeData, templateId, spacing, margins, {
      fontSize,
      marginLevel,
      lineHeightLevel,
      paragraphSpacing,
    });
    return Math.max(1, pages.length || (shouldPaginateResume(resumeData) ? 2 : 1));
  }, [
    resumeData,
    templateId,
    spacing,
    margins,
    fontSize,
    marginLevel,
    lineHeightLevel,
    paragraphSpacing,
  ]);

  const isSingle =
    columnLayout === "single" ||
    (tplMeta?.supportedColumnLayouts?.length === 1 &&
      tplMeta.supportedColumnLayouts[0] === "single");

  const filterVisiblePopulated = (keys: string[]) =>
    keys.filter((k) => {
      const visKey = getVisibilityKey(k);
      if (hiddenSections.includes(k) || hiddenSections.includes(visKey)) return false;
      return getSectionStats(k, resumeData).hasData;
    });

  const visibleLeft = useMemo(
    () => filterVisiblePopulated(leftSections),
    [leftSections, hiddenSections, resumeData]
  );
  const visibleRight = useMemo(
    () => filterVisiblePopulated(rightSections),
    [rightSections, hiddenSections, resumeData]
  );

  // Split visible sections across N miniature pages proportionally by weight
  const pageBuckets = useMemo(() => {
    const pages: { left: string[]; right: string[] }[] = Array.from(
      { length: totalPages },
      () => ({ left: [], right: [] })
    );

    if (totalPages === 1) {
      if (isSingle) {
        pages[0].left = [...visibleLeft, ...visibleRight];
      } else {
        pages[0].left = visibleLeft;
        pages[0].right = visibleRight;
      }
      return pages;
    }

    const distribute = (items: string[], targetKey: "left" | "right") => {
      const totalWeight = items.reduce(
        (acc, k) => acc + getSectionStats(k, resumeData).weight,
        0
      );
      const perPageBudget = Math.max(4, Math.ceil(totalWeight / totalPages));
      let pageIdx = 0;
      let accWeight = 0;

      items.forEach((k, i) => {
        const w = getSectionStats(k, resumeData).weight;
        if (pageIdx < totalPages - 1 && accWeight >= perPageBudget && i > 0) {
          pageIdx += 1;
          accWeight = 0;
        }
        pages[pageIdx][targetKey].push(k);
        accWeight += w;
      });
    };

    if (isSingle) {
      distribute([...visibleLeft, ...visibleRight], "left");
    } else {
      distribute(visibleLeft, "left");
      distribute(visibleRight, "right");
    }
    return pages;
  }, [totalPages, isSingle, visibleLeft, visibleRight, resumeData]);

  if (!isOpen) return null;

  const syncOrder = (nextLeft: string[], nextRight: string[]) => {
    setLeftSections(nextLeft);
    setRightSections(nextRight);
    onReorder([
      "personalInfo",
      ...nextLeft.filter((k) => k !== "personalInfo"),
      ...nextRight.filter((k) => k !== "personalInfo"),
    ]);
  };

  const findColumnOf = (id: string): "left" | "right" | null => {
    if (leftSections.includes(id)) return "left";
    if (rightSections.includes(id)) return "right";
    return null;
  };

  const parseContainerId = (containerId: string): "left" | "right" | null => {
    if (containerId.endsWith("-right")) return "right";
    if (containerId.endsWith("-left") || containerId.endsWith("-single")) return "left";
    return findColumnOf(containerId);
  };

  const handleDragStart = (event: DragStartEvent) => {
    const id = String(event.active.id);
    setActiveDragId(id);
    setPreDragSnapshot({
      left: [...leftSections],
      right: [...rightSections],
    });
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;
    const activeId = String(active.id);
    const overId = String(over.id);
    if (activeId === overId) return;

    const fromCol = findColumnOf(activeId);
    const toCol = parseContainerId(overId);
    if (!fromCol || !toCol || fromCol === toCol || isSingle) return;

    const fromList = fromCol === "left" ? [...leftSections] : [...rightSections];
    const toList = toCol === "left" ? [...leftSections] : [...rightSections];

    const filteredFrom = fromList.filter((k) => k !== activeId);
    const overIndex = toList.indexOf(overId);
    const insertAt = overIndex >= 0 ? overIndex : toList.length;
    toList.splice(insertAt, 0, activeId);

    if (toCol === "left") {
      syncOrder(toList, filteredFrom);
    } else {
      syncOrder(filteredFrom, toList);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragId(null);

    if (!over) {
      if (preDragSnapshot) {
        syncOrder(preDragSnapshot.left, preDragSnapshot.right);
      }
      setPreDragSnapshot(null);
      return;
    }

    const activeId = String(active.id);
    const overId = String(over.id);

    onBeforeArrangeCommit?.();

    const activeCol = findColumnOf(activeId);
    const overCol = parseContainerId(overId);

    if (activeCol && overCol && activeCol === overCol && activeId !== overId) {
      const list = activeCol === "left" ? [...leftSections] : [...rightSections];
      const oldIdx = list.indexOf(activeId);
      const newIdx = list.indexOf(overId);
      if (oldIdx !== -1 && newIdx !== -1 && oldIdx !== newIdx) {
        const reordered = arrayMove(list, oldIdx, newIdx);
        if (activeCol === "left") syncOrder(reordered, rightSections);
        else syncOrder(leftSections, reordered);
      } else if (overId.startsWith("page-") && oldIdx !== -1) {
        const reordered = arrayMove(list, oldIdx, list.length - 1);
        if (activeCol === "left") syncOrder(reordered, rightSections);
        else syncOrder(leftSections, reordered);
      }
    }

    setPreDragSnapshot(null);
  };

  const handleDragCancel = () => {
    setActiveDragId(null);
    if (preDragSnapshot) {
      syncOrder(preDragSnapshot.left, preDragSnapshot.right);
      setPreDragSnapshot(null);
    }
  };

  const handleMobileMove = (secKey: string, delta: -1 | 1) => {
    const col = findColumnOf(secKey);
    if (!col) return;
    const list = col === "left" ? [...leftSections] : [...rightSections];
    const visList = col === "left" ? visibleLeft : visibleRight;
    const visIdx = visList.indexOf(secKey);
    const targetVisIdx = visIdx + delta;
    if (targetVisIdx < 0 || targetVisIdx >= visList.length) return;
    const targetKey = visList[targetVisIdx];
    const oldIdx = list.indexOf(secKey);
    const newIdx = list.indexOf(targetKey);
    if (oldIdx === -1 || newIdx === -1) return;
    onBeforeArrangeCommit?.();
    const moved = arrayMove(list, oldIdx, newIdx);
    if (col === "left") syncOrder(moved, rightSections);
    else syncOrder(leftSections, moved);
  };

  const handleMobileSwapCol = (secKey: string) => {
    const fromCol = findColumnOf(secKey);
    if (!fromCol || isSingle) return;
    onBeforeArrangeCommit?.();
    const nextLeft = leftSections.filter((k) => k !== secKey);
    const nextRight = rightSections.filter((k) => k !== secKey);
    if (fromCol === "left") nextRight.push(secKey);
    else nextLeft.push(secKey);
    syncOrder(nextLeft, nextRight);
  };

  const handleRunArrangeMode = (mode: ArrangeMode) => {
    setMoreMenuOpen(false);
    onBeforeArrangeCommit?.();
    const snapshot: ArrangeLayoutConfigSnapshot = {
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
    const domMeasurement = measureLiveResumeSheet();
    const plan = computeArrangePlan({
      mode,
      resumeData,
      templateId,
      currentConfig: snapshot,
      domMeasurement,
    });
    const cfg = plan.nextConfig;
    setSpacing(cfg.spacing);
    setSpacingLevel(cfg.spacingLevel);
    setMargins(cfg.margins);
    setMarginLevel(cfg.marginLevel);
    setLineHeightLevel(cfg.lineHeightLevel);
    setParagraphSpacing(cfg.paragraphSpacing);
    setFontSize(cfg.fontSize);
    setColumnLayout(cfg.columnLayout);
    syncOrder(cfg.leftSections, cfg.rightSections);
  };

  const handleReset = () => {
    setMoreMenuOpen(false);
    onBeforeArrangeCommit?.();
    resetSectionPlacement();
    syncOrder([...DEFAULT_LEFT_SECTIONS], [...DEFAULT_RIGHT_SECTIONS]);
  };

  const colGridClass = isSingle
    ? "grid-cols-1"
    : columnLayout === "two-col-right"
    ? "grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]"
    : columnLayout === "two-col-balanced"
    ? "grid-cols-2"
    : "grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]";

  return (
    <div
      ref={overlayRef}
      data-testid="rearrange-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Hold & drag the boxes to rearrange the sections"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      className="fixed inset-0 z-[100] bg-[#000000]/45 backdrop-blur-[2px] flex items-center justify-center p-0 md:p-6 overflow-hidden"
    >
      <div
        data-testid="rearrange-modal"
        onClick={(e) => e.stopPropagation()}
        className="w-full h-full md:h-auto md:max-h-[90vh] md:max-w-[760px] bg-white rounded-none md:rounded-2xl border-0 md:border md:border-[#E4E4E7] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-[#E4E4E7] flex items-center justify-between gap-3 shrink-0 bg-white">
          <h2 className="text-base sm:text-lg font-semibold text-[#18181B] m-0">
            Hold &amp; drag the boxes to rearrange the sections
          </h2>

          <div className="flex items-center gap-1.5 shrink-0">
            <div ref={moreRef} className="relative">
              <button
                type="button"
                data-testid="rearrange-more-btn"
                onClick={() => setMoreMenuOpen((v) => !v)}
                aria-label="More layout options"
                className="w-9 h-9 rounded-lg text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F4F5] bg-transparent border border-[#E4E4E7] cursor-pointer inline-flex items-center justify-center"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>

              {moreMenuOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-48 rounded-xl bg-white border border-[#E4E4E7] shadow-xl py-1 z-50 text-xs">
                  <button
                    type="button"
                    onClick={() => handleRunArrangeMode("smart")}
                    className="w-full px-3.5 py-2 text-left text-[#18181B] hover:bg-[#F4F4F5] flex items-center gap-2 cursor-pointer border-none bg-transparent font-medium"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#6D28D9]" />
                    <span>Smart Arrange</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRunArrangeMode("one_page")}
                    className="w-full px-3.5 py-2 text-left text-[#18181B] hover:bg-[#F4F4F5] flex items-center gap-2 cursor-pointer border-none bg-transparent font-medium"
                  >
                    <Minimize2 className="w-3.5 h-3.5 text-[#6D28D9]" />
                    <span>One-Page Fit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRunArrangeMode("balance")}
                    className="w-full px-3.5 py-2 text-left text-[#18181B] hover:bg-[#F4F4F5] flex items-center gap-2 cursor-pointer border-none bg-transparent font-medium"
                  >
                    <Scale className="w-3.5 h-3.5 text-[#6D28D9]" />
                    <span>Balance Columns</span>
                  </button>
                  <div className="my-1 h-px bg-[#E4E4E7]" />
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full px-3.5 py-2 text-left text-[#52525B] hover:bg-[#F4F4F5] flex items-center gap-2 cursor-pointer border-none bg-transparent font-medium"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Layout</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              data-testid="rearrange-close-btn"
              onClick={onClose}
              aria-label="Close rearrange modal"
              className="w-9 h-9 rounded-lg text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F4F5] bg-transparent border-none cursor-pointer inline-flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Miniature Page(s) Stage */}
        <div
          data-lenis-prevent="true"
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-[#F4F4F5] p-4 sm:p-6 space-y-6"
        >
          <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            autoScroll
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
            onDragCancel={handleDragCancel}
          >
            {pageBuckets.map((bucket, pageIdx) => {
              const pageNum = pageIdx + 1;
              return (
                <div key={pageNum} className="max-w-[620px] mx-auto space-y-2">
                  <div className="text-xs font-medium text-[#52525B] text-center">
                    Page {pageNum} of {totalPages}
                  </div>

                  {/* Miniature Resume Sheet */}
                  <div className="bg-white rounded-xl border border-[#E4E4E7] shadow-sm p-4 space-y-3">
                    {/* Locked Header Box on Page 1 */}
                    {pageIdx === 0 && (
                      <div
                        data-testid="rearrange-locked-header"
                        className="w-full rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2.5 flex items-center justify-between gap-2 text-xs font-medium text-[#52525B] select-none"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Lock className="w-3.5 h-3.5 text-[#71717A] shrink-0" />
                          <span className="truncate">Header</span>
                        </div>
                        <span className="text-[11px] text-[#71717A]">Locked</span>
                      </div>
                    )}

                    {/* Columns matching actual template layout */}
                    <div className={`grid gap-3 ${colGridClass}`}>
                      <SortableContext
                        items={bucket.left}
                        strategy={verticalListSortingStrategy}
                      >
                        <DroppableColumn
                          id={`page-${pageNum}-${isSingle ? "single" : "left"}`}
                        >
                          {bucket.left.map((secKey, idx) => {
                            const label = SECTION_NAMES[secKey] || secKey;
                            const stats = getSectionStats(secKey, resumeData);
                            return (
                              <SortableSectionBox
                                key={secKey}
                                secKey={secKey}
                                label={label}
                                weight={stats.weight}
                                column="left"
                                canMoveUp={idx > 0}
                                canMoveDown={idx < bucket.left.length - 1}
                                canSwapColumn={!isSingle}
                                onMoveUp={() => handleMobileMove(secKey, -1)}
                                onMoveDown={() => handleMobileMove(secKey, 1)}
                                onSwapColumn={() => handleMobileSwapCol(secKey)}
                              />
                            );
                          })}
                        </DroppableColumn>
                      </SortableContext>

                      {!isSingle && (
                        <SortableContext
                          items={bucket.right}
                          strategy={verticalListSortingStrategy}
                        >
                          <DroppableColumn id={`page-${pageNum}-right`}>
                            {bucket.right.map((secKey, idx) => {
                              const label = SECTION_NAMES[secKey] || secKey;
                              const stats = getSectionStats(secKey, resumeData);
                              return (
                                <SortableSectionBox
                                  key={secKey}
                                  secKey={secKey}
                                  label={label}
                                  weight={stats.weight}
                                  column="right"
                                  canMoveUp={idx > 0}
                                  canMoveDown={idx < bucket.right.length - 1}
                                  canSwapColumn={true}
                                  onMoveUp={() => handleMobileMove(secKey, -1)}
                                  onMoveDown={() => handleMobileMove(secKey, 1)}
                                  onSwapColumn={() => handleMobileSwapCol(secKey)}
                                />
                              );
                            })}
                          </DroppableColumn>
                        </SortableContext>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            <DragOverlay dropAnimation={{ duration: 150, easing: "ease-out" }}>
              {activeDragId ? (
                <div className="rounded-lg border border-[#6D28D9] bg-white shadow-xl px-3 py-2.5 flex items-center gap-2 text-xs font-semibold text-[#18181B]">
                  <GripVertical className="w-4 h-4 text-[#6D28D9]" />
                  <span>{SECTION_NAMES[activeDragId] || activeDragId}</span>
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        </div>

        {/* Single Footer Button */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-[#E4E4E7] bg-white flex items-center justify-center shrink-0 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            data-testid="rearrange-continue-btn"
            onClick={onClose}
            className="min-h-[44px] px-6 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold border-none cursor-pointer transition-colors duration-150"
          >
            Continue editing
          </button>
        </div>
      </div>
    </div>
  );
}
