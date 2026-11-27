import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  ResumeData, TemplateFont, TemplateSpacing,
  DEFAULT_RESUME_DATA, SectionId,
  PageMargins, FontSizeScale, LineHeightScale, ColumnLayoutVariant,
  BackgroundPatternId, HeadingCaseVariant, DividerStyleVariant,
  SkillsStyleVariant, LanguageStyleVariant, HeaderAlignVariant, ColumnRatioVariant
} from "../types/template-types";
import { normalizeBackgroundPatternId } from "../registry/background-library";

export const DEFAULT_LEFT_SECTIONS: string[] = [
  "summary",
  "experience",
  "projects",
  "publications",
  "volunteer",
  "customSections",
];

export const DEFAULT_RIGHT_SECTIONS: string[] = [
  "achievements",
  "skills",
  "education",
  "training",
  "certifications",
  "languages",
];

interface TemplateEngineStore {
  resumeData: ResumeData;
  templateId: string;
  themeId: string;
  font: TemplateFont;
  spacing: TemplateSpacing;
  sectionOrder: SectionId[];
  leftSections: string[];
  rightSections: string[];
  favoriteTemplateIds: string[];
  recentlyUsedTemplateIds: string[];
  isCustomizerOpen: boolean;

  // Design System Customizations
  margins: PageMargins;
  marginLevel: number;
  spacingLevel: number;
  fontSize: FontSizeScale;
  lineHeight: LineHeightScale;
  lineHeightLevel: number;
  columnLayout: ColumnLayoutVariant;
  columnRatio: ColumnRatioVariant;
  headingCase: HeadingCaseVariant;
  dividerStyle: DividerStyleVariant;
  skillsStyle: SkillsStyleVariant;
  languageStyle: LanguageStyleVariant;
  headerAlignment: HeaderAlignVariant;
  customColor?: string;
  backgroundPattern: BackgroundPatternId;
  previewBackgroundPattern?: BackgroundPatternId;
  showWatermark: boolean;
  signatureUrl?: string;
  signatureType: "none" | "drawn" | "typed" | "uploaded";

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

  // Design Actions
  setMargins: (margins: PageMargins) => void;
  setMarginLevel: (level: number) => void;
  setSpacingLevel: (level: number) => void;
  setFontSize: (fontSize: FontSizeScale) => void;
  setLineHeight: (lineHeight: LineHeightScale) => void;
  setLineHeightLevel: (level: number) => void;
  setColumnLayout: (layout: ColumnLayoutVariant) => void;
  setColumnRatio: (ratio: ColumnRatioVariant) => void;
  setHeadingCase: (headingCase: HeadingCaseVariant) => void;
  setDividerStyle: (style: DividerStyleVariant) => void;
  setSkillsStyle: (style: SkillsStyleVariant) => void;
  setLanguageStyle: (style: LanguageStyleVariant) => void;
  setHeaderAlignment: (align: HeaderAlignVariant) => void;
  setCustomColor: (color?: string) => void;
  setBackgroundPattern: (pattern: BackgroundPatternId) => void;
  setPreviewBackgroundPattern: (pattern?: BackgroundPatternId) => void;
  setShowWatermark: (show: boolean) => void;
  setSignatureUrl: (url?: string) => void;
  setSignatureType: (type: "none" | "drawn" | "typed" | "uploaded") => void;

  // Flexible On-Sheet Section Placement Actions
  setLeftSections: (sections: string[]) => void;
  setRightSections: (sections: string[]) => void;
  moveSectionBetweenColumns: (sectionKey: string, targetCol: "left" | "right", targetIndex?: number) => void;
  reorderSectionInColumn: (col: "left" | "right", fromIndex: number, toIndex: number) => void;
  resetSectionPlacement: () => void;
  resetDesignSettings: () => void;

  resetToDefault: () => void;
  resetForNewResume: () => void;
}

