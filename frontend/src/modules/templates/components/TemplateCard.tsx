"use client";

import React from "react";
import { Eye, ArrowRight, ShieldCheck, Star, Crown, Check } from "lucide-react";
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
    <div className="group relative rounded-2xl bg-white border border-[#E7E3E3] hover:border-[#6941F5]/40 shadow-xs hover:shadow-md transition-all duration-300 ease-out flex flex-col justify-between p-4 space-y-3.5 hover:-translate-y-1 overflow-hidden">
      
      {/* ── 1. REAL RENDERED RESUME MINIATURE ── */}
      <div 
        className="relative w-full rounded-xl overflow-hidden bg-[#FCFBF9] border border-[#E7E3E3] cursor-pointer select-none transition-transform duration-300 ease-out group-hover:scale-[1.01]"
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
          {/* Plan Badge */}
          {template.isPremium ? (
            <span
              title="Pro Template"
              aria-label="Pro"
              className="w-6 h-6 rounded-full bg-white/95 backdrop-blur-md border border-[#FDE68A] shadow-xs inline-flex items-center justify-center"
            >
              <Crown size={12} className="text-[#F59E0B] fill-[#F59E0B]/30" />
            </span>
          ) : (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-md border shadow-xs inline-flex items-center gap-1 bg-white/95 text-[#2F6B57] border-[#2F6B57]/30">
              <Check size={10} className="text-[#2F6B57]" />
              <span>Free</span>
            </span>
          )}

          {/* ATS Score Pill */}
          {template.atsScore !== undefined && (
            <span className="text-[10.5px] font-bold text-[#2F6B57] bg-white/95 backdrop-blur-md border border-[#2F6B57]/30 px-2.5 py-0.5 rounded-full shadow-xs inline-flex items-center gap-1">
              <ShieldCheck size={11} className="text-[#2F6B57]" />
              <span>ATS {template.atsScore}%</span>
            </span>
          )}
        </div>

        {/* Hover Quick-Inspect Overlay */}
        <div className="absolute inset-0 bg-[#171717]/40 opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center p-4 z-20 backdrop-blur-[2px]">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPreview(template);
            }}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-[#6941F5] hover:bg-[#1B1535] shadow-xs border border-white/20 cursor-pointer flex items-center gap-1.5 transform translate-y-1 group-hover:translate-y-0 transition-all duration-200"
          >
            <Eye size={13} />
            <span>Preview Resume</span>
          </button>
        </div>
      </div>

      {/* ── 2. METADATA & MICRO-TYPOGRAPHY ── */}
      <div className="space-y-2 pt-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10.5px] font-bold tracking-wide uppercase text-[#17143F] bg-[#EEE9E0] border border-[#E7E3E3] px-2 py-0.5 rounded-md">
            {template.layoutType || template.categoryLabel || template.category.replace("-", " ")}
          </span>

          {template.rating && (
            <div className="flex items-center gap-1 text-[#B7791F] text-[11px] font-bold bg-[#FAF8FF] border border-[#FEF3C7] px-2 py-0.5 rounded-md">
              <Star size={11} className="fill-[#B7791F] text-[#B7791F]" />
              <span>{template.rating}</span>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-bold text-[#171717] truncate m-0 group-hover:text-[#6941F5] transition-colors leading-snug">
            {template.name}
          </h3>
          <p className="text-[11.5px] text-[#5F5F5F] line-clamp-2 mt-1 font-normal leading-relaxed h-[34px]">
            {template.tagline}
          </p>
        </div>

        {/* ── 3. BUTTONS: [PREVIEW] and [USE TEMPLATE] ── */}
        <div className="grid grid-cols-2 gap-2 pt-1.5">
          <button
            onClick={() => onPreview(template)}
            className="py-2 px-3 rounded-lg text-xs font-semibold text-[#171717] bg-white border border-[#E7E3E3] hover:bg-[#EEE9E0] hover:border-[#D6C0C5] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye size={13} />
            <span>Preview</span>
          </button>
          <button
            onClick={() => onUseTemplate(template)}
            disabled={isNavigating}
            className="py-2 px-3 rounded-lg text-xs font-bold text-white bg-[#6941F5] hover:bg-[#1B1535] transition-all shadow-xs flex items-center justify-center gap-1 cursor-pointer disabled:opacity-75"
          >
            <span>Use Template</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
