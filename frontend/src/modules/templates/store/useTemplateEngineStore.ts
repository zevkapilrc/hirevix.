import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  ResumeData, TemplateFont, TemplateSpacing,
  DEFAULT_RESUME_DATA, SectionId
} from "../types/template-types";

interface TemplateEngineStore {
  resumeData: ResumeData;
  templateId: string;
  themeId: string;
  font: TemplateFont;
  spacing: TemplateSpacing;
  sectionOrder: SectionId[];
  favoriteTemplateIds: string[];
  recentlyUsedTemplateIds: string[];
  isCustomizerOpen: boolean;

  // Actions
  setResumeData: (data: ResumeData) => void;
  updatePersonalInfo: (info: Partial<ResumeData["personalInfo"]>) => void;
  updateSummary: (summary: string) => void;
  updateExperience: (exp: ResumeData["experience"]) => void;
  updateEducation: (edu: ResumeData["education"]) => void;
  updateSkills: (skills: Partial<ResumeData["skills"]>) => void;
  updateProjects: (proj: ResumeData["projects"]) => void;
  updateCertifications: (certs: ResumeData["certifications"]) => void;
  updateAchievements: (achievements: ResumeData["achievements"]) => void;
  updateLanguages: (languages: string[]) => void;
  updateVolunteer: (volunteer: ResumeData["volunteer"]) => void;
  updatePublications: (publications: ResumeData["publications"]) => void;
  updateCustomSections: (customSections: ResumeData["customSections"]) => void;

  setTemplateId: (id: string) => void;
  setThemeId: (theme: string) => void;
  setFont: (font: TemplateFont) => void;
  setSpacing: (spacing: TemplateSpacing) => void;
  setSectionOrder: (order: SectionId[]) => void;
  toggleFavorite: (id: string) => void;
  setIsCustomizerOpen: (open: boolean) => void;
  resetToDefault: () => void;
  resetForNewResume: () => void;
}

export const useTemplateEngineStore = create<TemplateEngineStore>()(
  persist(
    (set) => ({
      resumeData: DEFAULT_RESUME_DATA,
      templateId: "classic-ats",
      themeId: "navy",
      font: "Inter",
      spacing: "normal",
      sectionOrder: ["summary", "experience", "projects", "skills", "education", "certifications"],
      favoriteTemplateIds: ["classic-ats", "modern-pro"],
      recentlyUsedTemplateIds: ["classic-ats"],
      isCustomizerOpen: false,

      setResumeData: (data) => set({ resumeData: data }),

      updatePersonalInfo: (info) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            personalInfo: { ...state.resumeData.personalInfo, ...info },
          },
        })),

      updateSummary: (summary) =>
        set((state) => ({
          resumeData: { ...state.resumeData, summary },
        })),

      updateExperience: (experience) =>
        set((state) => ({
          resumeData: { ...state.resumeData, experience },
        })),

      updateEducation: (education) =>
        set((state) => ({
          resumeData: { ...state.resumeData, education },
        })),

      updateSkills: (skills) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: { ...state.resumeData.skills, ...skills },
          },
        })),

      updateProjects: (projects) =>
        set((state) => ({
          resumeData: { ...state.resumeData, projects },
        })),

      updateCertifications: (certifications) =>
        set((state) => ({
          resumeData: { ...state.resumeData, certifications },
        })),

      updateAchievements: (achievements) =>
        set((state) => ({
          resumeData: { ...state.resumeData, achievements },
        })),

      updateLanguages: (languages) =>
        set((state) => ({
          resumeData: { ...state.resumeData, languages },
        })),

      updateVolunteer: (volunteer) =>
        set((state) => ({
          resumeData: { ...state.resumeData, volunteer },
        })),

      updatePublications: (publications) =>
        set((state) => ({
          resumeData: { ...state.resumeData, publications },
        })),

      updateCustomSections: (customSections) =>
        set((state) => ({
          resumeData: { ...state.resumeData, customSections },
        })),

      setTemplateId: (id) =>
        set((state) => ({
          templateId: id,
          recentlyUsedTemplateIds: Array.from(new Set([id, ...state.recentlyUsedTemplateIds])).slice(0, 5),
        })),

      setThemeId: (themeId) => set({ themeId }),
      setFont: (font) => set({ font }),
      setSpacing: (spacing) => set({ spacing }),
      setSectionOrder: (sectionOrder) => set({ sectionOrder }),

      toggleFavorite: (id) =>
        set((state) => ({
          favoriteTemplateIds: state.favoriteTemplateIds.includes(id)
            ? state.favoriteTemplateIds.filter((t) => t !== id)
            : [...state.favoriteTemplateIds, id],
        })),

      setIsCustomizerOpen: (isCustomizerOpen) => set({ isCustomizerOpen }),

      resetToDefault: () =>
        set({
          resumeData: DEFAULT_RESUME_DATA,
          templateId: "classic-ats",
          themeId: "navy",
          font: "Inter",
          spacing: "normal",
        }),

      resetForNewResume: () =>
        set({
          resumeData: {
            personalInfo: { fullName: "", professionalTitle: "", email: "", phone: "", location: "" },
            summary: "",
            experience: [],
            education: [],
            skills: { languages: [], frameworks: [], tools: [], soft: [], technical: [] },
            projects: [],
            certifications: [],
            achievements: [],
            languages: [],
          },
          templateId: "classic-ats",
          themeId: "navy",
          font: "Inter",
          spacing: "normal",
        }),
    }),
    {
      name: "hirevix_template_engine_v4",
    }
  )
);
