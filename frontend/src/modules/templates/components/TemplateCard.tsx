"use client";

import React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Award01Icon,
  CheckmarkCircle02Icon,
  CrownIcon,
  EyeIcon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";
import { TemplatePreview } from "./TemplatePreview";
import { PreviewTemplateItem } from "./TemplatePreviewModal";

export interface TemplateCardProps {
  template: PreviewTemplateItem;
  onPreview: (template: PreviewTemplateItem) => void;
  onUseTemplate: (template: PreviewTemplateItem) => void;
  isNavigating?: boolean;
}

export function TemplateCard({
  template,
  onPreview,
  onUseTemplate,
  isNavigating = false,
}: TemplateCardProps) {
  return (
    <div className="group relative rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] shadow-xs hover:shadow-[0_18px_48px_rgba(49,71,58,0.16)] transition-all duration-300 ease-out flex flex-col justify-between p-4 space-y-3.5 hover:-translate-y-1 overflow-hidden">
      {/* Real Rendered Resume Miniature */}
      <div
        className="relative w-full rounded-xl overflow-hidden bg-[#F7F5F2] border border-[#E6E1EC] cursor-pointer select-none transition-transform duration-300 ease-out group-hover:scale-[1.01]"
        onClick={() => onPreview(template)}
      >
        <TemplatePreview
          id={template.id}
          name={template.name}
          category={template.category}
          previewUrl={template.previewImage}
          defaultTheme={template.defaultTheme}
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between pointer-events-none gap-2">
          {template.isPremium ? (
            <span
              title="Pro Template"
              aria-label="Pro"
              className="w-6 h-6 rounded-full bg-[#192920]/90 text-[#D4A964] border border-[#5F4A8B] shadow-xs inline-flex items-center justify-center"
            >
              <HugeiconsIcon icon={CrownIcon} size={12} />
            </span>
          ) : (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-md border shadow-xs inline-flex items-center gap-1 bg-[#E3F4EC]/95 text-[#1E7A55] border-[#CBE3D6]">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={10} className="text-[#1E7A55]" />
              <span>Free</span>
            </span>
          )}

          {template.atsScore !== undefined && (
            <span className="text-[10.5px] font-bold text-[#1E7A55] bg-[#E3F4EC]/95 backdrop-blur-md border border-[#CBE3D6] px-2.5 py-0.5 rounded-full shadow-xs inline-flex items-center gap-1">
              <HugeiconsIcon icon={Shield01Icon} size={11} className="text-[#1E7A55]" />
              <span>ATS {template.atsScore}%</span>
            </span>
          )}
        </div>

        {/* Hover Quick-Inspect Overlay */}
        <div className="absolute inset-0 bg-[#28252D]/35 opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center p-4 z-20 backdrop-blur-[2px]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPreview(template);
            }}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-[#28252D] bg-[#FFFFFF] hover:bg-[#F7FAF9] shadow-xs border border-[#E6E1EC] cursor-pointer flex items-center gap-1.5 transform translate-y-1 group-hover:translate-y-0 transition-all duration-200"
          >
            <HugeiconsIcon icon={EyeIcon} size={13} className="text-[#5F4A8B]" />
            <span>Preview Resume</span>
          </button>
        </div>
      </div>

      {/* Metadata & Micro-Typography */}
      <div className="space-y-2 pt-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10.5px] font-bold tracking-wide uppercase text-[#5F4A8B] bg-[#E8DFF0] border border-[#B8CEC5] px-2 py-0.5 rounded-md">
            {template.layoutType || template.categoryLabel || template.category.replace("-", " ")}
          </span>

          {template.rating && (
            <div className="flex items-center gap-1 text-[#8A5A1E] text-[11px] font-bold bg-[#FEF8D4] border border-[#E8D5B5] px-2 py-0.5 rounded-md">
              <HugeiconsIcon icon={Award01Icon} size={11} className="text-[#9A6B2F]" />
              <span>{template.rating}</span>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-bold text-[#28252D] truncate m-0 group-hover:text-[#5F4A8B] transition-colors leading-snug">
            {template.name}
          </h3>
          <p className="text-[11.5px] text-[#7E778B] line-clamp-2 mt-1 font-normal leading-relaxed h-[34px]">
            {template.tagline}
          </p>
        </div>

        {/* Bottom Actions */}
        <div className="grid grid-cols-2 gap-2 pt-1.5">
          <button
            type="button"
            onClick={() => onPreview(template)}
            className="py-2 px-3 rounded-lg text-xs font-semibold text-[#28252D] bg-[#F7FAF9] border border-[#E6E1EC] hover:bg-[#E8DFF0] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <HugeiconsIcon icon={EyeIcon} size={13} className="text-[#5F4A8B]" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            onClick={() => onUseTemplate(template)}
            disabled={isNavigating}
            className="py-2 px-3 rounded-lg text-xs font-bold text-[#FFFFFF] bg-[#5F4A8B] hover:bg-[#49376F] transition-all shadow-xs flex items-center justify-center gap-1 cursor-pointer disabled:opacity-75 whitespace-nowrap"
          >
            <span>Use Template</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
