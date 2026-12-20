"use client";

import React, { useState, useMemo } from "react";
import {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Code2,
  Users,
  FolderGit2,
  Award,
  BookOpen,
  Trophy,
  Heart,
  Globe2,
  Plus,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  GripVertical,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  HelpCircle,
  FileCode2,
  PanelLeftClose,
  PanelLeftOpen
} from "lucide-react";
import { ResumeData } from "@/src/modules/templates/types/template-types";

export interface SectionMeta {
  key: string;
  label: string;
  description: string;
  icon: React.ElementType;
  itemCount: number;
  isComplete: boolean;
  isCustom?: boolean;
}

interface SectionNavRailProps {
  activeSection: string;
  onSelectSection: (sectionKey: string) => void;
  sectionOrder: string[];
  onReorderSections: (newOrder: string[]) => void;
  hiddenSections: string[];
  onToggleSectionVisibility: (sectionKey: string) => void;
  resumeData: ResumeData;
  onAddCustomSection: () => void;
  className?: string;
}

export const CANONICAL_SECTION_METAS = [
  { key: "personalInfo", label: "Personal Information", defaultDesc: "Contact & profile identity" },
  { key: "summary", label: "Professional Summary", defaultDesc: "Executive background & impact" },
  { key: "experience", label: "Work Experience", defaultDesc: "Employment history & achievements" },
  { key: "education", label: "Education", defaultDesc: "Degrees, institutions, honors" },
  { key: "technicalSkills", label: "Technical Skills", defaultDesc: "Languages, tools & frameworks" },
  { key: "softSkills", label: "Soft & Leadership Skills", defaultDesc: "Collaboration, agility & leadership" },
  { key: "projects", label: "Projects", defaultDesc: "Key technical builds & open source" },
  { key: "certifications", label: "Certifications", defaultDesc: "Accredited credentials & licenses" },
  { key: "internships", label: "Internships", defaultDesc: "Early career & trainee roles" },
  { key: "achievements", label: "Achievements", defaultDesc: "Honors, awards & recognitions" },
  { key: "publications", label: "Publications & Research", defaultDesc: "Papers, articles & patents" },
  { key: "volunteer", label: "Volunteering", defaultDesc: "Community impact & social work" },
  { key: "languages", label: "Languages", defaultDesc: "Spoken & written proficiencies" },
  { key: "customSections", label: "Custom Sections", defaultDesc: "Tailored candidate highlights" },
];

