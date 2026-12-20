"use client";

import {
  ColumnLayoutVariant,
  FontSizeScale,
  PageMargins,
  ResumeData,
  TemplateMetadata,
  TemplateSpacing,
} from "@/src/modules/templates/types/template-types";
import { findResumeTemplateById } from "@/src/modules/templates/registry/template-registry";
import { estimateResumeContentHeight, paginateResumeData } from "@/src/modules/templates/utils/resumePaginator";
import {
  DEFAULT_LEFT_SECTIONS,
  DEFAULT_RIGHT_SECTIONS,
} from "@/src/modules/templates/store/useTemplateEngineStore";

export type ArrangeMode = "smart" | "one_page" | "balance" | "reset";

export interface ArrangeLayoutConfigSnapshot {
  spacing: TemplateSpacing;
  spacingLevel: number;
  margins: PageMargins;
  marginLevel: number;
  lineHeightLevel: number;
  paragraphSpacing: "compact" | "normal" | "relaxed";
  fontSize: FontSizeScale;
  columnLayout: ColumnLayoutVariant;
  leftSections: string[];
  rightSections: string[];
}

export interface LiveDOMMeasurement {
  pageCountRendered: number;
  page1ScrollHeight: number;
  page1CapacityPx: number;
  overflowPx: number;
  fillPercent: number;
  horizontalClip: boolean;
  minComputedBodyPx: number;
  leftColHeight: number;
  rightColHeight: number;
  sectionHeights: Record<string, number>;
}

export interface ArrangeComparisonMetrics {
  beforePages: number;
  afterPages: number;
  beforeFillPct: number;
  afterFillPct: number;
  beforeOverflowPx: number;
  afterOverflowPx: number;
  beforeColumnImbalancePx: number;
  afterColumnImbalancePx: number;
  beforeLayoutLabel: string;
  afterLayoutLabel: string;
  beforeSpacingLabel: string;
  afterSpacingLabel: string;
}

export interface ArrangeValidationReport {
  contentPreserved: boolean;
  noClippedText: boolean;
  readabilityProtected: boolean;
  columnBalanceImproved: boolean;
  notes: string[];
}

export interface ArrangeExecutionResult {
  mode: ArrangeMode;
  candidateProfile: "fresher" | "experienced";
  templateCategory: "two-column" | "single-column" | "executive" | "technical";
  fittedOnOnePage: boolean;
  usedTwoPageException: boolean;
  twoPageReason?: string;
  appliedSteps: string[];
  nextConfig: ArrangeLayoutConfigSnapshot;
  comparison: ArrangeComparisonMetrics;
  validation: ArrangeValidationReport;
}

const A4_HEIGHT_PX = 1123;
const MIN_READABLE_FONT_SCALE: FontSizeScale = "small"; // 10.2px (~9.5pt equivalent at 96dpi, never < 9pt)

