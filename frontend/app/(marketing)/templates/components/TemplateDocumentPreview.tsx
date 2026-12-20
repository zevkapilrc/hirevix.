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
    <div className="group relative rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] shadow-xs hover:shadow-[0_18px_48px_rgba(49, 71, 58,0.3)] transition-all duration-200 flex flex-col justify-between p-3.5 space-y-3 hover:-translate-y-1 overflow-hidden select-none">
      
      {/* ── 1. PRESENTATION AREA: DARK STUDIO MAT WITH WHITE PAPER RESUME ── */}
      <div
        className="relative w-full aspect-[1/1.414] overflow-hidden rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] p-2 sm:p-2.5 flex items-center justify-center cursor-pointer transition-transform duration-200 group-hover:scale-[1.01]"
        onClick={() => onPreview(template)}
      >
        {/* Real Document Paper Container-PRESERVED WHITE PAPER */}
        <div
          ref={containerRef}
          data-resume-paper="true"
          className="hirevix-paper-preserve relative w-full h-full bg-white rounded-[2px] shadow-[0_12px_32px_rgba(0,0,0,0.65)] border border-[#E6E1EC] overflow-hidden pointer-events-none"
        >
          <div
            style={{
              width: "794px",
              minHeight: "1123px",
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
            className="bg-white text-slate-900"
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
            <span className="text-[10px] font-ui font-semibold text-white bg-[#5F4A8B] border border-[#49376F] px-2.5 py-0.5 rounded-md shadow-xs inline-flex items-center gap-1.5">
              <Sparkles size={10} className="text-[#5F4A8B]" />
              <span>{candidateName ? `${candidateName.split(" ")[0]}'s Resume` : "Your Resume"}</span>
            </span>
          ) : (
            <span className="text-[10px] font-ui font-medium text-[#575163] bg-[#FFFFFF]/95 border border-[#E6E1EC] px-2 py-0.5 rounded-md shadow-2xs">
              Sample Preview
            </span>
          )}

          <span className="text-[10.5px] font-ui font-semibold text-[#287A55] bg-[#ECF5F0]/95 border border-[#CBE3D6] px-2.5 py-0.5 rounded-md shadow-2xs inline-flex items-center gap-1 ml-auto">
            <ShieldCheck size={11} className="text-[#287A55]" />
            <span>ATS-Friendly</span>
          </span>
        </div>

        {/* ── 2. HOVER ACTION BAR ── */}
        <div className="absolute inset-0 bg-[#F7F5F2]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-center p-3.5 z-20 backdrop-blur-[1px]">
          <div className="w-full flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPreview(template);
              }}
              className="flex-1 py-2 px-3 rounded-lg text-xs font-ui font-semibold text-[#28252D] bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Eye size={13} className="text-[#5F4A8B]" />
              <span>Preview</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onUseTemplate(template);
              }}
              disabled={isNavigating}
              className="flex-1 py-2 px-3 rounded-lg text-xs font-ui font-semibold text-white bg-[#5F4A8B] hover:bg-[#49376F] border border-[#49376F]/60 shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-75"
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
          <h3 className="text-sm font-ui font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors truncate m-0">
            {template.name}
          </h3>
          <span className="text-[10px] font-data font-medium text-[#7E778B] shrink-0">
            {template.usesCount} uses
          </span>
        </div>

        <p className="text-xs font-body text-[#575163] line-clamp-1 leading-relaxed m-0">
          {template.tagline}
        </p>

        {/* Structured Tags */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[10px] font-ui font-medium px-2 py-0.5 rounded bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]">
            {template.categoryLabel}
          </span>
          <span className="text-[10px] font-ui font-medium px-2 py-0.5 rounded bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC]">
            {template.layout === "single-column" ? "Single Column" : template.layout === "sidebar" ? "Sidebar" : "Two Column"}
          </span>
        </div>
      </div>

    </div>
  );
}
