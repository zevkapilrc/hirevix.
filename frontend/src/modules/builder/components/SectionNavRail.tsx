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
        return { count, complete, label: "Work Experience", icon: Briefcase };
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
        return { count, complete: count >= 3, label: "Technical Skills", icon: Code2 };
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
        return { count, complete: count > 0, label: "Certifications", icon: Award };
      }
      case "internships": {
        const count = resumeData?.training?.length || 0;
        return { count, complete: count > 0, label: "Internships", icon: Briefcase };
      }
      case "achievements": {
        const count = resumeData?.achievements?.length || 0;
        return { count, complete: count > 0, label: "Achievements", icon: Trophy };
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
        return { count, complete: count > 0, label: "Custom Sections", icon: FileCode2 };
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
        isCollapsed ? "w-16" : "w-[260px]"
      } shrink-0 border-r border-[#E9E2FF] bg-[#FAF8FF] flex flex-col h-full select-none transition-all duration-200 ${className}`}
    >
      {/* ── Section Rail Header ── */}
      <div className="p-3 border-b border-[#E9E2FF] bg-white flex items-center justify-between">
        {!isCollapsed ? (
          <>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#17143F] flex items-center gap-1.5">
                <span>Sections</span>
                <span className="px-1.5 py-0.5 rounded-full bg-[#E9E2FF] text-[#6941F5] text-[10px] font-bold">
                  {sectionOrder.length}
                </span>
              </h2>
              <p className="text-[11px] text-[#51607A]">Reorder, toggle or edit</p>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onAddCustomSection}
                className="p-1.5 rounded-lg text-[#6941F5] hover:bg-[#F0ECFF] transition-colors border border-[#6941F5]/25 cursor-pointer bg-transparent"
                title="Add Custom Section"
                aria-label="Add Custom Section"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                data-testid="collapse-nav-rail-btn"
                onClick={() => setIsCollapsed(true)}
                className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] transition-colors cursor-pointer border border-[#E9E2FF] bg-white"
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
              className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] transition-colors cursor-pointer border border-[#E9E2FF] bg-white"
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
        <div data-testid="section-progress-container" className="px-3.5 pt-2.5 pb-2 bg-white border-b border-[#E9E2FF]/70">
          <div className="flex items-center justify-between text-[11px] mb-1 font-semibold">
            <span className="text-[#17143F]">
              {completedCount} of {sectionOrder.length} Complete
            </span>
            <span className="text-[#6941F5] font-bold">{completionPercentage}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#E9E2FF] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#6941F5] to-[#906BFF] transition-all duration-300"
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
                    ? "bg-white border-[#6941F5] shadow-xs text-[#6941F5]"
                    : "bg-white/60 hover:bg-white border-transparent hover:border-[#E9E2FF] text-[#51607A]"
                }`}
                title={`${stats.label} (${stats.count} items) ${stats.complete ? "• Complete" : "• Incomplete"}`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    isActive ? "bg-[#6941F5] text-white" : "bg-[#F0ECFF] text-[#6941F5]"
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
              className={`group relative flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer ${
                isActive
                  ? "bg-white border-[#6941F5] shadow-xs ring-1 ring-[#6941F5]/20"
                  : "bg-white/70 hover:bg-white border-[#E9E2FF]/80 hover:border-[#6941F5]/40"
              } ${isHidden ? "opacity-60 bg-gray-50/70" : ""}`}
            >
              {/* Left drag handle + icon + name */}
              <div className="flex items-center gap-2 min-w-0">
                <div
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 p-0.5 -ml-1 select-none"
                  title="Drag to reorder"
                  aria-label={`Drag ${stats.label}`}
                >
                  <GripVertical className="w-3.5 h-3.5" />
                </div>

                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive ? "bg-[#6941F5] text-white" : "bg-[#F0ECFF] text-[#6941F5]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-xs font-semibold truncate ${
                        isActive ? "text-[#17143F]" : "text-[#51607A] group-hover:text-[#17143F]"
                      }`}
                    >
                      {stats.label}
                    </span>
                    {stats.complete ? (
                      <CheckCircle2 className="w-3 h-3 text-[#10B981] shrink-0" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E5A000] shrink-0" title="Incomplete" />
                    )}
                  </div>
                  <span className="text-[10px] text-[#51607A]/75 block truncate">
                    {stats.count > 0 ? `${stats.count} item${stats.count !== 1 ? "s" : ""}` : "No items yet"}
                  </span>
                </div>
              </div>

              {/* Right utility buttons: Move Up, Move Down, Visibility Toggle */}
              <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                {index > 0 && (
                  <button
                    type="button"
                    onClick={(e) => handleMoveUp(index, e)}
                    className="p-1 rounded text-gray-400 hover:text-[#6941F5] hover:bg-[#F0ECFF] border-none bg-transparent cursor-pointer"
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
                    className="p-1 rounded text-gray-400 hover:text-[#6941F5] hover:bg-[#F0ECFF] border-none bg-transparent cursor-pointer"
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
                      ? "text-[#E5A000] hover:text-[#B88000]"
                      : "text-gray-400 hover:text-[#17143F] hover:bg-[#F0ECFF]"
                  }`}
                  title={isHidden ? "Unhide in document" : "Hide in document"}
                  aria-label={isHidden ? `Unhide ${stats.label}` : `Hide ${stats.label}`}
                >
                  {isHidden ? <EyeOff className="w-3 h-3 text-[#E5A000]" /> : <Eye className="w-3 h-3" />}
                </button>
              </div>

              {/* Inactive eye-off indicator if hidden & not hovering */}
              {isHidden && (
                <div className="group-hover:hidden shrink-0">
                  <EyeOff className="w-3 h-3 text-[#E5A000]" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Rail Footer: Quick Tip ── */}
      {!isCollapsed && (
        <div className="p-3 border-t border-[#E9E2FF] bg-white text-[11px] text-[#51607A]">
          <div className="flex items-center gap-1.5 font-semibold text-[#17143F] mb-0.5">
            <Sparkles className="w-3 h-3 text-[#6941F5]" />
            <span>Factual Safety</span>
          </div>
          <p className="text-[10px] text-[#51607A] leading-tight">
            Hiding sections keeps your saved content safe without rendering it in the final PDF.
          </p>
        </div>
      )}
    </aside>
  );
}
