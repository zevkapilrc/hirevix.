"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FileText,
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Download,
  ZoomIn,
  ZoomOut,
  Columns2,
  FileEdit,
  Sparkles,
  Link2,
  ChevronDown,
  ChevronUp,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import type { ResumeData } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { recommendTemplateProfile } from "@/src/modules/templates/utils/resumeDataAdapter";
import { paginateResumeData } from "@/src/modules/templates/utils/resumePaginator";
import { cn } from "@/lib/utils";

export interface WordDiffSegment {
  type: "unchanged" | "removed" | "added";
  text: string;
}

export interface OptimizationChangeItem {
  id: string;
  priority: string;
  category: string;
  section: string;
  title: string;
  problem?: string;
  original_text: string;
  optimized_text: string;
  reason: string;
  expected_benefit?: string;
  confidence?: number;
  evidence_source?: string;
  change_type: string;
  requires_user_input?: boolean;
  word_diffs?: WordDiffSegment[];
  applied?: boolean;
  dismissed?: boolean;
}

export interface ComparisonSummaryStats {
  total_changes?: number;
  content_changes?: number;
  grammar_corrections?: number;
  formatting_improvements?: number;
  added_sections?: number;
  needs_user_verification?: number;
  unresolved_issues?: number;
}

export interface OptimizationValidationReport {
  validated?: boolean;
  facts_preserved?: boolean;
  dates_preserved?: boolean;
  no_fabricated_metrics?: boolean;
  no_unverified_skills?: boolean;
  missing_facts?: string[];
  date_mismatches?: string[];
  unverified_skills?: string[];
  hallucinated_metrics?: string[];
  unverified_fields?: string[];
  original_ats_score?: number | null;
  optimized_ats_score?: number | null;
  score_delta?: number | null;
  resolved_issues?: string[];
  remaining_issues?: string[];
  checks?: { name: string; passed: boolean }[];
  disclaimer?: string;
}

interface UploadedResumePreviewCardProps {
  fileName: string;
  resumeData: ResumeData;
  optimizedData?: ResumeData | null;
  targetRole?: string;
  rawText?: string;
  originalFileUrl?: string | null;
  originalFileType?: string | null;
  optimizationChanges?: OptimizationChangeItem[];
  comparisonSummary?: ComparisonSummaryStats | null;
  optimizationValidation?: OptimizationValidationReport | null;
  highlightedLine?: number | null;
  highlightedLines?: number[];
  lineNotes?: Record<number, { label: string; issueId?: string }>;
  onSelectIssue?: (issueId: string) => void;
  onViewInBuilder?: () => void;
  onApplyValidatedChanges?: () => void;
  className?: string;
}

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

