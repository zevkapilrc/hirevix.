"use client";

import React, { useState, useRef, useMemo } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  FileCheck,
  FileText,
  Download,
  Eye,
  Columns,
  Sparkles,
  ChevronRight,
  Settings2
} from "lucide-react";
import { ResumeData, TemplateFont, TemplateSpacing } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";

export type PaperSize = "a4" | "letter";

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
  className = "",
}: LiveDocumentPreviewProps) {
  const [zoom, setZoom] = useState<number>(85); // Default comfortable 85% scale
  const [paperSize, setPaperSize] = useState<PaperSize>("a4");
  const containerRef = useRef<HTMLDivElement>(null);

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

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 10, 150));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 10, 50));
  const handleFitToWidth = () => setZoom(90);
  const handleResetZoom = () => setZoom(100);

  // Paper Dimensions:
  // A4: 210mm x 297mm (Ratio: ~1.414). At 96 DPI: 794px x 1123px.
  // Letter: 8.5in x 11in (Ratio: ~1.294). At 96 DPI: 816px x 1056px.
  const paperDimensions = useMemo(() => {
    if (paperSize === "letter") {
      return {
        width: 816,
        minHeight: 1056,
        aspectRatio: "816 / 1056",
        pageHeightPx: 1056,
      };
    }
    return {
      width: 794,
      minHeight: 1123,
      aspectRatio: "794 / 1123",
      pageHeightPx: 1123,
    };
  }, [paperSize]);

  return (
    <section
      aria-label="Live Resume Document Preview"
      className={`relative flex flex-col h-full bg-[#E5E9F0] border-l border-[#E9E2FF] select-none overflow-hidden ${className}`}
    >
      {/* ── Top Preview Control Bar ── */}
      <div className="h-12 px-4 bg-white/95 backdrop-blur-xs border-b border-[#D8DEE9] flex items-center justify-between shrink-0 z-10 shadow-2xs">
        {/* Left: Paper size toggle & Page badge */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-[#F0ECFF] p-0.5 rounded-lg border border-[#E9E2FF]">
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

          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-semibold text-[#51607A]">
            <FileText className="w-3 h-3 text-[#6941F5]" />
            <span>Standard 1-Page Layout</span>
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
            className="text-[11px] font-bold text-[#17143F] px-1.5 min-w-[42px] text-center hover:bg-[#E9E2FF]/40 rounded cursor-pointer border-none bg-transparent"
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

          <span className="w-px h-3.5 bg-[#D8DEE9] mx-1" />

          <button
            type="button"
            onClick={handleFitToWidth}
            className="text-[10px] font-semibold text-[#6941F5] hover:underline px-1 cursor-pointer border-none bg-transparent"
            title="Fit to width"
          >
            Fit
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
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
              title="Download print-ready PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PDF</span>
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
          style={{
            transform: `scale(${zoom / 100})`,
            transformOrigin: "top center",
            width: `${paperDimensions.width}px`,
            minHeight: `${paperDimensions.minHeight}px`,
          }}
          className="transition-transform duration-150 ease-out bg-white rounded-sm shadow-xl print:shadow-none print:m-0 print:p-0 print:border-none print:w-full relative"
        >
          {/* Subtle multi-page indicator break line */}
          <div
            style={{ top: `${paperDimensions.pageHeightPx}px` }}
            className="absolute left-0 right-0 border-b border-dashed border-[#6941F5]/40 pointer-events-none z-20 print:hidden flex items-center justify-end pr-3"
          >
            <span className="bg-[#6941F5]/10 text-[#6941F5] text-[9px] font-bold px-1.5 py-0.5 rounded-b -mb-4">
              Page 1 End Guide
            </span>
          </div>

          {/* Actual Unified Resume Template Engine Renderer */}
          <ResumeTemplateRenderer
            data={visibleResumeData}
            templateId={templateId}
            themeId={themeId}
            font={font}
            spacing={spacing}
            scale={1}
            className="w-full h-full"
          />
        </div>
      </div>
    </section>
  );
}