export function SectionNavRail({
  activeSection,
  onSelectSection,
  sectionOrder,
  onReorderSections,
  hiddenSections,
  onToggleSectionVisibility,
  resumeData,
  onAddCustomSection,
  className = "",
}: SectionNavRailProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Compute item count and completion for each section
  const getSectionStats = (key: string): { count: number; complete: boolean; label: string; icon: React.ElementType } => {
    switch (key) {
      case "personalInfo": {
        const p = resumeData?.personalInfo;
        const filled = Boolean(p?.fullName && p?.email && p?.phone);
        return { count: filled ? 1 : 0, complete: filled, label: "Personal Info", icon: User };
      }
      case "summary": {
        const words = resumeData?.summary?.trim() ? resumeData.summary.trim().split(/\s+/).length : 0;
        return { count: words, complete: words >= 25, label: "Summary", icon: FileText };
      }
      case "experience": {
        const count = resumeData?.experience?.length || 0;
        const complete = count > 0 && resumeData.experience.some((e) => e.achievements && e.achievements.length > 0);
        return { count, complete, label: "Experience", icon: Briefcase };
      }
      case "education": {
        const count = resumeData?.education?.length || 0;
        return { count, complete: count > 0, label: "Education", icon: GraduationCap };
      }
      case "technicalSkills": {
        const count =
          (resumeData?.skills?.technical?.length || 0) +
          (resumeData?.skills?.frameworks?.length || 0) +
          (resumeData?.skills?.tools?.length || 0) +
          (resumeData?.skills?.languages?.length || 0);
        return { count, complete: count >= 3, label: "Tech Skills", icon: Code2 };
      }
      case "softSkills": {
        const count = resumeData?.skills?.soft?.length || 0;
        return { count, complete: count >= 2, label: "Soft Skills", icon: Users };
      }
      case "projects": {
        const count = resumeData?.projects?.length || 0;
        return { count, complete: count > 0, label: "Projects", icon: FolderGit2 };
      }
      case "certifications": {
        const count = resumeData?.certifications?.length || 0;
        return { count, complete: count > 0, label: "Certificates", icon: Award };
      }
      case "internships": {
        const count = resumeData?.training?.length || 0;
        return { count, complete: count > 0, label: "Internships", icon: Briefcase };
      }
      case "achievements": {
        const count = resumeData?.achievements?.length || 0;
        return { count, complete: count > 0, label: "Key Awards", icon: Trophy };
      }
      case "publications": {
        const count = resumeData?.publications?.length || 0;
        return { count, complete: count > 0, label: "Publications", icon: BookOpen };
      }
      case "volunteer": {
        const count = resumeData?.volunteer?.length || 0;
        return { count, complete: count > 0, label: "Volunteering", icon: Heart };
      }
      case "languages": {
        const count = resumeData?.languages?.length || 0;
        return { count, complete: count > 0, label: "Languages", icon: Globe2 };
      }
      case "customSections": {
        const count = resumeData?.customSections?.length || 0;
        return { count, complete: count > 0, label: "Custom", icon: FileCode2 };
      }
      default:
        return { count: 0, complete: false, label: key, icon: FileText };
    }
  };

  const sectionStatsList = useMemo(() => {
    return sectionOrder.map((key) => ({ key, ...getSectionStats(key) }));
  }, [sectionOrder, resumeData]);

  const completedCount = useMemo(() => {
    return sectionStatsList.filter((s) => s.complete).length;
  }, [sectionStatsList]);

  const completionPercentage = Math.round((completedCount / Math.max(1, sectionOrder.length)) * 100);

  // Move section up in order
  const handleMoveUp = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (index <= 0) return;
    const newOrder = [...sectionOrder];
    const temp = newOrder[index - 1];
    newOrder[index - 1] = newOrder[index];
    newOrder[index] = temp;
    onReorderSections(newOrder);
  };

  // Move section down in order
  const handleMoveDown = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (index >= sectionOrder.length - 1) return;
    const newOrder = [...sectionOrder];
    const temp = newOrder[index + 1];
    newOrder[index + 1] = newOrder[index];
    newOrder[index] = temp;
    onReorderSections(newOrder);
  };

  // Drag and drop handlers
  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
  };

  const handleDrop = (targetIndex: number) => {
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      return;
    }
    const newOrder = [...sectionOrder];
    const [moved] = newOrder.splice(draggedIndex, 1);
    newOrder.splice(targetIndex, 0, moved);
    onReorderSections(newOrder);
    setDraggedIndex(null);
  };

  return (
    <aside
      aria-label="Resume Studio Section Navigator"
      className={`${
        isCollapsed ? "w-14" : "w-[260px] xl:w-[272px]"
      } shrink-0 border-r border-[#E6E1EC] bg-[#FFFFFF] flex flex-col h-full select-none transition-all duration-200 ${className}`}
    >
      {/* ── Section Rail Header (Exact h-11 / 44px matching Editor & Preview) ── */}
      <div className="h-11 px-3 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between shrink-0">
        {!isCollapsed ? (
          <>
            <div className="flex items-center gap-1.5 min-w-0">
              <h2 className="text-xs font-bold text-[#28252D] tracking-tight">
                Sections
              </h2>
              <span className="px-1.5 py-0.2 rounded-full bg-[#F7F5F2] text-[#7E778B] text-[10px] font-bold">
                {sectionOrder.length}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onAddCustomSection}
                className="p-1 rounded-md text-[#5F4A8B] hover:bg-[#E8DFF0] transition-colors border border-[#5F4A8B]/25 cursor-pointer bg-transparent"
                title="Add Custom Section"
                aria-label="Add Custom Section"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                data-testid="collapse-nav-rail-btn"
                onClick={() => setIsCollapsed(true)}
                className="p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF] transition-colors cursor-pointer border border-[#E6E1EC] bg-[#FFFFFF]"
                title="Collapse sidebar"
                aria-label="Collapse sidebar"
              >
                <PanelLeftClose className="w-3.5 h-3.5" />
              </button>
            </div>
          </>
        ) : (
          <div className="w-full flex justify-center">
            <button
              type="button"
              data-testid="expand-nav-rail-btn"
              onClick={() => setIsCollapsed(false)}
              className="p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF] transition-colors cursor-pointer border border-[#E6E1EC] bg-[#FFFFFF]"
              title="Expand sidebar"
              aria-label="Expand sidebar"
            >
              <PanelLeftOpen className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* ── Section Completion Progress Bar ── */}
      {!isCollapsed && (
        <div data-testid="section-progress-container" className="px-3 py-1.5 bg-[#FFFFFF] border-b border-[#E6E1EC]">
          <div className="flex items-center justify-between text-[10.5px] mb-1 font-semibold">
            <span className="text-[#575163]">
              {completedCount} of {sectionOrder.length} Done
            </span>
            <span className="text-[#5F4A8B] font-bold">{completionPercentage}%</span>
          </div>
          <div className="w-full h-1 rounded-full bg-[#E8DFF0] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#5F4A8B] to-[#5F4A8B] transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
      )}

      {/* ── Scrollable Sections List ── */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1.5 scrollbar-thin">
        {sectionOrder.map((sectionKey, index) => {
          const stats = getSectionStats(sectionKey);
          const Icon = stats.icon;
          const isActive = activeSection === sectionKey;
          const isHidden = hiddenSections.includes(sectionKey);

          if (isCollapsed) {
            return (
              <button
                key={sectionKey}
                type="button"
                data-testid={`section-item-${sectionKey}`}
                onClick={() => onSelectSection(sectionKey)}
                className={`w-full flex flex-col items-center justify-center p-2 rounded-xl transition-all relative group cursor-pointer border ${
                  isActive
                    ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-xs text-[#5F4A8B]"
                    : "bg-white/60 hover:bg-[#FFFFFF] border-transparent hover:border-[#E6E1EC] text-[#575163]"
                }`}
                title={`${stats.label} (${stats.count} items) ${stats.complete ? "• Complete" : "• Incomplete"}`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    isActive ? "bg-[#5F4A8B] text-white" : "bg-[#E8DFF0] text-[#5F4A8B]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                {stats.complete ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] absolute top-1.5 right-1.5" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E5A000] absolute top-1.5 right-1.5" />
                )}
              </button>
            );
          }

          return (
            <div
              key={sectionKey}
              data-testid={`section-item-${sectionKey}`}
              onClick={() => onSelectSection(sectionKey)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={() => handleDrop(index)}
              className={`group relative flex items-center justify-between px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                isActive
                  ? "bg-[#E8DFF0] border-[#5F4A8B] shadow-2xs text-[#5F4A8B]"
                  : "bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] border-[#E6E1EC]/80 hover:border-[#E6E1EC] text-[#575163]"
              } ${isHidden ? "opacity-50 bg-[#FFFFFF]" : ""}`}
            >
              {/* Left drag handle + icon + name */}
              <div className="flex items-center gap-1.5 min-w-0 flex-1">
                <div
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  className="cursor-grab active:cursor-grabbing text-[#575163] group-hover:text-[#7E778B] p-0.5 -ml-0.5 select-none"
                  title="Drag to reorder"
                  aria-label={`Drag ${stats.label}`}
                >
                  <GripVertical className="w-3 h-3" />
                </div>

                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                    isActive ? "bg-[#5F4A8B] text-white" : "bg-[#E8DFF0] text-[#5F4A8B]"
                  }`}
                >
                  <Icon className="w-3 h-3" />
                </div>

                <div className="min-w-0 flex-1 flex items-center justify-between gap-1 pr-1">
                  <span
                    className={`text-xs font-semibold truncate ${
                      isActive ? "text-[#28252D]" : "text-[#575163] group-hover:text-[#28252D]"
                    }`}
                  >
                    {stats.label}
                  </span>

                  <div className="flex items-center gap-1 shrink-0">
                    {stats.count > 0 && (
                      <span className="text-[10px] text-[#7E778B] font-medium">
                        {stats.count}
                      </span>
                    )}
                    {stats.complete ? (
                      <CheckCircle2 className="w-3 h-3 text-[#10B981] shrink-0" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    )}
                  </div>
                </div>
              </div>

              {/* Right utility buttons: Move Up, Move Down, Visibility Toggle */}
              <div className="flex items-center gap-0.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                {index > 0 && (
                  <button
                    type="button"
                    onClick={(e) => handleMoveUp(index, e)}
                    className="p-1 rounded text-[#7E778B] hover:text-[#5F4A8B] hover:bg-[#FFFFFF] border-none bg-transparent cursor-pointer"
                    title="Move up"
                    aria-label={`Move ${stats.label} up`}
                  >
                    <ChevronUp className="w-3 h-3" />
                  </button>
                )}
                {index < sectionOrder.length - 1 && (
                  <button
                    type="button"
                    onClick={(e) => handleMoveDown(index, e)}
                    className="p-1 rounded text-[#7E778B] hover:text-[#5F4A8B] hover:bg-[#FFFFFF] border-none bg-transparent cursor-pointer"
                    title="Move down"
                    aria-label={`Move ${stats.label} down`}
                  >
                    <ChevronDown className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  data-testid={`section-visibility-${sectionKey}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSectionVisibility(sectionKey);
                  }}
                  className={`p-1 rounded transition-colors border-none bg-transparent cursor-pointer ${
                    isHidden
                      ? "text-amber-600 hover:text-[#5F4A8B]"
                      : "text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF]"
                  }`}
                  title={isHidden ? `Show ${stats.label} in resume` : `Hide ${stats.label} from resume`}
                  aria-label={isHidden ? `Show ${stats.label}` : `Hide ${stats.label}`}
                >
                  {isHidden ? <EyeOff className="w-3 h-3 text-amber-500" /> : <Eye className="w-3 h-3" />}
                </button>
              </div>

              {/* Inactive eye-off indicator if hidden & not hovering */}
              {isHidden && (
                <div className="group-hover:hidden shrink-0">
                  <EyeOff className="w-3 h-3 text-amber-500" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Rail Footer: Quick Tip ── */}
      {!isCollapsed && (
        <div className="p-3 border-t border-[#E6E1EC] bg-[#FFFFFF] text-[11px] text-[#575163]">
          <div className="flex items-center gap-1.5 font-semibold text-[#28252D] mb-0.5">
            <Sparkles className="w-3 h-3 text-[#5F4A8B]" />
            <span>Factual Safety</span>
          </div>
          <p className="text-[10px] text-[#575163] leading-tight">
            Hiding sections keeps your saved content safe without rendering it in the final PDF.
          </p>
        </div>
      )}
    </aside>
  );
}
