/**
 * Hyrevix Resume Paginator Engine
 * Intelligent multi-page splitting, section flow, and continuation balancing.
 * Automatically partitions canonical ResumeData across physical A4 sheets.
 */

import { ResumeData, WorkExperience, ProjectItem } from "../types/template-types";

export interface PaginationMetrics {
  totalEstimatedHeight: number;
  pageCount: number;
  isMultiPage: boolean;
  page1ItemCount: {
    experience: number;
    projects: number;
  };
}

const TWO_COLUMN_TEMPLATES = new Set([
  "double-column",
  "hirevix-two-column",
  "hirevix-professional",
  "startup-vanguard",
  "elegant",
  "hirevix-elegant",
  "polished",
  "hirevix-sidebar",
  "crest",
  "hirevix-executive",
  "modern",
  "hirevix-modern",
  "modern-pro",
]);

/**
 * Calculates approximate vertical pixel height of resume content at 96 DPI.
 * Standard A4 height is 1123px. Safe printable content area is ~1000px per page.
 */
export function estimateResumeContentHeight(
  data: ResumeData,
  spacing: string = "normal",
  templateId: string = "elegant"
): number {
  const spacingMultiplier = spacing === "compact" ? 0.88 : spacing === "relaxed" ? 1.15 : 1.0;
  const isTwoCol = TWO_COLUMN_TEMPLATES.has(templateId);

  let mainHeight = isTwoCol ? 135 : 170; // Header
  let sidebarHeight = 140; // Avatar / top padding

  // Summary
  if (data.summary && data.summary.trim()) {
    const chars = data.summary.trim().length;
    mainHeight += Math.max(60, Math.ceil(chars / 78) * 20 + 34);
  }

  // Work Experience
  if (data.experience && data.experience.length > 0) {
    mainHeight += 32; // Section Header
    data.experience.forEach((exp) => {
      mainHeight += 46; // Position, company, dates
      if (exp.description && exp.description.trim()) {
        mainHeight += Math.ceil(exp.description.length / 72) * 16 + 8;
      }
      if (exp.achievements && exp.achievements.length > 0) {
        exp.achievements.forEach((ach) => {
          mainHeight += Math.max(22, Math.ceil(ach.length / 68) * 16 + 6);
        });
      }
      mainHeight += 14; // Margin between jobs
    });
  }

  // Projects
  if (data.projects && data.projects.length > 0) {
    mainHeight += 32; // Section Header
    data.projects.forEach((proj) => {
      mainHeight += 36;
      if (proj.description && proj.description.trim()) {
        mainHeight += Math.ceil(proj.description.length / 72) * 16 + 8;
      }
      if (proj.technologies && proj.technologies.length > 0) {
        mainHeight += 20;
      }
      mainHeight += 12;
    });
  }

  // Skills (in main column for Elegant, sidebar for others)
  let skillsHeight = 0;
  if (data.skills) {
    skillsHeight += 32;
    const totalSkills = Object.values(data.skills).flat().filter(Boolean).length;
    skillsHeight += isTwoCol && (templateId === "elegant" || templateId === "hirevix-elegant")
      ? Math.ceil(totalSkills / 4) * 26 + 16
      : 110;
  }
  if (templateId === "elegant" || templateId === "hirevix-elegant") {
    mainHeight += skillsHeight;
  } else if (isTwoCol) {
    sidebarHeight += skillsHeight;
  } else {
    mainHeight += skillsHeight;
  }

  // Education
  if (data.education && data.education.length > 0) {
    const eduH = 32 + data.education.length * 52;
    if (isTwoCol) sidebarHeight += eduH;
    else mainHeight += eduH;
  }

  // Achievements
  if (data.achievements && data.achievements.length > 0) {
    const achH = 32 + data.achievements.length * 56;
    if (isTwoCol) sidebarHeight += achH;
    else mainHeight += achH;
  }

  // Languages
  if (data.languages && data.languages.length > 0) {
    const langH = 32 + data.languages.length * 24;
    if (isTwoCol) sidebarHeight += langH;
    else mainHeight += langH;
  }

  // Training / Certifications
  if (data.training && data.training.length > 0) {
    const trH = 30 + data.training.length * 36;
    if (isTwoCol) sidebarHeight += trH;
    else mainHeight += trH;
  }
  if (data.certifications && data.certifications.length > 0) {
    const certH = 32 + data.certifications.length * 28;
    if (isTwoCol) sidebarHeight += certH;
    else mainHeight += certH;
  }

  // Additional sections
  if (data.awards && data.awards.length > 0) mainHeight += 30 + data.awards.length * 24;
  if (data.volunteer && data.volunteer.length > 0) mainHeight += 30 + data.volunteer.length * 40;
  if (data.customSections && data.customSections.length > 0) {
    data.customSections.forEach((c) => {
      mainHeight += 35 + Math.ceil((c.content?.length || 50) / 80) * 20;
    });
  }

  const height = isTwoCol ? Math.max(mainHeight, sidebarHeight) : mainHeight;
  return Math.round(height * spacingMultiplier);
}

/**
 * Checks if the resume exceeds 1 A4 page boundary (~1020px content area).
 */
export function shouldPaginateResume(
  data: ResumeData,
  spacing: string = "normal",
  templateId: string = "elegant"
): boolean {
  const estimated = estimateResumeContentHeight(data, spacing, templateId);
  return estimated > 1020;
}

export interface PaginateOptions {
  fontSize?: string;
  marginLevel?: number;
  lineHeightLevel?: number;
  forceSplit?: boolean;
}

