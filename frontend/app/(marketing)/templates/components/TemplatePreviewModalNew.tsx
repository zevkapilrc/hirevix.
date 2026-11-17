"use client";

import React, { useEffect, useState } from "react";
import { 
  X, Check, ArrowRight, ShieldCheck, Sparkles, Sliders, 
  Layers, Briefcase, Award, Eye, Download
} from "lucide-react";
import { TemplateMarketplaceItem } from "./types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { SAMPLE_RESUME_DATA } from "./TemplateDocumentPreview";
import { usePersonalizedResumeData } from "@/src/modules/templates/utils/usePersonalizedResumeData";

interface TemplatePreviewModalNewProps {
  isOpen: boolean;
  onClose: () => void;
  template: TemplateMarketplaceItem | null;
  onUseTemplate: (template: TemplateMarketplaceItem) => void;
}

export const TemplatePreviewModalNew: React.FC<TemplatePreviewModalNewProps> = ({
  isOpen,
  onClose,
  template,
  onUseTemplate,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<string>("");

  const { isPersonalized, candidateName, resumeData } =
    usePersonalizedResumeData(template?.id);

  useEffect(() => {
    if (template) {
      setSelectedTheme(template.accentColor);
    }
  }, [template]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !template) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-5xl bg-[#FFFFFF] rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#FFFFFF]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#6941F5]" />
            <h2 className="text-base sm:text-lg font-bold text-navy-900">
              {template.name}
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-navy-50 text-[#17143F] border border-slate-200">
              {template.layout === "single-column" ? "Single Column" : template.layout === "two-column" ? "Two Column" : "Sidebar"}
            </span>
            {isPersonalized && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8F3EA] text-[#246342] text-[11px] font-semibold border border-[#246342]/20">
                <Sparkles size={11} className="text-[#246342]" />
                <span>Personalized: {candidateName}</span>
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6585] hover:text-navy-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body: Split Layout (Left: Large Document Preview, Right: Specifications) */}
        <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row">
          {/* Left: Large Resume Document Preview */}
          <div className="flex-1 bg-[#FFFFFF] p-4 sm:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200 overflow-hidden">
            <div className="relative w-full max-w-[480px] aspect-[1/1.414] bg-white rounded-md shadow-[0_12px_36px_rgba(0,0,0,0.12)] border border-slate-200 overflow-hidden transition-all duration-300">
              {/* Scaled Render of Actual Hirevix Resume Engine */}
              <div 
                className="w-[794px] h-[1123px] origin-top-left pointer-events-none select-none bg-white"
                style={{
                  transform: `scale(${480 / 794})`,
                  width: "794px",
                  height: "1123px",
                }}
              >
                <ResumeTemplateRenderer
                  templateId={template.id}
                  data={resumeData}
                  scale={1}
                />
              </div>

              {/* Watermark / Badge */}
              <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded text-[10px] font-mono text-[#6B6585] border border-slate-200 shadow-xs flex items-center gap-1">
                {isPersonalized ? `✨ Personalized for ${candidateName}` : "Hirevix Verified Document"}
              </div>
            </div>
          </div>

          {/* Right: Template Information and CTA Actions */}
          <div className="w-full lg:w-[420px] p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[#FFFFFF] overflow-y-auto">
            <div className="space-y-6">
              {/* Title & Description */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#17143F]">
                  {template.category} Template
                </span>
                <h3 className="text-2xl font-bold text-navy-900 mt-1">
                  {template.name}
                </h3>
                <p className="text-sm text-[#6B6585] mt-2 leading-relaxed">
                  {template.description}
                </p>
              </div>

              {/* ATS & Compatibility Metrics */}
              <div className="p-4 rounded-xl bg-[#FAF8FF] border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
                    <ShieldCheck size={16} className="text-[#246342]" />
                    ATS Compatibility
                  </span>
                  <span className="text-xs font-mono font-bold text-[#246342] bg-[#E8F3EA] px-2 py-0.5 rounded">
                    Score: {template.atsScore}/100
                  </span>
                </div>
                <p className="text-[11px] text-[#6B6585] leading-relaxed">
                  Engineered with standard semantic typography, UTF-8 headings, and parseable section tokens for screening systems.
                </p>
              </div>

              {/* Tags / Levels */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#6B6585]">
                  Target Career Levels
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {((template as any).tags || template.careerLevels || []).map((tag: string) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-[#FAF8FF] border border-slate-200 text-[11px] font-medium text-navy-900 capitalize"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Works Best For */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#6B6585]">
                  Works best for
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(Array.isArray(template.recommendedFor) ? template.recommendedFor : (template.recommendedFor || "").split(", ")).map((role: string) => (
                    <div
                      key={role}
                      className="flex items-center gap-1.5 text-xs text-navy-900 bg-[#FAF8FF] px-2.5 py-1.5 rounded-lg border border-slate-200"
                    >
                      <Check size={12} className="text-[#17143F] shrink-0" />
                      <span className="truncate">{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Font & Layout Details */}
              <div className="pt-2 border-t border-slate-200 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#6B6585] block text-[11px]">Font Family</span>
                  <span className="font-semibold text-navy-900 capitalize">{(template as any).fontFamily || "Inter / System Serif"}</span>
                </div>
                <div>
                  <span className="text-[#6B6585] block text-[11px]">Layout Style</span>
                  <span className="font-semibold text-navy-900 capitalize">{template.layout}</span>
                </div>
              </div>
            </div>

            {/* Actions: Primary CTA and Secondary */}
            <div className="pt-6 border-t border-slate-200 space-y-3">
              <button
                type="button"
                onClick={() => onUseTemplate(template)}
                className="w-full py-3.5 px-4 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Use This Template</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => onUseTemplate(template)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FFFFFF] hover:bg-[#F1EAE5] text-navy-900 border border-slate-200 hover:border-[#6941F5]/40 text-xs font-semibold transition-all cursor-pointer"
              >
                Customize in Resume Builder
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
