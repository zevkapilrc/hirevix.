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
  style?: React.CSSProperties;
}

const SECTION_VISUALS: Record<
  string,
  {
    short: string;
    full: string;
    desc: string;
    icon: React.ComponentType<any>;
    aiMode?: AIStudioMode;
    accentHex: string;
    badgeBg: string;
    badgeText: string;
    ringClass: string;
    pillActiveBg: string;
  }
> = {
  personalInfo: {
    short: "Info",
    full: "Personal Info",
    desc: "Name, role & contact links",
    icon: User,
    accentHex: "#4F46E5",
    badgeBg: "bg-[#EEF2FF]",
    badgeText: "text-[#4338CA]",
    ringClass: "border-[#C7D2FE]",
    pillActiveBg: "bg-[#4338CA] border-[#4338CA] text-white",
  },
  summary: {
    short: "Summary",
    full: "Career Summary",
    desc: "Executive value proposition",
    icon: FileText,
    aiMode: "executive_summary",
    accentHex: "#0891B2",
    badgeBg: "bg-[#ECFEFF]",
    badgeText: "text-[#0E7490]",
    ringClass: "border-[#A5F3FC]",
    pillActiveBg: "bg-[#0E7490] border-[#0E7490] text-white",
  },
  experience: {
    short: "Experience",
    full: "Work Experience",
    desc: "Roles, dates & quantified impact",
    icon: Briefcase,
    aiMode: "star_bullet",
    accentHex: "#059669",
    badgeBg: "bg-[#ECFDF5]",
    badgeText: "text-[#047857]",
    ringClass: "border-[#A7F3D0]",
    pillActiveBg: "bg-[#047857] border-[#047857] text-white",
  },
  technicalSkills: {
    short: "Skills",
    full: "Technical Skills",
    desc: "Tools, stack & core skills",
    icon: Code2,
    accentHex: "#7C3AED",
    badgeBg: "bg-[#F5F3FF]",
    badgeText: "text-[#6D28D9]",
    ringClass: "border-[#DDD6FE]",
    pillActiveBg: "bg-[#6D28D9] border-[#6D28D9] text-white",
  },
  education: {
    short: "Education",
    full: "Education",
    desc: "Degrees, universities & dates",
    icon: GraduationCap,
    accentHex: "#2563EB",
    badgeBg: "bg-[#EFF6FF]",
    badgeText: "text-[#1D4ED8]",
    ringClass: "border-[#BFDBFE]",
    pillActiveBg: "bg-[#1D4ED8] border-[#1D4ED8] text-white",
  },
  achievements: {
    short: "Awards",
    full: "Key Achievements",
    desc: "Measurable wins & honors",
    icon: Trophy,
    aiMode: "star_bullet",
    accentHex: "#D97706",
    badgeBg: "bg-[#FFFBEB]",
    badgeText: "text-[#B45309]",
    ringClass: "border-[#FDE68A]",
    pillActiveBg: "bg-[#B45309] border-[#B45309] text-white",
  },
  projects: {
    short: "Projects",
    full: "Key Projects",
    desc: "Builds, shipped products & links",
    icon: FolderGit2,
    aiMode: "star_bullet",
    accentHex: "#EA580C",
    badgeBg: "bg-[#FFF7ED]",
    badgeText: "text-[#C2410C]",
    ringClass: "border-[#FED7AA]",
    pillActiveBg: "bg-[#C2410C] border-[#C2410C] text-white",
  },
  certifications: {
    short: "Certs",
    full: "Certifications",
    desc: "Verified credentials & licenses",
    icon: Award,
    accentHex: "#CA8A04",
    badgeBg: "bg-[#FEFCE8]",
    badgeText: "text-[#A16207]",
    ringClass: "border-[#FEF08A]",
    pillActiveBg: "bg-[#A16207] border-[#A16207] text-white",
  },
  softSkills: {
    short: "Soft Skills",
    full: "Leadership & Soft Skills",
    desc: "Collaboration & management",
    icon: Users,
    accentHex: "#7C3AED",
    badgeBg: "bg-[#F5F3FF]",
    badgeText: "text-[#6D28D9]",
    ringClass: "border-[#DDD6FE]",
    pillActiveBg: "bg-[#6D28D9] border-[#6D28D9] text-white",
  },
  internships: {
    short: "Training",
    full: "Training & Courses",
    desc: "Bootcamps & specialized courses",
    icon: Briefcase,
    accentHex: "#0D9488",
    badgeBg: "bg-[#F0FDFA]",
    badgeText: "text-[#0F766E]",
    ringClass: "border-[#99F6E4]",
    pillActiveBg: "bg-[#0F766E] border-[#0F766E] text-white",
  },
  publications: {
    short: "Papers",
    full: "Publications",
    desc: "Articles, patents & research",
    icon: BookOpen,
    accentHex: "#DB2777",
    badgeBg: "bg-[#FDF2F8]",
    badgeText: "text-[#BE185D]",
    ringClass: "border-[#FBCFE8]",
    pillActiveBg: "bg-[#BE185D] border-[#BE185D] text-white",
  },
  volunteer: {
    short: "Volunteer",
    full: "Volunteering",
    desc: "Community & mentorship work",
    icon: Heart,
    accentHex: "#E11D48",
    badgeBg: "bg-[#FFF1F2]",
    badgeText: "text-[#BE123C]",
    ringClass: "border-[#FECDD3]",
    pillActiveBg: "bg-[#BE123C] border-[#BE123C] text-white",
  },
  languages: {
    short: "Languages",
    full: "Languages",
    desc: "Spoken fluency & proficiency",
    icon: Globe2,
    accentHex: "#0284C7",
    badgeBg: "bg-[#F0F9FF]",
    badgeText: "text-[#0369A1]",
    ringClass: "border-[#BAE6FD]",
    pillActiveBg: "bg-[#0369A1] border-[#0369A1] text-white",
  },
  customSections: {
    short: "Custom",
    full: "Custom Sections",
    desc: "Bespoke resume highlights",
    icon: FileCode2,
    aiMode: "star_bullet",
    accentHex: "#5F4A8B",
    badgeBg: "bg-[#F7F5F2]",
    badgeText: "text-[#5F4A8B]",
    ringClass: "border-[#E6E1EC]",
    pillActiveBg: "bg-[#5F4A8B] border-[#5F4A8B] text-white",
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
  style,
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
    accentHex: "#5F4A8B",
    badgeBg: "bg-[#F7F5F2]",
    badgeText: "text-[#5F4A8B]",
    ringClass: "border-[#E6E1EC]",
    pillActiveBg: "bg-[#5F4A8B] border-[#5F4A8B] text-white",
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

  const currentTabIdx = SLIDING_TAB_ORDER.indexOf(activeSection);
  const prevSecKey = currentTabIdx > 0 ? SLIDING_TAB_ORDER[currentTabIdx - 1] : undefined;
  const nextSecKey =
    currentTabIdx >= 0 && currentTabIdx < SLIDING_TAB_ORDER.length - 1
      ? SLIDING_TAB_ORDER[currentTabIdx + 1]
      : undefined;

  const completionPct = Math.round((completedCount / Math.max(orderedSections.length, 1)) * 100);

  return (
    <aside
      aria-label="Resume Content Editor"
      data-lenis-prevent="true"
      style={style}
      className={`shrink-0 border-r border-[#E6E1EC] bg-[#FAF9FB] flex flex-col h-full min-h-0 overflow-hidden z-10 ${className || "w-[330px] xl:w-[375px]"}`}
    >
      {/* ── 1. COMPACT PANEL HEADER (Desktop/Tablet) ── */}
      <div className="hidden md:flex flex-col border-b border-[#E6E1EC] bg-white shrink-0">
        <div className="h-9 px-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="w-5 h-5 rounded-md bg-[#5F4A8B] text-white flex items-center justify-center shrink-0">
              <Layers className="w-3 h-3 stroke-[2.2]" />
            </div>
            <span className="text-xs font-semibold text-[#28252D] tracking-tight truncate">
              Content Editor
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#F4F0FA] border border-[#E6E1EC] text-[#5F4A8B] text-[10px] font-semibold tabular-nums">
              {completedCount}/{orderedSections.length}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onAddCustomSection}
              className="h-6 px-2 rounded-md bg-[#FAF8F5] hover:bg-[#EFEBF5] border border-[#E6E1EC] text-[#5F4A8B] text-[10.5px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
              title="Add Custom Section"
            >
              <Plus className="w-3 h-3 stroke-[2.2]" />
              <span>Section</span>
            </button>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#FAF8F5] transition-colors cursor-pointer border-none bg-transparent"
                title="Collapse Editor"
                aria-label="Close"
              >
                <X className="w-3.5 h-3.5 stroke-[2.1]" />
              </button>
            )}
          </div>
        </div>
        <div className="h-[2px] w-full bg-[#EFEBF5]">
          <div
            className="h-full bg-[#5F4A8B] transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </div>

      {/* ── 2. SECTION PILLS STRIP & POPOVER ANCHOR ── */}
      <div ref={dropdownRef} className="relative shrink-0">
        {/* Desktop/Tablet Polished Section Pill Rail */}
        <div className="hidden md:flex border-b border-[#E6E1EC] bg-[#FAF8FC] items-center px-1 py-1 gap-1">
          <button
            type="button"
            onClick={() => scrollTabs(-1)}
            className="w-6 h-6 rounded-md text-[#575163] hover:text-[#28252D] hover:bg-[#EFEBF5] bg-transparent border border-transparent hover:border-[#E6E1EC] cursor-pointer shrink-0 inline-flex items-center justify-center transition-colors"
            title="Slide left"
            aria-label="Slide sections left"
          >
            <ChevronLeft className="w-3.5 h-3.5 stroke-[2.3]" />
          </button>

          <div
            ref={tabStripRef}
            data-testid="content-sliding-tabs"
            className="flex-1 min-w-0 flex items-center gap-1 px-0.5 overflow-x-auto no-scrollbar scroll-smooth"
          >
            {SLIDING_TAB_ORDER.map((secKey) => {
              const v = SECTION_VISUALS[secKey];
              const TabIcon = v?.icon || FileText;
              const isSelected = activeSection === secKey;
              const isHidden = hiddenSections.includes(secKey);
              const stats = getSectionStats(secKey, resumeData);
              return (
                <button
                  key={secKey}
                  type="button"
                  data-tab-key={secKey}
                  onClick={() => onSelectSection(secKey)}
                  className={`h-7 px-2.5 rounded-lg text-[11px] whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B] font-semibold shadow-2xs"
                      : isHidden
                      ? "bg-[#FFFFFF]/70 border-[#E6E1EC]/70 text-[#94A3B8] line-through font-medium"
                      : stats.hasData
                      ? "bg-[#FFFFFF] border-[#E6E1EC] text-[#28252D] hover:border-[#5F4A8B]/45 font-medium"
                      : "bg-transparent border-transparent text-[#7E778B] hover:bg-[#FFFFFF] hover:text-[#28252D] font-medium"
                  }`}
                >
                  <TabIcon className={`w-3 h-3 shrink-0 ${isSelected ? "text-white" : "text-[#5F4A8B]"}`} />
                  <span>{v?.short || secKey}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      isSelected
                        ? "bg-white/85"
                        : isHidden
                        ? "bg-amber-400"
                        : stats.hasData
                        ? "bg-emerald-500"
                        : "bg-[#CBD5E1]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollTabs(1)}
            className="w-6 h-6 rounded-md text-[#575163] hover:text-[#28252D] hover:bg-[#EFEBF5] bg-transparent border border-transparent hover:border-[#E6E1EC] cursor-pointer shrink-0 inline-flex items-center justify-center transition-colors"
            title="Slide right"
            aria-label="Slide sections right"
          >
            <ChevronRight className="w-3.5 h-3.5 stroke-[2.3]" />
          </button>
        </div>

        {/* Mobile Compact Pill Bar (< md): Replaces stacked headers cleanly */}
        <div className="md:hidden border-b border-[#E6E1EC] bg-[#F7F5F2]/65 px-2.5 py-2 flex items-center gap-1.5">
          <button
            type="button"
            data-testid="mobile-all-sections-btn"
            onClick={() => setMenuOpen((o) => !o)}
            className={`h-8 px-2.5 rounded-full border text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors ${
              menuOpen
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                : "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC]"
            }`}
            title="View all 14 sections"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="tabular-nums">{completedCount}/{orderedSections.length}</span>
          </button>

          <div
            data-testid="mobile-section-pills"
            className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth"
          >
            {SLIDING_TAB_ORDER.map((secKey) => {
              const v = SECTION_VISUALS[secKey];
              const isSelected = activeSection === secKey;
              const isHidden = hiddenSections.includes(secKey);
              const stats = getSectionStats(secKey, resumeData);
              return (
                <button
                  key={secKey}
                  type="button"
                  data-tab-key={secKey}
                  onClick={() => onSelectSection(secKey)}
                  className={`h-8 px-3 rounded-full text-[11.5px] whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-all cursor-pointer border ${
                    isSelected
                      ? `${v?.pillActiveBg || "bg-[#5F4A8B] text-white border-[#5F4A8B]"} font-bold shadow-xs`
                      : isHidden
                      ? "bg-[#FFFFFF]/70 text-[#94A3B8] border-[#E6E1EC] line-through font-medium"
                      : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] font-semibold"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      isSelected
                        ? "bg-white/90"
                        : isHidden
                        ? "bg-amber-400"
                        : stats.hasData
                        ? "bg-emerald-500"
                        : "bg-[#CBD5E1]"
                    }`}
                  />
                  <span>{v?.short || secKey}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onAddCustomSection}
            className="h-8 w-8 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] inline-flex items-center justify-center shrink-0 cursor-pointer"
            title="Add Custom Section"
            aria-label="Add Custom Section"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.4]" />
          </button>
        </div>

        {/* Mobile Ultra-Slim Active Section Context Bar (< md) */}
        <div className="md:hidden px-3 py-1.5 bg-[#FFFFFF] border-b border-[#E6E1EC] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${activeVisual.badgeBg} ${activeVisual.badgeText} ${activeVisual.ringClass}`}>
              <ActiveIcon className="w-3.5 h-3.5 stroke-[2.1]" />
            </div>
            <span className="text-xs font-bold text-[#28252D] truncate">
              {activeVisual.full}
            </span>
            {typeof activeStats.count === "number" && (
              <span className={`px-1.5 py-0.2 rounded-md text-[10px] font-bold tabular-nums ${activeVisual.badgeBg} ${activeVisual.badgeText}`}>
                {activeStats.count}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {canRunAI && (
              <button
                type="button"
                onClick={handleHeaderAIPolish}
                className="h-7 px-2.5 rounded-lg bg-[#F7F5F2] text-[#5F4A8B] border border-[#E6E1EC] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>AI Polish</span>
              </button>
            )}
            {activeSection !== "personalInfo" && (
              <button
                type="button"
                onClick={() => onToggleSectionVisibility(activeSection)}
                className={`h-7 w-7 rounded-lg border inline-flex items-center justify-center cursor-pointer ${
                  isCurrentHidden
                    ? "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]"
                    : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]"
                }`}
                title={isCurrentHidden ? "Section hidden — tap to show" : "Hide section on resume"}
                aria-label={isCurrentHidden ? "Show section" : "Hide section"}
              >
                {isCurrentHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>
        </div>

        {/* Desktop/Tablet Flat Active Section Switcher Bar (Zero Nested Box) */}
        <div className="hidden md:flex h-9 px-3 border-b border-[#E6E1EC] bg-[#FAF9FB] items-center justify-between gap-2">
          <button
            type="button"
            data-testid="content-all-sections-btn"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex-1 min-w-0 flex items-center gap-2 text-left bg-transparent border-none cursor-pointer p-0 group"
            title="Switch between all 14 resume sections"
          >
            <div className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${activeVisual.badgeBg} ${activeVisual.badgeText} ${activeVisual.ringClass}`}>
              <ActiveIcon className="w-3.5 h-3.5 stroke-[2.1]" />
            </div>
            <span className="text-xs font-semibold text-[#28252D] truncate">
              {activeVisual.full}
            </span>
            {typeof activeStats.count === "number" && (
              <span className={`px-1.5 py-0 rounded text-[9.5px] font-bold tabular-nums shrink-0 ${activeVisual.badgeBg} ${activeVisual.badgeText}`}>
                {activeStats.count}
              </span>
            )}
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#7E778B] shrink-0 transition-transform ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <div className="flex items-center gap-1 pl-1.5 border-l border-[#E6E1EC] shrink-0">
            {canRunAI && (
              <button
                type="button"
                data-testid="section-ai-polish-btn"
                onClick={handleHeaderAIPolish}
                className="h-6 px-2 rounded-md bg-white hover:bg-[#5F4A8B] text-[#5F4A8B] hover:text-white border border-[#E6E1EC] text-[10.5px] font-semibold cursor-pointer transition-colors inline-flex items-center gap-1"
                title="AI Polish this section"
              >
                <Sparkles className="w-3 h-3" />
                <span>Polish</span>
              </button>
            )}

            {activeSection !== "personalInfo" && (
              <button
                type="button"
                onClick={() => onToggleSectionVisibility(activeSection)}
                className={`w-6 h-6 rounded-md border cursor-pointer transition-colors inline-flex items-center justify-center ${
                  isCurrentHidden
                    ? "bg-[#FEF8D4] text-[#5F4A8B] border-[#EAD996]"
                    : "bg-white text-[#575163] border-[#E6E1EC] hover:bg-[#EFEBF5]"
                }`}
                title={isCurrentHidden ? "Section hidden — click to show" : "Hide section on resume"}
              >
                {isCurrentHidden ? (
                  <EyeOff className="w-3.5 h-3.5 text-[#5F4A8B]" />
                ) : (
                  <Eye className="w-3.5 h-3.5 text-[#575163]" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* All 14 Sections Studio Dropdown */}
        {menuOpen && (
          <div
            data-lenis-prevent="true"
            className="absolute left-2.5 right-2.5 md:left-3 md:right-3 top-full mt-1 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] shadow-2xl z-40 py-2 max-h-[360px] overflow-y-auto overscroll-contain"
          >
            <div className="px-3 pb-1.5 mb-1 border-b border-[#E6E1EC] flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#28252D]">
                All Resume Sections ({orderedSections.length})
              </span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onAddCustomSection();
                }}
                className="text-[10.5px] font-bold text-[#5F4A8B] hover:underline bg-transparent border-none cursor-pointer p-0 inline-flex items-center gap-0.5"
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
                    isSelected ? "bg-[#F7F5F2]" : "hover:bg-[#F7F5F2]"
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
                    <ItemIcon className="w-3.5 h-3.5 text-[#28252D] stroke-[2.2] shrink-0" />
                    <span
                      className={`text-xs truncate ${
                        isSelected
                          ? "font-bold text-[#28252D]"
                          : isHidden
                          ? "font-medium text-[#94A3B8] line-through"
                          : "font-semibold text-[#575163]"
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
                      <span className="px-1.5 py-0.2 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-[9.5px] font-bold tabular-nums">
                        {stats.count}
                      </span>
                    )}
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#28252D] stroke-[2.5] ml-auto shrink-0" />}
                  </button>

                  {secKey !== "personalInfo" && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSectionVisibility(secKey);
                      }}
                      className="p-1 rounded hover:bg-[#FFFFFF] text-[#28252D] bg-transparent border-none cursor-pointer shrink-0"
                      title={isHidden ? "Show section" : "Hide section"}
                    >
                      {isHidden ? (
                        <EyeOff className="w-3.5 h-3.5 text-[#5F4A8B] stroke-[2.2]" />
                      ) : (
                        <Eye className="w-3.5 h-3.5 text-[#28252D] stroke-[2.2]" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── 3. UNIFIED FOCUSED FORM BODY (No Duplicate Header) ── */}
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
          onPrevSection={prevSecKey ? () => onSelectSection(prevSecKey) : undefined}
          onNextSection={nextSecKey ? () => onSelectSection(nextSecKey) : undefined}
          prevSectionLabel={prevSecKey ? SECTION_VISUALS[prevSecKey]?.short : undefined}
          nextSectionLabel={nextSecKey ? SECTION_VISUALS[nextSecKey]?.short : undefined}
          stepIndex={currentTabIdx >= 0 ? currentTabIdx : undefined}
          totalSteps={SLIDING_TAB_ORDER.length}
          className="h-full"
        />
      </div>
    </aside>
  );
}