/**
 * Intelligently partitions ResumeData across physical A4 pages.
 * Automatically scales page budget by fontSize, marginLevel, lineHeightLevel & DOM overflow
 * so Page 1 never stretches past A4 and overflows seamlessly to Page 2.
 */
export function paginateResumeData(
  data: ResumeData,
  templateId: string = "elegant",
  spacing: string = "normal",
  margins: string = "balanced",
  options: PaginateOptions = {}
): ResumeData[] {
  const {
    fontSize = "standard",
    marginLevel = 3,
    lineHeightLevel = 2,
    forceSplit = false,
  } = options;

  const fontScale =
    fontSize === "small" ? 0.85 : fontSize === "medium" ? 0.94 : fontSize === "large" ? 1.18 : 1.04;
  const lineScale = 0.92 + (lineHeightLevel - 2) * 0.06;
  const marginPenalty = Math.max(0, (marginLevel - 3) * 28);

  const estimatedRaw = estimateResumeContentHeight(data, spacing, templateId);
  const estimated = Math.round(estimatedRaw * fontScale * lineScale) + marginPenalty;

  // If content comfortably fits on 1 page and DOM did not overflow, return single page
  if (estimated <= 980 && !forceSplit) {
    return [data];
  }

  const experiences = data.experience || [];
  const projects = data.projects || [];
  const isTwoColumn = TWO_COLUMN_TEMPLATES.has(templateId);

  // Determine how many experience items fit on Page 1
  let page1ExpCount = 0;
  let runningHeight = isTwoColumn ? 135 : 170; // Header

  if (data.summary && data.summary.trim()) {
    runningHeight += Math.max(60, Math.ceil(data.summary.length / 78) * 20 + 34);
  }

  const rawBudget = isTwoColumn ? 920 : 880;
  const page1Budget = Math.max(580, Math.round((rawBudget - marginPenalty) / (fontScale * lineScale)));

  for (let i = 0; i < experiences.length; i++) {
    const exp = experiences[i];
    const expH = 48 + (exp.achievements?.length || 0) * 22 + (exp.description ? 30 : 0);
    if (runningHeight + expH <= page1Budget && (i < experiences.length - 1 || experiences.length === 1)) {
      runningHeight += expH;
      page1ExpCount++;
    } else {
      break;
    }
  }

  if (page1ExpCount === 0 && experiences.length > 0) {
    page1ExpCount = 1;
  }

  // If forceSplit triggered and all experiences fit in budget, move the last role to Page 2
  if (forceSplit && page1ExpCount >= experiences.length && experiences.length > 1) {
    page1ExpCount = experiences.length - 1;
  }

  const page1Experience = experiences.slice(0, page1ExpCount);
  const page2Experience = experiences.slice(page1ExpCount);

  let page1Projects: ProjectItem[] = [];
  let page2Projects: ProjectItem[] = projects;

  if (!forceSplit && page2Experience.length === 0 && projects.length > 0 && runningHeight < 820) {
    page1Projects = projects.slice(0, 1);
    page2Projects = projects.slice(1);
  }

  const emptySkills = {
    technical: [],
    soft: [],
    tools: [],
    languages: [],
    frameworks: [],
  };

  // If nothing actually overflows to page 2 (all experiences + projects + no extra overflow), stay 1 page
  if (page2Experience.length === 0 && page2Projects.length === 0 && !isTwoColumn && estimated <= 1100) {
    return [data];
  }

  // PAGE 1 DATA MODEL — keep sidebar rich in two-column layouts so Page 1 has zero empty void
  const page1Data: ResumeData = {
    ...data,
    personalInfo: { ...data.personalInfo },
    summary: data.summary,
    experience: page1Experience,
    projects: page1Projects,
    education: isTwoColumn ? (data.education || []) : (page2Experience.length === 0 ? data.education : []),
    skills: isTwoColumn ? data.skills : (page2Experience.length === 0 ? data.skills : emptySkills),
    certifications: [],
    achievements: isTwoColumn ? (data.achievements || []) : (page1Experience.length === experiences.length ? data.achievements : []),
    training: isTwoColumn ? (data.training || []) : [],
    publications: [],
    awards: [],
    volunteer: [],
    languages: isTwoColumn ? (data.languages || []) : [],
    customSections: [],
  };

  // PAGE 2 DATA MODEL (Continuation Page)
  const page2Data: ResumeData = {
    ...data,
    personalInfo: { ...data.personalInfo },
    summary: "",
    experience: page2Experience,
    projects: page2Projects,
    education: isTwoColumn ? [] : (data.education || []),
    skills: isTwoColumn ? emptySkills : (data.skills || emptySkills),
    certifications: data.certifications || [],
    achievements: isTwoColumn ? [] : (page1Experience.length < experiences.length ? data.achievements : []),
    training: isTwoColumn ? [] : (data.training || []),
    publications: data.publications || [],
    awards: data.awards || [],
    volunteer: data.volunteer || [],
    languages: isTwoColumn ? [] : (data.languages || []),
    customSections: data.customSections || [],
  };

  // Avoid creating a blank Page 2 if nothing meaningful remains
  const hasPage2Content =
    page2Data.experience.length > 0 ||
    page2Data.projects.length > 0 ||
    page2Data.education.length > 0 ||
    page2Data.certifications.length > 0 ||
    page2Data.achievements.length > 0 ||
    (page2Data.customSections && page2Data.customSections.length > 0);

  if (!hasPage2Content) {
    return [data];
  }

  return [page1Data, page2Data];
}
