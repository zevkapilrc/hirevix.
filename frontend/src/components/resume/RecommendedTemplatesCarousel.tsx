"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  LayoutTemplate,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { useRouter } from "next/navigation";

interface RecommendedTemplatesCarouselProps {
  targetRole?: string;
  candidateAtsScore?: number;
  onSelectTemplate?: (templateId: string) => void;
}

function ScaledTemplateThumb({
  templateId,
  themeId,
}: {
  templateId: string;
  themeId: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.32);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / 794);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      data-resume-paper="true"
      className="hirevix-paper-preserve relative w-full aspect-[210/297] rounded-[10px] overflow-hidden border border-[#E6E1EC] bg-white shadow-[0_2px_10px_rgba(40, 37, 45,0.04)] select-none"
    >
      <div
        className="origin-top-left pointer-events-none"
        style={{
          width: "794px",
          height: "1123px",
          transform: `scale(${scale})`,
        }}
      >
        <ResumeTemplateRenderer
          data={DEFAULT_RESUME_DATA}
          templateId={templateId}
          themeId={themeId}
          ignoreTransientPreview={true}
          isThumbnail={true}
        />
      </div>
    </div>
  );
}

export function RecommendedTemplatesCarousel({
  targetRole = "Software Engineer",
  onSelectTemplate,
}: RecommendedTemplatesCarouselProps) {
  const router = useRouter();
  const { setTemplateId, setThemeId } = useTemplateEngineStore();

  // Top 4 curated ATS-certified templates guaranteed to exist in the registry
  const preferredIds = ["double-column", "ivy-league", "crest", "single-column"];
  const picked = preferredIds
    .map((id) => RESUME_TEMPLATES_REGISTRY.find((t) => t.id === id))
    .filter(Boolean);
  const templates =
    picked.length === 4 ? picked : RESUME_TEMPLATES_REGISTRY.slice(0, 4);

  const handleUseTemplate = (tId: string, defaultTheme?: string) => {
    setTemplateId(tId);
    if (defaultTheme) setThemeId(defaultTheme);
    if (onSelectTemplate) {
      onSelectTemplate(tId);
    } else {
      router.push(`/resume/builder?template=${tId}`);
    }
  };

  return (
    <div
      id="recommended-templates"
      className="bg-white rounded-[20px] border border-[#E6E1EC] shadow-[0_10px_30px_-14px_rgba(40, 37, 45,0.08)] p-5 sm:p-7 space-y-5 text-left"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E6E1EC]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B]">
              <LayoutTemplate className="w-4 h-4" />
            </span>
            <h3 className="type-section-heading text-base sm:text-lg text-[#28252D] m-0">
              Recommended ATS-Optimized Templates
            </h3>
          </div>
          <p className="type-body text-xs text-[#575163] m-0">
            Calibrated for <span className="font-semibold text-[#28252D]">{targetRole}</span> roles &mdash; switch templates in 1 click without retyping content.
          </p>
        </div>

        <span className="type-tech-label px-3 py-1 rounded-full bg-[#F3EEF8] text-[#5F4A8B] border border-[#D9CEE6] text-[11px] self-start sm:self-auto shrink-0">
          98%+ ATS Certified
        </span>
      </div>

      {/* 4-Column Crisp Simple Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {templates.map((tpl: any) => (
          <div
            key={tpl.id}
            className="group p-3 rounded-[16px] border border-[#E6E1EC] bg-white hover:border-[#5F4A8B]/45 hover:shadow-[0_16px_36px_-16px_rgba(95, 74, 139,0.18)] transition-all flex flex-col justify-between gap-3"
          >
            <div className="space-y-3">
              <ScaledTemplateThumb
                templateId={tpl.id}
                themeId={tpl.defaultTheme || "burgundy"}
              />

              <div className="px-0.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="type-section-heading text-[13.5px] text-[#28252D] truncate">
                    {tpl.name}
                  </span>
                  <span className="type-tech-label inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B] text-[10px] shrink-0">
                    <ShieldCheck className="w-3 h-3" />
                    {tpl.atsScore}%
                  </span>
                </div>
                <p className="type-body text-[11px] text-[#575163] line-clamp-2 leading-snug m-0">
                  {tpl.tagline || tpl.aiMatchReason}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleUseTemplate(tpl.id, tpl.defaultTheme)}
              className="type-button w-full py-2 px-3 rounded-full bg-[#5F4A8B] hover:bg-[#113A2E] text-white text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer border-none"
            >
              <span>Use This Template</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
