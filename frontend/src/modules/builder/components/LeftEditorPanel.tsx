"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Sparkles,
  FolderGit2,
  Award,
  Trophy,
  Languages as LanguagesIcon,
  HeartHandshake,
  BookOpen,
  Plus,
  GripVertical,
  ChevronDown,
  ChevronUp,
  MoreVertical,
  Eye,
  EyeOff,
  Trash2,
  ArrowUp,
  ArrowDown,
  Copy,
  CheckCircle2,
  Sliders,
  Palette,
  Layers,
  X,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { SectionId } from "@/src/modules/templates/types/template-types";
import { PersonalInfoEditor } from "./sections/PersonalInfoEditor";
import { SummaryEditor } from "./sections/SummaryEditor";
import { ExperienceEditor } from "./sections/ExperienceEditor";
import { EducationEditor } from "./sections/EducationEditor";
import { SkillsEditor } from "./sections/SkillsEditor";
import { ProjectsEditor } from "./sections/ProjectsEditor";
import { CertificationsEditor } from "./sections/CertificationsEditor";
import { AchievementsEditor } from "./sections/AchievementsEditor";
import { LanguagesEditor } from "./sections/LanguagesEditor";
import { VolunteerEditor } from "./sections/VolunteerEditor";
import { PublicationsEditor } from "./sections/PublicationsEditor";
import { CustomSectionEditor } from "./sections/CustomSectionEditor";
import { DesignPanel } from "./DesignPanel";

interface LeftEditorPanelProps {
  activeTab: "content" | "design";
  setActiveTab: (tab: "content" | "design") => void;
  onAIImprove?: (text: string, onApply: (improved: string) => void) => void;
}

interface SectionConfig {
  id: SectionId;
  name: string;
  subtitle: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
}

const ALL_SECTION_CONFIGS: SectionConfig[] = [
  {
    id: "personalInfo",
    name: "Personal Information",
    subtitle: "Name, title, contact & links",
    icon: User,
    iconBg: "#E8DFF0",
    iconColor: "#5F4A8B",
  },
  {
    id: "summary",
    name: "Professional Summary",
    subtitle: "Career highlights & executive elevator pitch",
    icon: FileText,
    iconBg: "#E8DFF0",
    iconColor: "#5F4A8B",
  },
  {
    id: "experience",
    name: "Work Experience",
    subtitle: "Job positions, impacts & achievements",
    icon: Briefcase,
    iconBg: "#F0FDF4",
    iconColor: "#18794E",
  },
  {
    id: "education",
    name: "Education",
    subtitle: "Degrees, institutions, honors & coursework",
    icon: GraduationCap,
    iconBg: "#E8DFF0",
    iconColor: "#245FA8",
  },
  {
    id: "skills",
    name: "Skills & Proficiencies",
    subtitle: "Core technical, soft, tools & frameworks",
    icon: Layers,
    iconBg: "#E8DFF0",
    iconColor: "#5F4A8B",
  },
  {
    id: "projects",
    name: "Key Projects",
    subtitle: "Notable systems, apps & repositories",
    icon: FolderGit2,
    iconBg: "#F0FDF4",
    iconColor: "#18794E",
  },
  {
    id: "certifications",
    name: "Certifications",
    subtitle: "Industry credentials & licenses",
    icon: Award,
    iconBg: "#F7F5F2",
    iconColor: "#9A6700",
  },
  {
    id: "achievements",
    name: "Honors & Achievements",
    subtitle: "Awards, hackathons & recognitions",
    icon: Trophy,
    iconBg: "#F7F5F2",
    iconColor: "#9A6700",
  },
  {
    id: "languages",
    name: "Languages",
    subtitle: "Multilingual proficiency",
    icon: LanguagesIcon,
    iconBg: "#E8DFF0",
    iconColor: "#245FA8",
  },
  {
    id: "volunteer",
    name: "Volunteer & Community",
    subtitle: "Leadership, mentoring & non-profit",
    icon: HeartHandshake,
    iconBg: "#FEF2F2",
    iconColor: "#B42318",
  },
  {
    id: "publications",
    name: "Publications & Research",
    subtitle: "Papers, journal entries & books",
    icon: BookOpen,
    iconBg: "#E8DFF0",
    iconColor: "#5F4A8B",
  },
  {
    id: "customSections",
    name: "Custom Section",
    subtitle: "Speaking, patents, or tailored content",
    icon: FileText,
    iconBg: "#F7F5F2",
    iconColor: "#536174",
  },
];

