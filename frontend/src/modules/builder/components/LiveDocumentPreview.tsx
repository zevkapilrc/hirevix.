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
import { ResumeData, TemplateFont, TemplateSpacing } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import {
  estimateResumeContentHeight,
  shouldPaginateResume,
  paginateResumeData
} from "@/src/modules/templates/utils/resumePaginator";
import { InlineEditProvider } from "./InlineEditContext";
import { AIStudioMode } from "./AIStudioAssistantModal";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";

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

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:8000");

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (typeof window !== "undefined") {
    const token =
      localStorage.getItem("ciq-jwt") ||
      localStorage.getItem("hirevix_auth_token") ||
      localStorage.getItem("token") ||
      localStorage.getItem("access_token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }
  return headers;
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
    leftSections,
    rightSections,
  } = useTemplateEngineStore();
  const [internalZoom, setInternalZoom] = useState<number>(80);
  const [domOverflowDetected, setDomOverflowDetected] = useState<boolean>(false);
  const zoom = controlledZoom !== undefined ? controlledZoom : internalZoom;
  const setZoom = (val: number | ((prev: number) => number)) => {
    const next = typeof val === "function" ? val(zoom) : val;
    if (onChangeZoom) onChangeZoom(next);
    else setInternalZoom(next);
  };
  const paperSize: PaperSize = "a4";
  const [entitlement, setEntitlement] = useState<WatermarkEntitlement | null>(null);
  const [isEntitlementLoading, setIsEntitlementLoading] = useState<boolean>(true);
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
      const pad = availW < 640 ? 20 : availW < 1024 ? 48 : 88;
      const computed = Math.max(30, Math.min(85, Math.floor(((availW - pad) / 794) * 100)));
      setFitZoom(computed);
      if (availW < 768) {
        setInternalZoom(computed);
      }
    };
    updateFit();
    const ro = new ResizeObserver(updateFit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ── Fetch Server-Authoritative Watermark Entitlement ──
  useEffect(() => {
    let isMounted = true;
    async function fetchEntitlement() {
      try {
        setIsEntitlementLoading(true);
        const res = await fetch(`${API_BASE}/api/v1/resume/watermark-entitlement`, {
          headers: getAuthHeaders(),
        });
        if (res.ok) {
          const data: WatermarkEntitlement = await res.json();
          if (isMounted) {
            setEntitlement(data);
          }
        } else {
          // Default to Free watermarked if unauthenticated or error
          if (isMounted) {
            setEntitlement({
              eligible_for_watermark_removal: false,
              plan_id: "FREE",
              subscription_state: "FREE",
              watermark_text: "Created with Hyrevix",
              export_auth_token: "",
            });
          }
        }
      } catch (err) {
        console.warn("Watermark entitlement check fallback to FREE:", err);
        if (isMounted) {
          setEntitlement({
            eligible_for_watermark_removal: false,
            plan_id: "FREE",
            subscription_state: "FREE",
            watermark_text: "Created with Hyrevix",
            export_auth_token: "",
          });
        }
      } finally {
        if (isMounted) {
          setIsEntitlementLoading(false);
        }
      }
    }

    fetchEntitlement();
    return () => {
      isMounted = false;
    };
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
      forceSplit: domOverflowDetected,
    });
  }, [visibleResumeData, templateId, spacing, margins, storeFontSize, marginLevel, lineHeightLevel, domOverflowDetected, leftSections, rightSections]);

  // Automatic Real-Time Page 1 DOM Overflow Observer -> spawns Page 2 automatically
  useEffect(() => {
    const p1 = document.querySelector('#resume-page-sheet-1 .resume-print-page') as HTMLElement | null;
    if (!p1) return;
    const checkOverflow = () => {
      if (pagesData.length === 1 && p1.scrollHeight > 1138) {
        setDomOverflowDetected(true);
      }
    };
    checkOverflow();
    const ro = new ResizeObserver(checkOverflow);
    ro.observe(p1);
    return () => ro.disconnect();
  }, [pagesData.length, visibleResumeData, templateId, spacing, marginLevel, lineHeightLevel, leftSections, rightSections]);

  // Reset manual overflow flag cleanly when content shrinks significantly
  useEffect(() => {
    setDomOverflowDetected(false);
  }, [visibleResumeData.experience?.length, visibleResumeData.projects?.length, templateId]);

  const totalPages = pagesData.length;

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 10, 150));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 10, 30));
  const handleFitToWidth = () => setZoom(fitZoom);
  const handleFitToPage = () => setZoom(Math.min(fitZoom, 65));
  const handleResetZoom = () => setZoom(100);

  // Watermark removal eligibility flag
  const isWatermarkEligible = Boolean(entitlement?.eligible_for_watermark_removal);
  const watermarkText = entitlement?.watermark_text || "Created with Hyrevix";

  return (
    <section
      aria-label="Live Resume Document Preview"
      className={`relative flex flex-col h-full min-h-0 bg-[#FFFFFF] select-none overflow-hidden ${className}`}
    >
      {/* ── Slim Canvas Control Strip (Visible on Mobile Preview or when hideToolbar is false) ── */}
      <div className={`${hideToolbar ? "flex sm:hidden" : "flex"} min-h-10 px-2.5 sm:px-4 py-1 bg-[#FAFAFC] border-b border-[#E2E8F0] items-center justify-between gap-2 shrink-0 z-10 overflow-x-auto no-scrollbar`}>
        {/* Left: Permanent A4 Indicator & Page Navigation */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink-0">
          <div className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-lg bg-white border border-[#E2E8F0] text-[10px] font-bold text-[#2563EB] shrink-0">
            A4 • 210×297mm
          </div>

          <span
            data-testid="preview-page-count-badge"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white sm:bg-[#F8FAFC] border border-[#E2E8F0] text-[10px] font-bold text-[#475569] whitespace-nowrap"
          >
            <span>{totalPages === 1 ? "A4 • 1P" : `A4 • ${totalPages}P`}</span>
          </span>

          {totalPages > 1 && (
            <div
              data-testid="preview-page-jump-nav"
              className="flex items-center gap-1 bg-[#F8FAFC] px-1 py-0.5 rounded-md border border-[#E2E8F0]"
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
                  className="px-1.5 py-0.2 rounded text-[10px] font-bold text-[#2563EB] hover:bg-white hover:shadow-2xs cursor-pointer border-none bg-transparent transition-all"
                  title={`Scroll to Page ${idx + 1}`}
                >
                  P{idx + 1}
                </button>
              ))}
            </div>
          )}

          {onUpdateResumeData && (
            <span className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] pl-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              <span>Click any text on the resume to edit</span>
            </span>
          )}
        </div>

        {/* Right: Clean Zoom controls + Mobile quick actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="flex items-center gap-0.5 bg-[#F8FAFC] px-1.5 py-0.5 rounded-lg border border-[#E2E8F0]">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 30}
              className="p-1 rounded text-[#64748B] hover:text-[#0F172A] disabled:opacity-30 hover:bg-white transition-colors border-none bg-transparent cursor-pointer"
              title="Zoom out (-10%)"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-3 h-3" />
            </button>

            <span className="text-[10px] font-bold text-[#0F172A] px-1 min-w-[32px] text-center">
              {zoom}%
            </span>

            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 150}
              className="p-1 rounded text-[#64748B] hover:text-[#0F172A] disabled:opacity-30 hover:bg-white transition-colors border-none bg-transparent cursor-pointer"
              title="Zoom in (+10%)"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-3 h-3" />
            </button>

            <span className="w-px h-3 bg-[#E2E8F0] mx-0.5" />

            <button
              type="button"
              onClick={handleFitToWidth}
              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded cursor-pointer border-none transition-all ${
                zoom === fitZoom
                  ? "bg-[#2563EB] text-white shadow-2xs"
                  : "text-[#64748B] hover:text-[#0F172A] hover:bg-white"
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
                  ? "bg-[#2563EB] text-white shadow-2xs"
                  : "text-[#64748B] hover:text-[#0F172A] hover:bg-white"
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
              className="sm:hidden h-7 px-2 rounded-md bg-white border border-[#E2E8F0] text-[#0F172A] text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
              title="Rearrange Sections"
            >
              <Layers className="w-3 h-3 text-[#6941F5]" />
              <span>Order</span>
            </button>
          )}

          {onDownloadPDF && (
            <button
              type="button"
              onClick={onDownloadPDF}
              disabled={isExportingPDF}
              className="sm:hidden h-7 inline-flex items-center gap-1 px-2.5 rounded-md bg-[#2563EB] text-white text-[10px] font-bold border-none cursor-pointer"
              title="Download PDF"
            >
              <Download className="w-3 h-3" />
              <span>PDF</span>
            </button>
          )}
        </div>
      </div>

      {/* ── Clean Empty Dotted Studio Canvas (Differentiates Canvas vs A4 Sheet) ── */}
      <div
        ref={containerRef}
        data-lenis-prevent="true"
        data-testid="live-preview-canvas-backdrop"
        style={{
          backgroundColor: "#F8FAFC",
          backgroundImage: "radial-gradient(#CBD5E1 1.2px, transparent 1.2px)",
          backgroundSize: "18px 18px",
        }}
        className="flex-1 min-h-0 overflow-auto overscroll-contain px-2.5 py-4 sm:px-6 md:px-8 sm:py-8 flex flex-col items-center justify-start print:bg-white print:p-0 print:[background-image:none]"
      >
        {isRearrangeMode && (
          <div
            data-testid="on-sheet-rearrange-banner"
            className="mb-4 px-3.5 py-2 rounded-xl bg-[#0F172A] text-white shadow-lg flex items-center gap-3 text-xs z-30 shrink-0 print:hidden"
          >
            <Layers className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="font-semibold">
              Rearrange Mode: Drag any heading anywhere on the A4 sheet or use ↑ ↓ ⇄
            </span>
            {onRearrange && (
              <button
                type="button"
                onClick={onRearrange}
                className="px-2 py-0.5 rounded-md bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold border-none cursor-pointer"
              >
                Column Board
              </button>
            )}
            {onToggleRearrangeMode && (
              <button
                type="button"
                onClick={onToggleRearrangeMode}
                className="px-2.5 py-0.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11px] font-bold border-none cursor-pointer"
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
              width: `${paperDimensions.width * (zoom / 100)}px`,
              minHeight: `${(totalPages * paperDimensions.minHeight + (totalPages - 1) * 24) * (zoom / 100)}px`,
            }}
            className="relative block shrink-0 mb-8 transition-all duration-150"
          >
            <div
              id="resume-live-preview-paper"
              data-testid="resume-live-preview-paper"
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
                className="hidden sm:flex flex-col gap-1.5 absolute -right-12 top-2 bg-white p-1 rounded-xl shadow-sm border border-[#E2E8F0] z-20 print:hidden select-none"
              >
                {onToggleExpand && (
                  <button
                    type="button"
                    onClick={onToggleExpand}
                    className="w-8 h-8 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer border-none"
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
                    className="w-8 h-8 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#0F172A] hover:text-[#6941F5] flex items-center justify-center transition-colors cursor-pointer border-none"
                    title="Download PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                )}
                {onAddSection && (
                  <button
                    type="button"
                    onClick={onAddSection}
                    className="w-8 h-8 rounded-lg bg-[#F8FAFC] hover:bg-[#FAF8FF] text-[#6941F5] flex items-center justify-center transition-colors cursor-pointer border-none"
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
                        ? "bg-[#6941F5] text-white"
                        : "bg-white hover:bg-[#FAF8FF] text-[#0F172A] hover:text-[#6941F5]"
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
                    className="w-8 h-8 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#2563EB] flex items-center justify-center transition-colors cursor-pointer border-none"
                    title="AI Resume Copilot"
                  >
                    <Sparkles className="w-4 h-4" />
                  </button>
                )}
                <div className="w-6 h-px bg-[#E2E8F0] mx-auto my-0.5" />
                <div
                  className="w-8 h-7 rounded-md bg-[#F8FAFC] text-[#475569] font-bold text-[10px] flex items-center justify-center"
                  title="Page Count"
                >
                  1/{totalPages}
                </div>
                {qualityScore !== undefined && (
                  <div
                    className="w-8 h-7 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-extrabold text-[10px] flex items-center justify-center"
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
                        <div className="h-px bg-[#E2E8F0] flex-1" />
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8] px-2">
                          Page {pageNum} of {totalPages}
                        </span>
                        <div className="h-px bg-[#E2E8F0] flex-1" />
                      </div>
                    )}

                    {/* Physical A4 / Letter Sheet */}
                    <div
                      id={`resume-page-sheet-${pageNum}`}
                      data-testid={`resume-page-sheet-${pageNum}`}
                      style={{
                        width: `${paperDimensions.width}px`,
                        minHeight: `${paperDimensions.minHeight}px`,
                      }}
                      className="resume-sheet-container relative bg-white border border-[#CBD5E1]/80 shadow-[0_8px_28px_rgba(15,23,42,0.07)] print:shadow-none print:m-0 print:p-0 print:border-none print:w-full transition-all duration-150"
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
