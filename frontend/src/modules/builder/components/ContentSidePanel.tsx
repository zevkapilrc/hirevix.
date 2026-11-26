"use client";

import React from "react";
import { X, Plus, Eye, EyeOff, FileEdit } from "lucide-react";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import { CANONICAL_SECTION_METAS } from "./SectionNavRail";
import { FocusedSectionEditor } from "./FocusedSectionEditor";
import { AIStudioMode } from "./AIStudioAssistantModal";

interface ContentSidePanelProps {
  activeSection: string;
  onSelectSection: (sectionKey: string) => void;
  sectionOrder: string[];
  hiddenSections: string[];
  onToggleSectionVisibility: (sectionKey: string) => void;
  resumeData: ResumeData;
  onUpdateResumeData: (updater: (prev: ResumeData) => ResumeData) => void;
  onAddCustomSection: () => void;
  onOpenAIAssistant: (
    text: string,
    context: string,
    mode: AIStudioMode,
    onApply: (newText: string) => void
  ) => void;
  onClose?: () => void;
}

const SHORT_LABELS: Record<string, string> = {
  personalInfo: "Personal Info",
  summary: "Summary",
  experience: "Experience",
  education: "Education",
  technicalSkills: "Skills",
  softSkills: "Soft Skills",
  projects: "Projects",
  certifications: "Certificates",
  internships: "Training",
  achievements: "Achievements",
  publications: "Publications",
  volunteer: "Volunteering",
  languages: "Languages",
  customSections: "Custom",
};

export function ContentSidePanel({
  activeSection,
  onSelectSection,
  sectionOrder,
  hiddenSections,
  onToggleSectionVisibility,
  resumeData,
  onUpdateResumeData,
  onAddCustomSection,
  onOpenAIAssistant,
  onClose,
}: ContentSidePanelProps) {
  const isCurrentHidden = hiddenSections.includes(activeSection);

  return (
    <aside
      aria-label="Resume Content Editor"
      data-lenis-prevent="true"
      className="w-[300px] sm:w-[350px] xl:w-[375px] shrink-0 border-r border-[#E2E8F0] bg-white flex flex-col h-full min-h-0 overflow-hidden shadow-xs z-10"
    >
      {/* ── Header (Exact h-11 matching DesignPanel & TemplatesPanel) ── */}
      <div className="h-11 px-4 border-b border-[#E2E8F0] flex items-center justify-between shrink-0 bg-white">
        <div className="flex items-center gap-2">
          <FileEdit className="w-4 h-4 text-[#2563EB]" />
          <h2 className="text-[13px] font-bold text-[#0F172A] tracking-tight">
            Edit Content
          </h2>
        </div>

        <div className="flex items-center gap-1">
          {activeSection !== "personalInfo" && (
            <button
              type="button"
              onClick={() => onToggleSectionVisibility(activeSection)}
              className={`px-2 py-1 rounded-md text-[10px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer border ${
                isCurrentHidden
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:text-[#0F172A]"
              }`}
              title={isCurrentHidden ? "Section hidden on resume — click to show" : "Hide this section"}
            >
              {isCurrentHidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              <span>{isCurrentHidden ? "Hidden" : "Visible"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onAddCustomSection}
            className="p-1.5 rounded-md text-[#2563EB] hover:bg-[#EFF6FF] transition-colors border-none bg-transparent cursor-pointer"
            title="Add Custom Section"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer border-none bg-transparent"
              title="Back to Design & Font panel"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* ── Section Selector Pills (Clean Wrap, Personal Info First) ── */}
      <div className="px-3 py-2.5 border-b border-[#E2E8F0] bg-[#F8FAFC] flex flex-wrap items-center gap-1 shrink-0">
        {[
          "personalInfo",
          ...sectionOrder.filter((k) => k !== "personalInfo"),
        ].map((secKey) => {
          const meta = CANONICAL_SECTION_METAS.find((m) => m.key === secKey);
          const label = SHORT_LABELS[secKey] || meta?.label || secKey;
          const isSelected = activeSection === secKey;
          const isHidden = hiddenSections.includes(secKey);

          return (
            <button
              key={secKey}
              type="button"
              onClick={() => onSelectSection(secKey)}
              className={`px-2 py-0.5 rounded-md text-[10.5px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                isSelected
                  ? "bg-[#2563EB] text-white border-[#2563EB] shadow-2xs"
                  : isHidden
                  ? "bg-white/60 text-[#94A3B8] border-[#E2E8F0] line-through"
                  : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#0F172A]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* ── Focused Editor Body ── */}
      <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
        <FocusedSectionEditor
          activeSection={activeSection}
          resumeData={resumeData}
          onUpdateResumeData={onUpdateResumeData}
          onOpenAIAssistant={onOpenAIAssistant}
          className="h-full"
        />
      </div>
    </aside>
  );
}