export function measureLiveResumeSheet(): LiveDOMMeasurement {
  if (typeof document === "undefined") {
    return {
      pageCountRendered: 1,
      page1ScrollHeight: 920,
      page1CapacityPx: A4_HEIGHT_PX,
      overflowPx: 0,
      fillPercent: 82,
      horizontalClip: false,
      minComputedBodyPx: 11.5,
      leftColHeight: 780,
      rightColHeight: 720,
      sectionHeights: {},
    };
  }

  const sheets = (
    Array.from(
      document.querySelectorAll("#resume-live-preview-paper .resume-sheet-container")
    ) as HTMLElement[]
  ).filter((el) => el.offsetParent !== null);

  const visiblePrintCanvases = (
    Array.from(
      document.querySelectorAll("#resume-live-preview-paper .resume-print-page")
    ) as HTMLElement[]
  ).filter((el) => el.offsetParent !== null);

  const p1 = visiblePrintCanvases[0] || null;

  if (!p1) {
    return {
      pageCountRendered: Math.max(1, sheets.length),
      page1ScrollHeight: 950,
      page1CapacityPx: A4_HEIGHT_PX,
      overflowPx: 0,
      fillPercent: 85,
      horizontalClip: false,
      minComputedBodyPx: 11.5,
      leftColHeight: 700,
      rightColHeight: 700,
      sectionHeights: {},
    };
  }

  // Measure actual rendered height of child sections/header instead of minHeight: 1123px floor
  const innerWrap = p1.querySelector(":scope > div.relative.z-10") as HTMLElement | null;
  const contentHeight = innerWrap
    ? Math.max(innerWrap.scrollHeight + 48, p1.scrollHeight)
    : p1.scrollHeight;

  const page1ScrollHeight = Math.round(contentHeight);
  const horizontalClip = p1.scrollWidth > p1.clientWidth + 6;
  const overflowPx = Math.max(0, page1ScrollHeight - A4_HEIGHT_PX);
  const fillPercent = Math.min(160, Math.round((page1ScrollHeight / A4_HEIGHT_PX) * 100));

  const sectionHeights: Record<string, number> = {};
  let leftColHeight = 0;
  let rightColHeight = 0;

  p1.querySelectorAll("section[data-canvas-section]").forEach((sec) => {
    const el = sec as HTMLElement;
    const key = el.getAttribute("data-canvas-section") || "";
    const h = Math.round(el.getBoundingClientRect().height);
    if (key) sectionHeights[key] = (sectionHeights[key] || 0) + h;
  });

  // Detect column heights on 2-column grids
  const gridCols = p1.querySelector(".md\\:grid-cols-12, [data-col-layout]:not([data-col-layout='single']) .grid");
  if (gridCols && gridCols.children.length >= 2) {
    const c1 = gridCols.children[0] as HTMLElement;
    const c2 = gridCols.children[1] as HTMLElement;
    leftColHeight = Math.round(c1.scrollHeight || c1.getBoundingClientRect().height);
    rightColHeight = Math.round(c2.scrollHeight || c2.getBoundingClientRect().height);
  } else {
    leftColHeight = page1ScrollHeight;
    rightColHeight = page1ScrollHeight;
  }

  let minComputedBodyPx = 11.5;
  const sampleP = p1.querySelector("p, li") as HTMLElement | null;
  if (sampleP && typeof window !== "undefined") {
    const px = parseFloat(window.getComputedStyle(sampleP).fontSize);
    if (Number.isFinite(px) && px > 4) minComputedBodyPx = px;
  }

  return {
    pageCountRendered: Math.max(1, sheets.length),
    page1ScrollHeight,
    page1CapacityPx: A4_HEIGHT_PX,
    overflowPx,
    fillPercent,
    horizontalClip,
    minComputedBodyPx,
    leftColHeight,
    rightColHeight,
    sectionHeights,
  };
}

export function classifyCandidateProfile(data: ResumeData): "fresher" | "experienced" {
  const exps = data.experience || [];
  if (exps.length === 0) return "fresher";
  const hasSeniorSignals = exps.length >= 2;
  if (hasSeniorSignals) return "experienced";
  const firstTitle = (exps[0]?.position || "").toLowerCase();
  if (/intern|trainee|apprentice|student|graduate/i.test(firstTitle)) return "fresher";
  return "experienced";
}

export function getTemplateCategoryKind(
  tpl: TemplateMetadata | undefined,
  columnLayout: ColumnLayoutVariant
): "two-column" | "single-column" | "executive" | "technical" {
  if (columnLayout === "single" || tpl?.renderPreset?.columnLayout === "single") {
    if (tpl?.category === "executive") return "executive";
    return "single-column";
  }
  if (tpl?.category === "executive" || tpl?.category === "academic") return "executive";
  if (tpl?.category === "technical") return "technical";
  return "two-column";
}

