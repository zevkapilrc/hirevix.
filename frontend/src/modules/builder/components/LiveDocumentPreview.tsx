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
  RotateCcw
} from "lucide-react";
import { ResumeData, TemplateFont, TemplateSpacing } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";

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
  className = "",
}: LiveDocumentPreviewProps) {
  const [zoom, setZoom] = useState<number>(85); // Default comfortable 85% scale
  const [paperSize, setPaperSize] = useState<PaperSize>("a4");
  const [entitlement, setEntitlement] = useState<WatermarkEntitlement | null>(null);
  const [isEntitlementLoading, setIsEntitlementLoading] = useState<boolean>(true);
  const [documentContentHeight, setDocumentContentHeight] = useState<number>(1123);

  const containerRef = useRef<HTMLDivElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);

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
              watermark_text: "Created with Hirevix",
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
            watermark_text: "Created with Hirevix",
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

  // Paper Dimensions:
  // A4: 210mm x 297mm (Ratio: ~1.414). At 96 DPI: 794px x 1123px.
  // Letter: 8.5in x 11in (Ratio: ~1.294). At 96 DPI: 816px x 1056px.
  const paperDimensions = useMemo(() => {
    if (paperSize === "letter") {
      return {
        width: 816,
        minHeight: 1056,
        pageHeightPx: 1056,
        name: "Letter",
      };
    }
    return {
      width: 794,
      minHeight: 1123,
      pageHeightPx: 1123,
      name: "A4",
    };
  }, [paperSize]);

  // Measure content height dynamically to compute multi-page indicators
  useEffect(() => {
    if (!contentWrapperRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === contentWrapperRef.current) {
          setDocumentContentHeight(Math.max(paperDimensions.pageHeightPx, entry.contentRect.height));
        }
      }
    });

    observer.observe(contentWrapperRef.current);
    return () => observer.disconnect();
  }, [paperDimensions.pageHeightPx, visibleResumeData, templateId, themeId, font, spacing]);

  const totalPages = Math.max(1, Math.ceil(documentContentHeight / paperDimensions.pageHeightPx));

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 10, 150));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 10, 50));
  const handleFitToWidth = () => setZoom(85);
  const handleFitToPage = () => setZoom(65);
  const handleResetZoom = () => setZoom(100);

  // Watermark removal eligibility flag
  const isWatermarkEligible = Boolean(entitlement?.eligible_for_watermark_removal);
  const watermarkText = entitlement?.watermark_text || "Created with Hirevix";

  return (
    <section
      aria-label="Live Resume Document Preview"
      className={`relative flex flex-col h-full bg-[#E5E9F0] border-l border-[#E9E2FF] select-none overflow-hidden ${className}`}
    >
      {/* ── Top Preview Control Bar ── */}
      <div className="h-12 px-3 sm:px-4 bg-white/95 backdrop-blur-xs border-b border-[#D8DEE9] flex items-center justify-between shrink-0 z-10 shadow-2xs">
        {/* Left: Paper size toggle & Plan watermark status */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center bg-[#F0ECFF] p-0.5 rounded-lg border border-[#E9E2FF] shrink-0">
            <button
              type="button"
              onClick={() => setPaperSize("a4")}
              className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer border-none ${
                paperSize === "a4" ? "bg-white text-[#6941F5] shadow-2xs" : "bg-transparent text-[#51607A]"
              }`}
            >
              A4
            </button>
            <button
              type="button"
              onClick={() => setPaperSize("letter")}
              className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer border-none ${
                paperSize === "letter" ? "bg-white text-[#6941F5] shadow-2xs" : "bg-transparent text-[#51607A]"
              }`}
            >
              Letter
            </button>
          </div>

          {/* Entitlement Watermark Status Badge */}
          {isWatermarkEligible ? (
            <span
              data-testid="watermark-pro-badge"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold shadow-2xs"
              title="Active Pro Subscriber: Watermark cleanly removed on export"
            >
              <Sparkles className="w-3 h-3 text-emerald-600" />
              <span>PRO • Watermark Free</span>
            </span>
          ) : (
            <span
              data-testid="watermark-free-badge"
              className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#6B6585] text-[10px] font-semibold"
              title="Free Plan: Watermarked with 'Created with Hirevix'"
            >
              <FileText className="w-3 h-3 text-[#6941F5]" />
              <span>Free Plan • Watermarked</span>
            </span>
          )}

          {/* Page Count Guide */}
          <span className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#E9E2FF] text-[10px] font-semibold text-[#51607A]">
            <span>{totalPages === 1 ? "1 Page" : `${totalPages} Pages`}</span>
          </span>
        </div>

        {/* Center: Zoom controls */}
        <div className="flex items-center gap-1 bg-[#FAF8FF] px-2 py-1 rounded-xl border border-[#E9E2FF]">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= 50}
            className="p-1 rounded text-[#51607A] hover:text-[#17143F] disabled:opacity-30 hover:bg-[#E9E2FF]/50 border-none bg-transparent cursor-pointer"
            title="Zoom out (-10%)"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleResetZoom}
            className="text-[11px] font-bold text-[#17143F] px-1.5 min-w-[38px] text-center hover:bg-[#E9E2FF]/40 rounded cursor-pointer border-none bg-transparent"
            title="Click to reset to 100%"
          >
            {zoom}%
          </button>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= 150}
            className="p-1 rounded text-[#51607A] hover:text-[#17143F] disabled:opacity-30 hover:bg-[#E9E2FF]/50 border-none bg-transparent cursor-pointer"
            title="Zoom in (+10%)"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <span className="w-px h-3.5 bg-[#D8DEE9] mx-0.5" />

          <button
            type="button"
            onClick={handleFitToWidth}
            className="text-[10px] font-semibold text-[#6941F5] hover:underline px-1 cursor-pointer border-none bg-transparent"
            title="Fit to width (85%)"
          >
            Width
          </button>

          <button
            type="button"
            onClick={handleFitToPage}
            className="text-[10px] font-semibold text-[#51607A] hover:text-[#17143F] hover:underline px-1 cursor-pointer border-none bg-transparent hidden sm:inline"
            title="Fit to page (65%)"
          >
            Page
          </button>
        </div>

        {/* Right: Quick actions (Design/Themes, Expand, Download) */}
        <div className="flex items-center gap-1.5">
          {onOpenCustomizer && (
            <button
              type="button"
              onClick={onOpenCustomizer}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#6941F5] border border-[#6941F5]/25 text-xs font-semibold transition-all cursor-pointer"
              title="Customize fonts, colors, spacing"
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Style</span>
            </button>
          )}

          {onToggleExpand && (
            <button
              type="button"
              onClick={onToggleExpand}
              className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] border border-[#E9E2FF] transition-all cursor-pointer bg-white"
              title={isExpanded ? "Collapse preview" : "Expand preview"}
              aria-label={isExpanded ? "Collapse preview" : "Expand preview"}
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}

          {onDownloadPDF && (
            <button
              type="button"
              onClick={onDownloadPDF}
              disabled={isExportingPDF}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] disabled:opacity-75 text-white text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
              title="Download print-ready PDF"
            >
              {isExportingPDF ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {isExportingPDF ? "Exporting..." : "PDF"}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* ── Document Paper Display Area ── */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start scrollbar-thin bg-[#E5E9F0]"
      >
        <div
          id="resume-live-preview-paper"
          data-testid="resume-live-preview-paper"
          style={{
            transform: `scale(${zoom / 100})`,
            transformOrigin: "top center",
            width: `${paperDimensions.width}px`,
            minHeight: `${paperDimensions.minHeight}px`,
          }}
          className="transition-transform duration-150 ease-out bg-white rounded-sm shadow-xl print:shadow-none print:m-0 print:p-0 print:border-none print:w-full relative"
        >
          {/* Multi-Page Boundary Guides (Rendered only on screen, hidden in print) */}
          {Array.from({ length: totalPages }).map((_, idx) => (
            idx > 0 && (
              <div
                key={idx}
                style={{ top: `${idx * paperDimensions.pageHeightPx}px` }}
                className="absolute left-0 right-0 border-b-2 border-dashed border-[#6941F5]/40 pointer-events-none z-20 print:hidden flex items-center justify-between px-3"
              >
                <span className="bg-white/95 text-[#6941F5] text-[9px] font-bold px-2 py-0.5 rounded shadow-2xs border border-[#6941F5]/20 -translate-y-1/2">
                  Page {idx + 1} Break Guide
                </span>
                <span className="bg-white/95 text-[#51607A] text-[9px] font-semibold px-2 py-0.5 rounded shadow-2xs border border-[#E9E2FF] -translate-y-1/2">
                  Standard {paperDimensions.name} (210 × 297mm)
                </span>
              </div>
            )
          ))}

          {/* Actual Unified Resume Template Engine Renderer */}
          <div ref={contentWrapperRef} className="w-full h-full relative pb-10">
            <ResumeTemplateRenderer
              data={visibleResumeData}
              templateId={templateId}
              themeId={themeId}
              font={font}
              spacing={spacing}
              scale={1}
              className="w-full h-full"
            />

            {/* Server-Authoritative Free Plan Watermark Footer */}
            {!isWatermarkEligible && (
              <div
                data-testid="resume-preview-watermark"
                className="absolute bottom-2 left-0 right-0 flex items-center justify-center pointer-events-none select-none z-30 opacity-70 print:opacity-85"
              >
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/85 backdrop-blur-xs border border-[#E9E2FF] text-[#6B6585] text-[10px] font-bold tracking-wider uppercase shadow-2xs">
                  <Sparkles className="w-3 h-3 text-[#6941F5]" />
                  <span>{watermarkText}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
