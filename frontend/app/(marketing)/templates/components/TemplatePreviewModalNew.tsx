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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60  animate-in fade-in duration-200">
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-5xl bg-surface rounded-2xl shadow-level-3 border border-line overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-line bg-surface">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-forest-900" />
            <h2 className="text-base sm:text-lg font-bold text-ink-950 m-0">
              {template.name}
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-subtle text-ink-700 border border-line">
              {template.layout === "single-column" ? "Single Column" : template.layout === "two-column" ? "Two Column" : "Sidebar"}
            </span>
            {isPersonalized && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] text-[11px] font-semibold border border-sage-200">
                <Sparkles size={11} className="text-[#5F4A8B]" />
                <span>Personalized: {candidateName}</span>
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-ink-500 hover:text-ink-950 hover:bg-subtle transition-colors cursor-pointer border-none bg-transparent"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body: Split Layout (Left: Large Document Preview on Warm Cream Tray, Right: Specifications) */}
        <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row">
          {/* Left: Large Resume Document Preview */}
          <div className="flex-1 bg-subtle p-4 sm:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-line overflow-hidden">
            <div className="relative w-full max-w-[480px] aspect-[1/1.414] bg-[#FFFFFF] rounded-md shadow-level-2 border border-line overflow-hidden transition-all duration-300">
              {/* Scaled Render of Actual Hirevix. Resume Engine */}
              <div 
                className="w-[794px] h-[1123px] origin-top-left pointer-events-none select-none bg-[#FFFFFF]"
                style={{
                  transform: `scale(${480 / 794})`,
                  width: "794px",
                  height: "1123px",
                }}
              >
                <ResumeTemplateRenderer
                  templateId={template.id}
                  data={resumeData}
                  themeId={(template as { defaultTheme?: string }).defaultTheme}
                  isThumbnail={true}
                  scale={1}
                />
              </div>

              {/* Watermark / Badge */}
              <div className="absolute bottom-3 right-3 bg-surface px-2.5 py-1 rounded text-[10px] font-mono text-ink-500 border border-line shadow-level-1 flex items-center gap-1">
                {isPersonalized ? `Personalized for ${candidateName}` : "Sample A4 Document Preview"}
              </div>
            </div>
          </div>

          {/* Right: Template Information and CTA Actions */}
          <div className="w-full lg:w-[420px] p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[#FFFFFF] overflow-y-auto">
            <div className="space-y-6">
              {/* Title & Description */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#28252D]">
                  {template.category} Template
                </span>
                <h3 className="text-2xl font-bold text-navy-900 mt-1">
                  {template.name}
                </h3>
                <p className="text-sm text-[#7E778B] mt-2 leading-relaxed">
                  {template.description}
                </p>
              </div>

              {/* ATS & Compatibility Metrics */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
                    <ShieldCheck size={16} className="text-[#246342]" />
                    ATS Compatibility
                  </span>
                  <span className="text-xs font-mono font-bold text-[#246342] bg-[#E8DFF0] px-2 py-0.5 rounded">
                    Score: {template.atsScore}/100
                  </span>
                </div>
                <p className="text-[11px] text-[#7E778B] leading-relaxed">
                  Engineered with standard semantic typography, UTF-8 headings, and parseable section tokens for screening systems.
                </p>
              </div>

              {/* Tags / Levels */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#7E778B]">
                  Target Career Levels
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {((template as any).tags || template.careerLevels || []).map((tag: string) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] font-medium text-navy-900 capitalize"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Works Best For */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#7E778B]">
                  Works best for
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(Array.isArray(template.recommendedFor) ? template.recommendedFor : (template.recommendedFor || "").split(", ")).map((role: string) => (
                    <div
                      key={role}
                      className="flex items-center gap-1.5 text-xs text-navy-900 bg-[#FFFFFF] px-2.5 py-1.5 rounded-lg border border-[#E6E1EC]"
                    >
                      <Check size={12} className="text-[#28252D] shrink-0" />
                      <span className="truncate">{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Font & Layout Details */}
              <div className="pt-2 border-t border-[#E6E1EC] grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#7E778B] block text-[11px]">Font Family</span>
                  <span className="font-semibold text-navy-900 capitalize">{(template as any).fontFamily || "Inter / System Serif"}</span>
                </div>
                <div>
                  <span className="text-[#7E778B] block text-[11px]">Layout Style</span>
                  <span className="font-semibold text-navy-900 capitalize">{template.layout}</span>
                </div>
              </div>
            </div>

            {/* Actions: Primary CTA and Secondary */}
            <div className="pt-6 border-t border-line space-y-3">
              <button
                type="button"
                onClick={() => onUseTemplate(template)}
                className="w-full py-3.5 px-4 rounded-xl bg-forest-900 hover:bg-forest-800 text-white text-sm font-bold shadow-level-1 transition-all flex items-center justify-center gap-2 cursor-pointer border-none"
              >
                <span>Use This Template</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => onUseTemplate(template)}
                className="w-full py-2.5 px-4 rounded-xl bg-surface hover:bg-subtle text-ink-950 border border-line hover:border-forest-300 text-xs font-semibold transition-all cursor-pointer"
              >
                Customize in Resume Studio
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
