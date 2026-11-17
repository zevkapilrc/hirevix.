"use client";

import React, { useRef, useState, useEffect } from "react";
import { Eye, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { TemplateMarketplaceItem } from "./types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { usePersonalizedResumeData } from "@/src/modules/templates/utils/usePersonalizedResumeData";

export const SAMPLE_RESUME_DATA = DEFAULT_RESUME_DATA;

interface TemplateDocumentPreviewProps {
  template: TemplateMarketplaceItem;
  onPreview: (template: TemplateMarketplaceItem) => void;
  onUseTemplate: (template: TemplateMarketplaceItem) => void;
  isNavigating?: boolean;
  cardHeight?: string;
}

export function TemplateDocumentPreview({
  template,
  onPreview,
  onUseTemplate,
  isNavigating = false,
  cardHeight,
}: TemplateDocumentPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.32);

  // Read personalized or diverse sample resume data
  const { isPersonalized, candidateName, resumeData: effectiveResumeData } = usePersonalizedResumeData(template.id);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        // Standard A4 width is 794px
        setScale(width / 794);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="group relative rounded-xl bg-[#FFFFFF] border border-slate-200 hover:border-[#6941F5]/50 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between p-3.5 space-y-3 hover:-translate-y-1 overflow-hidden select-none">
      
      {/* ── 1. PRESENTATION AREA: WARM MILK SECONDARY SURFACE WITH WHITE PAPER RESUME ── */}
      <div
        className="relative w-full aspect-[1/1.414] overflow-hidden rounded-lg bg-[#FAF8FF] border border-slate-200 p-2 sm:p-2.5 flex items-center justify-center cursor-pointer transition-transform duration-200 group-hover:scale-[1.01]"
        onClick={() => onPreview(template)}
      >
        {/* Real Document Paper Container */}
        <div
          ref={containerRef}
          className="relative w-full h-full bg-white rounded-[2px] shadow-[0_2px_8px_rgba(33,31,30,0.06)] border border-slate-200 overflow-hidden pointer-events-none"
        >
          <div
            style={{
              width: "794px",
              minHeight: "1123px",
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
            className="bg-white text-navy-900"
          >
            <ResumeTemplateRenderer
              data={effectiveResumeData}
              templateId={template.id}
              themeId={template.defaultTheme || "burgundy"}
              isThumbnail={true}
            />
          </div>
        </div>

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 pointer-events-none flex items-center justify-between gap-2">
          {isPersonalized ? (
            <span className="text-[10px] font-ui font-semibold text-white bg-[#6941F5] border border-[#0B1D33] px-2.5 py-0.5 rounded-md shadow-xs inline-flex items-center gap-1.5">
              <Sparkles size={10} className="text-[#F59E0B]" />
              <span>{candidateName ? `${candidateName.split(" ")[0]}'s Resume` : "Your Resume"}</span>
            </span>
          ) : (
            <span className="text-[10px] font-ui font-medium text-[#6B6585] bg-[#FFFFFF]/95 border border-slate-200 px-2 py-0.5 rounded-md shadow-2xs">
              Sample Preview
            </span>
          )}

          <span className="text-[10.5px] font-ui font-semibold text-[#246342] bg-[#E8F3EA] border border-[#246342]/20 px-2.5 py-0.5 rounded-md shadow-2xs inline-flex items-center gap-1 ml-auto">
            <ShieldCheck size={11} className="text-[#246342]" />
            <span>ATS-Friendly</span>
          </span>
        </div>

        {/* ── 2. HOVER ACTION BAR ── */}
        <div className="absolute inset-0 bg-navy-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-center p-3.5 z-20 backdrop-blur-[1px]">
          <div className="w-full flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPreview(template);
              }}
              className="flex-1 py-2 px-3 rounded-lg text-xs font-ui font-semibold text-navy-900 bg-white hover:bg-[#FAF8FF] border border-slate-200 shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Eye size={13} className="text-[#17143F]" />
              <span>Preview</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onUseTemplate(template);
              }}
              disabled={isNavigating}
              className="flex-1 py-2 px-3 rounded-lg text-xs font-ui font-semibold text-white bg-[#6941F5] hover:bg-[#1B1535] shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-75 border-none"
            >
              <span>Use Template</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* ── 3. CARD METADATA ── */}
      <div className="space-y-1.5 pt-0.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-ui font-semibold text-navy-900 group-hover:text-[#6941F5] transition-colors truncate m-0">
            {template.name}
          </h3>
          <span className="text-[10px] font-data font-medium text-[#6B6585] shrink-0">
            {template.usesCount} uses
          </span>
        </div>

        <p className="text-xs font-body text-[#6B6585] line-clamp-1 leading-relaxed m-0">
          {template.tagline}
        </p>

        {/* Structured Tags */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[10px] font-ui font-medium px-2 py-0.5 rounded bg-navy-50 text-navy-900 border border-slate-200">
            {template.categoryLabel}
          </span>
          <span className="text-[10px] font-ui font-medium px-2 py-0.5 rounded bg-navy-50 text-navy-900 border border-slate-200">
            {template.layout === "single-column" ? "Single Column" : template.layout === "sidebar" ? "Sidebar" : "Two Column"}
          </span>
        </div>
      </div>

    </div>
  );
}
