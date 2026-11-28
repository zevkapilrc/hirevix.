"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  X,
  Plus,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Sparkles,
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Code2,
  Users,
  FolderGit2,
  Award,
  Trophy,
  BookOpen,
  Heart,
  Globe2,
  FileCode2,
  Layers,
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
  className?: string;
}

const SECTION_VISUALS: Record<
  string,
  { short: string; full: string; desc: string; icon: React.ComponentType<any>; aiMode?: AIStudioMode }
> = {
  personalInfo: { short: "Info", full: "Personal Info", desc: "Name, role & contact links", icon: User },
  summary: {
    short: "Summary",
    full: "Career Summary",
    desc: "Executive value proposition",
    icon: FileText,
    aiMode: "executive_summary",
  },
  experience: {
    short: "Experience",
    full: "Work Experience",
    desc: "Roles, dates & quantified impact",
    icon: Briefcase,
    aiMode: "star_bullet",
  },
  technicalSkills: { short: "Skills", full: "Technical Skills", desc: "Tools, stack & core skills", icon: Code2 },
  education: { short: "Education", full: "Education", desc: "Degrees, universities & dates", icon: GraduationCap },
  achievements: {
    short: "Awards",
    full: "Key Achievements",
    desc: "Measurable wins & honors",
    icon: Trophy,
    aiMode: "star_bullet",
  },
  projects: {
    short: "Projects",
    full: "Key Projects",
    desc: "Builds, shipped products & links",
    icon: FolderGit2,
    aiMode: "star_bullet",
  },
  certifications: { short: "Certs", full: "Certifications", desc: "Verified credentials & licenses", icon: Award },
  softSkills: { short: "Soft Skills", full: "Leadership & Soft Skills", desc: "Collaboration & management", icon: Users },
  internships: { short: "Training", full: "Training & Courses", desc: "Bootcamps & specialized courses", icon: Briefcase },
  publications: { short: "Papers", full: "Publications", desc: "Articles, patents & research", icon: BookOpen },
  volunteer: { short: "Volunteer", full: "Volunteering", desc: "Community & mentorship work", icon: Heart },
  languages: { short: "Languages", full: "Languages", desc: "Spoken fluency & proficiency", icon: Globe2 },
  customSections: {
    short: "Custom",
    full: "Custom Sections",
    desc: "Bespoke resume highlights",
    icon: FileCode2,
    aiMode: "star_bullet",
  },
};

const SLIDING_TAB_ORDER = [
  "personalInfo",
  "summary",
  "experience",
  "technicalSkills",
  "education",
  "projects",
  "achievements",
  "certifications",
  "internships",
  "softSkills",
  "publications",
  "volunteer",
  "languages",
  "customSections",
];

