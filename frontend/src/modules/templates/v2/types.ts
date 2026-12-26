import type { ResumeData } from "../types/template-types";

export type V2LayoutType =
  | "single"
  | "left-sidebar"
  | "right-sidebar"
  | "two-column"
  | "timeline"
  | "academic";

export type V2TemplateCategory =
  | "ats"
  | "modern"
  | "academic"
  | "creative"
  | "photo"
  | "timeline"
  | "student";

export type V2HeaderStyle =
  | "classic-center"
  | "left-accent"
  | "split-bar"
  | "academic-ruled"
  | "band-dark"
  | "minimal-inline";

export type V2HeadingStyle =
  | "underline-solid"
  | "underline-accent"
  | "left-bar"
  | "small-caps-rule"
  | "pill-tag"
  | "plain-bold";

export type V2SkillStyle =
  | "inline-list"
  | "chips"
  | "underline-grid"
  | "dot-matrix"
  | "compact-rows";

export type V2PaperSize = "a4" | "letter";

export type V2SectionKey =
  | "summary"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "certifications"
  | "achievements"
  | "languages";

export interface ResumeTemplateFonts {
  heading: string;
  body: string;
  mono: string;
  bodySizePt: number;
  lineHeight: number;
}

export interface ResumeTemplateColors {
  primary: string;
  accent: string;
  text: string;
  muted: string;
  divider: string;
  surface: string;
  sidebarBg: string;
  sidebarText: string;
}

export interface ResumeTemplateSpacing {
  marginMm: number;
  sectionGapPx: number;
  entryGapPx: number;
  columnGapPx: number;
}

export interface ResumeTemplateConfig {
  id: string;
  name: string;
  description: string;
  layout: V2LayoutType;
  fonts: ResumeTemplateFonts;
  colors: ResumeTemplateColors;
  spacing: ResumeTemplateSpacing;
  headerStyle: V2HeaderStyle;
  headingStyle: V2HeadingStyle;
  skillStyle: V2SkillStyle;
  photo: boolean;
  categories: V2TemplateCategory[];
  atsSafe: boolean;
  sidebarRatioPct?: number; // e.g. 32 for 32/68 split
  sectionOrder?: V2SectionKey[];
  leftSections?: V2SectionKey[];
  rightSections?: V2SectionKey[];
}

export interface ResumeRendererCustomizations {
  accentColor?: string;
  fontBody?: string;
  fontHeading?: string;
  bodySizePt?: number;
  marginMm?: number;
  sectionGapPx?: number;
  sectionOrder?: V2SectionKey[];
  hiddenSections?: V2SectionKey[];
  showPhoto?: boolean;
}

export interface ResumeRendererProps {
  data: ResumeData;
  config: ResumeTemplateConfig;
  pageSize?: V2PaperSize;
  customizations?: ResumeRendererCustomizations;
  scale?: number;
  isThumbnail?: boolean;
  className?: string;
}

export const PAPER_DIMENSIONS_PX: Record<
  V2PaperSize,
  { width: number; height: number; cssSize: string; label: string }
> = {
  a4: { width: 794, height: 1123, cssSize: "210mm 297mm", label: "A4 (210 × 297 mm)" },
  letter: { width: 816, height: 1056, cssSize: "8.5in 11in", label: "Letter (8.5 × 11 in)" },
};