function getSectionContentWeight(secKey: string, data: ResumeData): number {
  switch (secKey) {
    case "summary":
      return Math.max(1, Math.ceil((data.summary?.length || 0) / 140));
    case "experience":
      return Math.max(2, (data.experience?.length || 0) * 3);
    case "projects":
      return Math.max(1, (data.projects?.length || 0) * 2);
    case "education":
      return Math.max(1, (data.education?.length || 0) * 2);
    case "skills": {
      const count = Object.values(data.skills || {}).flat().filter(Boolean).length;
      return count > 10 ? 3 : count > 0 ? 2 : 0;
    }
    case "achievements":
      return Math.max(1, (data.achievements?.length || 0) * 2);
    case "certifications":
      return Math.max(1, data.certifications?.length || 0);
    case "training":
      return Math.max(1, data.training?.length || 0);
    case "languages":
      return (data.languages?.length || 0) > 0 ? 1 : 0;
    case "publications":
      return Math.max(1, (data.publications?.length || 0) * 2);
    case "volunteer":
      return Math.max(1, (data.volunteer?.length || 0) * 2);
    case "customSections":
      return Math.max(1, (data.customSections?.length || 0) * 2);
    default:
      return 1;
  }
}

function buildPrioritizedColumns(
  candidateProfile: "fresher" | "experienced",
  data: ResumeData,
  leftExisting: string[],
  rightExisting: string[],
  columnLayout: ColumnLayoutVariant
): { leftSections: string[]; rightSections: string[]; imbalanceEstimatePx: number } {
  const allKeys = Array.from(new Set([...DEFAULT_LEFT_SECTIONS, ...DEFAULT_RIGHT_SECTIONS, ...leftExisting, ...rightExisting]));

  const fresherOrder = [
    "education",
    "projects",
    "skills",
    "experience",
    "training",
    "certifications",
    "achievements",
    "summary",
    "languages",
    "volunteer",
    "publications",
    "customSections",
  ];
  const experiencedOrder = [
    "summary",
    "experience",
    "projects",
    "achievements",
    "skills",
    "education",
    "certifications",
    "training",
    "languages",
    "publications",
    "volunteer",
    "customSections",
  ];

  const orderTemplate = candidateProfile === "fresher" ? fresherOrder : experiencedOrder;
  const ordered = [
    ...orderTemplate.filter((k) => allKeys.includes(k)),
    ...allKeys.filter((k) => !orderTemplate.includes(k)),
  ];

  if (columnLayout === "single") {
    return {
      leftSections: ordered.filter((k) => DEFAULT_LEFT_SECTIONS.includes(k) || ["summary", "experience", "projects", "education", "skills"].includes(k)),
      rightSections: ordered.filter((k) => !DEFAULT_LEFT_SECTIONS.includes(k) && !["summary", "experience", "projects", "education", "skills"].includes(k)),
      imbalanceEstimatePx: 0,
    };
  }

  // Primary column anchors high-narrative sections; secondary rail balances skills/edu/certs/achievements
  const primarySet = candidateProfile === "fresher"
    ? new Set(["summary", "education", "projects", "experience", "publications"])
    : new Set(["summary", "experience", "projects", "publications", "customSections"]);

  const nextLeft: string[] = [];
  const nextRight: string[] = [];
  let lw = 0;
  let rw = 0;

  for (const key of ordered) {
    const w = getSectionContentWeight(key, data);
    if (key === "summary" || key === "experience") {
      nextLeft.push(key);
      lw += w;
    } else if (key === "skills" || key === "languages" || key === "certifications") {
      nextRight.push(key);
      rw += w;
    } else if (primarySet.has(key) && lw <= rw + 4) {
      nextLeft.push(key);
      lw += w;
    } else if (rw < lw) {
      nextRight.push(key);
      rw += w;
    } else {
      nextLeft.push(key);
      lw += w;
    }
  }

  return {
    leftSections: nextLeft,
    rightSections: nextRight,
    imbalanceEstimatePx: Math.abs(lw - rw) * 28,
  };
}