export function LeftEditorPanel({
  activeTab,
  setActiveTab,
  onAIImprove,
}: LeftEditorPanelProps) {
  const {
    resumeData,
    updatePersonalInfo,
    updateSummary,
    updateExperience,
    updateEducation,
    updateSkills,
    updateProjects,
    updateCertifications,
    updateAchievements,
    updateLanguages,
    updateVolunteer,
    updatePublications,
    updateCustomSections,
    sectionOrder,
    setSectionOrder,
  } = useTemplateEngineStore();

  const [expandedSection, setExpandedSection] = useState<string>("personalInfo");
  const [activeMenuSection, setActiveMenuSection] = useState<string | null>(null);
  const [hiddenSections, setHiddenSections] = useState<Record<string, boolean>>({});
  const [isAddSectionModalOpen, setIsAddSectionModalOpen] = useState(false);

  // Compute active sections order (ensuring personalInfo is always first)
  const currentSections = [
    "personalInfo",
    ...sectionOrder.filter((s) => s !== "personalInfo"),
  ];

  // Helper to check section completion
  const isSectionComplete = (secId: string): boolean => {
    switch (secId) {
      case "personalInfo":
        return Boolean(
          resumeData.personalInfo.fullName && resumeData.personalInfo.email
        );
      case "summary":
        return Boolean(resumeData.summary && resumeData.summary.length > 30);
      case "experience":
        return (resumeData.experience || []).length > 0;
      case "education":
        return (resumeData.education || []).length > 0;
      case "skills":
        return (
          Object.values(resumeData.skills || {}).some(
            (arr) => Array.isArray(arr) && arr.length > 0
          )
        );
      case "projects":
        return (resumeData.projects || []).length > 0;
      case "certifications":
        return (resumeData.certifications || []).length > 0;
      case "achievements":
        return (resumeData.achievements || []).length > 0;
      case "languages":
        return (resumeData.languages || []).length > 0;
      case "volunteer":
        return (resumeData.volunteer || []).length > 0;
      case "publications":
        return (resumeData.publications || []).length > 0;
      case "customSections":
        return (resumeData.customSections || []).length > 0;
      default:
        return false;
    }
  };

  const moveSection = (secId: SectionId, direction: "up" | "down") => {
    const list = [...sectionOrder.filter((s) => s !== "personalInfo")];
    const index = list.indexOf(secId);
    if (index === -1) return;

    if (direction === "up" && index > 0) {
      const temp = list[index - 1];
      list[index - 1] = list[index];
      list[index] = temp;
      setSectionOrder(list);
    } else if (direction === "down" && index < list.length - 1) {
      const temp = list[index + 1];
      list[index + 1] = list[index];
      list[index] = temp;
      setSectionOrder(list);
    }
  };

  const toggleHideSection = (secId: string) => {
    setHiddenSections((prev) => ({ ...prev, [secId]: !prev[secId] }));
    setActiveMenuSection(null);
  };

  const removeSection = (secId: SectionId) => {
    const list = sectionOrder.filter((s) => s !== secId);
    setSectionOrder(list);
    setActiveMenuSection(null);
  };

  const addSection = (secId: SectionId) => {
    if (!sectionOrder.includes(secId)) {
      setSectionOrder([...sectionOrder, secId]);
    }
    setExpandedSection(secId);
    setIsAddSectionModalOpen(false);
  };

  return (
    <aside className="w-full md:w-[350px] lg:w-[380px] h-full flex flex-col bg-[#FFFFFF] border-r border-[#E6E1EC] shrink-0 z-10 shadow-xs">
      {/* Top Panel Tab Bar */}
      <div className="flex items-center border-b border-[#E6E1EC] bg-[#FFFFFF] p-1.5 shrink-0 gap-1">
        <button
          type="button"
          onClick={() => setActiveTab("content")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-ui font-semibold transition-all cursor-pointer ${
            activeTab === "content"
              ? "bg-[#FFFFFF] text-[#5F4A8B] shadow-2xs border border-[#E6E1EC]"
              : "text-[#536174] hover:text-[#28252D]"
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          Content
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("design")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-ui font-semibold transition-all cursor-pointer ${
            activeTab === "design"
              ? "bg-[#FFFFFF] text-[#5F4A8B] shadow-2xs border border-[#E6E1EC]"
              : "text-[#536174] hover:text-[#28252D]"
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          Design & Layout
        </button>
      </div>

      {/* Panel Body */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "design" ? (
          <DesignPanel />
        ) : (
          <div className="p-3 space-y-2.5">
            {/* Sections Accordion */}
            {currentSections.map((secId, index) => {
              const config = ALL_SECTION_CONFIGS.find((c) => c.id === secId);
              if (!config) return null;

              const isExpanded = expandedSection === secId;
              const isHidden = hiddenSections[secId];
              const isComplete = isSectionComplete(secId);
              const isPersonal = secId === "personalInfo";
              const Icon = config.icon;

              return (
                <div
                  key={secId}
                  className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                    isExpanded
                      ? "border-[#5F4A8B]/40 bg-[#FFFFFF] shadow-xs"
                      : "border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#5F4A8B]/30"
                  } ${isHidden ? "opacity-50" : ""}`}
                >
                  {/* Section Title Bar */}
                  <div
                    onClick={() => setExpandedSection(isExpanded ? "" : secId)}
                    className="flex items-center justify-between p-2.5 cursor-pointer select-none group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {!isPersonal ? (
                        <div
                          className="p-1 text-[#536174] hover:text-[#28252D] cursor-grab shrink-0"
                          title="Drag to reorder"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <GripVertical className="w-3.5 h-3.5" />
                        </div>
                      ) : (
                        <div className="w-4" />
                      )}

                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs"
                        style={{
                          backgroundColor: config.iconBg,
                          color: config.iconColor,
                        }}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold text-[#28252D] truncate">
                            {config.name}
                          </p>
                          {isComplete && (
                            <CheckCircle2 className="w-3 h-3 text-[#18794E] shrink-0" />
                          )}
                        </div>
                        <p className="text-[10px] text-[#536174] truncate">
                          {config.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 ml-2">
                      {/* More Menu Dropdown Toggle */}
                      {!isPersonal && (
                        <div className="relative">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveMenuSection(
                                activeMenuSection === secId ? null : secId
                              );
                            }}
                            className="p-1 rounded text-[#536174] hover:text-[#28252D] hover:bg-black/5 transition-colors"
                            title="Section options"
                          >
                            <MoreVertical className="w-3.5 h-3.5" />
                          </button>

                          {activeMenuSection === secId && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 top-full mt-1 w-36 bg-[#FFFFFF] rounded-xl shadow-lg border border-[#E6E1EC] py-1 z-30 animate-in fade-in zoom-in-95 duration-100"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  moveSection(secId as SectionId, "up");
                                  setActiveMenuSection(null);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs text-[#28252D] hover:bg-[#FFFFFF] flex items-center gap-2"
                              >
                                <ArrowUp className="w-3.5 h-3.5 text-[#536174]" />
                                Move Up
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  moveSection(secId as SectionId, "down");
                                  setActiveMenuSection(null);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs text-[#28252D] hover:bg-[#FFFFFF] flex items-center gap-2"
                              >
                                <ArrowDown className="w-3.5 h-3.5 text-[#536174]" />
                                Move Down
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleHideSection(secId)}
                                className="w-full px-3 py-1.5 text-left text-xs text-[#28252D] hover:bg-[#FFFFFF] flex items-center gap-2"
                              >
                                {isHidden ? (
                                  <>
                                    <Eye className="w-3.5 h-3.5 text-[#18794E]" />
                                    Show Section
                                  </>
                                ) : (
                                  <>
                                    <EyeOff className="w-3.5 h-3.5 text-[#536174]" />
                                    Hide Section
                                  </>
                                )}
                              </button>
                              <div className="border-t border-[#E6E1EC] my-1" />
                              <button
                                type="button"
                                onClick={() => removeSection(secId as SectionId)}
                                className="w-full px-3 py-1.5 text-left text-xs text-[#B42318] hover:bg-[#FEF2F2] flex items-center gap-2"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Remove
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="p-1 text-[#536174]">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Section Editor Body */}
                  {isExpanded && !isHidden && (
                    <div className="p-3 pt-0 border-t border-[#E6E1EC] mt-1">
                      {secId === "personalInfo" && (
                        <div className="pt-2">
                          <PersonalInfoEditor
                            personalInfo={resumeData.personalInfo}
                            onChange={updatePersonalInfo}
                          />
                        </div>
                      )}

                      {secId === "summary" && (
                        <div className="pt-2">
                          <SummaryEditor
                            summary={resumeData.summary}
                            onChange={updateSummary}
                            onAIImprove={onAIImprove}
                          />
                        </div>
                      )}

                      {secId === "experience" && (
                        <div className="pt-2">
                          <ExperienceEditor
                            experience={resumeData.experience}
                            onChange={updateExperience}
                            onAIImprove={onAIImprove}
                          />
                        </div>
                      )}

                      {secId === "education" && (
                        <div className="pt-2">
                          <EducationEditor
                            education={resumeData.education}
                            onChange={updateEducation}
                          />
                        </div>
                      )}

                      {secId === "skills" && (
                        <div className="pt-2">
                          <SkillsEditor
                            skills={resumeData.skills}
                            onChange={updateSkills}
                          />
                        </div>
                      )}

                      {secId === "projects" && (
                        <div className="pt-2">
                          <ProjectsEditor
                            projects={resumeData.projects}
                            onChange={updateProjects}
                            onAIImprove={onAIImprove}
                          />
                        </div>
                      )}

                      {secId === "certifications" && (
                        <div className="pt-2">
                          <CertificationsEditor
                            certifications={resumeData.certifications}
                            onChange={updateCertifications}
                          />
                        </div>
                      )}

                      {secId === "achievements" && (
                        <div className="pt-2">
                          <AchievementsEditor
                            achievements={resumeData.achievements}
                            onChange={updateAchievements}
                            onAIImprove={onAIImprove}
                          />
                        </div>
                      )}

                      {secId === "languages" && (
                        <div className="pt-2">
                          <LanguagesEditor
                            languages={resumeData.languages || []}
                            onChange={updateLanguages}
                          />
                        </div>
                      )}

                      {secId === "volunteer" && (
                        <div className="pt-2">
                          <VolunteerEditor
                            volunteer={resumeData.volunteer || []}
                            onChange={updateVolunteer}
                          />
                        </div>
                      )}

                      {secId === "publications" && (
                        <div className="pt-2">
                          <PublicationsEditor
                            publications={resumeData.publications || []}
                            onChange={updatePublications}
                          />
                        </div>
                      )}

                      {secId === "customSections" && (
                        <div className="pt-2">
                          <CustomSectionEditor
                            customSections={resumeData.customSections || []}
                            onChange={updateCustomSections}
                            onAIImprove={onAIImprove}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Add Section Button */}
            <button
              type="button"
              onClick={() => setIsAddSectionModalOpen(true)}
              className="w-full py-3 rounded-xl border border-dashed border-[#E6E1EC] bg-[#FFFFFF] text-[#5F4A8B] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#E8DFF0] hover:border-[#5F4A8B]/40 transition-colors shadow-2xs mt-4"
            >
              <Plus className="w-4 h-4" />
              Add More Sections
            </button>

            {/* Contextual Career Intelligence: Proof & Readiness */}
            <div className="mt-5 p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-left">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#1F8A5B]" />
                  <span>Demonstrate Your Skills</span>
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#E8F6EF] text-[#1F8A5B]">Evidence</span>
              </div>
              <h5 className="text-xs font-bold text-[#28252D] mb-1">
                Make your skills easier to demonstrate
              </h5>
              <p className="text-[11px] text-[#536174] leading-relaxed mb-3">
                Link your projects and achievements to the skills you present on your resume.
              </p>
              <div className="flex items-center gap-3">
                <Link
                  href="/career-intelligence/passport"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#5F4A8B] hover:text-[#28252D] no-underline"
                >
                  <span>Add Evidence to Passport</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <span className="text-[#E6E1EC]">|</span>
                <Link
                  href="/career-intelligence/twin"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#536174] hover:text-[#5F4A8B] no-underline"
                >
                  <span>Check Role Readiness</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Section Modal / Popover */}
      {isAddSectionModalOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-[#FFFFFF] rounded-2xl max-w-md w-full border border-[#E6E1EC] shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6E1EC] bg-[#FFFFFF]">
              <div>
                <h3 className="text-sm font-bold text-[#28252D]">
                  Add Resume Section
                </h3>
                <p className="text-xs text-[#536174]">
                  Select a section to add to your resume hierarchy
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddSectionModalOpen(false)}
                className="p-1.5 rounded-lg text-[#536174] hover:text-[#28252D] hover:bg-black/5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[60vh] overflow-y-auto">
              {ALL_SECTION_CONFIGS.filter(
                (c) => c.id !== "personalInfo" && !sectionOrder.includes(c.id)
              ).map((cfg) => {
                const Icon = cfg.icon;
                return (
                  <button
                    key={cfg.id}
                    type="button"
                    onClick={() => addSection(cfg.id)}
                    className="flex items-start gap-2.5 p-2.5 rounded-xl border border-[#E6E1EC] hover:border-[#5F4A8B] hover:bg-[#FFFFFF] text-left transition-all group"
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        backgroundColor: cfg.iconBg,
                        color: cfg.iconColor,
                      }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#28252D] group-hover:text-[#5F4A8B] truncate">
                        {cfg.name}
                      </p>
                      <p className="text-[10px] text-[#536174] line-clamp-1">
                        {cfg.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}

              {ALL_SECTION_CONFIGS.filter(
                (c) => c.id !== "personalInfo" && !sectionOrder.includes(c.id)
              ).length === 0 && (
                <div className="col-span-2 text-center py-6 text-xs text-[#536174]">
                  All available sections are already added to your resume.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
