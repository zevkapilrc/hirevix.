"use client";

import React, { useMemo } from "react";
import {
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
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import { PersonalInfoEditor } from "./sections/PersonalInfoEditor";
import { SummaryEditor } from "./sections/SummaryEditor";
import { ExperienceEditor } from "./sections/ExperienceEditor";
import { EducationEditor } from "./sections/EducationEditor";
import { SkillsEditor } from "./sections/SkillsEditor";
import { ProjectsEditor } from "./sections/ProjectsEditor";
import { CertificationsEditor } from "./sections/CertificationsEditor";
import { AchievementsEditor } from "./sections/AchievementsEditor";
import { PublicationsEditor } from "./sections/PublicationsEditor";
import { VolunteerEditor } from "./sections/VolunteerEditor";
import { LanguagesEditor } from "./sections/LanguagesEditor";
import { CustomSectionEditor } from "./sections/CustomSectionEditor";
import { AIStudioMode } from "./AIStudioAssistantModal";

interface FocusedSectionEditorProps {
  activeSection: string;
  resumeData: ResumeData;
  onUpdateResumeData: (updater: (prev: ResumeData) => ResumeData) => void;
  onOpenAIAssistant: (text: string, context: string, mode: AIStudioMode, onApply: (newText: string) => void) => void;
  className?: string;
  hideHeader?: boolean;
  onPrevSection?: () => void;
  onNextSection?: () => void;
  prevSectionLabel?: string;
  nextSectionLabel?: string;
  stepIndex?: number;
  totalSteps?: number;
}

export function FocusedSectionEditor({
  activeSection,
  resumeData,
  onUpdateResumeData,
  onOpenAIAssistant,
  className = "",
  hideHeader = false,
  onPrevSection,
  onNextSection,
  prevSectionLabel,
  nextSectionLabel,
  stepIndex,
  totalSteps,
}: FocusedSectionEditorProps) {
  // Metadata for current active section
  const sectionMeta = useMemo(() => {
    switch (activeSection) {
      case "personalInfo":
        return {
          title: "Personal Information",
          description: "Candidate contact information, professional title, and portfolio links.",
          icon: User,
          canAIImprove: false,
        };
      case "summary":
        return {
          title: "Executive Career Summary",
          description: "High-impact summary highlighting core expertise, career highlights, and value proposition.",
          icon: FileText,
          canAIImprove: true,
          aiMode: "executive_summary" as AIStudioMode,
        };
      case "experience":
        return {
          title: "Work Experience",
          description: "Chronological professional employment, responsibilities, and quantified impact.",
          icon: Briefcase,
          canAIImprove: true,
          aiMode: "star_bullet" as AIStudioMode,
        };
      case "education":
        return {
          title: "Education & Academics",
          description: "Degrees, institutions, honors, coursework, and graduation years.",
          icon: GraduationCap,
          canAIImprove: false,
        };
      case "technicalSkills":
        return {
          title: "Technical Skills & Technologies",
          description: "Programming languages, frameworks, developer tools, and cloud platforms.",
          icon: Code2,
          canAIImprove: false,
        };
      case "softSkills":
        return {
          title: "Soft & Leadership Skills",
          description: "Team leadership, cross-functional collaboration, agile execution, and mentorship.",
          icon: Users,
          canAIImprove: false,
        };
      case "projects":
        return {
          title: "Featured Projects",
          description: "Technical architectures, client projects, and open-source contributions.",
          icon: FolderGit2,
          canAIImprove: true,
          aiMode: "star_bullet" as AIStudioMode,
        };
      case "certifications":
        return {
          title: "Certifications & Credentials",
          description: "Industry-standard accreditations (AWS, Google Cloud, Azure, PMP, Scrum).",
          icon: Award,
          canAIImprove: false,
        };
      case "internships":
        return {
          title: "Internships & Apprenticeships",
          description: "Early-stage technical or business internships and mentorship programs.",
          icon: Briefcase,
          canAIImprove: true,
          aiMode: "star_bullet" as AIStudioMode,
        };
      case "achievements":
        return {
          title: "Key Achievements & Honors",
          description: "Recognitions, performance awards, hackathons, and company honors.",
          icon: Trophy,
          canAIImprove: true,
          aiMode: "star_bullet" as AIStudioMode,
        };
      case "publications":
        return {
          title: "Publications & Patents",
          description: "Academic research papers, whitepapers, book chapters, and patents.",
          icon: BookOpen,
          canAIImprove: false,
        };
      case "volunteer":
        return {
          title: "Volunteering & Community",
          description: "Non-profit work, social causes, community leadership, and open-source mentoring.",
          icon: Heart,
          canAIImprove: false,
        };
      case "languages":
        return {
          title: "Languages & Proficiencies",
          description: "Spoken and written language competencies with fluency levels.",
          icon: Globe2,
          canAIImprove: false,
        };
      case "customSections":
        return {
          title: "Custom Resume Sections",
          description: "Bespoke sections tailored to your unique career highlights and domain specialization.",
          icon: FileCode2,
          canAIImprove: true,
          aiMode: "star_bullet" as AIStudioMode,
        };
      default:
        return {
          title: "Resume Section",
          description: "Edit content and details.",
          icon: FileText,
          canAIImprove: false,
        };
    }
  }, [activeSection]);

  const Icon = sectionMeta.icon;

  const handleGlobalSectionAI = () => {
    if (activeSection === "summary") {
      onOpenAIAssistant(
        resumeData.summary || "",
        "Professional Summary",
        "executive_summary",
        (newText) => {
          onUpdateResumeData((prev) => ({ ...prev, summary: newText }));
        }
      );
    } else if (activeSection === "experience" && resumeData.experience?.[0]?.achievements?.[0]) {
      const firstBullet = resumeData.experience[0].achievements[0];
      onOpenAIAssistant(
        firstBullet,
        "Experience Bullet",
        "star_bullet",
        (newText) => {
          onUpdateResumeData((prev) => {
            const exp = [...prev.experience];
            if (exp[0] && exp[0].achievements) {
              exp[0].achievements[0] = newText;
            }
            return { ...prev, experience: exp };
          });
        }
      );
    }
  };

  return (
    <div
      className={
        hideHeader
          ? `flex flex-col h-auto overflow-visible bg-[#FAFAFA] ${className}`
          : `flex-1 flex flex-col h-full overflow-hidden bg-[#F7FAF9] ${className}`
      }
    >
      {!hideHeader && (
        <div className="h-11 px-4 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-6 h-6 rounded-md bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-center text-[#28252D] shrink-0">
              <Icon className="w-3.5 h-3.5 text-[#28252D] stroke-[2.2]" />
            </div>
            <div className="min-w-0 flex items-center gap-2 flex-1">
              <h1 data-testid="section-editor-heading" className="text-xs sm:text-[13px] font-bold text-[#28252D] whitespace-nowrap shrink-0">
                {sectionMeta.title}
              </h1>
              <span className="text-[11px] text-[#575163] hidden xl:inline truncate">
                • {sectionMeta.description}
              </span>
            </div>
          </div>

          {sectionMeta.canAIImprove && (
            <button
              type="button"
              data-testid="section-ai-polish-btn"
              onClick={handleGlobalSectionAI}
              className="h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white border border-[#5F4A8B] text-[11px] font-semibold transition-all shadow-2xs cursor-pointer group shrink-0"
            >
              <Sparkles className="w-3 h-3 text-white transition-colors" />
              <span>AI Polish</span>
            </button>
          )}
        </div>
      )}

      {/* ── Section Editor Form Container ── */}
      <div
        data-lenis-prevent="true"
        className={
          hideHeader
            ? "p-3 space-y-2.5 max-w-2xl overflow-visible"
            : "flex-1 min-h-0 overflow-y-auto overscroll-contain p-2.5 sm:p-3 pb-20 md:pb-5 space-y-2.5 max-w-2xl"
        }
      >
        {activeSection === "personalInfo" && (
          <PersonalInfoEditor
            personalInfo={resumeData.personalInfo}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                personalInfo: { ...prev.personalInfo, ...updated },
              }))
            }
          />
        )}

        {activeSection === "summary" && (
          <SummaryEditor
            summary={resumeData.summary}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                summary: updated,
              }))
            }
            onAIImprove={(text, onApply) =>
              onOpenAIAssistant(text, "Professional Summary", "executive_summary", onApply)
            }
          />
        )}

        {activeSection === "experience" && (
          <ExperienceEditor
            experience={resumeData.experience}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                experience: updated,
              }))
            }
            onAIImprove={(text, onApply) =>
              onOpenAIAssistant(text, "Experience Bullet", "star_bullet", onApply)
            }
          />
        )}

        {activeSection === "education" && (
          <EducationEditor
            education={resumeData.education}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                education: updated,
              }))
            }
          />
        )}

        {(activeSection === "technicalSkills" || activeSection === "softSkills") && (
          <SkillsEditor
            initialCategory={activeSection === "softSkills" ? "soft" : "technical"}
            skills={resumeData.skills}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                skills: updated,
              }))
            }
          />
        )}

        {activeSection === "projects" && (
          <ProjectsEditor
            projects={resumeData.projects}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                projects: updated,
              }))
            }
            onAIImprove={(text, onApply) =>
              onOpenAIAssistant(text, "Project Bullet", "star_bullet", onApply)
            }
          />
        )}

        {activeSection === "certifications" && (
          <CertificationsEditor
            certifications={resumeData.certifications}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                certifications: updated,
              }))
            }
          />
        )}

        {activeSection === "internships" && (
          <ExperienceEditor
            experience={resumeData.experience.filter((e) =>
              e.position?.toLowerCase().includes("intern") || e.position?.toLowerCase().includes("trainee")
            ).length > 0 ? resumeData.experience : resumeData.experience}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                experience: updated,
              }))
            }
            onAIImprove={(text, onApply) =>
              onOpenAIAssistant(text, "Internship Achievement", "star_bullet", onApply)
            }
          />
        )}

        {activeSection === "achievements" && (
          <AchievementsEditor
            achievements={resumeData.achievements}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                achievements: updated,
              }))
            }
            onAIImprove={(text, onApply) =>
              onOpenAIAssistant(text, "Achievement Description", "star_bullet", onApply)
            }
          />
        )}

        {activeSection === "publications" && (
          <PublicationsEditor
            publications={resumeData.publications || []}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                publications: updated,
              }))
            }
          />
        )}

        {activeSection === "volunteer" && (
          <VolunteerEditor
            volunteer={resumeData.volunteer || []}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                volunteer: updated,
              }))
            }
          />
        )}

        {activeSection === "languages" && (
          <LanguagesEditor
            languages={resumeData.languages || []}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                languages: updated,
              }))
            }
          />
        )}

        {activeSection === "customSections" && (
          <CustomSectionEditor
            customSections={resumeData.customSections || []}
            onChange={(updated) =>
              onUpdateResumeData((prev) => ({
                ...prev,
                customSections: updated,
              }))
            }
            onAIImprove={(text, onApply) =>
              onOpenAIAssistant(text, "Custom Section", "clarity_concise", onApply)
            }
          />
        )}

        {(onPrevSection || onNextSection) && (
          <div className="mt-2 p-2 rounded-xl bg-white border border-[#E6E1EC] flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={!onPrevSection}
              onClick={onPrevSection}
              className="h-7 px-2.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EFEBF5] border border-[#E6E1EC] text-[#28252D] text-[11px] font-semibold disabled:opacity-35 inline-flex items-center gap-1 cursor-pointer truncate max-w-[42%] transition-colors"
            >
              <span>←</span>
              <span className="truncate">{prevSectionLabel || "Back"}</span>
            </button>
            {typeof stepIndex === "number" && typeof totalSteps === "number" && (
              <span className="px-2 py-0.5 rounded-full bg-[#FAF8F5] text-[10px] font-semibold text-[#5F4A8B] tabular-nums shrink-0">
                {stepIndex + 1}/{totalSteps}
              </span>
            )}
            <button
              type="button"
              disabled={!onNextSection}
              onClick={onNextSection}
              className="h-7 px-3 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-[11px] font-semibold disabled:opacity-35 inline-flex items-center gap-1 cursor-pointer border-none truncate max-w-[46%] transition-colors"
            >
              <span className="truncate">{nextSectionLabel || "Next"}</span>
              <span>→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