function getSectionStats(secKey: string, data: ResumeData): { hasData: boolean; count?: number } {
  switch (secKey) {
    case "personalInfo":
      return { hasData: Boolean(data.personalInfo?.fullName?.trim() || data.personalInfo?.email?.trim()) };
    case "summary":
      return { hasData: Boolean(data.summary?.trim()) };
    case "experience":
      return { hasData: (data.experience?.length || 0) > 0, count: data.experience?.length || 0 };
    case "education":
      return { hasData: (data.education?.length || 0) > 0, count: data.education?.length || 0 };
    case "technicalSkills": {
      const c =
        (data.skills?.technical?.length || 0) +
        (data.skills?.tools?.length || 0) +
        (data.skills?.frameworks?.length || 0);
      return { hasData: c > 0, count: c };
    }
    case "softSkills":
      return { hasData: (data.skills?.soft?.length || 0) > 0, count: data.skills?.soft?.length || 0 };
    case "projects":
      return { hasData: (data.projects?.length || 0) > 0, count: data.projects?.length || 0 };
    case "certifications":
      return { hasData: (data.certifications?.length || 0) > 0, count: data.certifications?.length || 0 };
    case "internships":
      return { hasData: (data.training?.length || 0) > 0, count: data.training?.length || 0 };
    case "achievements":
      return { hasData: (data.achievements?.length || 0) > 0, count: data.achievements?.length || 0 };
    case "publications":
      return { hasData: (data.publications?.length || 0) > 0, count: data.publications?.length || 0 };
    case "volunteer":
      return { hasData: (data.volunteer?.length || 0) > 0, count: data.volunteer?.length || 0 };
    case "languages":
      return { hasData: (data.languages?.length || 0) > 0, count: data.languages?.length || 0 };
    case "customSections":
      return { hasData: (data.customSections?.length || 0) > 0, count: data.customSections?.length || 0 };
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
  className = "",
}: ContentSidePanelProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const tabStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tabStripRef.current?.querySelector(`[data-tab-key="${activeSection}"]`) as HTMLElement | null;
    if (el) {
      el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [activeSection]);

  const scrollTabs = (dir: -1 | 1) => {
    tabStripRef.current?.scrollBy({ left: dir * 160, behavior: "smooth" });
  };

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

  const completedCount = orderedSections.filter((k) => getSectionStats(k, resumeData).hasData).length;
  const activeVisual = SECTION_VISUALS[activeSection] || {
    short: activeSection,
    full: activeSection,
    desc: "Edit details",
    icon: FileText,
  };
  const ActiveIcon = activeVisual.icon;
  const activeStats = getSectionStats(activeSection, resumeData);
  const isCurrentHidden = hiddenSections.includes(activeSection);

  const handleHeaderAIPolish = () => {
    if (activeSection === "summary") {
      onOpenAIAssistant(
        resumeData.summary || "",
        "Professional Summary",
        "executive_summary",
        (newText) => onUpdateResumeData((prev) => ({ ...prev, summary: newText }))
      );
    } else if (activeSection === "experience" && resumeData.experience?.[0]?.achievements?.[0]) {
      const firstBullet = resumeData.experience[0].achievements[0];
      onOpenAIAssistant(firstBullet, "Experience Bullet", "star_bullet", (newText) => {
        onUpdateResumeData((prev) => {
          const exp = [...prev.experience];
          if (exp[0]?.achievements) exp[0].achievements[0] = newText;
          return { ...prev, experience: exp };
        });
      });
    }
  };

  const canRunAI =
    activeSection === "summary" ||
    (activeSection === "experience" && Boolean(resumeData.experience?.[0]?.achievements?.[0]));

  return (
    <aside
      aria-label="Resume Content Editor"
      data-lenis-prevent="true"
      className={`shrink-0 border-r border-[#E9E2FF] bg-white flex flex-col h-full min-h-0 overflow-hidden z-10 ${className || "w-[330px] xl:w-[390px]"}`}
    >
      {/* ── 1. PREMIUM STUDIO INSPECTOR HEADER ── */}
      <div className="h-11 px-3.5 border-b border-[#E9E2FF] flex items-center justify-between shrink-0 bg-white">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-md bg-[#6941F5] text-white flex items-center justify-center shrink-0">
            <Layers className="w-3.5 h-3.5 stroke-[2.2]" />
          </div>
          <span className="text-[12.5px] font-bold text-[#17143F] tracking-tight truncate">
            Resume Editor
          </span>
          <span className="px-1.5 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] text-[10px] font-bold tabular-nums">
            {completedCount}/{orderedSections.length}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onAddCustomSection}
            className="h-7 px-2 rounded-md bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] text-[10.5px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
            title="Add Custom Section"
          >
            <Plus className="w-3 h-3 text-[#0F172A] stroke-[2.4]" />
            <span>Add</span>
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-md text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer border-none bg-transparent"
              title="Close Content panel"
              aria-label="Close"
            >
              <X className="w-4 h-4 text-[#0F172A] stroke-[2.2]" />
            </button>
          )}
        </div>
      </div>

      {/* ── 2. LEFT-TO-RIGHT SLIDING TABS FOR ALL 14 SECTIONS (After Education & Beyond) ── */}
      <div className="border-b border-[#E2E8F0] bg-[#FCFCFD] flex items-center shrink-0">
        <button
          type="button"
          onClick={() => scrollTabs(-1)}
          className="px-1.5 py-2 text-[#0F172A] hover:bg-[#F1F5F9] border-r border-[#E2E8F0] bg-transparent border-y-0 border-l-0 cursor-pointer shrink-0"
          title="Slide left"
          aria-label="Slide sections left"
        >
          <ChevronLeft className="w-3.5 h-3.5 stroke-[2.4]" />
        </button>

        <div
          ref={tabStripRef}
          data-testid="content-sliding-tabs"
          className="flex-1 min-w-0 flex items-center gap-2 px-2 overflow-x-auto no-scrollbar scroll-smooth"
        >
          {SLIDING_TAB_ORDER.map((secKey) => {
            const v = SECTION_VISUALS[secKey];
            const isSelected = activeSection === secKey;
            const isHidden = hiddenSections.includes(secKey);
            return (
              <button
                key={secKey}
                type="button"
                data-tab-key={secKey}
                onClick={() => onSelectSection(secKey)}
                className={`py-2 px-1.5 text-[11px] whitespace-nowrap shrink-0 transition-all cursor-pointer bg-transparent border-none border-b-2 -mb-[1px] ${
                  isSelected
                    ? "border-[#0F172A] text-[#0F172A] font-bold"
                    : isHidden
                    ? "border-transparent text-[#94A3B8] line-through font-medium"
                    : "border-transparent text-[#64748B] hover:text-[#0F172A] font-semibold"
                }`}
              >
                {v?.short || secKey}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollTabs(1)}
          className="px-1.5 py-2 text-[#0F172A] hover:bg-[#F1F5F9] border-l border-[#E2E8F0] bg-transparent border-y-0 border-r-0 cursor-pointer shrink-0"
          title="Slide right"
          aria-label="Slide sections right"
        >
          <ChevronRight className="w-3.5 h-3.5 stroke-[2.4]" />
        </button>
      </div>

      {/* ── 3. UNIFIED SECTION SWITCHER CARD & ALL-SECTIONS POPOVER ── */}
      <div ref={dropdownRef} className="relative px-3 py-2.5 border-b border-[#E2E8F0] bg-[#F8FAFC]/70 shrink-0">
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white border border-[#E2E8F0] p-2 shadow-2xs">
          <button
            type="button"
            data-testid="content-all-sections-btn"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex-1 min-w-0 flex items-center gap-2.5 text-left bg-transparent border-none cursor-pointer p-0 group"
            title="Switch between all 14 resume sections"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0F172A] text-white flex items-center justify-center shrink-0">
              <ActiveIcon className="w-4 h-4 stroke-[2.1]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-[#0F172A] truncate">
                  {activeVisual.full}
                </span>
                {typeof activeStats.count === "number" && (
                  <span className="px-1.5 py-0.2 rounded bg-[#F1F5F9] text-[#0F172A] text-[9.5px] font-bold tabular-nums">
                    {activeStats.count}
                  </span>
                )}
              </div>
              <p className="text-[10px] text-[#64748B] truncate">{activeVisual.desc}</p>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#0F172A] stroke-[2.2] shrink-0 transition-transform ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <div className="flex items-center gap-1 pl-1.5 border-l border-[#E2E8F0] shrink-0">
            {canRunAI && (
              <button
                type="button"
                data-testid="section-ai-polish-btn"
                onClick={handleHeaderAIPolish}
                className="p-1.5 rounded-lg bg-[#FAF8FF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#DDD6FE] cursor-pointer transition-colors"
                title="AI Polish this section"
              >
                <Sparkles className="w-3.5 h-3.5 stroke-[2.1]" />
              </button>
            )}

            {activeSection !== "personalInfo" && (
              <button
                type="button"
                onClick={() => onToggleSectionVisibility(activeSection)}
                className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
                  isCurrentHidden
                    ? "bg-amber-50 text-amber-800 border-amber-300"
                    : "bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:bg-[#F1F5F9]"
                }`}
                title={isCurrentHidden ? "Section hidden — click to show" : "Hide section on resume"}
              >
                {isCurrentHidden ? (
                  <EyeOff className="w-3.5 h-3.5 text-amber-800 stroke-[2.2]" />
                ) : (
                  <Eye className="w-3.5 h-3.5 text-[#0F172A] stroke-[2.2]" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* All 14 Sections Studio Dropdown */}
        {menuOpen && (
          <div
            data-lenis-prevent="true"
            className="absolute left-3 right-3 top-full mt-1 bg-white rounded-xl border border-[#CBD5E1] shadow-2xl z-40 py-2 max-h-[360px] overflow-y-auto overscroll-contain"
          >
            <div className="px-3 pb-1.5 mb-1 border-b border-[#F1F5F9] flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F172A]">
                All Resume Sections ({orderedSections.length})
              </span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onAddCustomSection();
                }}
                className="text-[10.5px] font-bold text-[#6941F5] hover:underline bg-transparent border-none cursor-pointer p-0 inline-flex items-center gap-0.5"
              >
                <Plus className="w-3 h-3 stroke-[2.4]" />
                New Custom
              </button>
            </div>

            {orderedSections.map((secKey) => {
              const v = SECTION_VISUALS[secKey];
              const meta = CANONICAL_SECTION_METAS.find((m) => m.key === secKey);
              const ItemIcon = v?.icon || FileText;
              const label = v?.full || meta?.label || secKey;
              const isSelected = activeSection === secKey;
              const isHidden = hiddenSections.includes(secKey);
              const stats = getSectionStats(secKey, resumeData);

              return (
                <div
                  key={secKey}
                  className={`mx-1.5 px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 transition-colors ${
                    isSelected ? "bg-[#F1F5F9]" : "hover:bg-[#F8FAFC]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSection(secKey);
                      setMenuOpen(false);
                    }}
                    className="flex-1 min-w-0 flex items-center gap-2.5 text-left bg-transparent border-none cursor-pointer p-0"
                  >
                    <ItemIcon className="w-3.5 h-3.5 text-[#0F172A] stroke-[2.2] shrink-0" />
                    <span
                      className={`text-xs truncate ${
                        isSelected
                          ? "font-bold text-[#0F172A]"
                          : isHidden
                          ? "font-medium text-[#94A3B8] line-through"
                          : "font-semibold text-[#1E293B]"
                      }`}
                    >
                      {label}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isHidden ? "bg-amber-400" : stats.hasData ? "bg-emerald-500" : "bg-[#CBD5E1]"
                      }`}
                    />
                    {typeof stats.count === "number" && stats.count > 0 && (
                      <span className="px-1.5 py-0.2 rounded bg-white border border-[#E2E8F0] text-[#0F172A] text-[9.5px] font-bold tabular-nums">
                        {stats.count}
                      </span>
                    )}
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#0F172A] stroke-[2.5] ml-auto shrink-0" />}
                  </button>

                  {secKey !== "personalInfo" && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSectionVisibility(secKey);
                      }}
                      className="p-1 rounded hover:bg-white text-[#0F172A] bg-transparent border-none cursor-pointer shrink-0"
                      title={isHidden ? "Show section" : "Hide section"}
                    >
                      {isHidden ? (
                        <EyeOff className="w-3.5 h-3.5 text-amber-700 stroke-[2.2]" />
                      ) : (
                        <Eye className="w-3.5 h-3.5 text-[#0F172A] stroke-[2.2]" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── 4. UNIFIED FOCUSED FORM BODY (No Duplicate Header) ── */}
      <div
        className="flex-1 min-h-0 overflow-hidden flex flex-col"
        onFocusCapture={(e) => {
          const target = e.target as HTMLElement | null;
          if (!target || !["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
          if (typeof window !== "undefined" && window.innerWidth < 1024) {
            setTimeout(() => {
              target.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 220);
          }
        }}
      >
        <FocusedSectionEditor
          hideHeader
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
