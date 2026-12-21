"use client";

import React, { useState, useRef, useMemo, useEffect } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  FileCheck,
  FileText,
  Download,
  Loader2,
  Eye,
  Columns,
  Sparkles,
  ChevronRight,
  Settings2,
  ShieldCheck,
  RotateCcw,
  Plus,
  Layers,
  MessageSquare
} from "lucide-react";
import { ResumeData, TemplateFont, TemplateSpacing, TypographyElementKey } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { CanvasSelectionToolbar } from "./CanvasSelectionToolbar";
import {
  estimateResumeContentHeight,
  shouldPaginateResume,
  paginateResumeData
} from "@/src/modules/templates/utils/resumePaginator";
import { InlineEditProvider } from "./InlineEditContext";
import { AIStudioMode } from "./AIStudioAssistantModal";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  useStudioEntitlement,
  HIREVIX_STUDIO_WATERMARK_TEXT,
} from "../hooks/useStudioEntitlement";

export type PaperSize = "a4" | "letter";

export interface WatermarkEntitlement {
  eligible_for_watermark_removal: boolean;
  plan_id: string;
  subscription_state: string;
  watermark_text: string;
  export_auth_token: string;
}

interface LiveDocumentPreviewProps {
  resumeData: ResumeData;
  hiddenSections?: string[];
  templateId: string;
  themeId: string;
  font: TemplateFont;
  spacing: TemplateSpacing;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onOpenCustomizer?: () => void;
  onDownloadPDF?: () => void;
  isExportingPDF?: boolean;
  onAddSection?: () => void;
  onRearrange?: () => void;
  isRearrangeMode?: boolean;
  onToggleRearrangeMode?: () => void;
  onToggleSectionVisibility?: (sectionKey: string) => void;
  onOpenAI?: () => void;
  qualityScore?: number;
  onUpdateResumeData?: (updater: (prev: ResumeData) => ResumeData) => void;
  onFocusSection?: (sectionKey: string) => void;
  onOpenAIAssistant?: (
    text: string,
    context: string,
    mode: AIStudioMode,
    onApply: (improved: string) => void
  ) => void;
  zoom?: number;
  onChangeZoom?: (z: number) => void;
  paperSize?: PaperSize;
  onChangePaperSize?: (s: PaperSize) => void;
  hideToolbar?: boolean;
  isPrintOnly?: boolean;
  className?: string;
}