export const useTemplateEngineStore = create<TemplateEngineStore>()(
  persist(
    (set) => ({
      resumeData: DEFAULT_RESUME_DATA,
      templateId: "double-column",
      themeId: "royal-blue",
      font: "Inter",
      spacing: "normal",
      sectionOrder: ["summary", "experience", "projects", "skills", "education", "certifications"],
      leftSections: DEFAULT_LEFT_SECTIONS,
      rightSections: DEFAULT_RIGHT_SECTIONS,
      favoriteTemplateIds: ["double-column", "elegant", "classic-ats"],
      recentlyUsedTemplateIds: ["double-column"],
      isCustomizerOpen: false,

      // Initial Design System defaults
      margins: "balanced",
      marginLevel: 3,
      spacingLevel: 3,
      fontSize: "standard",
      lineHeight: "normal",
      lineHeightLevel: 2,
      columnLayout: "two-col-left",
      columnRatio: "60-40",
      headingCase: "uppercase",
      dividerStyle: "left-bar",
      skillsStyle: "underline",
      languageStyle: "bars",
      headerAlignment: "left",
      customColor: undefined,
      backgroundPattern: "plain",
      previewBackgroundPattern: undefined,
      showWatermark: true,
      signatureUrl: undefined,
      signatureType: "none",

      setMargins: (margins) =>
        set({
          margins,
          marginLevel: margins === "narrow" ? 1 : margins === "wide" ? 5 : 3,
        }),
      setMarginLevel: (level) => {
        const clamped = Math.max(1, Math.min(6, level));
        const margins: PageMargins =
          clamped <= 2 ? "narrow" : clamped >= 5 ? "wide" : "balanced";
        set({ marginLevel: clamped, margins });
      },
      setSpacingLevel: (level) => {
        const clamped = Math.max(1, Math.min(6, level));
        const spacing: TemplateSpacing =
          clamped <= 2 ? "compact" : clamped >= 5 ? "relaxed" : "normal";
        set({ spacingLevel: clamped, spacing });
      },
      setFontSize: (fontSize) => set({ fontSize }),
      setLineHeight: (lineHeight) =>
        set({
          lineHeight,
          lineHeightLevel:
            lineHeight === "condensed" ? 1 : lineHeight === "spacious" ? 5 : 3,
        }),
      setLineHeightLevel: (level) => {
        const clamped = Math.max(1, Math.min(5, level));
        const lineHeight: LineHeightScale =
          clamped <= 2 ? "condensed" : clamped >= 4 ? "spacious" : "normal";
        set({ lineHeightLevel: clamped, lineHeight });
      },
      setColumnLayout: (columnLayout) => set({ columnLayout }),
      setColumnRatio: (columnRatio) => set({ columnRatio }),
      setHeadingCase: (headingCase) => set({ headingCase }),
      setDividerStyle: (dividerStyle) => set({ dividerStyle }),
      setSkillsStyle: (skillsStyle) => set({ skillsStyle }),
      setLanguageStyle: (languageStyle) => set({ languageStyle }),
      setHeaderAlignment: (headerAlignment) => set({ headerAlignment }),
      setCustomColor: (customColor) => set({ customColor }),
      setBackgroundPattern: (backgroundPattern) =>
        set({ backgroundPattern: normalizeBackgroundPatternId(backgroundPattern), previewBackgroundPattern: undefined }),
      setPreviewBackgroundPattern: (previewBackgroundPattern) =>
        set({
          previewBackgroundPattern: previewBackgroundPattern
            ? normalizeBackgroundPatternId(previewBackgroundPattern)
            : undefined,
        }),
      setShowWatermark: (showWatermark) => set({ showWatermark }),
      setSignatureUrl: (signatureUrl) => set({ signatureUrl }),
      setSignatureType: (signatureType) => set({ signatureType }),

      setLeftSections: (leftSections) => set({ leftSections }),
      setRightSections: (rightSections) => set({ rightSections }),

      moveSectionBetweenColumns: (sectionKey, targetCol, targetIndex) =>
        set((state) => {
          const cleanLeft = (state.leftSections || DEFAULT_LEFT_SECTIONS).filter((s) => s !== sectionKey);
          const cleanRight = (state.rightSections || DEFAULT_RIGHT_SECTIONS).filter((s) => s !== sectionKey);
          if (targetCol === "left") {
            const idx = targetIndex !== undefined ? Math.max(0, Math.min(targetIndex, cleanLeft.length)) : cleanLeft.length;
            cleanLeft.splice(idx, 0, sectionKey);
          } else {
            const idx = targetIndex !== undefined ? Math.max(0, Math.min(targetIndex, cleanRight.length)) : cleanRight.length;
            cleanRight.splice(idx, 0, sectionKey);
          }
          return { leftSections: cleanLeft, rightSections: cleanRight };
        }),

      reorderSectionInColumn: (col, fromIndex, toIndex) =>
        set((state) => {
          const list = [...(col === "left" ? (state.leftSections || DEFAULT_LEFT_SECTIONS) : (state.rightSections || DEFAULT_RIGHT_SECTIONS))];
          if (fromIndex < 0 || fromIndex >= list.length || toIndex < 0 || toIndex >= list.length) {
            return {};
          }
          const [moved] = list.splice(fromIndex, 1);
          list.splice(toIndex, 0, moved);
          return col === "left" ? { leftSections: list } : { rightSections: list };
        }),

      resetSectionPlacement: () =>
        set({
          leftSections: [...DEFAULT_LEFT_SECTIONS],
          rightSections: [...DEFAULT_RIGHT_SECTIONS],
        }),

      resetDesignSettings: () =>
        set({
          margins: "balanced",
          marginLevel: 3,
          spacing: "normal",
          spacingLevel: 3,
          font: "Inter",
          fontSize: "standard",
          lineHeight: "normal",
          lineHeightLevel: 2,
          columnLayout: "two-col-left",
          columnRatio: "60-40",
          headingCase: "uppercase",
          dividerStyle: "left-bar",
          skillsStyle: "underline",
          languageStyle: "bars",
          headerAlignment: "left",
          customColor: undefined,
          themeId: "royal-blue",
          backgroundPattern: "plain",
          previewBackgroundPattern: undefined,
          showWatermark: true,
          signatureUrl: undefined,
          signatureType: "none",
        }),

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
      version: 3,
      partialize: (state) => {
        const { previewBackgroundPattern: _transient, ...persisted } = state;
        return persisted;
      },
      migrate: (persisted: any, version: number) => {
        if (version < 2 && persisted && persisted.dividerStyle === "solid") {
          persisted.dividerStyle = "left-bar";
        }
        if (version < 3 && persisted) {
          persisted.backgroundPattern = normalizeBackgroundPatternId(persisted.backgroundPattern);
        }
        return persisted;
      },
    }
  )
);
