"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  X,
  Plus,
  Eye,
  EyeOff,
  FileEdit,
  ChevronDown,
  Check,
  LayoutGrid,
} from "lucide-react";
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
  personalInfo: "Info",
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

const CORE_TABS = ["personalInfo", "summary", "experience", "technicalSkills", "education"];

function getSectionMetaStats(
  secKey: string,
  data: ResumeData
): { hasData: boolean; count?: number } {
  switch (secKey) {
    case "personalInfo":
      return {
        hasData: Boolean(
          data.personalInfo?.fullName?.trim() || data.personalInfo?.email?.trim()
        ),
      };
    case "summary":
      return { hasData: Boolean(data.summary?.trim()) };
    case "experience":
      return {
        hasData: (data.experience?.length || 0) > 0,
        count: data.experience?.length || 0,
      };
    case "education":
      return {
        hasData: (data.education?.length || 0) > 0,
        count: data.education?.length || 0,
      };
    case "technicalSkills": {
      const c =
        (data.skills?.technical?.length || 0) +
        (data.skills?.tools?.length || 0) +
        (data.skills?.frameworks?.length || 0);
      return { hasData: c > 0, count: c };
    }
    case "softSkills":
      return {
        hasData: (data.skills?.soft?.length || 0) > 0,
        count: data.skills?.soft?.length || 0,
      };
    case "projects":
      return { hasData: (data.projects?.length || 0) > 0, count: data.projects?.length || 0 };
    case "certifications":
      return {
        hasData: (data.certifications?.length || 0) > 0,
        count: data.certifications?.length || 0,
      };
    case "internships":
      return { hasData: (data.training?.length || 0) > 0, count: data.training?.length || 0 };
    case "achievements":
      return {
        hasData: (data.achievements?.length || 0) > 0,
        count: data.achievements?.length || 0,
      };
    case "publications":
      return {
        hasData: (data.publications?.length || 0) > 0,
        count: data.publications?.length || 0,
      };
    case "volunteer":
      return { hasData: (data.volunteer?.length || 0) > 0, count: data.volunteer?.length || 0 };
    case "languages":
      return { hasData: (data.languages?.length || 0) > 0, count: data.languages?.length || 0 };
    case "customSections":
      return {
        hasData: (data.customSections?.length || 0) > 0,
        count: data.customSections?.length || 0,
      };
    default:
      return { hasData: false };
  }
}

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
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  const orderedSections = [
    "personalInfo",
    ...sectionOrder.filter((k) => k !== "personalInfo"),
    ...CANONICAL_SECTION_METAS.map((m) => m.key).filter(
      (k) => k !== "personalInfo" && !sectionOrder.includes(k)
    ),
  ];

  const completedCount = orderedSections.filter(
    (k) => getSectionMetaStats(k, resumeData).hasData
  ).length;

  const isCurrentHidden = hiddenSections.includes(activeSection);
  const activeMeta = CANONICAL_SECTION_METAS.find((m) => m.key === activeSection);
  const activeFullLabel = activeMeta?.label || SHORT_LABELS[activeSection] || activeSection;
  const isExtendedActive = !CORE_TABS.includes(activeSection);

  return (
    <aside
      aria-label="Resume Content Editor"
      data-lenis-prevent="true"
      className="w-[290px] xl:w-[320px] shrink-0 border-r border-[#E2E8F0] bg-white flex flex-col h-full min-h-0 overflow-hidden z-10"
    >
      {/* ── Header (Exact h-11 matching DesignPanel & TemplatesPanel) ── */}
      <div className="h-11 px-3.5 border-b border-[#E2E8F0] flex items-center justify-between shrink-0 bg-white">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-md bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center shrink-0">
            <FileEdit className="w-3.5 h-3.5 text-[#0F172A] stroke-[2.2]" />
          </div>
          <h2 className="text-[13px] font-bold text-[#0F172A] tracking-tight truncate">
            Content
          </h2>
          <span className="px-1.5 py-0.5 rounded-full bg-[#0F172A] text-white text-[9.5px] font-bold tabular-nums">
            {completedCount}/{orderedSections.length}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {activeSection !== "personalInfo" && (
            <button
              type="button"
              onClick={() => onToggleSectionVisibility(activeSection)}
              className={`px-2 py-1 rounded-md text-[10px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer border ${
                isCurrentHidden
                  ? "bg-amber-50 text-amber-800 border-amber-300"
                  : "bg-[#F8FAFC] text-[#0F172A] border-[#CBD5E1] hover:bg-[#F1F5F9]"
              }`}
              title={isCurrentHidden ? "Section hidden — click to show" : "Hide this section"}
            >
              {isCurrentHidden ? (
                <EyeOff className="w-3 h-3 text-amber-800 stroke-[2.2]" />
              ) : (
                <Eye className="w-3 h-3 text-[#0F172A] stroke-[2.2]" />
              )}
              <span>{isCurrentHidden ? "Hidden" : "Shown"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onAddCustomSection}
            className="p-1.5 rounded-md text-[#0F172A] hover:bg-[#F1F5F9] transition-colors border-none bg-transparent cursor-pointer"
            title="Add Custom Section"
          >
            <Plus className="w-3.5 h-3.5 text-[#0F172A] stroke-[2.4]" />
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-md text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer border-none bg-transparent"
              title="Close Content panel"
              aria-label="Close"
            >
              <X className="w-4 h-4 text-[#0F172A] stroke-[2.2]" />
            </button>
          )}
        </div>
      </div>

      {/* ── Sleek Single-Row Section Quick-Bar + All Sections Switcher ── */}
      <div
        ref={dropdownRef}
        className="relative px-2.5 py-2 border-b border-[#E2E8F0] bg-[#F8FAFC] shrink-0 space-y-1.5"
      >
        <div className="flex items-center gap-1">
          <div className="flex-1 min-w-0 flex items-center gap-1 overflow-x-auto no-scrollbar">
            {CORE_TABS.map((secKey) => {
              const isSelected = activeSection === secKey;
              const isHidden = hiddenSections.includes(secKey);
              return (
                <button
                  key={secKey}
                  type="button"
                  onClick={() => onSelectSection(secKey)}
                  className={`px-2 py-1 rounded-md text-[10.5px] font-semibold whitespace-nowrap transition-all cursor-pointer border shrink-0 ${
                    isSelected
                      ? "bg-[#0F172A] text-white border-[#0F172A] shadow-2xs"
                      : isHidden
                      ? "bg-white/60 text-[#64748B] border-[#E2E8F0] line-through"
                      : "bg-white text-[#1E293B] border-[#CBD5E1] hover:border-[#94A3B8] hover:text-[#0F172A]"
                  }`}
                >
                  {SHORT_LABELS[secKey] || secKey}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            data-testid="content-all-sections-btn"
            onClick={() => setMenuOpen((o) => !o)}
            className={`px-2 py-1 rounded-md text-[10.5px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer border transition-all ${
              menuOpen || isExtendedActive
                ? "bg-[#0F172A] text-white border-[#0F172A]"
                : "bg-white text-[#0F172A] border-[#CBD5E1] hover:bg-[#F1F5F9]"
            }`}
            title="Browse all 14 resume sections"
          >
            <LayoutGrid className={`w-3 h-3 stroke-[2.2] ${menuOpen || isExtendedActive ? "text-white" : "text-[#0F172A]"}`} />
            <span>Sections</span>
            <ChevronDown className={`w-3 h-3 stroke-[2.2] transition-transform ${menuOpen ? "rotate-180" : ""} ${menuOpen || isExtendedActive ? "text-white" : "text-[#0F172A]"}`} />
          </button>
        </div>

        {/* Active Extended Section Breadcrumb */}
        {isExtendedActive && (
          <div className="flex items-center justify-between px-2 py-1 rounded-md bg-white border border-[#DBEAFE] text-[10.5px]">
            <span className="font-semibold text-[#1E3A8A] truncate">
              Editing: {activeFullLabel}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="text-[10px] font-bold text-[#2563EB] bg-transparent border-none cursor-pointer p-0"
            >
              Switch
            </button>
          </div>
        )}

        {/* Dropdown Popover for All 14 Sections */}
        {menuOpen && (
          <div
            data-lenis-prevent="true"
            className="absolute left-2.5 right-2.5 top-full mt-1 bg-white rounded-xl border border-[#E2E8F0] shadow-xl z-40 py-1.5 max-h-[340px] overflow-y-auto overscroll-contain"
          >
            <div className="px-3 py-1 border-b border-[#F1F5F9] flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                All Resume Sections
              </span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onAddCustomSection();
                }}
                className="text-[10px] font-bold text-[#2563EB] hover:underline bg-transparent border-none cursor-pointer p-0 inline-flex items-center gap-0.5"
              >
                <Plus className="w-3 h-3" />
                Add Custom
              </button>
            </div>

            {orderedSections.map((secKey) => {
              const meta = CANONICAL_SECTION_METAS.find((m) => m.key === secKey);
              const label = meta?.label || SHORT_LABELS[secKey] || secKey;
              const isSelected = activeSection === secKey;
              const isHidden = hiddenSections.includes(secKey);
              const stats = getSectionMetaStats(secKey, resumeData);

              return (
                <div
                  key={secKey}
                  className={`flex items-center justify-between px-3 py-1.5 text-xs transition-colors ${
                    isSelected ? "bg-[#EFF6FF]" : "hover:bg-[#F8FAFC]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSection(secKey);
                      setMenuOpen(false);
                    }}
                    className="flex-1 min-w-0 flex items-center gap-2 text-left bg-transparent border-none cursor-pointer p-0"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isHidden
                          ? "bg-amber-400"
                          : stats.hasData
                          ? "bg-emerald-500"
                          : "bg-[#CBD5E1]"
                      }`}
                    />
                    <span
                      className={`truncate ${
                        isSelected
                          ? "font-bold text-[#2563EB]"
                          : isHidden
                          ? "font-medium text-[#94A3B8] line-through"
                          : "font-medium text-[#0F172A]"
                      }`}
                    >
                      {label}
                    </span>
                    {typeof stats.count === "number" && stats.count > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full bg-[#F1F5F9] text-[#475569] text-[9.5px] font-semibold tabular-nums">
                        {stats.count}
                      </span>
                    )}
                    {isSelected && <Check className="w-3 h-3 text-[#2563EB] shrink-0" />}
                  </button>

                  {secKey !== "personalInfo" && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSectionVisibility(secKey);
                      }}
                      className="p-1 rounded text-[#64748B] hover:text-[#0F172A] bg-transparent border-none cursor-pointer"
                      title={isHidden ? "Show section" : "Hide section"}
                    >
                      {isHidden ? (
                        <EyeOff className="w-3.5 h-3.5 text-amber-600" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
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