export function UploadedResumePreviewCard({
  fileName,
  resumeData,
  optimizedData,
  targetRole,
  rawText = "",
  originalFileUrl,
  originalFileType,
  optimizationChanges = [],
  comparisonSummary,
  optimizationValidation,
  highlightedLine = null,
  highlightedLines = [],
  lineNotes = {},
  onSelectIssue,
  onViewInBuilder,
  className,
}: UploadedResumePreviewCardProps) {
  const hasOptimized = Boolean(
    optimizedData &&
      (optimizedData.personalInfo?.fullName ||
        (optimizedData.experience && optimizedData.experience.length > 0) ||
        optimizedData.summary ||
        (optimizedData.projects && optimizedData.projects.length > 0))
  );

  const [docStage, setDocStage] = useState<"before" | "after" | "split">(
    hasOptimized ? "after" : "before"
  );
  const [beforeFormat, setBeforeFormat] = useState<"document" | "text">("document");
  const [syncScroll, setSyncScroll] = useState(true);
  const [zoomMultiplier, setZoomMultiplier] = useState(1);
  const [currentPage, setCurrentPage] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isChangesExpanded, setIsChangesExpanded] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfExportError, setPdfExportError] = useState<string | null>(null);

  const previewHostRef = useRef<HTMLDivElement>(null);
  const splitHostRef = useRef<HTMLDivElement>(null);
  const modalHostRef = useRef<HTMLDivElement>(null);
  const pdfExportSourceRef = useRef<HTMLDivElement>(null);
  const beforeScrollRef = useRef<HTMLDivElement>(null);
  const afterScrollRef = useRef<HTMLDivElement>(null);
  const scrollingRef = useRef<"before" | "after" | null>(null);
  const rawLineRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const [containerWidth, setContainerWidth] = useState(380);
  const [splitWidth, setSplitWidth] = useState(190);
  const [modalWidth, setModalWidth] = useState(720);

  const activeOptimizedData = useMemo(
    () => optimizedData || resumeData,
    [optimizedData, resumeData]
  );

  const templateProfile = useMemo(
    () => recommendTemplateProfile(activeOptimizedData, targetRole),
    [activeOptimizedData, targetRole]
  );

  const paginatedOptimizedPages = useMemo(() => {
    const pages = paginateResumeData(
      activeOptimizedData,
      templateProfile.spacing,
      templateProfile.templateId
    );
    return pages.length > 0 ? pages : [activeOptimizedData];
  }, [activeOptimizedData, templateProfile.spacing, templateProfile.templateId]);

  const rawLinesList = useMemo(() => {
    if (!rawText) return [];
    return rawText
      .split(/\r?\n/)
      .slice(0, 140)
      .map((line, i) => ({
        lineNum: i + 1,
        text: line,
        note: lineNotes[i + 1],
      }));
  }, [rawText, lineNotes]);

  const hasStructuredOriginal = useMemo(() => {
    return Boolean(
      resumeData?.personalInfo?.fullName ||
        (resumeData?.experience && resumeData.experience.length > 0) ||
        resumeData?.summary
    );
  }, [resumeData]);

  const fileExt = useMemo(() => {
    const explicit = (originalFileType || "").toLowerCase().replace(/^\./, "");
    if (explicit) return explicit;
    const dot = fileName.lastIndexOf(".");
    return dot >= 0 ? fileName.slice(dot + 1).toLowerCase() : "";
  }, [originalFileType, fileName]);

  const isBinaryPdf = Boolean(originalFileUrl && fileExt === "pdf");
  const isBinaryImage = Boolean(
    originalFileUrl && ["png", "jpg", "jpeg", "webp"].includes(fileExt)
  );

  const totalPages = useMemo(() => {
    if (docStage === "after") {
      return Math.max(1, paginatedOptimizedPages.length);
    }
    if (isBinaryPdf || isBinaryImage) {
      return 1;
    }
    const lineCount = Math.max(1, rawLinesList.length);
    return Math.max(1, Math.min(3, Math.ceil(lineCount / 48)));
  }, [docStage, paginatedOptimizedPages.length, isBinaryPdf, isBinaryImage, rawLinesList.length]);

  useEffect(() => {
    if (currentPage >= totalPages) {
      setCurrentPage(Math.max(0, totalPages - 1));
    }
  }, [totalPages, currentPage]);

  useEffect(() => {
    if (!hasOptimized && docStage !== "before") {
      setDocStage("before");
    }
  }, [hasOptimized, docStage]);

  useEffect(() => {
    const el = previewHostRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 60) {
          setContainerWidth(entry.contentRect.width);
        }
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [docStage, isExpanded]);

  useEffect(() => {
    const el = splitHostRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 60) {
          setSplitWidth(entry.contentRect.width);
        }
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [docStage, isExpanded]);

  useEffect(() => {
    if (!isExpanded) return;
    const el = modalHostRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 60) {
          setModalWidth(entry.contentRect.width);
        }
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [isExpanded, docStage]);

  useEffect(() => {
    if (highlightedLine && beforeFormat === "text") {
      const targetEl = rawLineRefs.current[highlightedLine];
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [highlightedLine, beforeFormat]);

  useEffect(() => {
    if (!isExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isExpanded]);

  const inlineScale = useMemo(() => {
    const base = Math.max(0.24, Math.min(1, containerWidth / A4_WIDTH));
    return Number((base * zoomMultiplier).toFixed(4));
  }, [containerWidth, zoomMultiplier]);

  const splitScale = useMemo(() => {
    const base = Math.max(0.2, Math.min(0.85, splitWidth / A4_WIDTH));
    return Number((base * zoomMultiplier).toFixed(4));
  }, [splitWidth, zoomMultiplier]);

  const modalScale = useMemo(() => {
    const maxSheetWidth = docStage === "split" ? modalWidth : Math.min(modalWidth, A4_WIDTH);
    const base = Math.max(0.32, Math.min(1, maxSheetWidth / A4_WIDTH));
    return Number((base * zoomMultiplier).toFixed(4));
  }, [modalWidth, docStage, zoomMultiplier]);

  const handleSyncScroll = (source: "before" | "after") => {
    if (!syncScroll || docStage !== "split") return;
    if (scrollingRef.current && scrollingRef.current !== source) return;
    const fromEl = source === "before" ? beforeScrollRef.current : afterScrollRef.current;
    const toEl = source === "before" ? afterScrollRef.current : beforeScrollRef.current;
    if (!fromEl || !toEl) return;

    scrollingRef.current = source;
    const maxFrom = Math.max(1, fromEl.scrollHeight - fromEl.clientHeight);
    const ratio = fromEl.scrollTop / maxFrom;
    toEl.scrollTop = ratio * Math.max(0, toEl.scrollHeight - toEl.clientHeight);
    window.requestAnimationFrame(() => {
      scrollingRef.current = null;
    });
  };

  const handleDownloadOriginal = () => {
    if (originalFileUrl) {
      const a = document.createElement("a");
      a.href = originalFileUrl;
      a.download = fileName || "original-resume";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    if (rawText) {
      const blob = new Blob([rawText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(fileName || "original_resume").replace(/\.[^.]+$/, "")}.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

  // Real client-side multi-page A4 PDF export of the After template preview (never prints the analysis chrome)
  const handleDownloadOptimizedPdf = async () => {
    if (isExportingPdf) return;
    setPdfExportError(null);
    const exportRoot = pdfExportSourceRef.current;
    if (!exportRoot) {
      setPdfExportError("Optimized preview sheets are not ready yet.");
      return;
    }

    try {
      setIsExportingPdf(true);
      const [{ default: html2canvas }, jspdfMod] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const JsPDFCtor = (jspdfMod as any).jsPDF || (jspdfMod as any).default;

      const sheetEls = Array.from(
        exportRoot.querySelectorAll(".resume-export-sheet")
      ) as HTMLElement[];

      if (sheetEls.length === 0) {
        setPdfExportError("No exportable template pages found.");
        return;
      }

      const A4_W_MM = 210;
      const A4_H_MM = 297;
      const pdf = new JsPDFCtor({
        unit: "mm",
        format: "a4",
        orientation: "portrait",
        compress: true,
      });

      for (let i = 0; i < sheetEls.length; i++) {
        const canvas = await html2canvas(sheetEls[i], {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: "#ffffff",
          width: A4_WIDTH,
          windowWidth: A4_WIDTH,
        });
        const imgData = canvas.toDataURL("image/jpeg", 0.96);
        const naturalMmH = (canvas.height / canvas.width) * A4_W_MM;
        const fitScale = naturalMmH > A4_H_MM ? A4_H_MM / naturalMmH : 1;
        const drawW = A4_W_MM * fitScale;
        const drawH = naturalMmH * fitScale;
        const offsetX = (A4_W_MM - drawW) / 2;

        if (i > 0) pdf.addPage("a4", "portrait");
        pdf.setFillColor(255, 255, 255);
        pdf.rect(0, 0, A4_W_MM, A4_H_MM, "F");
        pdf.addImage(imgData, "JPEG", offsetX, 0, drawW, drawH, undefined, "FAST");
      }

      const safeBase = (activeOptimizedData.personalInfo?.fullName || fileName || "Hirevix_Optimized_Resume")
        .replace(/\.[^.]+$/, "")
        .replace(/[^a-zA-Z0-9_\-\s]/g, "")
        .trim()
        .replace(/\s+/g, "_");
      pdf.save(`${safeBase || "Hirevix_Optimized"}_Optimized.pdf`);
    } catch (err) {
      console.warn("[Optimized PDF Export Warning]:", err);
      setPdfExportError("Could not generate PDF file cleanly. Try opening View in Resume Builder to export.");
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Change summary counts grouped strictly across required dimensions
  const changeStats = useMemo(() => {
    const contentCount =
      comparisonSummary?.content_changes ??
      optimizationChanges.filter((c) => c.change_type === "modified" || c.change_type === "added").length;
    const grammarCount =
      comparisonSummary?.grammar_corrections ??
      optimizationChanges.filter((c) => c.change_type === "grammar" || c.title.toLowerCase().includes("grammar")).length;
    const summaryCount = optimizationChanges.filter((c) => c.category === "summary").length;
    const expCount = optimizationChanges.filter((c) => c.category === "experience").length;
    const projCount = optimizationChanges.filter((c) => c.category === "projects").length;
    const skillsCount = optimizationChanges.filter((c) => c.category === "skills").length;
    const fmtCount =
      comparisonSummary?.formatting_improvements ??
      optimizationChanges.filter((c) => c.change_type === "formatting").length;
    const atsResolvedCount = optimizationValidation?.resolved_issues?.length ?? 0;
    const verifyCount =
      comparisonSummary?.needs_user_verification ??
      optimizationChanges.filter((c) => c.requires_user_input).length;

    return {
      contentCount,
      grammarCount,
      summaryCount,
      expCount,
      projCount,
      skillsCount,
      fmtCount,
      atsResolvedCount,
      verifyCount,
    };
  }, [comparisonSummary, optimizationChanges, optimizationValidation]);

  const unverifiedWarnings = useMemo(() => {
    const list: string[] = [];
    if (optimizationValidation?.missing_facts?.length) {
      list.push(...optimizationValidation.missing_facts.map((m) => `Verify missing original fact: ${m}`));
    }
    if (optimizationValidation?.date_mismatches?.length) {
      list.push(...optimizationValidation.date_mismatches);
    }
    if (optimizationValidation?.unverified_skills?.length) {
      list.push(`Unverified skills flagged: ${optimizationValidation.unverified_skills.join(", ")}`);
    }
    if (optimizationValidation?.unverified_fields?.length) {
      list.push(...optimizationValidation.unverified_fields);
    }
    return Array.from(new Set(list));
  }, [optimizationValidation]);

  const isValidationClean = optimizationValidation?.validated !== false;

  const renderOriginalDocumentSurface = (scaleVal: number, frameHeightPx?: number) => {
    if (beforeFormat === "text") {
      return (
        <div
          className="w-full rounded-[10px] bg-white border border-[#E6E1EC] p-3.5 text-left overflow-y-auto space-y-1 shadow-sm"
          style={{ maxHeight: frameHeightPx ? `${frameHeightPx}px` : "480px" }}
        >
          {rawLinesList.length > 0 ? (
            rawLinesList.map((line) => {
              const isHighlighted = highlightedLine === line.lineNum || highlightedLines.includes(line.lineNum);
              return (
                <div
                  key={line.lineNum}
                  ref={(el) => {
                    rawLineRefs.current[line.lineNum] = el;
                  }}
                  className={cn(
                    "px-2 py-0.5 rounded transition-colors",
                    isHighlighted ? "bg-[#FAF6DC] border-l-2 border-[#5F4A8B]" : "hover:bg-[#FAF8F5]"
                  )}
                >
                  <span className="type-tech-label text-[10px] text-[#AEA7BA] mr-2 select-none">
                    {String(line.lineNum).padStart(2, "0")}
                  </span>
                  <span className="type-body text-[11.5px] text-[#28252D] whitespace-pre-wrap break-words">
                    {line.text || " "}
                  </span>
                  {line.note && onSelectIssue && line.note.issueId && (
                    <button
                      type="button"
                      onClick={() => onSelectIssue(line.note!.issueId!)}
                      className="type-tech-label ml-2 text-[10px] px-1.5 py-0.5 rounded bg-white border border-[#D9CEE6] text-[#5F4A8B] cursor-pointer"
                    >
                      {line.note.label}
                    </button>
                  )}
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center text-xs text-[#7E778B]">
              No raw line text available for this file.
            </div>
          )}
        </div>
      );
    }

    if (isBinaryPdf && originalFileUrl) {
      const displayH = Math.round(A4_HEIGHT * scaleVal);
      return (
        <div
          data-resume-paper="true"
          className="hirevix-paper-preserve relative mx-auto rounded-[10px] bg-white border border-[#D8D1E3] shadow-[0_8px_24px_-12px_rgba(17,24,21,0.12)] overflow-hidden"
          style={{
            width: `${Math.round(A4_WIDTH * scaleVal)}px`,
            height: `${displayH}px`,
          }}
        >
          <iframe
            title={`Original uploaded resume ${fileName}`}
            src={`${originalFileUrl}#toolbar=0&navpanes=0&view=FitH`}
            className="w-full h-full border-0 bg-white"
          />
        </div>
      );
    }

    if (isBinaryImage && originalFileUrl) {
      return (
        <div
          data-resume-paper="true"
          className="hirevix-paper-preserve relative mx-auto rounded-[10px] bg-white border border-[#D8D1E3] shadow-[0_8px_24px_-12px_rgba(17,24,21,0.12)] overflow-hidden flex items-center justify-center"
          style={{
            width: `${Math.round(A4_WIDTH * scaleVal)}px`,
            minHeight: `${Math.round(A4_HEIGHT * scaleVal)}px`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={originalFileUrl}
            alt={`Original uploaded resume ${fileName}`}
            className="w-full h-auto object-contain block"
          />
        </div>
      );
    }

    if (hasStructuredOriginal) {
      const displayH = Math.round(A4_HEIGHT * scaleVal);
      const displayW = Math.round(A4_WIDTH * scaleVal);
      return (
        <div className="space-y-1.5">
          {originalFileUrl && (
            <div className="px-2.5 py-1.5 rounded-lg bg-white border border-[#E6E1EC] text-[10.5px] text-[#575163] flex items-center justify-between gap-2">
              <span className="truncate">Original {fileExt ? `.${fileExt}` : "document"} preserved verbatim — browser displays faithful unstyled layout.</span>
              <button
                type="button"
                onClick={handleDownloadOriginal}
                className="type-button text-[10.5px] text-[#5F4A8B] underline bg-transparent border-none p-0 cursor-pointer shrink-0"
              >
                Open file
              </button>
            </div>
          )}
          <div
            data-resume-paper="true"
            className="hirevix-paper-preserve relative mx-auto rounded-[10px] bg-white border border-[#D8D1E3] shadow-[0_8px_24px_-12px_rgba(17,24,21,0.12)] overflow-hidden"
            style={{ width: `${displayW}px`, height: `${displayH}px` }}
          >
            <div
              className="origin-top-left pointer-events-none select-none"
              style={{
                width: `${A4_WIDTH}px`,
                minHeight: `${A4_HEIGHT}px`,
                transform: `scale(${scaleVal})`,
              }}
            >
              <ResumeTemplateRenderer
                data={resumeData}
                templateId="single-column"
                themeId="navy"
                font="Times New Roman"
                ignoreTransientPreview={true}
              />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full aspect-[210/297] rounded-[10px] bg-white border border-dashed border-[#D9CEE6] p-6 flex flex-col items-center justify-center text-center gap-2">
        <FileText className="w-8 h-8 text-[#AEA7BA]" strokeWidth={1.5} />
        <p className="type-section-heading text-sm text-[#28252D] m-0">{fileName}</p>
        <p className="type-body text-xs text-[#7E778B] max-w-xs m-0">
          Visual original preview unavailable for this file. Switch to Raw Text or download the uploaded file.
        </p>
      </div>
    );
  };

  const renderOptimizedTemplateSurface = (scaleVal: number, pageIdx: number) => {
    const pageData = paginatedOptimizedPages[pageIdx] || activeOptimizedData;
    const displayW = Math.round(A4_WIDTH * scaleVal);
    const displayH = Math.round(A4_HEIGHT * scaleVal);

    return (
      <div
        data-resume-paper="true"
        className="hirevix-paper-preserve relative mx-auto rounded-[10px] bg-white border border-[#CFC4E4] shadow-[0_12px_28px_-14px_rgba(95,74,139,0.22)] overflow-hidden"
        style={{
          width: `${displayW}px`,
          height: `${displayH}px`,
        }}
      >
        <div
          className="origin-top-left pointer-events-none select-none"
          style={{
            width: `${A4_WIDTH}px`,
            minHeight: `${A4_HEIGHT}px`,
            transform: `scale(${scaleVal})`,
          }}
        >
          <ResumeTemplateRenderer
            data={pageData}
            templateId={templateProfile.templateId}
            themeId={templateProfile.themeId}
            font={templateProfile.font}
            spacing={templateProfile.spacing}
            pageNumber={pageIdx + 1}
            totalPages={paginatedOptimizedPages.length}
            ignoreTransientPreview={true}
          />
        </div>
      </div>
    );
  };

  return (
    <>
      <div
        data-testid="resume-document-card"
        className={cn(
          "bg-white rounded-xl border border-[#E6E1EC] shadow-[0_4px_20px_-10px_rgba(17,24,21,0.06)] overflow-hidden",
          className
        )}
      >
        {/* Unified Document Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#EFEBF5] flex flex-wrap items-center justify-between gap-2.5 bg-white">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="type-section-heading text-sm text-[#28252D] m-0">
                Resume Document
              </h3>
              {hasOptimized && (
                <span className="type-tech-label text-[10px] px-2 py-0.5 rounded-md bg-[#F4F0FA] border border-[#DFD4F0] text-[#5F4A8B]">
                  {docStage === "after"
                    ? `Template: ${templateProfile.templateName}`
                    : docStage === "split"
                    ? "Before vs After"
                    : "Uploaded Original"}
                </span>
              )}
            </div>
            <p className="type-tech-label text-[11px] text-[#7E778B] truncate m-0 mt-0.5">
              {fileName}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {hasOptimized && (
              <div
                data-testid="doc-mode-toggle"
                className="inline-flex rounded-lg bg-[#FAF8F5] border border-[#E6E1EC] p-0.5"
              >
                <button
                  type="button"
                  data-testid="doc-mode-before"
                  onClick={() => setDocStage("before")}
                  className={cn(
                    "type-button px-2.5 py-1 rounded-md text-[11px] border-none cursor-pointer transition-colors",
                    docStage === "before"
                      ? "bg-[#5F4A8B] text-white"
                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                  )}
                >
                  Before
                </button>
                <button
                  type="button"
                  data-testid="doc-mode-after"
                  onClick={() => setDocStage("after")}
                  className={cn(
                    "type-button px-2.5 py-1 rounded-md text-[11px] border-none cursor-pointer transition-colors inline-flex items-center gap-1",
                    docStage === "after"
                      ? "bg-[#5F4A8B] text-white"
                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                  )}
                >
                  <Sparkles className="w-3 h-3" />
                  <span>After</span>
                </button>
                <button
                  type="button"
                  data-testid="doc-mode-split"
                  onClick={() => setDocStage("split")}
                  className={cn(
                    "hidden md:inline-flex items-center gap-1 type-button px-2.5 py-1 rounded-md text-[11px] border-none cursor-pointer transition-colors",
                    docStage === "split"
                      ? "bg-[#5F4A8B] text-white"
                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                  )}
                >
                  <Columns2 className="w-3 h-3" />
                  <span>Split</span>
                </button>
              </div>
            )}

            {docStage === "before" && (
              <div className="inline-flex rounded-lg bg-[#FAF8F5] border border-[#E6E1EC] p-0.5">
                <button
                  type="button"
                  onClick={() => setBeforeFormat("document")}
                  className={cn(
                    "type-button px-2 py-1 rounded-md text-[10.5px] border-none cursor-pointer transition-colors",
                    beforeFormat === "document"
                      ? "bg-white text-[#28252D] shadow-xs"
                      : "bg-transparent text-[#575163]"
                  )}
                >
                  File
                </button>
                <button
                  type="button"
                  onClick={() => setBeforeFormat("text")}
                  className={cn(
                    "type-button px-2 py-1 rounded-md text-[10.5px] border-none cursor-pointer transition-colors",
                    beforeFormat === "text"
                      ? "bg-white text-[#28252D] shadow-xs"
                      : "bg-transparent text-[#575163]"
                  )}
                >
                  Raw Text
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Optimization Validation & Verification Gate Banner */}
        {hasOptimized && (docStage === "after" || docStage === "split") && (
          <div
            data-testid="optimization-validation-banner"
            className={cn(
              "px-4 sm:px-5 py-2.5 border-b text-left flex flex-col gap-1.5",
              isValidationClean && unverifiedWarnings.length === 0
                ? "bg-[#F2FAF6] border-[#D5ECE0]"
                : "bg-[#FEF7ED] border-[#FDE2B8]"
            )}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="inline-flex items-center gap-1.5">
                {isValidationClean ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-[#174C3C] shrink-0" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                )}
                <span className="type-section-heading text-[11.5px] text-[#28252D]">
                  {isValidationClean
                    ? "Optimization Validated — Original Facts, Titles & Dates Preserved"
                    : "Attention Needed — Verification Required Before Exporting"}
                </span>
              </div>

              {optimizationValidation?.original_ats_score != null &&
                optimizationValidation?.optimized_ats_score != null && (
                  <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-white border border-[#E6E1EC] text-[#174C3C]">
                    ATS Readiness: {optimizationValidation.original_ats_score} →{" "}
                    {optimizationValidation.optimized_ats_score}
                  </span>
                )}
            </div>

            {unverifiedWarnings.length > 0 && (
              <div className="text-[11px] text-[#92400E] leading-snug">
                <span className="font-medium">Requires candidate verification:</span>{" "}
                {unverifiedWarnings.slice(0, 3).join(" · ")}
              </div>
            )}
          </div>
        )}

        {/* Secondary Toolbar: Zoom, Sync Scroll, Download Original, Download Optimized PDF */}
        <div className="px-4 sm:px-5 py-2 bg-[#FAF8F5] border-b border-[#EFEBF5] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoomMultiplier((z) => Math.max(0.7, Number((z - 0.1).toFixed(2))))}
              aria-label="Zoom out document"
              className="w-6 h-6 rounded border border-[#E6E1EC] bg-white flex items-center justify-center text-[#28252D] cursor-pointer"
            >
              <ZoomOut className="w-3 h-3" />
            </button>
            <span className="type-tech-label text-[10.5px] text-[#575163] min-w-[40px] text-center">
              {Math.round(zoomMultiplier * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomMultiplier((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}
              aria-label="Zoom in document"
              className="w-6 h-6 rounded border border-[#E6E1EC] bg-white flex items-center justify-center text-[#28252D] cursor-pointer"
            >
              <ZoomIn className="w-3 h-3" />
            </button>

            {docStage === "split" && (
              <button
                type="button"
                onClick={() => setSyncScroll((v) => !v)}
                className={cn(
                  "type-button ml-1 h-6 px-2 rounded border text-[10.5px] inline-flex items-center gap-1 cursor-pointer",
                  syncScroll
                    ? "bg-[#F4F0FA] border-[#D9CEE6] text-[#5F4A8B]"
                    : "bg-white border-[#E6E1EC] text-[#575163]"
                )}
              >
                <Link2 className="w-3 h-3" />
                <span>Sync</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {(originalFileUrl || rawText) && (
              <button
                type="button"
                data-testid="doc-download-original-btn"
                onClick={handleDownloadOriginal}
                className="type-button h-7 px-2.5 rounded-md bg-white hover:bg-[#F5F7F6] border border-[#E6E1EC] text-[#28252D] text-[11px] inline-flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3 h-3 text-[#575163]" />
                <span>Original</span>
              </button>
            )}
            {hasOptimized && (
              <button
                type="button"
                data-testid="doc-download-optimized-pdf-btn"
                onClick={handleDownloadOptimizedPdf}
                disabled={isExportingPdf}
                className="type-button h-7 px-2.5 rounded-md bg-[#174C3C] hover:bg-[#10372C] border border-[#174C3C] text-white text-[11px] inline-flex items-center gap-1 cursor-pointer disabled:opacity-60"
              >
                {isExportingPdf ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Download className="w-3 h-3" />
                )}
                <span>{isExportingPdf ? "Exporting..." : "Optimized PDF"}</span>
              </button>
            )}
          </div>
        </div>

        {pdfExportError && (
          <div className="px-4 py-2 bg-[#FEF2F2] border-b border-[#FECACA] text-[11px] text-[#B91C1C]">
            {pdfExportError}
          </div>
        )}

        {/* Unified Document Viewport Area */}
        <div className="p-3 sm:p-4 bg-[#F5F3F8]">
          {docStage === "split" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="px-1 flex items-center justify-between text-[10.5px]">
                  <span className="type-section-heading text-[#28252D]">Before · Original</span>
                  <span className="type-tech-label text-[#7E778B]">Read-Only</span>
                </div>
                <div
                  ref={(el) => {
                    (beforeScrollRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
                    (splitHostRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
                  }}
                  onScroll={() => handleSyncScroll("before")}
                  className="max-h-[520px] overflow-auto rounded-lg"
                >
                  {renderOriginalDocumentSurface(splitScale, 500)}
                </div>
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="px-1 flex items-center justify-between text-[10.5px]">
                  <span className="type-section-heading text-[#5F4A8B]">
                    After · {templateProfile.templateName}
                  </span>
                  <span className="type-tech-label text-[#174C3C]">Optimized</span>
                </div>
                <div
                  ref={afterScrollRef}
                  onScroll={() => handleSyncScroll("after")}
                  className="max-h-[520px] overflow-auto rounded-lg"
                >
                  {renderOptimizedTemplateSurface(splitScale, currentPage)}
                </div>
              </div>
            </div>
          ) : (
            <div ref={previewHostRef} className="w-full overflow-auto max-h-[540px] rounded-lg">
              {docStage === "after"
                ? renderOptimizedTemplateSurface(inlineScale, currentPage)
                : renderOriginalDocumentSurface(inlineScale, 520)}
            </div>
          )}
        </div>

        {/* Prominent View in Resume Builder & Page Navigation Bar */}
        <div className="px-4 sm:px-5 py-3 bg-white border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
              disabled={currentPage === 0 || (docStage === "before" && beforeFormat === "text")}
              aria-label="Previous resume page"
              className="w-7 h-7 rounded-md border border-[#E6E1EC] bg-[#FAF8F5] flex items-center justify-center text-[#28252D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="type-tech-label text-[11px] text-[#575163] px-1">
              Page {currentPage + 1} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage >= totalPages - 1 || (docStage === "before" && beforeFormat === "text")}
              aria-label="Next resume page"
              className="w-7 h-7 rounded-md border border-[#E6E1EC] bg-[#FAF8F5] flex items-center justify-center text-[#28252D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="type-button ml-1.5 h-7 px-2 rounded-md bg-[#FAF8F5] hover:bg-[#F2EFF7] border border-[#E6E1EC] text-[11px] text-[#5F4A8B] cursor-pointer inline-flex items-center gap-1"
            >
              <Expand className="w-3 h-3" />
              <span>Fullscreen</span>
            </button>
          </div>

          {onViewInBuilder && (
            <button
              type="button"
              data-testid="view-in-resume-builder-btn"
              onClick={onViewInBuilder}
              className="type-button h-8 px-3.5 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white border-none text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
            >
              <FileEdit className="w-3.5 h-3.5" />
              <span>View in Resume Builder</span>
            </button>
          )}
        </div>

        {/* Compact Change Summary Inside Resume Document */}
        {hasOptimized && (
          <div className="border-t border-[#EFEBF5] bg-[#FAF8F5]">
            <div className="px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#5F4A8B] mr-1">
                  Changes
                </span>
                <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-white border border-[#E6E1EC] text-[#28252D]">
                  {changeStats.contentCount} Content
                </span>
                <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-white border border-[#E6E1EC] text-[#28252D]">
                  {changeStats.grammarCount} Grammar
                </span>
                {changeStats.summaryCount > 0 && (
                  <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-white border border-[#E6E1EC] text-[#28252D]">
                    Summary Enhanced
                  </span>
                )}
                {changeStats.expCount > 0 && (
                  <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-white border border-[#E6E1EC] text-[#28252D]">
                    {changeStats.expCount} Experience
                  </span>
                )}
                {changeStats.projCount > 0 && (
                  <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-white border border-[#E6E1EC] text-[#28252D]">
                    {changeStats.projCount} Projects
                  </span>
                )}
                {changeStats.skillsCount > 0 && (
                  <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-white border border-[#E6E1EC] text-[#28252D]">
                    Skills Grouped
                  </span>
                )}
                {(changeStats.fmtCount > 0 || changeStats.atsResolvedCount > 0) && (
                  <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-white border border-[#E6E1EC] text-[#174C3C]">
                    {changeStats.fmtCount + changeStats.atsResolvedCount} ATS / Format
                  </span>
                )}
                {changeStats.verifyCount > 0 && (
                  <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-[#FEF7ED] border border-[#FDE2B8] text-[#B45309]">
                    {changeStats.verifyCount} Needs Verification
                  </span>
                )}
              </div>

              {optimizationChanges.length > 0 && (
                <button
                  type="button"
                  data-testid="toggle-doc-changes-btn"
                  onClick={() => setIsChangesExpanded((v) => !v)}
                  className="type-button text-[11px] text-[#5F4A8B] hover:underline bg-transparent border-none p-0 cursor-pointer inline-flex items-center gap-1"
                >
                  <span>
                    {isChangesExpanded
                      ? "Hide diffs"
                      : `Inspect ${optimizationChanges.length} diffs`}
                  </span>
                  {isChangesExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>

            {isChangesExpanded && optimizationChanges.length > 0 && (
              <div
                data-testid="doc-changes-diff-list"
                className="px-4 sm:px-5 pb-4 space-y-2 max-h-[300px] overflow-y-auto"
              >
                {optimizationChanges.slice(0, 14).map((chg) => (
                  <div
                    key={chg.id}
                    className="rounded-lg border border-[#E6E1EC] bg-white p-2.5 text-left space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="type-section-heading text-[11.5px] text-[#28252D]">
                        {chg.title}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="type-tech-label text-[9.5px] px-1.5 py-0.5 rounded bg-[#FAF8F5] border border-[#E6E1EC] text-[#575163]">
                          {chg.section}
                        </span>
                        {chg.requires_user_input && (
                          <span className="type-tech-label text-[9.5px] px-1.5 py-0.5 rounded bg-[#FEF7ED] border border-[#FDE2B8] text-[#B45309]">
                            Verify Input
                          </span>
                        )}
                      </div>
                    </div>

                    {chg.word_diffs && chg.word_diffs.length > 0 ? (
                      <p className="type-body text-[11px] leading-relaxed m-0">
                        {chg.word_diffs.map((seg, i) => {
                          if (seg.type === "removed") {
                            return (
                              <span
                                key={i}
                                className="line-through bg-[#FEE2E2] text-[#991B1B] px-1 rounded mx-0.5"
                              >
                                {seg.text}
                              </span>
                            );
                          }
                          if (seg.type === "added") {
                            return (
                              <span
                                key={i}
                                className="bg-[#DCFCE7] text-[#14532D] px-1 rounded mx-0.5 font-medium"
                              >
                                {seg.text}
                              </span>
                            );
                          }
                          return <span key={i}> {seg.text} </span>;
                        })}
                      </p>
                    ) : (
                      <div className="text-[11px] text-[#575163] space-y-0.5">
                        {chg.original_text && (
                          <div className="line-through text-[#991B1B]">{chg.original_text}</div>
                        )}
                        {chg.optimized_text && (
                          <div className="text-[#14532D] font-medium">{chg.optimized_text}</div>
                        )}
                      </div>
                    )}

                    <p className="type-body text-[10.5px] text-[#7E778B] m-0">{chg.reason}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Offscreen Multi-Page Template Host Used Exclusively for Clean PDF Export */}
      {hasOptimized && (
        <div
          ref={pdfExportSourceRef}
          aria-hidden="true"
          className="fixed -left-[99999px] top-0 pointer-events-none opacity-0"
        >
          {paginatedOptimizedPages.map((pgData, idx) => (
            <div
              key={idx}
              data-resume-paper="true"
              className="hirevix-paper-preserve resume-export-sheet bg-white"
              style={{ width: `${A4_WIDTH}px`, minHeight: `${A4_HEIGHT}px` }}
            >
              <ResumeTemplateRenderer
                data={pgData}
                templateId={templateProfile.templateId}
                themeId={templateProfile.themeId}
                font={templateProfile.font}
                spacing={templateProfile.spacing}
                pageNumber={idx + 1}
                totalPages={paginatedOptimizedPages.length}
                ignoreTransientPreview={true}
              />
            </div>
          ))}
        </div>
      )}

      {/* Fullscreen Unified Before / After / Split Preview Dialog */}
      {isExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded Resume Document viewer"
          data-lenis-prevent="true"
          onClick={() => setIsExpanded(false)}
          className="fixed inset-0 z-[110] bg-[#0B120E]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overscroll-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[94vh] bg-[#F5F3F8] rounded-2xl border border-[#E6E1EC] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-white border-b border-[#E6E1EC] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-[#5F4A8B] shrink-0" />
                <span className="type-section-heading text-sm text-[#28252D] truncate">
                  {fileName}
                </span>
                <span className="type-tech-label text-[11px] text-[#7E778B] hidden sm:inline">
                  · Page {currentPage + 1} of {totalPages}
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {hasOptimized && (
                  <div className="inline-flex rounded-lg bg-[#FAF8F5] border border-[#E6E1EC] p-0.5">
                    {(["before", "after", "split"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setDocStage(m)}
                        className={cn(
                          "type-button px-2.5 py-1 rounded-md text-xs border-none cursor-pointer capitalize",
                          docStage === m
                            ? "bg-[#5F4A8B] text-white"
                            : "bg-transparent text-[#575163]"
                        )}
                      >
                        {m === "split" ? "Side-by-Side" : m}
                      </button>
                    ))}
                  </div>
                )}

                {hasOptimized && (
                  <button
                    type="button"
                    onClick={handleDownloadOptimizedPdf}
                    disabled={isExportingPdf}
                    className="type-button h-8 px-3 rounded-lg bg-[#174C3C] text-white text-xs border-none cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isExportingPdf ? "Exporting..." : "Download Optimized PDF"}</span>
                  </button>
                )}

                {onViewInBuilder && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsExpanded(false);
                      onViewInBuilder();
                    }}
                    className="type-button h-8 px-3 rounded-lg bg-[#5F4A8B] text-white text-xs border-none cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <FileEdit className="w-3.5 h-3.5" />
                    <span>View in Resume Builder</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  aria-label="Close expanded resume preview"
                  className="w-8 h-8 rounded-lg bg-[#FAF8F5] hover:bg-[#EFEBF5] border border-[#E6E1EC] flex items-center justify-center text-[#28252D] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6">
              {docStage === "split" ? (
                <div ref={modalHostRef} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <div className="type-section-heading text-xs text-[#28252D]">
                      Before · Uploaded Original
                    </div>
                    {renderOriginalDocumentSurface(
                      Math.max(0.4, Math.min(0.75, modalScale * 0.56)),
                      760
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <div className="type-section-heading text-xs text-[#5F4A8B]">
                      After · {templateProfile.templateName}
                    </div>
                    {renderOptimizedTemplateSurface(
                      Math.max(0.4, Math.min(0.75, modalScale * 0.56)),
                      currentPage
                    )}
                  </div>
                </div>
              ) : (
                <div ref={modalHostRef} className="flex justify-center">
                  {docStage === "after"
                    ? renderOptimizedTemplateSurface(modalScale, currentPage)
                    : renderOriginalDocumentSurface(modalScale, 820)}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