export function LiveDocumentPreview({
  resumeData,
  hiddenSections = [],
  templateId,
  themeId,
  font,
  spacing,
  isExpanded = false,
  onToggleExpand,
  onOpenCustomizer,
  onDownloadPDF,
  isExportingPDF = false,
  onAddSection,
  onRearrange,
  isRearrangeMode = false,
  onToggleRearrangeMode,
  onToggleSectionVisibility,
  onOpenAI,
  qualityScore,
  onUpdateResumeData,
  onFocusSection,
  onOpenAIAssistant,
  zoom: controlledZoom,
  onChangeZoom,
  hideToolbar = false,
  isPrintOnly = false,
  className = "",
}: LiveDocumentPreviewProps) {
  const {
    moveSectionBetweenColumns,
    reorderSectionInColumn,
    margins,
    marginLevel,
    fontSize: storeFontSize,
    lineHeightLevel,
    spacingLevel,
    paragraphSpacing,
    columnLayout,
    leftSections,
    rightSections,
    setSelectedCanvasItem,
  } = useTemplateEngineStore();
  const [internalZoom, setInternalZoom] = useState<number>(80);
  const [domOverflowDetected, setDomOverflowDetected] = useState<boolean>(false);
  const zoom = isPrintOnly ? 100 : (controlledZoom !== undefined ? controlledZoom : internalZoom);
  const setZoom = (val: number | ((prev: number) => number)) => {
    const next = typeof val === "function" ? val(zoom) : val;
    if (onChangeZoom) onChangeZoom(next);
    else setInternalZoom(next);
  };
  const paperSize: PaperSize = "a4";
  const { isPro: isWatermarkEligible, watermarkText } = useStudioEntitlement();
  const [documentContentHeight, setDocumentContentHeight] = useState<number>(1123);

  const containerRef = useRef<HTMLDivElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);
  const [fitZoom, setFitZoom] = useState<number>(80);

  // Measure live container width to guarantee zero horizontal overflow on mobile/tablet
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const updateFit = () => {
      const availW = el.clientWidth;
      if (!availW) return;
      const pad = availW < 640 ? 24 : availW < 1024 ? 48 : 88;
      const computed = Math.max(30, Math.min(85, Math.floor(((availW - pad) / 794) * 100)));
      setFitZoom(computed);
      if (availW < 768) {
        if (onChangeZoom) onChangeZoom(computed);
        else setInternalZoom(computed);
      }
    };
    updateFit();
    const ro = new ResizeObserver(updateFit);
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Compute filtered resume data that omits hidden sections WITHOUT mutating real data
  const visibleResumeData: ResumeData = useMemo(() => {
    const copy: ResumeData = { ...resumeData };

    if (hiddenSections.includes("summary")) {
      copy.summary = "";
    }
    if (hiddenSections.includes("experience")) {
      copy.experience = [];
    }
    if (hiddenSections.includes("education")) {
      copy.education = [];
    }
    if (hiddenSections.includes("technicalSkills") || hiddenSections.includes("softSkills")) {
      const skillsCopy = { ...copy.skills };
      if (hiddenSections.includes("technicalSkills")) {
        skillsCopy.technical = [];
        skillsCopy.frameworks = [];
        skillsCopy.tools = [];
        skillsCopy.languages = [];
      }
      if (hiddenSections.includes("softSkills")) {
        skillsCopy.soft = [];
      }
      copy.skills = skillsCopy;
    }
    if (hiddenSections.includes("projects")) {
      copy.projects = [];
    }
    if (hiddenSections.includes("certifications")) {
      copy.certifications = [];
    }
    if (hiddenSections.includes("internships")) {
      copy.training = [];
    }
    if (hiddenSections.includes("achievements")) {
      copy.achievements = [];
    }
    if (hiddenSections.includes("publications")) {
      copy.publications = [];
    }
    if (hiddenSections.includes("volunteer")) {
      copy.volunteer = [];
    }
    if (hiddenSections.includes("languages")) {
      copy.languages = [];
    }
    if (hiddenSections.includes("customSections")) {
      copy.customSections = [];
    }

    return copy;
  }, [resumeData, hiddenSections]);

  // Permanent A4 Paper Dimensions: 210mm x 297mm (794px x 1123px at 96 DPI)
  const paperDimensions = useMemo(() => {
    return {
      width: 794,
      minHeight: 1123,
      pageHeightPx: 1123,
      name: "A4",
    };
  }, []);

  // Intelligent Multi-Page Auto-Splitting & Continuation Flow (Reacts to Font Size, Margins & Layout)
  const pagesData: ResumeData[] = useMemo(() => {
    return paginateResumeData(visibleResumeData, templateId, spacing, margins, {
      fontSize: storeFontSize,
      marginLevel,
      lineHeightLevel,
      paragraphSpacing,
      forceSplit: domOverflowDetected,
    });
  }, [
    visibleResumeData,
    templateId,
    spacing,
    margins,
    storeFontSize,
    marginLevel,
    lineHeightLevel,
    paragraphSpacing,
    domOverflowDetected,
    leftSections,
    rightSections,
  ]);

  // Automatic Real-Time Page 1 DOM Overflow Observer -> spawns Page 2 automatically
  useEffect(() => {
    const p1 = document.querySelector('#resume-page-sheet-1 .resume-print-page') as HTMLElement | null;
    if (!p1) return;
    const checkOverflow = () => {
      if (pagesData.length === 1 && p1.scrollHeight > 1142) {
        setDomOverflowDetected(true);
      }
    };
    const raf = window.requestAnimationFrame(checkOverflow);
    const ro = new ResizeObserver(checkOverflow);
    ro.observe(p1);
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [pagesData.length, visibleResumeData, templateId, spacing, spacingLevel, marginLevel, lineHeightLevel, paragraphSpacing, storeFontSize, columnLayout, leftSections, rightSections]);

  // Reset overflow flag whenever layout geometry or content changes so 1-page optimization recovers cleanly
  useEffect(() => {
    setDomOverflowDetected(false);
  }, [
    visibleResumeData,
    templateId,
    spacing,
    spacingLevel,
    margins,
    marginLevel,
    lineHeightLevel,
    paragraphSpacing,
    storeFontSize,
    columnLayout,
    leftSections,
    rightSections,
  ]);

  const totalPages = pagesData.length;

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 10, 150));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 10, 30));
  const handleFitToWidth = () => setZoom(fitZoom);
  const handleFitToPage = () => setZoom(Math.min(fitZoom, 65));
  const handleResetZoom = () => setZoom(100);

  const resolvedWatermarkText = watermarkText || HIREVIX_STUDIO_WATERMARK_TEXT;

  return (
    <section
      aria-label="Live Resume Document Preview"
      className={`relative flex flex-col h-full min-h-0 bg-[#FFFFFF] select-none overflow-hidden ${className}`}
    >
      {/* ── Slim Canvas Control Strip (Visible on Mobile Preview or when hideToolbar is false) ── */}
      <div className={`${hideToolbar ? "flex sm:hidden" : "flex"} min-h-10 px-2.5 sm:px-4 py-1 bg-[#F7F5F2] border-b border-[#E6E1EC] items-center justify-between gap-2 shrink-0 z-10 overflow-x-auto no-scrollbar`}>
        {/* Left: Permanent A4 Indicator & Page Navigation */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink-0">
          <div className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-bold text-[#5F4A8B] shrink-0">
            A4 • 210×297mm
          </div>

          <span
            data-testid="preview-page-count-badge"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-bold text-[#28252D] whitespace-nowrap"
          >
            <span>{totalPages === 1 ? "A4 • 1P" : `A4 • ${totalPages}P`}</span>
          </span>

          {totalPages > 1 && (
            <div
              data-testid="preview-page-jump-nav"
              className="flex items-center gap-1 bg-[#FFFFFF] px-1 py-0.5 rounded-md border border-[#E6E1EC]"
            >
              {pagesData.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    document
                      .getElementById(`resume-page-sheet-${idx + 1}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="px-1.5 py-0.2 rounded text-[10px] font-bold text-[#5F4A8B] hover:bg-[#E8DFF0] cursor-pointer border-none bg-transparent transition-all"
                  title={`Scroll to Page ${idx + 1}`}
                >
                  P{idx + 1}
                </button>
              ))}
            </div>
          )}

          {onUpdateResumeData && (
            <span className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-medium text-[#7E778B] pl-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
              <span>Click text to edit · Click section to style</span>
            </span>
          )}
          {domOverflowDetected && totalPages > 1 && (
            <span className="hidden lg:inline-flex items-center px-2 py-0.5 rounded-md bg-[#FEF8D4] border border-[#E5D89B] text-[#49376F] text-[10px] font-bold">
              Auto-Flow {totalPages}P
            </span>
          )}
        </div>

        {/* Right: Clean Zoom controls + Mobile quick actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="flex items-center gap-0.5 bg-[#FFFFFF] px-1.5 py-0.5 rounded-lg border border-[#E6E1EC]">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 30}
              className="p-1 rounded text-[#575163] hover:text-[#28252D] disabled:opacity-30 hover:bg-[#E8DFF0] transition-colors border-none bg-transparent cursor-pointer"
              title="Zoom out (-10%)"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-3 h-3" />
            </button>

            <span className="text-[10px] font-bold text-[#28252D] px-1 min-w-[32px] text-center">
              {zoom}%
            </span>

            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 150}
              className="p-1 rounded text-[#575163] hover:text-[#28252D] disabled:opacity-30 hover:bg-[#E8DFF0] transition-colors border-none bg-transparent cursor-pointer"
              title="Zoom in (+10%)"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-3 h-3" />
            </button>

            <span className="w-px h-3 bg-[#E6E1EC] mx-0.5" />

            <button
              type="button"
              onClick={handleFitToWidth}
              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded cursor-pointer border-none transition-all ${
                zoom === fitZoom
                  ? "bg-[#5F4A8B] text-white shadow-2xs"
                  : "text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0]"
              }`}
              title={`Fit width (${fitZoom}%)`}
            >
              Fit
            </button>

            <button
              type="button"
              onClick={handleResetZoom}
              className={`hidden sm:inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded cursor-pointer border-none transition-all ${
                zoom === 100
                  ? "bg-[#5F4A8B] text-white shadow-2xs"
                  : "text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0]"
              }`}
              title="Actual A4 scale (100%)"
            >
              100%
            </button>
          </div>

          {(onRearrange || onToggleRearrangeMode) && (
            <button
              type="button"
              onClick={onRearrange || onToggleRearrangeMode}
              className="sm:hidden h-7 px-2 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
              title="Rearrange Sections"
            >
              <Layers className="w-3 h-3 text-[#5F4A8B]" />
              <span>Order</span>
            </button>
          )}

          {onToggleExpand && (
            <button
              type="button"
              onClick={onToggleExpand}
              className="sm:hidden h-7 w-7 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] inline-flex items-center justify-center cursor-pointer"
              title={isExpanded ? "Exit Fullscreen" : "Fullscreen Preview"}
              aria-label="Toggle Fullscreen Preview"
            >
              {isExpanded ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
            </button>
          )}

          {onDownloadPDF && (
            <button
              type="button"
              onClick={onDownloadPDF}
              disabled={isExportingPDF}
              className="hidden sm:hidden"
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      {/* ── Neutral Architectural Studio Paper Canvas ── */}
      <div
        ref={containerRef}
        data-lenis-prevent="true"
        data-testid="live-preview-canvas-backdrop"
        onClick={() => {
          if (!isPrintOnly) setSelectedCanvasItem(null);
        }}
        style={{
          backgroundColor: "#F4F3F6",
          backgroundImage: "radial-gradient(#DDD8E5 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
        className="flex-1 min-h-0 overflow-auto overscroll-contain px-3 py-3 sm:px-6 md:px-7 sm:py-5 flex flex-col items-center justify-start print:bg-white print:p-0 print:[background-image:none]"
      >
        {!isPrintOnly && (
          <CanvasSelectionToolbar
            onFocusSection={onFocusSection}
            onOpenAIAssistant={onOpenAIAssistant}
            onToggleSectionVisibility={onToggleSectionVisibility}
            onAddSection={onAddSection}
            onRearrange={onRearrange}
          />
        )}
        {isRearrangeMode && (
          <div
            data-testid="on-sheet-rearrange-banner"
            className="mb-3 px-3 py-1.5 rounded-xl bg-[#174C3C] border border-[#113A2E] text-white shadow-md flex items-center gap-2.5 text-xs z-30 shrink-0 print:hidden"
          >
            <Layers className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
            <span className="font-semibold">
              Rearrange Mode: Drag any heading anywhere on the A4 sheet or use ↑ ↓ ⇄
            </span>
            {onRearrange && (
              <button
                type="button"
                onClick={onRearrange}
                className="px-2 py-0.5 rounded-md bg-[#E8DFF0] hover:bg-[#E6E1EC] text-[#28252D] text-[11px] font-bold border border-[#E6E1EC] cursor-pointer"
              >
                Column Board
              </button>
            )}
            {onToggleRearrangeMode && (
              <button
                type="button"
                onClick={onToggleRearrangeMode}
                className="px-2.5 py-0.5 rounded-md bg-[#28252D] hover:bg-white text-[#FFFFFF] text-[11px] font-bold border-none cursor-pointer"
              >
                Done
              </button>
            )}
          </div>
        )}

        <InlineEditProvider
          isInteractive={Boolean(onUpdateResumeData)}
          isRearrangeMode={isRearrangeMode}
          resumeData={resumeData}
          onUpdateResumeData={onUpdateResumeData || (() => {})}
          onFocusSection={onFocusSection}
          onOpenAIAssistant={onOpenAIAssistant}
          onMoveSectionBetweenColumns={moveSectionBetweenColumns}
          onReorderSectionInColumn={reorderSectionInColumn}
          onToggleSectionVisibility={onToggleSectionVisibility}
        >
          {/* Scaling Wrapper Box: sets exact bounding box dimensions for zoom level */}
          <div
            style={{
              width: isPrintOnly ? "100%" : `${paperDimensions.width * (zoom / 100)}px`,
              minHeight: isPrintOnly ? "auto" : `${(totalPages * paperDimensions.minHeight + (totalPages - 1) * 24) * (zoom / 100)}px`,
            }}
            className="relative block shrink-0 mb-8 print:mb-0 transition-all duration-150"
          >
            <div
              id={isPrintOnly ? "hirevix-print-paper" : "resume-live-preview-paper"}
              data-testid={isPrintOnly ? "hirevix-print-paper" : "resume-live-preview-paper"}
              onClick={(e) => e.stopPropagation()}
              onClickCapture={(e) => {
                if (isPrintOnly || !onUpdateResumeData) return;
                const target = e.target as HTMLElement | null;
                if (!target) return;
                if (target.closest("[data-canvas-photo]") || target.closest("[data-canvas-block]")) {
                  return;
                }
                const secEl = target.closest("[data-canvas-section]") as HTMLElement | null;
                const secKey = secEl?.getAttribute("data-canvas-section") || undefined;
                const SECTION_LABELS: Record<string, string> = {
                  personalInfo: "Personal Info",
                  summary: "Summary",
                  objective: "Objective",
                  experience: "Experience",
                  projects: "Projects",
                  skills: "Skills",
                  education: "Education",
                  certifications: "Certifications",
                  achievements: "Achievements",
                  languages: "Languages",
                  training: "Training",
                  publications: "Publications",
                  volunteer: "Volunteer",
                  customSections: "Custom Section",
                };
                if (target.closest("h1")) {
                  setSelectedCanvasItem({
                    kind: "element",
                    id: "nameHeader",
                    elementKey: "nameHeader",
                    label: "Candidate Name",
                    sectionKey: "personalInfo",
                  });
                  return;
                }
                if (target.closest("header p:first-of-type")) {
                  setSelectedCanvasItem({
                    kind: "element",
                    id: "headline",
                    elementKey: "headline",
                    label: "Headline",
                    sectionKey: "personalInfo",
                  });
                  return;
                }
                if (target.closest("[data-resume-skills], .skill-pill, .badge-skill")) {
                  setSelectedCanvasItem({
                    kind: "element",
                    id: "skills",
                    elementKey: "skills",
                    label: "Skills Style",
                    sectionKey: secKey || "skills",
                  });
                  return;
                }
                if (target.closest("h2")) {
                  setSelectedCanvasItem({
                    kind: "element",
                    id: "sectionHeading",
                    elementKey: "sectionHeading",
                    label: secKey ? `${SECTION_LABELS[secKey] || secKey} Heading` : "Section Heading",
                    sectionKey: secKey,
                  });
                  return;
                }
                if (target.closest("h3")) {
                  setSelectedCanvasItem({
                    kind: "element",
                    id: "jobTitle",
                    elementKey: "jobTitle",
                    label: "Role / Entry Title",
                    sectionKey: secKey,
                  });
                  return;
                }
                if (secKey) {
                  setSelectedCanvasItem({
                    kind: "section",
                    id: secKey,
                    sectionKey: secKey,
                    elementKey: "body" as TypographyElementKey,
                    label: SECTION_LABELS[secKey] || secKey,
                  });
                  return;
                }
                if (target.closest("header")) {
                  setSelectedCanvasItem({
                    kind: "section",
                    id: "personalInfo",
                    sectionKey: "personalInfo",
                    elementKey: "nameHeader",
                    label: "Personal Header",
                  });
                }
              }}
              style={{
                transform: `scale(${zoom / 100})`,
                transformOrigin: "top left",
                width: `${paperDimensions.width}px`,
              }}
              className="transition-transform duration-150 ease-out flex flex-col items-center print:shadow-none print:m-0 print:p-0 print:border-none print:w-full relative shrink-0 select-text"
            >
              {/* Floating Vertical Document Action Strip */}
              <div
                data-html2pdf-ignore="true"
                className="hidden sm:flex flex-col gap-1 absolute -right-11 top-2 bg-white p-1 rounded-xl shadow-[0_8px_24px_-8px_rgba(40,37,45,0.16)] border border-[#E6E1EC] z-20 print:hidden select-none"
              >
                {onToggleExpand && (
                  <button
                    type="button"
                    onClick={onToggleExpand}
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#575163] hover:text-[#28252D] flex items-center justify-center transition-colors cursor-pointer border-none"
                    title={isExpanded ? "Show side panels" : "Focus mode (hide side panels)"}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                )}
                {onDownloadPDF && (
                  <button
                    type="button"
                    data-testid="studio-download-pdf-btn"
                    onClick={onDownloadPDF}
                    disabled={isExportingPDF}
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#28252D] hover:text-[#5F4A8B] flex items-center justify-center transition-colors cursor-pointer border-none"
                    title="Download PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                )}
                {onAddSection && (
                  <button
                    type="button"
                    onClick={onAddSection}
                    className="w-8 h-8 rounded-lg bg-[#E8DFF0] hover:bg-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center transition-colors cursor-pointer border-none"
                    title="Add Section to Resume"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                )}
                {(onRearrange || onToggleRearrangeMode) && (
                  <button
                    type="button"
                    data-testid="studio-side-rearrange-btn"
                    onClick={onRearrange || onToggleRearrangeMode}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer border-none ${
                      isRearrangeMode
                        ? "bg-[#5F4A8B] text-white"
                        : "bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#28252D] hover:text-[#5F4A8B]"
                    }`}
                    title="Hold & Drag Sections to Rearrange"
                  >
                    <Layers className="w-4 h-4" />
                  </button>
                )}
                {onOpenAI && (
                  <button
                    type="button"
                    onClick={onOpenAI}
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center transition-colors cursor-pointer border-none"
                    title="AI Resume Copilot"
                  >
                    <Sparkles className="w-4 h-4" />
                  </button>
                )}
                <div className="w-6 h-px bg-[#E6E1EC] mx-auto my-0.5" />
                <div
                  className="w-8 h-7 rounded-md bg-[#F7F5F2] text-[#575163] font-bold text-[10px] flex items-center justify-center"
                  title="Page Count"
                >
                  1/{totalPages}
                </div>
                {qualityScore !== undefined && (
                  <div
                    className="w-8 h-7 rounded-md bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6] font-extrabold text-[10px] flex items-center justify-center"
                    title={`ATS Quality Score: ${qualityScore}/100`}
                  >
                    {qualityScore}
                  </div>
                )}
              </div>

              {pagesData.map((pageData, index) => {
                const pageNum = index + 1;

                return (
                  <React.Fragment key={pageNum}>
                    {/* Clean Subtle Page Separator (Multi-page only) */}
                    {index > 0 && (
                      <div
                        data-testid="resume-page-break-seam"
                        data-html2pdf-ignore="true"
                        className="my-5 flex items-center justify-center gap-3 select-none print:hidden w-full max-w-[794px]"
                      >
                        <div className="h-px bg-[#E6E1EC] flex-1" />
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7E778B] px-2">
                          Page {pageNum} of {totalPages}
                        </span>
                        <div className="h-px bg-[#E6E1EC] flex-1" />
                      </div>
                    )}

                    {/* Physical A4 / Letter Sheet — PRESERVED CRISP WHITE PAPER */}
                    <div
                      id={`resume-page-sheet-${pageNum}`}
                      data-testid={`resume-page-sheet-${pageNum}`}
                      data-resume-paper="true"
                      style={{
                        width: `${paperDimensions.width}px`,
                        minHeight: `${paperDimensions.minHeight}px`,
                      }}
                      className="hirevix-paper-preserve resume-sheet-container relative bg-white border border-[#E2DCEB] shadow-[0_12px_32px_-12px_rgba(40,37,45,0.18),0_2px_6px_rgba(40,37,45,0.06)] print:shadow-none print:m-0 print:p-0 print:border-none print:w-full transition-all duration-150"
                    >
                      <div className="w-full h-full relative">
                        <ResumeTemplateRenderer
                          data={pageData}
                          templateId={templateId}
                          themeId={themeId}
                          font={font}
                          spacing={spacing}
                          scale={1}
                          pageNumber={pageNum}
                          totalPages={totalPages}
                          ignoreTransientPreview={isPrintOnly}
                          className="w-full h-full"
                        />
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </InlineEditProvider>
      </div>
    </section>
  );
}