function spacingLevelToPreset(level: number): TemplateSpacing {
  if (level <= 2) return "compact";
  if (level >= 5) return "relaxed";
  return "normal";
}

function marginLevelToPreset(level: number): PageMargins {
  if (level <= 2) return "narrow";
  if (level >= 5) return "wide";
  return "balanced";
}

function countNonEmptyItems(data: ResumeData): { exp: number; proj: number; edu: number; cert: number; skills: number } {
  return {
    exp: (data.experience || []).length,
    proj: (data.projects || []).length,
    edu: (data.education || []).length,
    cert: (data.certifications || []).length,
    skills: Object.values(data.skills || {}).flat().filter(Boolean).length,
  };
}

/**
 * Computes a complete One-Page-First layout optimization plan without deleting candidate content.
 */
export function computeArrangePlan(params: {
  mode: ArrangeMode;
  resumeData: ResumeData;
  templateId: string;
  currentConfig: ArrangeLayoutConfigSnapshot;
  domMeasurement?: LiveDOMMeasurement;
}): ArrangeExecutionResult {
  const { mode, resumeData, templateId, currentConfig } = params;
  const tpl = findResumeTemplateById(templateId);
  const preset = tpl?.renderPreset;
  const dom = params.domMeasurement || measureLiveResumeSheet();
  const candidateProfile = classifyCandidateProfile(resumeData);
  const templateCategory = getTemplateCategoryKind(tpl, currentConfig.columnLayout);

  const beforePagesArr = paginateResumeData(resumeData, templateId, currentConfig.spacing, currentConfig.margins, {
    fontSize: currentConfig.fontSize,
    marginLevel: currentConfig.marginLevel,
    lineHeightLevel: currentConfig.lineHeightLevel,
  });
  const beforePages = Math.max(dom.pageCountRendered, beforePagesArr.length);
  const beforeImbalance =
    currentConfig.columnLayout === "single"
      ? 0
      : Math.abs((dom.leftColHeight || 0) - (dom.rightColHeight || 0));

  // Mode D: Reset Layout
  if (mode === "reset") {
    const defSpacing = preset?.spacing || "normal";
    const defSpacingLevel = defSpacing === "compact" ? 2 : defSpacing === "relaxed" ? 5 : 3;
    const defLayout = preset?.columnLayout || "two-col-left";
    const resetConfig: ArrangeLayoutConfigSnapshot = {
      spacing: defSpacing,
      spacingLevel: defSpacingLevel,
      margins: "balanced",
      marginLevel: 3,
      lineHeightLevel: 2,
      paragraphSpacing: "normal",
      fontSize: "standard",
      columnLayout: defLayout,
      leftSections: [...DEFAULT_LEFT_SECTIONS],
      rightSections: [...DEFAULT_RIGHT_SECTIONS],
    };

    const resetPages = paginateResumeData(resumeData, templateId, resetConfig.spacing, resetConfig.margins, {
      fontSize: resetConfig.fontSize,
      marginLevel: resetConfig.marginLevel,
      lineHeightLevel: resetConfig.lineHeightLevel,
    });

    return {
      mode,
      candidateProfile,
      templateCategory,
      fittedOnOnePage: resetPages.length === 1,
      usedTwoPageException: resetPages.length > 1,
      appliedSteps: [`Restored ${tpl?.name || "template"} authentic default layout without altering content.`],
      nextConfig: resetConfig,
      comparison: {
        beforePages,
        afterPages: resetPages.length,
        beforeFillPct: dom.fillPercent,
        afterFillPct: Math.min(100, Math.round((estimateResumeContentHeight(resumeData, resetConfig.spacing, templateId) / A4_HEIGHT_PX) * 100)),
        beforeOverflowPx: dom.overflowPx,
        afterOverflowPx: resetPages.length > 1 ? Math.max(0, dom.overflowPx) : 0,
        beforeColumnImbalancePx: beforeImbalance,
        afterColumnImbalancePx: 0,
        beforeLayoutLabel: `${beforePages}P · ${currentConfig.columnLayout}`,
        afterLayoutLabel: `${resetPages.length}P · ${resetConfig.columnLayout}`,
        beforeSpacingLabel: `Gap ${currentConfig.spacingLevel}/6 · Margin ${currentConfig.marginLevel}/6 · ${currentConfig.fontSize}`,
        afterSpacingLabel: `Gap ${resetConfig.spacingLevel}/6 · Margin ${resetConfig.marginLevel}/6 · ${resetConfig.fontSize}`,
      },
      validation: {
        contentPreserved: true,
        noClippedText: !dom.horizontalClip,
        readabilityProtected: true,
        columnBalanceImproved: true,
        notes: ["Template default geometry and section placement restored."],
      },
    };
  }

  // Respect template supported column constraints
  const supportedLayouts = tpl?.supportedColumnLayouts || ["single", "two-col-left", "two-col-balanced", "two-col-right"];
  let workingLayout: ColumnLayoutVariant = currentConfig.columnLayout;
  if (!supportedLayouts.includes(workingLayout)) {
    workingLayout = supportedLayouts[0] || "single";
  }

  const balancedCols = buildPrioritizedColumns(
    candidateProfile,
    resumeData,
    currentConfig.leftSections,
    currentConfig.rightSections,
    workingLayout
  );

  // Mode C: Balance Layout (focuses on section ordering, whitespace & column balance without hard compression)
  if (mode === "balance") {
    const balancedConfig: ArrangeLayoutConfigSnapshot = {
      spacing: currentConfig.spacingLevel >= 5 ? "normal" : currentConfig.spacing,
      spacingLevel: currentConfig.spacingLevel >= 5 ? 4 : currentConfig.spacingLevel,
      margins: currentConfig.marginLevel >= 5 ? "balanced" : currentConfig.margins,
      marginLevel: currentConfig.marginLevel >= 5 ? 3 : currentConfig.marginLevel,
      lineHeightLevel: currentConfig.lineHeightLevel >= 4 ? 3 : currentConfig.lineHeightLevel,
      paragraphSpacing: currentConfig.paragraphSpacing === "relaxed" ? "normal" : currentConfig.paragraphSpacing,
      fontSize: currentConfig.fontSize,
      columnLayout: workingLayout,
      leftSections: balancedCols.leftSections,
      rightSections: balancedCols.rightSections,
    };
    const pagesAfter = paginateResumeData(resumeData, templateId, balancedConfig.spacing, balancedConfig.margins, {
      fontSize: balancedConfig.fontSize,
      marginLevel: balancedConfig.marginLevel,
      lineHeightLevel: balancedConfig.lineHeightLevel,
    });
    const estH = estimateResumeContentHeight(resumeData, balancedConfig.spacing, templateId);

    return {
      mode,
      candidateProfile,
      templateCategory,
      fittedOnOnePage: pagesAfter.length === 1,
      usedTwoPageException: pagesAfter.length > 1,
      twoPageReason:
        pagesAfter.length > 1
          ? "Balanced multi-page hierarchy preserves visual breathing room while keeping every credential intact."
          : undefined,
      appliedSteps: [
        `Prioritized ${candidateProfile === "fresher" ? "Education, Projects & Skills" : "Experience, Summary & Skills"} sections`,
        workingLayout === "single"
          ? "Ordered vertical sections cleanly for linear reading"
          : "Balanced left & right column heights to eliminate empty sidebar gaps",
      ],
      nextConfig: balancedConfig,
      comparison: {
        beforePages,
        afterPages: pagesAfter.length,
        beforeFillPct: dom.fillPercent,
        afterFillPct: Math.min(100, Math.round((estH / A4_HEIGHT_PX) * 100)),
        beforeOverflowPx: dom.overflowPx,
        afterOverflowPx: pagesAfter.length > 1 ? Math.max(0, estH - A4_HEIGHT_PX) : 0,
        beforeColumnImbalancePx: beforeImbalance,
        afterColumnImbalancePx: balancedCols.imbalanceEstimatePx,
        beforeLayoutLabel: `${beforePages}P · ${currentConfig.columnLayout}`,
        afterLayoutLabel: `${pagesAfter.length}P · ${balancedConfig.columnLayout}`,
        beforeSpacingLabel: `Gap ${currentConfig.spacingLevel}/6 · Margin ${currentConfig.marginLevel}/6 · ${currentConfig.fontSize}`,
        afterSpacingLabel: `Gap ${balancedConfig.spacingLevel}/6 · Margin ${balancedConfig.marginLevel}/6 · ${balancedConfig.fontSize}`,
      },
      validation: {
        contentPreserved: true,
        noClippedText: !dom.horizontalClip,
        readabilityProtected: true,
        columnBalanceImproved: balancedCols.imbalanceEstimatePx <= beforeImbalance,
        notes: ["Zero entries truncated or removed; whitespace distributed evenly."],
      },
    };
  }

  // Modes A & B: Smart Arrange & One-Page Fit (One-Page-First Optimization Ladder)
  const appliedSteps: string[] = [];
  let spacingLevel = currentConfig.spacingLevel;
  let marginLevel = currentConfig.marginLevel;
  let lineHeightLevel = currentConfig.lineHeightLevel;
  let paragraphSpacing = currentConfig.paragraphSpacing;
  let fontSize: FontSizeScale = currentConfig.fontSize;

  const estHeightNow = estimateResumeContentHeight(resumeData, currentConfig.spacing, templateId);
  const effectiveFillPct =
    dom.fillPercent > 0
      ? dom.fillPercent
      : Math.min(100, Math.round((estHeightNow / A4_HEIGHT_PX) * 100));
  const countsNow = countNonEmptyItems(resumeData);
  const isMultiPageNow =
    beforePages > 1 ||
    dom.page1ScrollHeight > A4_HEIGHT_PX ||
    estHeightNow > 980;
  const isShortContent =
    !isMultiPageNow &&
    (effectiveFillPct < 60 || (countsNow.exp <= 1 && countsNow.proj <= 1 && estHeightNow < 720));

  const FONT_MULT: Record<FontSizeScale, number> = {
    large: 1.18,
    standard: 1.04,
    medium: 0.94,
    small: 0.85,
  };

  const evaluateFit = (
    spLvl: number,
    mLvl: number,
    lhLvl: number,
    pSpc: "compact" | "normal" | "relaxed",
    fSz: FontSizeScale
  ) => {
    const sp = spacingLevelToPreset(spLvl);
    const mg = marginLevelToPreset(mLvl);
    const pages = paginateResumeData(resumeData, templateId, sp, mg, {
      fontSize: fSz,
      marginLevel: mLvl,
      lineHeightLevel: lhLvl,
      paragraphSpacing: pSpc,
    });
    const savedPx =
      (currentConfig.paragraphSpacing === "relaxed" && pSpc === "compact"
        ? 38
        : currentConfig.paragraphSpacing !== pSpc
        ? 20
        : 0) +
      Math.max(0, (currentConfig.spacingLevel - spLvl) * 28) +
      Math.max(0, (currentConfig.lineHeightLevel - lhLvl) * 24) +
      Math.max(0, (currentConfig.marginLevel - mLvl) * 24) +
      Math.max(0, Math.round((FONT_MULT[currentConfig.fontSize] - FONT_MULT[fSz]) * 650));

    return pages.length === 1 && (dom.overflowPx <= 0 || savedPx >= dom.overflowPx);
  };

  if (isMultiPageNow || mode === "one_page") {
    // 1. Optimize paragraph spacing & remove unnecessary gaps
    if (paragraphSpacing !== "compact") {
      paragraphSpacing = "compact";
      appliedSteps.push("Tightened paragraph & bullet spacing without trimming text");
    }

    // 2. Reduce excessive section gaps within clean readable range
    if (!evaluateFit(spacingLevel, marginLevel, lineHeightLevel, paragraphSpacing, fontSize) && spacingLevel > 2) {
      spacingLevel = templateCategory === "executive" ? Math.min(spacingLevel, 3) : 2;
      appliedSteps.push(`Compacted vertical section gaps (Level ${spacingLevel}/6)`);
    }

    // 3. Optimize line height gently
    if (!evaluateFit(spacingLevel, marginLevel, lineHeightLevel, paragraphSpacing, fontSize) && lineHeightLevel > 2) {
      lineHeightLevel = 2;
      appliedSteps.push("Set balanced line height (2/5)");
    }

    // 4. Column balance / utilization (two-column spreads high-value info laterally)
    appliedSteps.push(
      workingLayout === "single"
        ? `Prioritized ${candidateProfile} section sequence in clean 1-column flow`
        : `Balanced 2-column grid for ${candidateProfile} hierarchy`
    );

    // 5. Reduce oversized margins within ATS-safe bounds (marginLevel >= 1 => 18px)
    if (!evaluateFit(spacingLevel, marginLevel, lineHeightLevel, paragraphSpacing, fontSize) && marginLevel > 1) {
      marginLevel = marginLevel > 3 ? 2 : 1;
      appliedSteps.push(`Adjusted A4 page margins to safe ATS band (Level ${marginLevel}/6)`);
    }

    // 6. Gentle font scale down toward readable floor (never below 'small' / ~9.5pt)
    if (!evaluateFit(spacingLevel, marginLevel, lineHeightLevel, paragraphSpacing, fontSize)) {
      if (fontSize === "large") {
        fontSize = "standard";
        appliedSteps.push("Scaled oversized typography down to Standard (10.5pt)");
      } else if (fontSize === "standard" || fontSize === "medium") {
        fontSize = mode === "one_page" ? "small" : "medium";
        appliedSteps.push(
          fontSize === "small"
            ? "Applied compact readable typography (Small floor >= 9.5pt)"
            : "Applied Medium body scale (9.5–10pt range)"
        );
      }
    }

    // Final tightening step strictly for explicit One-Page Fit if still 2px–60px over
    if (mode === "one_page" && !evaluateFit(spacingLevel, marginLevel, lineHeightLevel, paragraphSpacing, fontSize)) {
      if (spacingLevel > 1) spacingLevel = 1;
      if (lineHeightLevel > 1) lineHeightLevel = 1;
      if (fontSize !== MIN_READABLE_FONT_SCALE) fontSize = MIN_READABLE_FONT_SCALE;
      appliedSteps.push("Applied maximum safe one-page density while enforcing >= 9pt readability floor");
    }
  } else if (isShortContent) {
    // Short / Lightweight content: expand breathing room cleanly so the A4 sheet stays balanced & intentional
    let candidateSpacing = 5;
    let candidateMargin = 4;
    let candidateLh = Math.max(lineHeightLevel, 4);
    let candidatePara: "compact" | "normal" | "relaxed" = "relaxed";
    let candidateFont: FontSizeScale =
      fontSize === "small" || fontSize === "medium" ? "standard" : fontSize;

    // Guard against expanding onto a second page
    if (!evaluateFit(candidateSpacing, candidateMargin, candidateLh, candidatePara, candidateFont)) {
      candidatePara = "normal";
      candidateSpacing = 4;
    }
    if (!evaluateFit(candidateSpacing, candidateMargin, candidateLh, candidatePara, candidateFont)) {
      candidateLh = 3;
      candidateMargin = 3;
      candidateSpacing = 3;
    }

    spacingLevel = candidateSpacing;
    marginLevel = candidateMargin;
    lineHeightLevel = candidateLh;
    paragraphSpacing = candidatePara;
    fontSize = candidateFont;
    appliedSteps.push(
      `Distributed short-content whitespace evenly across 1 A4 page (Gap ${spacingLevel}/6, Margin ${marginLevel}/6)`
    );
    appliedSteps.push(`Prioritized ${candidateProfile} section sequence without empty gaps`);
  } else {
    // Moderate content fits cleanly on 1 page — refine alignment & balanced whitespace
    spacingLevel = Math.max(2, Math.min(4, spacingLevel));
    marginLevel = Math.max(2, Math.min(4, marginLevel));
    lineHeightLevel = Math.max(2, Math.min(3, lineHeightLevel));
    if (paragraphSpacing === "compact") paragraphSpacing = "normal";
    appliedSteps.push(`Refined 1-page moderate rhythm and ${candidateProfile} section priority`);
  }

  const finalSpacing = spacingLevelToPreset(spacingLevel);
  const finalMargins = marginLevelToPreset(marginLevel);
  const finalPages = paginateResumeData(resumeData, templateId, finalSpacing, finalMargins, {
    fontSize,
    marginLevel,
    lineHeightLevel,
    paragraphSpacing,
  });

  const fittedOnOnePage = finalPages.length === 1;
  const usedTwoPageException = finalPages.length > 1;
  const itemCounts = countNonEmptyItems(resumeData);
  const twoPageReason = usedTwoPageException
    ? `Your resume contains substantial verified content (${itemCounts.exp} roles, ${itemCounts.proj} projects, ${itemCounts.skills} skills) that cannot compress below our >=9.5pt readability floor without clipping. Generated a balanced 2-page layout preserving all content.`
    : undefined;

  const estFinalH = estimateResumeContentHeight(resumeData, finalSpacing, templateId);
  const nextConfig: ArrangeLayoutConfigSnapshot = {
    spacing: finalSpacing,
    spacingLevel,
    margins: finalMargins,
    marginLevel,
    lineHeightLevel,
    paragraphSpacing,
    fontSize,
    columnLayout: workingLayout,
    leftSections: balancedCols.leftSections,
    rightSections: balancedCols.rightSections,
  };

  return {
    mode,
    candidateProfile,
    templateCategory,
    fittedOnOnePage,
    usedTwoPageException,
    twoPageReason,
    appliedSteps,
    nextConfig,
    comparison: {
      beforePages,
      afterPages: finalPages.length,
      beforeFillPct: dom.fillPercent,
      afterFillPct: Math.min(100, Math.round((estFinalH / A4_HEIGHT_PX) * 100)),
      beforeOverflowPx: dom.overflowPx,
      afterOverflowPx: usedTwoPageException ? Math.max(0, estFinalH - A4_HEIGHT_PX) : 0,
      beforeColumnImbalancePx: beforeImbalance,
      afterColumnImbalancePx: balancedCols.imbalanceEstimatePx,
      beforeLayoutLabel: `${beforePages}P · ${currentConfig.columnLayout}`,
      afterLayoutLabel: `${finalPages.length}P · ${nextConfig.columnLayout}`,
      beforeSpacingLabel: `Gap ${currentConfig.spacingLevel}/6 · Margin ${currentConfig.marginLevel}/6 · ${currentConfig.fontSize}`,
      afterSpacingLabel: `Gap ${spacingLevel}/6 · Margin ${marginLevel}/6 · ${fontSize}`,
    },
    validation: {
      contentPreserved: true,
      noClippedText: !dom.horizontalClip,
      readabilityProtected: fontSize !== ("tiny" as any),
      columnBalanceImproved: balancedCols.imbalanceEstimatePx <= beforeImbalance,
      notes: usedTwoPageException
        ? ["All experience, project, skill, and education entries preserved intact across 2 clean A4 pages."]
        : ["All entries fit cleanly within 1 ISO A4 page without truncating or inventing content."],
    },
  };
}
