"use client";

import React, { useRef, useState, useEffect } from "react";
import { ResumeTemplateRenderer } from "./ResumeTemplateRenderer";
import { CoverLetterTemplateRenderer } from "./CoverLetterTemplateRenderer";
import { UniversalDocumentRenderer } from "./UniversalDocumentRenderer";
import { DEFAULT_RESUME_DATA } from "../types/template-types";
import { useTemplateEngineStore } from "../store/useTemplateEngineStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

import { getSampleCandidateForTemplate, usePersonalizedResumeData } from "../utils/usePersonalizedResumeData";

export interface TemplatePreviewProps {
  id: string;
  name: string;
  category: "resume" | "cover-letter" | "job-application" | "personal-branding" | "professional-summary" | string;
  previewUrl?: string;
  defaultTheme?: string;
  fallbackData?: any;
  className?: string;
  priority?: boolean;
  forceImage?: boolean;
}

export function TemplatePreview({
  id,
  name,
  category = "resume",
  defaultTheme = "burgundy",
  fallbackData,
  className = "",
  previewUrl,
  priority = false,
  forceImage = false,
}: TemplatePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.35);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        // 794px is standard A4 width
        setScale(width / 794);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const { isPersonalized, candidateName, resumeData: personalizedResumeData } =
    usePersonalizedResumeData(id);

  const effectiveResumeData = fallbackData || getSampleCandidateForTemplate(id);

  const [imgFailed, setImgFailed] = useState(false);
  const imageSrc = previewUrl || `/templates/previews/${id}.svg`;

  // Always render live resume templates via ResumeTemplateRenderer so previews are never blank
  const showLiveRenderer =
    category === "resume" ||
    imgFailed ||
    !previewUrl;

  return (
    <div
      ref={containerRef}
      data-resume-paper="true"
      className={`hirevix-paper-preserve relative w-full aspect-[1/1.414] overflow-hidden rounded-[8px] bg-white border border-[#E6E1EC] shadow-2xs select-none pointer-events-none ${className}`}
    >
      {!showLiveRenderer ? (
        <img
          src={imageSrc}
          alt={name}
          className="w-full h-full object-cover object-top select-none pointer-events-none bg-white"
          loading={priority ? "eager" : "lazy"}
          onError={() => setImgFailed(true)}
        />
      ) : (
        /* ── REAL RENDERED MINIATURE RESUME CANVAS WITH USER EXTRACTED DATA ── */
        <div
          className="absolute top-0 left-0 origin-top-left"
          style={{
            width: "794px",
            minHeight: "1123px",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          {category === "cover-letter" ? (
            <CoverLetterTemplateRenderer
              templateId={id}
              themeId={defaultTheme}
              isThumbnail={false}
            />
          ) : category === "job-application" || category === "personal-branding" || category === "professional-summary" ? (
            <UniversalDocumentRenderer
              content={fallbackData?.content || "Professional Document Template\n\nStructured for maximum clarity and hiring impact."}
              title={name}
              categoryLabel={category.replace("-", " ")}
              themeId={defaultTheme}
              isThumbnail={false}
            />
          ) : (
            <ResumeTemplateRenderer
              data={effectiveResumeData}
              templateId={id}
              themeId={defaultTheme}
              isThumbnail={true}
            />
          )}
        </div>
      )}

      {/* ── PERSONALIZED LIVE BADGE ── */}
      {isPersonalized && category === "resume" && (
        <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded-full bg-[#5F4A8B] text-white text-[9.5px] font-semibold tracking-wide flex items-center gap-1 shadow-xs border border-[#49376F]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{candidateName ? candidateName.split(" ")[0] : "Your"} Resume</span>
        </div>
      )}
    </div>
  );
}
