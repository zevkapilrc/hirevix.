import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  ResumeData, TemplateFont, TemplateSpacing,
  DEFAULT_RESUME_DATA, SectionId,
  PageMargins, FontSizeScale, LineHeightScale, ColumnLayoutVariant,
  BackgroundPatternId, HeadingCaseVariant, DividerStyleVariant,
  SkillsStyleVariant, LanguageStyleVariant, HeaderAlignVariant, ColumnRatioVariant,
  FontWeightNumber, TypographyMode, TypographyElementKey,
  ElementTypographyConfig, AdvancedTypographyMap, CustomBackgroundConfig,
  CanvasFreeElement, CanvasSelection
} from "../types/template-types";
import { normalizeBackgroundPatternId } from "../registry/background-library";
import {
  normalizeTemplateFont,
  clampWeightToFont,
  TYPOGRAPHY_PRESETS,
  DESIGN_PRESETS,
} from "../registry/font-library";
import { findResumeTemplateById } from "../registry/template-registry";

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
  fontWeight: FontWeightNumber;
  lineHeight: LineHeightScale;
  lineHeightLevel: number;
  letterSpacing: "tight" | "normal" | "wide";
  paragraphSpacing: "compact" | "normal" | "relaxed";
  typographyMode: TypographyMode;
  typographyPresetId?: string;
  designPresetId?: string;
  elementTypography: AdvancedTypographyMap;
  atsSafeMode: boolean;
  favoriteFontIds: TemplateFont[];
  recentFontIds: TemplateFont[];
  favoriteBackgroundIds: BackgroundPatternId[];
  recentBackgroundIds: BackgroundPatternId[];
  customBackgroundConfig: CustomBackgroundConfig;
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
  selectedCanvasItem: CanvasSelection | null;
  photoSizePx: number;
  customCanvasElements: CanvasFreeElement[];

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
  setFontWeight: (weight: FontWeightNumber) => void;
  setLineHeight: (lineHeight: LineHeightScale) => void;
  setLineHeightLevel: (level: number) => void;
  setLetterSpacing: (spacing: "tight" | "normal" | "wide") => void;
  setParagraphSpacing: (spacing: "compact" | "normal" | "relaxed") => void;
  setTypographyMode: (mode: TypographyMode) => void;
  setElementTypography: (map: AdvancedTypographyMap) => void;
  updateElementTypography: (key: TypographyElementKey, patch: Partial<ElementTypographyConfig>) => void;
  applyTypographyPreset: (presetId: string) => void;
  applyDesignPreset: (presetId: string) => void;
  setAtsSafeMode: (enabled: boolean) => void;
  toggleFavoriteFont: (font: TemplateFont) => void;
  toggleFavoriteBackground: (pattern: BackgroundPatternId) => void;
  setCustomBackgroundConfig: (patch: Partial<CustomBackgroundConfig>) => void;
  resetCustomBackground: () => void;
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
  setSelectedCanvasItem: (item: CanvasSelection | null) => void;
  setPhotoSizePx: (sizePx: number) => void;
  setSectionBackground: (sectionKey: string, bgColor?: string) => void;
  addCanvasElement: (el: Omit<CanvasFreeElement, "id">) => string;
  updateCanvasElement: (id: string, patch: Partial<CanvasFreeElement>) => void;
  duplicateCanvasElement: (id: string) => void;
  deleteCanvasElement: (id: string) => void;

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
      fontWeight: 400,
      lineHeight: "normal",
      lineHeightLevel: 2,
      letterSpacing: "normal",
      paragraphSpacing: "normal",
      typographyMode: "global",
      typographyPresetId: "modern-clean",
      designPresetId: undefined,
      elementTypography: {},
      atsSafeMode: false,
      favoriteFontIds: ["Inter", "Manrope", "Playfair Display", "IBM Plex Sans", "Georgia"],
      recentFontIds: ["Inter", "Manrope"],
      favoriteBackgroundIds: ["plain", "soft-ivory", "academic-classic"],
      recentBackgroundIds: ["plain"],
      customBackgroundConfig: {},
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
      selectedCanvasItem: null,
      photoSizePx: 72,
      customCanvasElements: [],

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
      setFontWeight: (fontWeight) =>
        set((state) => ({ fontWeight: clampWeightToFont(state.font, fontWeight) })),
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
      setLetterSpacing: (letterSpacing) => set({ letterSpacing }),
      setParagraphSpacing: (paragraphSpacing) => set({ paragraphSpacing }),
      setTypographyMode: (typographyMode) => set({ typographyMode }),
      setElementTypography: (elementTypography) => set({ elementTypography }),
      updateElementTypography: (key, patch) =>
        set((state) => {
          const prev = state.elementTypography[key] || {};
          const nextFamily = patch.fontFamily ? normalizeTemplateFont(patch.fontFamily) : prev.fontFamily;
          const nextWeight =
            patch.fontWeight !== undefined
              ? clampWeightToFont(nextFamily || state.font, patch.fontWeight)
              : prev.fontWeight;
          return {
            typographyMode: "advanced",
            elementTypography: {
              ...state.elementTypography,
              [key]: {
                ...prev,
                ...patch,
                ...(nextFamily ? { fontFamily: nextFamily } : {}),
                ...(nextWeight !== undefined ? { fontWeight: nextWeight } : {}),
              },
            },
          };
        }),
      applyTypographyPreset: (presetId) =>
        set((state) => {
          const preset = TYPOGRAPHY_PRESETS.find((p) => p.id === presetId);
          if (!preset) return {};
          const bodyFont = normalizeTemplateFont(preset.bodyFont);
          const headingFont = normalizeTemplateFont(preset.headingFont);
          const sectionFont = normalizeTemplateFont(preset.sectionHeadingFont);
          const metaFont = normalizeTemplateFont(preset.metaFont);
          const lineHeight: LineHeightScale =
            preset.lineHeightLevel <= 2 ? "condensed" : preset.lineHeightLevel >= 4 ? "spacious" : "normal";
          return {
            typographyPresetId: preset.id,
            font: bodyFont,
            fontWeight: clampWeightToFont(bodyFont, preset.bodyWeight),
            fontSize: preset.fontSize,
            lineHeightLevel: preset.lineHeightLevel,
            lineHeight,
            letterSpacing: preset.letterSpacing,
            headingCase: preset.headingCase,
            typographyMode: "advanced",
            elementTypography: {
              ...state.elementTypography,
              nameHeader: {
                ...state.elementTypography.nameHeader,
                fontFamily: headingFont,
                fontWeight: clampWeightToFont(headingFont, preset.headingWeight),
              },
              headline: {
                ...state.elementTypography.headline,
                fontFamily: sectionFont,
                fontWeight: clampWeightToFont(sectionFont, 500),
              },
              sectionHeading: {
                ...state.elementTypography.sectionHeading,
                fontFamily: sectionFont,
                fontWeight: clampWeightToFont(sectionFont, preset.headingWeight),
                textTransform: preset.headingCase === "uppercase" ? "uppercase" : "capitalize",
              },
              body: {
                ...state.elementTypography.body,
                fontFamily: bodyFont,
                fontWeight: clampWeightToFont(bodyFont, preset.bodyWeight),
              },
              jobTitle: {
                ...state.elementTypography.jobTitle,
                fontFamily: sectionFont,
                fontWeight: clampWeightToFont(sectionFont, 600),
              },
              companyName: {
                ...state.elementTypography.companyName,
                fontFamily: bodyFont,
                fontWeight: clampWeightToFont(bodyFont, 500),
              },
              dates: {
                ...state.elementTypography.dates,
                fontFamily: metaFont,
                fontWeight: clampWeightToFont(metaFont, 400),
              },
              contact: {
                ...state.elementTypography.contact,
                fontFamily: metaFont,
                fontWeight: clampWeightToFont(metaFont, 400),
              },
              skills: {
                ...state.elementTypography.skills,
                fontFamily: bodyFont,
                fontWeight: clampWeightToFont(bodyFont, 500),
              },
            },
            recentFontIds: Array.from(new Set([bodyFont, headingFont, ...state.recentFontIds])).slice(0, 8),
          };
        }),
      applyDesignPreset: (presetId) =>
        set((state) => {
          const preset = DESIGN_PRESETS.find((p) => p.id === presetId);
          if (!preset) return {};
          const bodyFont = normalizeTemplateFont(preset.bodyFont);
          const headingFont = normalizeTemplateFont(preset.headingFont);
          const targetBg = state.atsSafeMode && !preset.atsSafeCompatible ? "plain" : preset.backgroundPattern;
          return {
            designPresetId: preset.id,
            font: bodyFont,
            fontWeight: clampWeightToFont(bodyFont, 400),
            themeId: preset.themeId,
            customColor: preset.accentColor,
            backgroundPattern: normalizeBackgroundPatternId(targetBg),
            previewBackgroundPattern: undefined,
            dividerStyle: preset.dividerStyle,
            headingCase: preset.headingCase,
            typographyMode: "advanced",
            elementTypography: {
              ...state.elementTypography,
              nameHeader: {
                ...state.elementTypography.nameHeader,
                fontFamily: headingFont,
                fontWeight: clampWeightToFont(headingFont, preset.headingWeight),
              },
              sectionHeading: {
                ...state.elementTypography.sectionHeading,
                fontFamily: headingFont,
                fontWeight: clampWeightToFont(headingFont, preset.headingWeight),
                textTransform: preset.headingCase === "uppercase" ? "uppercase" : "capitalize",
              },
              body: {
                ...state.elementTypography.body,
                fontFamily: bodyFont,
                fontWeight: clampWeightToFont(bodyFont, 400),
              },
            },
            recentFontIds: Array.from(new Set([bodyFont, headingFont, ...state.recentFontIds])).slice(0, 8),
            recentBackgroundIds: Array.from(
              new Set([normalizeBackgroundPatternId(targetBg), ...state.recentBackgroundIds])
            ).slice(0, 8),
          };
        }),
      setAtsSafeMode: (atsSafeMode) =>
        set((state) => ({
          atsSafeMode,
          ...(atsSafeMode
            ? {
                customBackgroundConfig: {
                  ...state.customBackgroundConfig,
                  pageBg: "#FFFFFF",
                },
              }
            : {}),
        })),
      toggleFavoriteFont: (font) =>
        set((state) => {
          const norm = normalizeTemplateFont(font);
          return {
            favoriteFontIds: state.favoriteFontIds.includes(norm)
              ? state.favoriteFontIds.filter((f) => f !== norm)
              : [...state.favoriteFontIds, norm],
          };
        }),
      toggleFavoriteBackground: (pattern) =>
        set((state) => {
          const norm = normalizeBackgroundPatternId(pattern);
          return {
            favoriteBackgroundIds: state.favoriteBackgroundIds.includes(norm)
              ? state.favoriteBackgroundIds.filter((b) => b !== norm)
              : [...state.favoriteBackgroundIds, norm],
          };
        }),
      setCustomBackgroundConfig: (patch) =>
        set((state) => ({
          customBackgroundConfig: { ...state.customBackgroundConfig, ...patch },
        })),
      resetCustomBackground: () => set({ customBackgroundConfig: {} }),
      setColumnLayout: (columnLayout) => set({ columnLayout }),
      setColumnRatio: (columnRatio) => set({ columnRatio }),
      setHeadingCase: (headingCase) => set({ headingCase }),
      setDividerStyle: (dividerStyle) => set({ dividerStyle }),
      setSkillsStyle: (skillsStyle) => set({ skillsStyle }),
      setLanguageStyle: (languageStyle) => set({ languageStyle }),
      setHeaderAlignment: (headerAlignment) => set({ headerAlignment }),
      setCustomColor: (customColor) => set({ customColor }),
      setBackgroundPattern: (backgroundPattern) =>
        set((state) => {
          const normalized = normalizeBackgroundPatternId(backgroundPattern);
          return {
            backgroundPattern: normalized,
            previewBackgroundPattern: undefined,
            recentBackgroundIds: Array.from(
              new Set([normalized, ...state.recentBackgroundIds])
            ).slice(0, 8),
          };
        }),
      setPreviewBackgroundPattern: (previewBackgroundPattern) =>
        set({
          previewBackgroundPattern: previewBackgroundPattern
            ? normalizeBackgroundPatternId(previewBackgroundPattern)
            : undefined,
        }),
      setShowWatermark: (showWatermark) => set({ showWatermark: Boolean(showWatermark) }),
      setSignatureUrl: (signatureUrl) => set({ signatureUrl }),
      setSignatureType: (signatureType) => set({ signatureType }),
      setSelectedCanvasItem: (selectedCanvasItem) => set({ selectedCanvasItem }),
      setPhotoSizePx: (sizePx) =>
        set((state) => {
          const clamped = Math.max(48, Math.min(120, Math.round(sizePx)));
          return {
            photoSizePx: clamped,
            customBackgroundConfig: {
              ...state.customBackgroundConfig,
              photoSizePx: clamped,
            },
          };
        }),
      setSectionBackground: (sectionKey, bgColor) =>
        set((state) => {
          const nextMap = { ...(state.customBackgroundConfig?.sectionBackgrounds || {}) };
          if (!bgColor || bgColor === "transparent") {
            delete nextMap[sectionKey];
          } else {
            nextMap[sectionKey] = bgColor;
          }
          return {
            customBackgroundConfig: {
              ...state.customBackgroundConfig,
              sectionBackgrounds: nextMap,
            },
          };
        }),
      addCanvasElement: (el) => {
        const id = `cblk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        set((state) => ({
          customCanvasElements: [...(state.customCanvasElements || []), { ...el, id }],
          selectedCanvasItem: {
            kind: "customBlock",
            id,
            label: el.text || "Custom Block",
            sectionKey: el.sectionAnchor,
          },
        }));
        return id;
      },
      updateCanvasElement: (id, patch) =>
        set((state) => ({
          customCanvasElements: (state.customCanvasElements || []).map((item) =>
            item.id === id ? { ...item, ...patch } : item
          ),
        })),
      duplicateCanvasElement: (id) =>
        set((state) => {
          const orig = (state.customCanvasElements || []).find((c) => c.id === id);
          if (!orig) return {};
          const dupId = `cblk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
          return {
            customCanvasElements: [...state.customCanvasElements, { ...orig, id: dupId }],
            selectedCanvasItem: {
              kind: "customBlock",
              id: dupId,
              label: orig.text || "Custom Block",
              sectionKey: orig.sectionAnchor,
            },
          };
        }),
      deleteCanvasElement: (id) =>
        set((state) => ({
          customCanvasElements: (state.customCanvasElements || []).filter((item) => item.id !== id),
          selectedCanvasItem:
            state.selectedCanvasItem?.id === id ? null : state.selectedCanvasItem,
        })),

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
          fontWeight: 400,
          lineHeight: "normal",
          lineHeightLevel: 2,
          letterSpacing: "normal",
          paragraphSpacing: "normal",
          typographyMode: "global",
          typographyPresetId: "modern-clean",
          designPresetId: undefined,
          elementTypography: {},
          atsSafeMode: false,
          customBackgroundConfig: {},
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
          selectedCanvasItem: null,
          photoSizePx: 72,
          customCanvasElements: [],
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

      setTemplateId: (id) => {
        if (typeof window !== "undefined") {
          try {
            const url = new URL(window.location.href);
            if (url.searchParams.has("template") && url.searchParams.get("template") !== id) {
              url.searchParams.set("template", id);
              window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
            }
          } catch {
            // Safe noop in restricted contexts
          }
        }
        set((state) => {
          const matched = findResumeTemplateById(id);
          const preset = matched?.renderPreset;
          const nextFont = preset?.defaultFont
            ? normalizeTemplateFont(preset.defaultFont)
            : state.font;
          const nextBg = preset?.backgroundPattern
            ? normalizeBackgroundPatternId(
                state.atsSafeMode ? "plain" : preset.backgroundPattern
              )
            : state.atsSafeMode
            ? "plain"
            : "plain";
          return {
            templateId: id,
            // Preserve state.resumeData 100% untouched while resetting stale layout/typography overrides
            customColor: undefined,
            designPresetId: undefined,
            typographyMode: "global",
            margins: "balanced",
            marginLevel: 3,
            fontSize: "standard",
            lineHeight: "normal",
            lineHeightLevel: 3,
            letterSpacing: "normal",
            paragraphSpacing: "normal",
            elementTypography: {},
            customBackgroundConfig: undefined,
            ...(matched?.defaultTheme ? { themeId: matched.defaultTheme } : {}),
            ...(preset
              ? {
                  font: nextFont,
                  fontWeight: clampWeightToFont(nextFont, 400),
                  spacing: preset.spacing,
                  spacingLevel:
                    preset.spacing === "compact" ? 2 : preset.spacing === "relaxed" ? 5 : 3,
                  columnLayout: preset.columnLayout,
                  columnRatio: preset.columnRatio,
                  headingCase: preset.headingCase,
                  dividerStyle: preset.dividerStyle,
                  skillsStyle: preset.skillsStyle,
                  languageStyle: preset.languageStyle,
                  headerAlignment: preset.headerAlignment,
                  backgroundPattern: nextBg,
                  previewBackgroundPattern: undefined,
                }
              : {}),
            recentlyUsedTemplateIds: Array.from(new Set([id, ...state.recentlyUsedTemplateIds])).slice(0, 20),
          };
        });
      },

      setThemeId: (themeId) => set({ themeId }),
      setFont: (font) =>
        set((state) => {
          const norm = normalizeTemplateFont(font);
          return {
            font: norm,
            fontWeight: clampWeightToFont(norm, state.fontWeight),
            recentFontIds: Array.from(new Set([norm, ...state.recentFontIds])).slice(0, 8),
          };
        }),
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
            personalInfo: {
              fullName: "",
              professionalTitle: "",
              email: "",
              phone: "",
              location: "",
              linkedin: "",
              github: "",
              portfolio: "",
            },
            summary: "",
            experience: [],
            education: [],
            skills: { languages: [], frameworks: [], tools: [], soft: [], technical: [] },
            projects: [],
            certifications: [],
            achievements: [],
            languages: [],
            volunteer: [],
            publications: [],
            customSections: [],
          },
          templateId: "classic-ats",
          themeId: "navy",
          customColor: undefined,
          font: "Inter",
          fontWeight: 400,
          spacing: "normal",
          backgroundPattern: "plain",
          previewBackgroundPattern: undefined,
          typographyMode: "global",
          elementTypography: {},
          customBackgroundConfig: {},
          signatureUrl: undefined,
          signatureType: "none",
          selectedCanvasItem: null,
          photoSizePx: 72,
          customCanvasElements: [],
        }),
    }),
    {
      name: "hirevix_template_engine_v4",
      version: 5,
      partialize: (state) => {
        const {
          previewBackgroundPattern: _transient,
          selectedCanvasItem: _transientSelection,
          ...persisted
        } = state;
        return persisted;
      },
      migrate: (persisted: any, version: number) => {
        if (version < 2 && persisted && persisted.dividerStyle === "solid") {
          persisted.dividerStyle = "left-bar";
        }
        if (version < 3 && persisted) {
          persisted.backgroundPattern = normalizeBackgroundPatternId(persisted.backgroundPattern);
        }
        if (version < 4 && persisted) {
          persisted.font = normalizeTemplateFont(persisted.font);
          persisted.fontWeight = clampWeightToFont(persisted.font, persisted.fontWeight ?? 400);
          persisted.letterSpacing = persisted.letterSpacing || "normal";
          persisted.paragraphSpacing = persisted.paragraphSpacing || "normal";
          persisted.typographyMode = persisted.typographyMode || "global";
          persisted.elementTypography = persisted.elementTypography || {};
          persisted.atsSafeMode = Boolean(persisted.atsSafeMode);
          persisted.favoriteFontIds = Array.isArray(persisted.favoriteFontIds)
            ? persisted.favoriteFontIds.map(normalizeTemplateFont)
            : ["Inter", "Manrope", "Playfair Display", "IBM Plex Sans", "Georgia"];
          persisted.recentFontIds = Array.isArray(persisted.recentFontIds)
            ? persisted.recentFontIds.map(normalizeTemplateFont)
            : [persisted.font];
          persisted.favoriteBackgroundIds = Array.isArray(persisted.favoriteBackgroundIds)
            ? persisted.favoriteBackgroundIds.map(normalizeBackgroundPatternId)
            : ["plain", "soft-ivory", "minimal-border"];
          persisted.recentBackgroundIds = Array.isArray(persisted.recentBackgroundIds)
            ? persisted.recentBackgroundIds.map(normalizeBackgroundPatternId)
            : [normalizeBackgroundPatternId(persisted.backgroundPattern)];
          persisted.customBackgroundConfig = persisted.customBackgroundConfig || {};
        }
        if (version < 5 && persisted) {
          persisted.showWatermark = true;
        }
        return persisted;
      },
    }
  )
);
