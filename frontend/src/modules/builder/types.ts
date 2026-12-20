import {
  AdvancedTypographyMap,
  BackgroundPatternId,
  CustomBackgroundConfig,
  FontWeightNumber,
  ResumeData,
  SectionId,
  TemplateFont,
  TemplateSpacing,
  TypographyMode,
} from "@/src/modules/templates/types/template-types";

export type BuilderTab = "content" | "design" | "layout" | "ai";

export type AutosaveStatus = "saving" | "saved" | "unsaved" | "offline" | "error";

export interface EditorSectionMeta {
  id: SectionId;
  name: string;
  iconName: string;
  isCustom?: boolean;
  completionScore: number; // 0 - 100
  isVisible: boolean;
  itemCount: number;
}

export interface ATSCheckItem {
  id: string;
  label: string;
  pass: boolean;
  scoreContribution: number;
  category: "contact" | "summary" | "experience" | "skills" | "education" | "formatting";
  detail: string;
  actionField?: string;
  suggestion?: string;
}

export interface ATSMetricsBreakdown {
  overallScore: number; // 0 - 100
  compatibility: number; // 0 - 100
  contentQuality: number; // 0 - 100
  keywordMatch: number; // 0 - 100
  impact: number; // 0 - 100
  readability: number; // 0 - 100
  categories: {
    compatibility: number;
    contentQuality: number;
    keywordMatch: number;
    impact: number;
    readability: number;
  };
  checks: ATSCheckItem[];
  totalBullets: number;
  quantifiedBullets: number;
  keyRecommendations: string[];
}

export interface HistorySnapshot {
  resumeData: ResumeData;
  templateId: string;
  themeId: string;
  font: TemplateFont;
  spacing: TemplateSpacing;
  sectionOrder: SectionId[];
  fontWeight?: FontWeightNumber;
  typographyMode?: TypographyMode;
  elementTypography?: AdvancedTypographyMap;
  backgroundPattern?: BackgroundPatternId;
  customBackgroundConfig?: CustomBackgroundConfig;
  customColor?: string;
  atsSafeMode?: boolean;
  layoutSnapshot?: {
    spacingLevel: number;
    marginLevel: number;
    lineHeightLevel: number;
    paragraphSpacing: "compact" | "normal" | "relaxed";
    fontSize: string;
    columnLayout: string;
    leftSections: string[];
    rightSections: string[];
  };
  timestamp: number;
}

export interface JobTargetingAnalysis {
  matchPercentage: number;
  matchedSkills: string[];
  missingKeywords: string[];
  potentiallyRelevant?: string[];
  experienceMatch: string;
  recommendations: string[];
  jobTitle?: string;
  company?: string;
  matchScore?: number;
  matchedKeywords?: string[];
  skillsCoverage?: number;
  experienceAlignment?: number;
}
