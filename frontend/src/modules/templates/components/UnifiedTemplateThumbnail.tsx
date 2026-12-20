"use client";

import React, { useRef, useState, useEffect } from "react";
import { Sparkles, ShieldCheck, CheckCircle2 } from "lucide-react";
import { ResumeTemplateRenderer } from "./ResumeTemplateRenderer";
import { usePersonalizedResumeData } from "../utils/usePersonalizedResumeData";

export interface UnifiedTemplateThumbnailProps {
  templateId: string;
  templateName: string;
  previewImage?: string;
  defaultTheme?: string;
  score?: string;
  aspectRatio?: string;
  className?: string;
  showBadge?: boolean;
  priority?: boolean;
  onClick?: () => void;
}

export function UnifiedTemplateThumbnail({
  templateId,
  templateName,
  previewImage,
  defaultTheme = "burgundy",
  score = "100% ATS",
  aspectRatio = "aspect-[1/1.414]",
  className = "",
  showBadge = true,
  priority = false,
  onClick,
}: UnifiedTemplateThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.32);
  const [imgFailed, setImgFailed] = useState(false);

  const { isPersonalized, candidateName, resumeData } = usePersonalizedResumeData(templateId);

  // ResizeObserver to smoothly scale standard A4 (794px width) to container width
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

  const imageSrc = previewImage || `/templates/previews/${templateId}.svg`;
  // If user is logged in, ALWAYS show live rendered resume. If not logged in, show image or fallback renderer
  const shouldRenderLive = isPersonalized || imgFailed;

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      data-resume-paper="true"
      className={`hirevix-paper-preserve relative w-full ${aspectRatio} overflow-hidden rounded-[8px] bg-white border border-[#E6E1EC] shadow-2xs select-none ${className}`}
    >
      {!shouldRenderLive ? (
        /* ── 1. STATIC THUMBNAIL IMAGE FOR NON-LOGGED-IN VISITORS ── */
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageSrc}
          alt={templateName}
          className="w-full h-full object-cover object-top select-none pointer-events-none bg-white transition-transform duration-300 group-hover:scale-[1.02]"
          loading={priority ? "eager" : "lazy"}
          onError={() => setImgFailed(true)}
        />
      ) : (
        /* ── 2. REAL RENDERED RESUME MINIATURE CANVAS (Personalized if Logged In) ── */
        <div
          className="absolute top-0 left-0 origin-top-left pointer-events-none select-none bg-white"
          style={{
            width: "794px",
            minHeight: "1123px",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <ResumeTemplateRenderer
            data={resumeData}
            templateId={templateId}
            themeId={defaultTheme}
            isThumbnail={true}
          />
        </div>
      )}

      {/* ── 3. CORNER STATUS BADGES ── */}
      {showBadge && (
        <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between pointer-events-none gap-2">
          {/* Personalized Jewel Pill for Logged-In Users */}
          {isPersonalized ? (
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#5F4A8B] text-white shadow-xs border border-[#28252D] inline-flex items-center gap-1.5 backdrop-blur-md">
              <Sparkles size={11} className="text-[#F59E0B] animate-pulse" />
              <span className="truncate max-w-[120px]">
                {candidateName ? `${candidateName.split(" ")[0]}'s Resume` : "Your Resume"}
              </span>
            </span>
          ) : (
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FFFFFF]/95 text-[#6D6763] border border-[#E7DED8] shadow-2xs inline-flex items-center gap-1">
              <span>Sample Preview</span>
            </span>
          )}

          {/* ATS Score Indicator */}
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FFFFFF]/95 text-[#287A55] border border-emerald-200/80 shadow-2xs inline-flex items-center gap-1 shrink-0 ml-auto">
            <CheckCircle2 size={11} className="text-[#287A55]" />
            <span>{score}</span>
          </span>
        </div>
      )}
    </div>
  );
}

export default UnifiedTemplateThumbnail;
