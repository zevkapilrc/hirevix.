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
  GripVertical,
  ArrowUp,
  ArrowDown,
  Trash2,
} from "lucide-react";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import { CANONICAL_SECTION_METAS } from "./SectionNavRail";
import { FocusedSectionEditor } from "./FocusedSectionEditor";
import { AIStudioMode } from "./AIStudioAssistantModal";

interface ContentSidePanelProps {
  activeSection: string;
  onSelectSection: (sectionKey: string) => void;
  sectionOrder: string[];
  onReorderSections?: (newOrder: string[]) => void;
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
  onReorderSections,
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
  const [openSectionKey, setOpenSectionKey] = useState<string | null>(activeSection || "personalInfo");
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);
  const [addMenuOpen, setAddMenuOpen] = useState(false);

  useEffect(() => {
    if (activeSection) {
      setOpenSectionKey(activeSection);
    }
  }, [activeSection]);

  const moveSectionByOffset = (idx: number, delta: -1 | 1) => {
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= orderedSections.length) return;
    const copy = [...orderedSections];
    const [moved] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, moved);
    onReorderSections?.(copy);
  };

  const handleClearSectionData = (secKey: string) => {
    onUpdateResumeData((prev) => {
      switch (secKey) {
        case "summary":
          return { ...prev, summary: "" };
        case "experience":
          return { ...prev, experience: [] };
        case "education":
          return { ...prev, education: [] };
        case "technicalSkills":
          return {
            ...prev,
            skills: { ...prev.skills, technical: [], frameworks: [], tools: [], languages: [] },
          };
        case "softSkills":
          return { ...prev, skills: { ...prev.skills, soft: [] } };
        case "projects":
          return { ...prev, projects: [] };
        case "certifications":
          return { ...prev, certifications: [] };
        case "internships":
          return { ...prev, internships: [] };
        case "achievements":
          return { ...prev, achievements: [] };
        case "publications":
          return { ...prev, publications: [] };
        case "volunteer":
          return { ...prev, volunteer: [] };
        case "languages":
          return { ...prev, languages: [] };
        case "customSections":
          return { ...prev, customSections: [] };
        default:
          return prev;
      }
    });
    if (!hiddenSections.includes(secKey)) {
      onToggleSectionVisibility(secKey);
    }
    setConfirmDeleteKey(null);
  };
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
      className={`shrink-0 border-r border-[#E4E4E7] bg-[#FFFFFF] flex flex-col h-full min-h-0 overflow-hidden z-10 ${className || "w-[360px]"}`}
    >
      {/* ── 1. PANEL HEADER (Desktop/Tablet) ── */}
      <div className="hidden md:flex flex-col border-b border-[#E4E4E7] bg-white shrink-0">
        <div className="h-11 px-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-sm font-semibold text-[#18181B] truncate">
              Content
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#F4F4F5] text-[#52525B] text-xs font-medium tabular-nums">
              {completedCount}/{orderedSections.length}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              data-testid="content-add-section-btn"
              onClick={() => setAddMenuOpen((v) => !v)}
              className="h-8 px-2.5 rounded-lg bg-[#F5F3FF] hover:bg-[#EDE9FE] text-[#6D28D9] text-xs font-semibold inline-flex items-center gap-1 transition-colors duration-150 cursor-pointer border-none"
              title="Add section"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add section</span>
            </button>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-lg text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5] transition-colors duration-150 cursor-pointer border-none bg-transparent inline-flex items-center justify-center"
                title="Collapse panel"
                aria-label="Close panel"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        <div className="h-[2px] w-full bg-[#F4F4F5]">
          <div
            className="h-full bg-[#6D28D9] transition-all duration-200"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </div>

      {/* ── ADD SECTION PICKER ── */}
      {addMenuOpen && (
        <div
          data-testid="content-add-section-menu"
          className="px-3 py-2.5 bg-[#FAFAFA] border-b border-[#E4E4E7] space-y-2 shrink-0"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#18181B]">
              Add or show section
            </span>
            <button
              type="button"
              onClick={() => {
                setAddMenuOpen(false);
                onAddCustomSection();
              }}
              className="h-7 px-2.5 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold border-none cursor-pointer inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Custom section</span>
            </button>
          </div>
          {hiddenSections.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {hiddenSections.map((hk) => {
                const v = SECTION_VISUALS[hk];
                const meta = CANONICAL_SECTION_METAS.find((m) => m.key === hk);
                return (
                  <button
                    key={hk}
                    type="button"
                    onClick={() => {
                      onToggleSectionVisibility(hk);
                      onSelectSection(hk);
                      setOpenSectionKey(hk);
                      setAddMenuOpen(false);
                    }}
                    className="h-7 px-2.5 rounded-lg bg-white border border-[#E4E4E7] hover:border-[#6D28D9] text-xs font-medium text-[#18181B] cursor-pointer"
                  >
                    + {v?.full || meta?.label || hk}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── 2. SINGLE-OPEN VERTICAL ACCORDION ── */}
      <div
        data-testid="content-accordion-list"
        data-lenis-prevent="true"
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain divide-y divide-[#E4E4E7]"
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
        {orderedSections.map((secKey, idx) => {
          const v = SECTION_VISUALS[secKey];
          const meta = CANONICAL_SECTION_METAS.find((m) => m.key === secKey);
          const ItemIcon = v?.icon || FileText;
          const label = v?.full || meta?.label || secKey;
          const isOpen = openSectionKey === secKey;
          const isHidden = hiddenSections.includes(secKey);
          const stats = getSectionStats(secKey, resumeData);
          const isDragOver = dragOverIdx === idx && draggedIdx !== idx;

          return (
            <div
              key={secKey}
              data-testid={`accordion-section-${secKey}`}
              draggable
              onDragStart={(e) => {
                setDraggedIdx(idx);
                e.dataTransfer.effectAllowed = "move";
              }}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragOverIdx !== idx) setDragOverIdx(idx);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (draggedIdx !== null && draggedIdx !== idx) {
                  const copy = [...orderedSections];
                  const [moved] = copy.splice(draggedIdx, 1);
                  copy.splice(idx, 0, moved);
                  onReorderSections?.(copy);
                }
                setDraggedIdx(null);
                setDragOverIdx(null);
              }}
              onDragEnd={() => {
                setDraggedIdx(null);
                setDragOverIdx(null);
              }}
              className={`transition-colors duration-150 ${
                isDragOver ? "border-t-2 border-t-[#6D28D9]" : ""
              } ${isOpen ? "bg-[#FFFFFF]" : "bg-[#FFFFFF] hover:bg-[#FAFAFA]"}`}
            >
              {/* Accordion Header Row */}
              <div className="min-h-[48px] px-2.5 py-1.5 flex items-center gap-1.5">
                <span
                  className="w-6 h-8 flex items-center justify-center text-[#A1A1AA] hover:text-[#52525B] cursor-grab active:cursor-grabbing shrink-0"
                  title="Drag to reorder"
                  aria-hidden="true"
                >
                  <GripVertical className="w-3.5 h-3.5" />
                </span>

                <button
                  type="button"
                  data-testid={`accordion-toggle-${secKey}`}
                  aria-expanded={isOpen}
                  onClick={() => {
                    if (isOpen) {
                      setOpenSectionKey(null);
                    } else {
                      setOpenSectionKey(secKey);
                      onSelectSection(secKey);
                    }
                  }}
                  className="flex-1 min-w-0 min-h-[40px] flex items-center gap-2 text-left bg-transparent border-none cursor-pointer p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-md"
                >
                  <ItemIcon
                    className={`w-4 h-4 shrink-0 ${
                      isOpen ? "text-[#174C3C]" : "text-[#52525B]"
                    }`}
                  />
                  <span
                    className={`text-sm truncate ${
                      isHidden
                        ? "font-normal text-[#A1A1AA] line-through"
                        : isOpen
                        ? "font-semibold text-[#18181B]"
                        : "font-medium text-[#18181B]"
                    }`}
                  >
                    {label}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      isHidden
                        ? "bg-amber-400"
                        : stats.hasData
                        ? "bg-emerald-500"
                        : "bg-[#D4D4D8]"
                    }`}
                    title={
                      isHidden
                        ? "Hidden on resume"
                        : stats.hasData
                        ? "Has content"
                        : "Empty"
                    }
                  />
                  {typeof stats.count === "number" && stats.count > 0 && (
                    <span className="px-1.5 py-0.5 rounded bg-[#F4F4F5] text-[#52525B] text-[11px] font-medium tabular-nums shrink-0">
                      {stats.count}
                    </span>
                  )}
                </button>

                {/* Row Actions: Move Up/Down, Hide/Show, Delete, Chevron */}
                <div className="flex items-center gap-0.5 shrink-0">
                  {onReorderSections && (
                    <>
                      <button
                        type="button"
                        data-testid={`accordion-move-up-${secKey}`}
                        disabled={idx === 0}
                        onClick={() => moveSectionByOffset(idx, -1)}
                        className="w-7 h-7 rounded-md text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5] disabled:opacity-25 bg-transparent border-none cursor-pointer inline-flex items-center justify-center"
                        title="Move section up"
                        aria-label={`Move ${label} up`}
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        data-testid={`accordion-move-down-${secKey}`}
                        disabled={idx === orderedSections.length - 1}
                        onClick={() => moveSectionByOffset(idx, 1)}
                        className="w-7 h-7 rounded-md text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5] disabled:opacity-25 bg-transparent border-none cursor-pointer inline-flex items-center justify-center"
                        title="Move section down"
                        aria-label={`Move ${label} down`}
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}

                  {secKey !== "personalInfo" && (
                    <>
                      <button
                        type="button"
                        data-testid={`accordion-hide-${secKey}`}
                        onClick={() => onToggleSectionVisibility(secKey)}
                        className={`w-7 h-7 rounded-md bg-transparent border-none cursor-pointer inline-flex items-center justify-center ${
                          isHidden
                            ? "text-amber-600 hover:bg-amber-50"
                            : "text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5]"
                        }`}
                        title={isHidden ? "Show section" : "Hide section"}
                        aria-label={isHidden ? `Show ${label}` : `Hide ${label}`}
                      >
                        {isHidden ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        data-testid={`accordion-delete-${secKey}`}
                        onClick={() => setConfirmDeleteKey(secKey)}
                        className="w-7 h-7 rounded-md text-[#71717A] hover:text-[#B91C1C] hover:bg-[#FEF2F2] bg-transparent border-none cursor-pointer inline-flex items-center justify-center"
                        title="Clear & hide section"
                        aria-label={`Delete ${label}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (isOpen) {
                        setOpenSectionKey(null);
                      } else {
                        setOpenSectionKey(secKey);
                        onSelectSection(secKey);
                      }
                    }}
                    className="w-7 h-7 rounded-md text-[#71717A] hover:text-[#18181B] bg-transparent border-none cursor-pointer inline-flex items-center justify-center"
                    aria-label={isOpen ? `Collapse ${label}` : `Expand ${label}`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        isOpen ? "rotate-180 text-[#6D28D9]" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Inline Delete Confirmation */}
              {confirmDeleteKey === secKey && (
                <div className="mx-3 mb-2 p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#991B1B]">
                    Clear &amp; hide {label}?
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteKey(null)}
                      className="h-7 px-2 rounded bg-white border border-[#E4E4E7] text-xs font-medium text-[#18181B] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      data-testid={`accordion-confirm-delete-${secKey}`}
                      onClick={() => handleClearSectionData(secKey)}
                      className="h-7 px-2 rounded bg-[#B91C1C] text-white border-none text-xs font-semibold cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}

              {/* Expanded Single-Open Editor Body */}
              {isOpen && (
                <div
                  data-testid="content-editor-body"
                  className="hirevix-content-inputs border-t border-[#E4E4E7] bg-[#F9FAFB]/70 px-0.5 py-1"
                >
                  <FocusedSectionEditor
                    hideHeader
                    activeSection={secKey}
                    resumeData={resumeData}
                    onUpdateResumeData={onUpdateResumeData}
                    onOpenAIAssistant={onOpenAIAssistant}
                    onPrevSection={
                      idx > 0
                        ? () => {
                            const prev = orderedSections[idx - 1];
                            setOpenSectionKey(prev);
                            onSelectSection(prev);
                          }
                        : undefined
                    }
                    onNextSection={
                      idx < orderedSections.length - 1
                        ? () => {
                            const next = orderedSections[idx + 1];
                            setOpenSectionKey(next);
                            onSelectSection(next);
                          }
                        : undefined
                    }
                    prevSectionLabel={
                      idx > 0
                        ? SECTION_VISUALS[orderedSections[idx - 1]]?.short
                        : undefined
                    }
                    nextSectionLabel={
                      idx < orderedSections.length - 1
                        ? SECTION_VISUALS[orderedSections[idx + 1]]?.short
                        : undefined
                    }
                    stepIndex={idx}
                    totalSteps={orderedSections.length}
                  />
                </div>
              )}
            </div>
          );
        })}

        {/* Bottom Add Section Trigger */}
        <div className="p-3 bg-white">
          <button
            type="button"
            data-testid="accordion-bottom-add-section"
            onClick={onAddCustomSection}
            className="w-full min-h-[44px] rounded-xl border border-dashed border-[#D4D4D8] hover:border-[#6D28D9] bg-[#FAFAFA] hover:bg-[#F5F3FF] text-sm font-medium text-[#52525B] hover:text-[#6D28D9] inline-flex items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add custom section</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
