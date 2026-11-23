/**
 * Hirevix Resume Paginator Engine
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

/**
 * Calculates approximate vertical pixel height of resume content at 96 DPI.
 * Standard A4 height is 1123px. Safe printable content area is ~1000px per page.
 */
export function estimateResumeContentHeight(data: ResumeData, spacing: string = "normal"): number {
  const spacingMultiplier = spacing === "compact" ? 0.88 : spacing === "relaxed" ? 1.15 : 1.0;

  let height = 170; // Header (Photo, Name, Title, Contacts, Socials)

  // Summary
  if (data.summary && data.summary.trim()) {
    const chars = data.summary.trim().length;
    height += Math.max(65, Math.ceil(chars / 85) * 22 + 40);
  }

  // Work Experience
  if (data.experience && data.experience.length > 0) {
    height += 35; // Section Header
    data.experience.forEach((exp) => {
      height += 50; // Position, company, dates
      if (exp.location) height += 16;
      if (exp.description && exp.description.trim()) {
        height += Math.ceil(exp.description.length / 80) * 18 + 10;
      }
      if (exp.achievements && exp.achievements.length > 0) {
        exp.achievements.forEach((ach) => {
          height += Math.max(26, Math.ceil(ach.length / 75) * 18 + 8);
        });
      }
      height += 18; // Margin between jobs
    });
  }

  // Projects
  if (data.projects && data.projects.length > 0) {
    height += 35; // Section Header
    data.projects.forEach((proj) => {
      height += 40; // Title & role
      if (proj.description && proj.description.trim()) {
        height += Math.ceil(proj.description.length / 80) * 18 + 8;
      }
      if (proj.technologies && proj.technologies.length > 0) {
        height += 24;
      }
      height += 14;
    });
  }

  // Education
  if (data.education && data.education.length > 0) {
    height += 35;
    data.education.forEach(() => {
      height += 55;
    });
  }

  // Skills
  if (data.skills) {
    height += 35;
    const catKeys = Object.keys(data.skills) as (keyof typeof data.skills)[];
    catKeys.forEach((k) => {
      const list = data.skills?.[k];
      if (Array.isArray(list) && list.length > 0) {
        height += 32;
      }
    });
  }

  // Certifications
  if (data.certifications && data.certifications.length > 0) {
    height += 35 + data.certifications.length * 28;
  }

  // Additional sections (Languages, Awards, Volunteer, Custom)
  if (data.languages && data.languages.length > 0) height += 40;
  if (data.awards && data.awards.length > 0) height += 30 + data.awards.length * 24;
  if (data.volunteer && data.volunteer.length > 0) height += 30 + data.volunteer.length * 40;
  if (data.customSections && data.customSections.length > 0) {
    data.customSections.forEach((c) => {
      height += 35 + Math.ceil((c.content?.length || 50) / 80) * 20;
    });
  }

  return Math.round(height * spacingMultiplier);
}

/**
 * Checks if the resume exceeds 1 A4 page boundary (~1000px content area).
 */
export function shouldPaginateResume(data: ResumeData, spacing: string = "normal"): boolean {
  const estimated = estimateResumeContentHeight(data, spacing);
  return estimated > 1020;
}

/**
 * Intelligently partitions ResumeData across physical A4 pages.
 * If content fits on 1 page, returns a single-item array `[data]`.
 * If content overflows, returns `[page1Data, page2Data]` with balanced section distribution.
 */
export function paginateResumeData(
  data: ResumeData,
  templateId: string = "double-column",
  spacing: string = "normal",
  margins: string = "balanced"
): ResumeData[] {
  const estimated = estimateResumeContentHeight(data, spacing);

  // If content comfortably fits on 1 page, return single page
  if (estimated <= 1020) {
    return [data];
  }

  // Multi-page Partitioning:
  // Page 1 budget: ~900px of content (Header, Summary, and top recent Experience)
  // Page 2 budget: Continuation Header, remaining Experience, Education, Projects, Skills, Certifications
  const experiences = data.experience || [];
  const projects = data.projects || [];

  // Determine how many experience items fit on Page 1
  let page1ExpCount = 0;
  let runningHeight = 170; // Header

  if (data.summary && data.summary.trim()) {
    runningHeight += Math.max(65, Math.ceil(data.summary.length / 85) * 22 + 40);
  }

  // Two-column layout vs single-column layout considerations
  const isTwoColumn = [
    "double-column", "hirevix-two-column", "hirevix-professional",
    "startup-vanguard", "elegant", "hirevix-elegant", "polished",
    "hirevix-sidebar", "crest", "hirevix-executive"
  ].includes(templateId);

  const page1Budget = isTwoColumn ? 960 : 920;

  for (let i = 0; i < experiences.length; i++) {
    const exp = experiences[i];
    let expH = 50 + (exp.achievements?.length || 0) * 26 + (exp.description ? 35 : 0);
    if (runningHeight + expH <= page1Budget && (i < experiences.length - 1 || experiences.length === 1)) {
      runningHeight += expH;
      page1ExpCount++;
    } else {
      break;
    }
  }

  // Ensure at least 1 job is on Page 1 if experience exists
  if (page1ExpCount === 0 && experiences.length > 0) {
    page1ExpCount = 1;
  }

  const page1Experience = experiences.slice(0, page1ExpCount);
  const page2Experience = experiences.slice(page1ExpCount);

  // Projects distribution
  let page1Projects: ProjectItem[] = [];
  let page2Projects: ProjectItem[] = projects;

  if (isTwoColumn && page2Experience.length > 0) {
    // In two-column, keep skills & top project on page 1 if budget allows
    if (projects.length > 0 && runningHeight < 800) {
      page1Projects = projects.slice(0, 1);
      page2Projects = projects.slice(1);
    }
  }

  const emptySkills = {
    technical: [],
    soft: [],
    tools: [],
    languages: [],
    frameworks: [],
  };

  // PAGE 1 DATA MODEL
  const page1Data: ResumeData = {
    ...data,
    personalInfo: {
      ...data.personalInfo,
    },
    summary: data.summary,
    experience: page1Experience,
    projects: page1Projects.length > 0 ? page1Projects : (page2Experience.length === 0 ? projects : []),
    education: page2Experience.length === 0 && page1Experience.length === experiences.length ? data.education : [],
    skills: isTwoColumn ? data.skills : (page2Experience.length === 0 ? data.skills : emptySkills),
    certifications: [],
    achievements: page1Experience.length === experiences.length ? data.achievements : [],
    training: [],
    publications: [],
    awards: [],
    volunteer: [],
    languages: isTwoColumn ? data.languages : [],
    customSections: [],
  };

  // PAGE 2 DATA MODEL (Continuation Page)
  const page2Data: ResumeData = {
    ...data,
    personalInfo: {
      ...data.personalInfo,
    },
    summary: "", // Summary is completed on Page 1
    experience: page2Experience,
    projects: page2Projects,
    education: data.education || [],
    skills: data.skills || emptySkills,
    certifications: data.certifications || [],
    achievements: page1Experience.length < experiences.length ? data.achievements : [],
    training: data.training || [],
    publications: data.publications || [],
    awards: data.awards || [],
    volunteer: data.volunteer || [],
    languages: data.languages || [],
    customSections: data.customSections || [],
  };

  return [page1Data, page2Data];
}
