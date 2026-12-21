"use client";

import React, { useEffect, useMemo, useRef } from "react";
import {
  ResumeData, TemplateFont, TemplateSpacing,
  TEMPLATE_THEMES, TemplateTheme
} from "../types/template-types";
import {
  ensureFontsLoaded,
  normalizeTemplateFont,
  resolveFontCssStack,
} from "../registry/font-library";
import { findResumeTemplateById } from "../registry/template-registry";
import { sanitizeBackgroundForEntitlement } from "../registry/background-library";
import { useTemplateEngineStore } from "../store/useTemplateEngineStore";
import { BackgroundSvgLayer } from "./BackgroundSvgLayer";
import {
  useStudioEntitlement,
  computeEffectiveShowWatermark,
  HIREVIX_STUDIO_WATERMARK_TEXT,
} from "@/src/modules/builder/hooks/useStudioEntitlement";

// ── 15 DEDICATED TEMPLATE RENDERERS ──
import { DoubleColumnTemplate } from "../engine/templates/DoubleColumnTemplate";
import { IvyLeagueTemplate } from "../engine/templates/IvyLeagueTemplate";
import { ElegantTemplate } from "../engine/templates/ElegantTemplate";
import { CrestTemplate } from "../engine/templates/CrestTemplate";
import { SingleColumnTemplate } from "../engine/templates/SingleColumnTemplate";
import { PolishedTemplate } from "../engine/templates/PolishedTemplate";
import { ImprintTemplate } from "../engine/templates/ImprintTemplate";
import { TimelineTemplate } from "../engine/templates/TimelineTemplate";
import { CreativeTemplate } from "../engine/templates/CreativeTemplate";
import { StylishTemplate } from "../engine/templates/StylishTemplate";
import { ModernTemplate } from "../engine/templates/ModernTemplate";
import { ContemporaryTemplate } from "../engine/templates/ContemporaryTemplate";
import { TimelineWithLogosTemplate } from "../engine/templates/TimelineWithLogosTemplate";
import { ClassicTemplate } from "../engine/templates/ClassicTemplate";
import { HighPerformerTemplate } from "../engine/templates/HighPerformerTemplate";

export interface ResumeTemplateRendererProps {
  data: ResumeData;
  templateId?: string;
  themeId?: string;
  font?: TemplateFont;
  spacing?: TemplateSpacing;
  scale?: number;
  isThumbnail?: boolean;
  className?: string;
  pageNumber?: number;
  totalPages?: number;
  ignoreTransientPreview?: boolean;
}

export function getFontFamilyCSS(font?: TemplateFont): string {
  return resolveFontCssStack(font);
}

export function getSpacingConfig(spacing: TemplateSpacing = "normal") {
  switch (spacing) {
    case "compact":
      return {
        containerPadding: "p-5 sm:p-6",
        fontSizeClass: "text-[11px] leading-snug",
      };
    case "relaxed":
      return {
        containerPadding: "p-9 sm:p-11",
        fontSizeClass: "text-[13.5px] leading-relaxed",
      };
    case "normal":
    default:
      return {
        containerPadding: "p-7 sm:p-8",
        fontSizeClass: "text-xs leading-normal",
      };
  }
}

export function ResumeTemplateRenderer({
  data,
  templateId = "double-column",
  themeId = "burgundy",
  font = "Inter",
  spacing = "normal",
  scale = 1,
  isThumbnail = false,
  className = "",
  pageNumber = 1,
  totalPages = 1,
  ignoreTransientPreview = false,
}: ResumeTemplateRendererProps) {
  const {
    margins = "balanced",
    marginLevel = 3,
    fontSize = "standard",
    fontWeight = 400,
    lineHeight = "normal",
    lineHeightLevel,
    letterSpacing = "normal",
    paragraphSpacing = "normal",
    typographyMode = "global",
    elementTypography = {},
    atsSafeMode = false,
    customBackgroundConfig = {},
    columnLayout = "two-col-left",
    columnRatio = "60-40",
    headingCase = "uppercase",
    dividerStyle = "left-bar",
    skillsStyle = "underline",
    languageStyle = "bars",
    headerAlignment = "left",
    backgroundPattern = "plain",
    previewBackgroundPattern,
    leftSections,
    rightSections,
    customColor,
    showWatermark = true,
    signatureUrl,
    signatureType = "none",
    selectedCanvasItem,
    setSelectedCanvasItem,
    customCanvasElements = [],
  } = useTemplateEngineStore();

  const { isPro, watermarkText } = useStudioEntitlement();
  const effectiveShowWatermark =
    !isThumbnail && computeEffectiveShowWatermark(isPro, showWatermark);
  const resolvedWatermarkText = watermarkText || HIREVIX_STUDIO_WATERMARK_TEXT;

  const rootRef = useRef<HTMLDivElement | null>(null);

  const matchedTemplate = useMemo(() => findResumeTemplateById(templateId), [templateId]);

  useEffect(() => {
    if (isThumbnail || !rootRef.current) return;
    const SECTION_TEXT_MAP: [RegExp, string][] = [
      [/summary|profile|about/i, "summary"],
      [/objective/i, "objective"],
      [/experience|employment|work history|career/i, "experience"],
      [/project/i, "projects"],
      [/skill|competenc|stack|technolog/i, "skills"],
      [/education|academic|degree/i, "education"],
      [/certif|license/i, "certifications"],
      [/achiev|award|honor/i, "achievements"],
      [/language/i, "languages"],
      [/train|course/i, "training"],
      [/publicat|research/i, "publications"],
      [/volunteer|communit/i, "volunteer"],
    ];
    const sections = rootRef.current.querySelectorAll("section");
    sections.forEach((sec) => {
      const explicit = sec.getAttribute("data-rearrange-section");
      if (explicit) {
        sec.setAttribute("data-canvas-section", explicit);
        return;
      }
      const h = sec.querySelector("h2, h3");
      const heading = (h?.textContent || "").trim();
      if (!heading) return;
      for (const [regex, key] of SECTION_TEXT_MAP) {
        if (regex.test(heading)) {
          sec.setAttribute("data-canvas-section", key);
          break;
        }
      }
    });
  });
  const preset = matchedTemplate?.renderPreset;

  const effectiveThemeId = isThumbnail || ignoreTransientPreview
    ? themeId || matchedTemplate?.defaultTheme || "burgundy"
    : themeId || matchedTemplate?.defaultTheme || "burgundy";
  const effectiveFont = normalizeTemplateFont(
    isThumbnail && preset ? preset.defaultFont : font
  );
  const effectiveSpacing = isThumbnail && preset ? preset.spacing : spacing;
  const effectiveColumnLayout = isThumbnail && preset ? preset.columnLayout : columnLayout;
  const effectiveColumnRatio = isThumbnail && preset ? preset.columnRatio : columnRatio;
  const effectiveHeadingCase = isThumbnail && preset ? preset.headingCase : headingCase;
  const effectiveDividerStyle = isThumbnail && preset ? preset.dividerStyle : dividerStyle;
  const effectiveSkillsStyle = isThumbnail && preset ? preset.skillsStyle : skillsStyle;
  const effectiveLanguageStyle = isThumbnail && preset ? preset.languageStyle : languageStyle;
  const effectiveHeaderAlignment = isThumbnail && preset ? preset.headerAlignment : headerAlignment;
  const effectiveThumbnailBg =
    isThumbnail && preset?.backgroundPattern ? preset.backgroundPattern : "plain";

  // Theme Resolver with robust fallbacks & customColor override
  const theme: TemplateTheme = useMemo(() => {
    const baseTheme = TEMPLATE_THEMES[effectiveThemeId] || TEMPLATE_THEMES.burgundy;
    if (customColor && !isThumbnail) {
      return {
        ...baseTheme,
        primary: customColor,
        dark: customColor,
      };
    }
    return baseTheme;
  }, [effectiveThemeId, customColor, isThumbnail]);

  const fontFamilyStyle = useMemo(() => getFontFamilyCSS(effectiveFont), [effectiveFont]);
  const spc = useMemo(() => getSpacingConfig(effectiveSpacing), [effectiveSpacing]);

  useEffect(() => {
    const fontsToEnsure: TemplateFont[] = [effectiveFont];
    if (!isThumbnail && typographyMode === "advanced" && elementTypography) {
      Object.values(elementTypography).forEach((cfg) => {
        if (cfg?.fontFamily) fontsToEnsure.push(cfg.fontFamily);
      });
    }
    ensureFontsLoaded(fontsToEnsure);
  }, [effectiveFont, isThumbnail, typographyMode, elementTypography]);

  // Dynamic font sizing multiplier (applied cleanly across px & Tailwind classes via --rf)
  const rfScale = useMemo(() => {
    if (fontSize === "small") return 0.85;
    if (fontSize === "medium") return 0.94;
    if (fontSize === "large") return 1.18;
    return 1.04;
  }, [fontSize]);

  const fontSizeStyle = `${12 * rfScale}px`;

  // Dynamic line height (1..5 precision or enum fallback)
  const lineHeightVal = useMemo(() => {
    if (typeof lineHeightLevel === "number") {
      const map: Record<number, number> = { 1: 1.2, 2: 1.32, 3: 1.44, 4: 1.56, 5: 1.68 };
      return map[lineHeightLevel] || 1.44;
    }
    if (lineHeight === "condensed") return 1.25;
    if (lineHeight === "spacious") return 1.65;
    return 1.45;
  }, [lineHeight, lineHeightLevel]);

  // Numeric margin level padding (1..6)
  const marginPaddingPx = useMemo(() => {
    const map: Record<number, string> = {
      1: "18px",
      2: "22px",
      3: "28px",
      4: "34px",
      5: "40px",
      6: "46px",
    };
    return map[marginLevel] || (margins === "narrow" ? "20px" : margins === "wide" ? "42px" : "30px");
  }, [marginLevel, margins]);

  // Render Component Mapping for all 55+ Templates (15 Base Engines + 40 Preset Templates)
  const renderTemplateComponent = () => {
    const props = {
      data,
      theme,
      font: effectiveFont,
      spacing: effectiveSpacing,
      pageNumber,
      columnLayout: effectiveColumnLayout,
      columnRatio: effectiveColumnRatio,
      headingCase: effectiveHeadingCase,
      dividerStyle: effectiveDividerStyle,
      skillsStyle: effectiveSkillsStyle,
      languageStyle: effectiveLanguageStyle,
      headerAlignment: effectiveHeaderAlignment,
      leftSections,
      rightSections,
    };

    const resolvedKey = preset?.baseRenderer || templateId;

    switch (resolvedKey) {
      // 01. Double Column / Professional / Two-Column
      case "double-column":
      case "hirevix-two-column":
      case "hirevix-professional":
      case "startup-vanguard":
        return <DoubleColumnTemplate {...props} />;

      // 02. Ivy League / Academic
      case "ivy-league":
      case "hirevix-academic":
        return <IvyLeagueTemplate {...props} />;

      // 03. Elegant / Executive
      case "elegant":
      case "hirevix-elegant":
        return <ElegantTemplate {...props} />;

      // 04. Crest / Leadership / Executive
      case "crest":
      case "hirevix-executive":
      case "hirevix-leadership":
      case "executive-gold":
      case "prestige-board":
        return <CrestTemplate {...props} />;

      // 05. Single Column / ATS Pro / One-Column / Graduate
      case "single-column":
      case "hirevix-one-column":
      case "hirevix-ats-pro":
      case "hirevix-graduate":
      case "minimal-ats":
        return <SingleColumnTemplate {...props} />;

      // 06. Polished / Sidebar
      case "polished":
      case "hirevix-sidebar":
      case "nova-grid":
        return <PolishedTemplate {...props} />;

      // 07. Imprint / Compact
      case "imprint":
      case "hirevix-compact":
      case "corporate-ats":
        return <ImprintTemplate {...props} />;

      // 08. Timeline
      case "timeline":
      case "hirevix-timeline":
        return <TimelineTemplate {...props} />;

      // 09. Creative
      case "creative":
      case "hirevix-creative":
      case "creative-portfolio":
        return <CreativeTemplate {...props} />;

      // 10. Stylish
      case "stylish":
      case "hirevix-stylish":
        return <StylishTemplate {...props} />;

      // 11. Modern
      case "modern":
      case "hirevix-modern":
      case "modern-pro":
      case "momentum-accent":
        return <ModernTemplate {...props} />;

      // 12. Contemporary
      case "contemporary":
      case "hirevix-contemporary":
        return <ContemporaryTemplate {...props} />;

      // 13. Timeline with Logos
      case "timeline-logos":
      case "hirevix-logos":
        return <TimelineWithLogosTemplate {...props} />;

      // 14. Classic / Minimal
      case "classic":
      case "hirevix-classic":
      case "hirevix-minimal":
      case "classic-ats":
        return <ClassicTemplate {...props} />;

      // 15. High Performer / Tech
      case "high-performer":
      case "hirevix-tech":
      case "tech-stack":
      case "ai-specialist":
        return <HighPerformerTemplate {...props} />;

      default:
        return <DoubleColumnTemplate {...props} />;
    }
  };

  if (isThumbnail) {
    return (
      <div
        style={{
          width: `${Math.round(794 * scale)}px`,
          height: `${Math.round(1123 * scale)}px`,
        }}
        className={`relative overflow-hidden pointer-events-none select-none bg-white rounded shadow-2xs border border-[#E4E2DE] ${className}`}
      >
        <div
          style={{
            width: "794px",
            minHeight: "1123px",
            padding: "28px",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            fontFamily: fontFamilyStyle,
          }}
          className={`relative overflow-hidden bg-white text-[#171717] ${spc.fontSizeClass}`}
        >
          <BackgroundSvgLayer pattern={effectiveThumbnailBg} primaryColor={theme.primary} />
          <div className="relative z-10">{renderTemplateComponent()}</div>
        </div>
      </div>
    );
  }

  const isContinuationPage = pageNumber > 1;
  const isLastPage = pageNumber === totalPages;

  const rawBackground =
    atsSafeMode
      ? "plain"
      : !ignoreTransientPreview && previewBackgroundPattern
        ? previewBackgroundPattern
        : backgroundPattern;
  const effectiveBackground =
    !isThumbnail && previewBackgroundPattern
      ? sanitizeBackgroundForEntitlement(rawBackground, true) // Transient locked preview allowed strictly on canvas preview
      : atsSafeMode
      ? "plain"
      : sanitizeBackgroundForEntitlement(rawBackground, isPro);

  const letterSpacingCss =
    letterSpacing === "tight" ? "-0.015em" : letterSpacing === "wide" ? "0.025em" : "0em";
  const paragraphGapPx =
    paragraphSpacing === "compact" ? 4 : paragraphSpacing === "relaxed" ? 10 : 6;

  const isAdv = !isThumbnail && typographyMode === "advanced";
  const nameCfg = isAdv ? elementTypography?.nameHeader : undefined;
  const headlineCfg = isAdv ? elementTypography?.headline : undefined;
  const secCfg = isAdv ? elementTypography?.sectionHeading : undefined;
  const bodyCfg = isAdv ? elementTypography?.body : undefined;
  const jobCfg = isAdv ? elementTypography?.jobTitle : undefined;
  const companyCfg = isAdv ? elementTypography?.companyName : undefined;
  const skillsCfg = isAdv ? elementTypography?.skills : undefined;
  const contactCfg = isAdv ? elementTypography?.contact : undefined;
  const datesCfg = isAdv ? elementTypography?.dates : undefined;

  const activeBodyFont = bodyCfg?.fontFamily ? resolveFontCssStack(bodyCfg.fontFamily) : fontFamilyStyle;
  const activeBodyWeight = bodyCfg?.fontWeight ?? fontWeight ?? 400;
  const activeNameFont = nameCfg?.fontFamily ? resolveFontCssStack(nameCfg.fontFamily) : fontFamilyStyle;
  const activeHeadlineFont = headlineCfg?.fontFamily ? resolveFontCssStack(headlineCfg.fontFamily) : fontFamilyStyle;
  const activeSectionFont = secCfg?.fontFamily ? resolveFontCssStack(secCfg.fontFamily) : fontFamilyStyle;
  const activeJobFont = jobCfg?.fontFamily ? resolveFontCssStack(jobCfg.fontFamily) : activeBodyFont;
  const activeCompanyFont = companyCfg?.fontFamily ? resolveFontCssStack(companyCfg.fontFamily) : activeBodyFont;
  const activeSkillsFont = skillsCfg?.fontFamily ? resolveFontCssStack(skillsCfg.fontFamily) : activeBodyFont;
  const activeContactFont = contactCfg?.fontFamily ? resolveFontCssStack(contactCfg.fontFamily) : activeBodyFont;
  const activeDatesFont = datesCfg?.fontFamily ? resolveFontCssStack(datesCfg.fontFamily) : activeBodyFont;

  return (
    <div
      ref={rootRef}
      id={pageNumber === 1 ? "hirevix-resume-print-canvas" : `hirevix-resume-print-canvas-p${pageNumber}`}
      data-col-layout={columnLayout}
      data-header-align={effectiveHeaderAlignment}
      data-resume-paper="true"
      data-has-bg={effectiveBackground !== "plain" ? "true" : "false"}
      data-watermark-visible={effectiveShowWatermark ? "true" : "false"}
      className={`resume-print-page hirevix-paper-preserve bg-white mx-auto transition-all relative overflow-hidden flex flex-col justify-between ${
        isContinuationPage ? "resume-page-continuation" : ""
      } ${className}`}
      style={{
        width: "794px",
        maxWidth: "794px",
        minHeight: "1123px",
        paddingTop: marginPaddingPx,
        paddingLeft: marginPaddingPx,
        paddingRight: marginPaddingPx,
        paddingBottom: effectiveShowWatermark ? "16px" : marginPaddingPx,
        fontFamily: activeBodyFont,
        fontWeight: activeBodyWeight,
        fontSize: fontSizeStyle,
        lineHeight: bodyCfg?.lineHeight || lineHeightVal,
        letterSpacing: letterSpacingCss,
      }}
    >
      {/* Dedicated background artwork strictly inside the A4 sheet */}
      <BackgroundSvgLayer
        pattern={effectiveBackground}
        primaryColor={theme.primary}
        customConfig={isThumbnail ? undefined : customBackgroundConfig}
        atsSafeMode={atsSafeMode}
      />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .resume-print-page {
          --rf: ${rfScale};
          --resume-accent: ${theme.primary};
        }
        .resume-print-page p,
        .resume-print-page li {
          font-family: ${activeBodyFont};
          font-weight: ${activeBodyWeight};
          margin-bottom: ${paragraphGapPx}px;
        }
        .resume-print-page h1 {
          font-family: ${activeNameFont} !important;
          ${nameCfg?.fontWeight ? `font-weight: ${nameCfg.fontWeight} !important;` : ""}
          ${nameCfg?.sizeOffsetPx ? `font-size: calc((26px + ${nameCfg.sizeOffsetPx}px) * ${rfScale}) !important;` : ""}
          ${nameCfg?.color ? `color: ${nameCfg.color} !important;` : ""}
          ${nameCfg?.textTransform ? `text-transform: ${nameCfg.textTransform} !important;` : ""}
        }
        .resume-print-page header p:first-of-type {
          font-family: ${activeHeadlineFont} !important;
          ${headlineCfg?.fontWeight ? `font-weight: ${headlineCfg.fontWeight} !important;` : ""}
          ${headlineCfg?.color ? `color: ${headlineCfg.color} !important;` : ""}
        }
        .resume-print-page h2 {
          font-family: ${activeSectionFont} !important;
          ${secCfg?.fontWeight ? `font-weight: ${secCfg.fontWeight} !important;` : ""}
          ${secCfg?.textTransform ? `text-transform: ${secCfg.textTransform} !important;` : ""}
          ${secCfg?.color ? `color: ${secCfg.color} !important;` : ""}
        }
        .resume-print-page h3 {
          font-family: ${activeJobFont} !important;
          ${jobCfg?.fontWeight ? `font-weight: ${jobCfg.fontWeight} !important;` : ""}
          ${jobCfg?.color ? `color: ${jobCfg.color} !important;` : ""}
        }
        .resume-print-page [data-resume-company="true"],
        .resume-print-page .font-semibold.text-slate-700,
        .resume-print-page .font-medium.text-gray-600 {
          font-family: ${activeCompanyFont};
          ${companyCfg?.fontWeight ? `font-weight: ${companyCfg.fontWeight};` : ""}
        }
        .resume-print-page [data-resume-skills="true"],
        .resume-print-page .skill-pill,
        .resume-print-page .badge-skill {
          font-family: ${activeSkillsFont};
          ${skillsCfg?.fontWeight ? `font-weight: ${skillsCfg.fontWeight};` : ""}
        }
        .resume-print-page header a,
        .resume-print-page header [data-resume-contact="true"] {
          font-family: ${activeContactFont};
          ${contactCfg?.fontWeight ? `font-weight: ${contactCfg.fontWeight};` : ""}
        }
        .resume-print-page .font-mono,
        .resume-print-page time,
        .resume-print-page [data-resume-dates="true"] {
          font-family: ${activeDatesFont};
          ${datesCfg?.fontWeight ? `font-weight: ${datesCfg.fontWeight};` : ""}
        }
        .resume-print-page h2:not(.text-white):not(.text-amber-300) {
          color: ${secCfg?.color || theme.primary} !important;
        }
        ${
          customBackgroundConfig?.dividerColor && !atsSafeMode
            ? `.resume-print-page h2, .resume-print-page hr, .resume-print-page [data-resume-divider="true"] { border-color: ${customBackgroundConfig.dividerColor} !important; }`
            : ""
        }
        ${Object.entries(customBackgroundConfig?.sectionBackgrounds || {})
          .filter(([, bg]) => bg && bg !== "transparent")
          .map(
            ([secKey, bg]) => `
        .resume-print-page [data-canvas-section="${secKey}"] {
          background-color: ${bg} !important;
          border-radius: 6px;
          padding: 6px 8px;
        }`
          )
          .join("\n")}
        @media screen {
          .resume-print-page section[data-canvas-section]:hover {
            outline: 1px dashed rgba(95, 74, 139, 0.35);
            outline-offset: 2px;
            border-radius: 4px;
          }
          ${
            !isThumbnail && selectedCanvasItem?.sectionKey
              ? `.resume-print-page [data-canvas-section="${selectedCanvasItem.sectionKey}"] {
                  outline: 1.5px solid #5F4A8B !important;
                  outline-offset: 3px;
                  border-radius: 4px;
                }`
              : ""
          }
        }
        .resume-print-page[data-has-bg="true"] .bg-white,
        .resume-print-page[data-has-bg="true"] .bg-\\[\\#FAF9F7\\],
        .resume-print-page[data-has-bg="true"] .bg-\\[\\#F8FAFC\\] {
          background-color: rgba(255, 255, 255, 0.72) !important;
        }
        .resume-print-page .text-xs { font-size: calc(11.5px * ${rfScale}) !important; }
        .resume-print-page .text-sm { font-size: calc(13.5px * ${rfScale}) !important; }
        .resume-print-page .text-base { font-size: calc(15px * ${rfScale}) !important; }
        .resume-print-page .text-lg { font-size: calc(17px * ${rfScale}) !important; }
        .resume-print-page .text-xl { font-size: calc(19px * ${rfScale}) !important; }
        .resume-print-page .text-2xl { font-size: calc(23px * ${rfScale}) !important; }
        .resume-print-page .text-3xl { font-size: calc(27px * ${rfScale}) !important; }
        .resume-print-page .text-\\[26px\\] { font-size: calc(26px * ${rfScale}) !important; }
        .resume-print-page .text-\\[12\\.5px\\] { font-size: calc(12.5px * ${rfScale}) !important; }
        .resume-print-page .text-\\[12px\\] { font-size: calc(12px * ${rfScale}) !important; }
        .resume-print-page .text-\\[11\\.5px\\] { font-size: calc(11.5px * ${rfScale}) !important; }
        .resume-print-page .text-\\[11px\\] { font-size: calc(11px * ${rfScale}) !important; }
        .resume-print-page .text-\\[10\\.5px\\] { font-size: calc(10.5px * ${rfScale}) !important; }
        .resume-print-page .text-\\[10px\\] { font-size: calc(10px * ${rfScale}) !important; }
        .resume-print-page .text-\\[9\\.5px\\] { font-size: calc(9.5px * ${rfScale}) !important; }
        .resume-print-page[data-col-layout="single"] .md\\:grid-cols-12 {
          display: grid !important;
          grid-template-columns: 1fr !important;
        }
        .resume-print-page[data-col-layout="single"] .md\\:grid-cols-12 > * {
          grid-column: 1 / -1 !important;
          order: 0 !important;
        }
        .resume-print-page:not([data-col-layout="single"]) .md\\:grid-cols-12 {
          display: grid !important;
          grid-template-columns: repeat(12, minmax(0, 1fr)) !important;
        }
        .resume-print-page:not([data-col-layout="single"]) .md\\:col-span-4 { grid-column: span 4 / span 4 !important; }
        .resume-print-page:not([data-col-layout="single"]) .md\\:col-span-5 { grid-column: span 5 / span 5 !important; }
        .resume-print-page:not([data-col-layout="single"]) .md\\:col-span-7 { grid-column: span 7 / span 7 !important; }
        .resume-print-page:not([data-col-layout="single"]) .md\\:col-span-8 { grid-column: span 8 / span 8 !important; }
        .resume-print-page[data-header-align="center"] header:not(.resume-continuation-header) {
          text-align: center !important;
          flex-direction: column !important;
          align-items: center !important;
        }
        .resume-print-page[data-header-align="center"] header:not(.resume-continuation-header) > div,
        .resume-print-page[data-header-align="center"] header:not(.resume-continuation-header) .flex {
          justify-content: center !important;
          text-align: center !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }
        .resume-print-page[data-header-align="right"] header:not(.resume-continuation-header) {
          text-align: right !important;
          align-items: flex-end !important;
        }
        .resume-print-page[data-header-align="right"] header:not(.resume-continuation-header).flex {
          flex-direction: row-reverse !important;
        }
        .resume-print-page[data-header-align="right"] header:not(.resume-continuation-header) > div,
        .resume-print-page[data-header-align="right"] header:not(.resume-continuation-header) .flex {
          justify-content: flex-end !important;
          text-align: right !important;
        }
        .resume-print-page[data-header-align="left"] header:not(.resume-continuation-header) {
          text-align: left !important;
          align-items: flex-start !important;
        }
        .resume-print-page[data-header-align="left"] header:not(.resume-continuation-header) > div:not(.justify-between),
        .resume-print-page[data-header-align="left"] header:not(.resume-continuation-header) .flex:not(.justify-between) {
          justify-content: flex-start !important;
          text-align: left !important;
        }
        .resume-page-continuation header:not(.resume-continuation-header) {
          display: none !important;
        }
        .resume-continuation-header {
          display: flex !important;
        }
        @media print {
          @page {
            size: A4 portrait;
            margin: 10mm 8mm;
          }
          body {
            background: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .resume-print-page {
            box-shadow: none !important;
            border: none !important;
            width: 100% !important;
            max-width: 100% !important;
            min-height: 297mm !important;
            height: auto !important;
            padding: 0 !important;
            margin: 0 !important;
            page-break-after: always !important;
            break-after: page !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .resume-print-page [data-testid="resume-background-layer"] {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .resume-print-page:last-child {
            page-break-after: avoid !important;
            break-after: avoid !important;
          }
          .resume-print-page h2, .resume-print-page h3 {
            break-after: avoid !important;
            page-break-after: avoid !important;
          }
          .break-inside-avoid, .resume-print-page li {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
        }
      `,
        }}
      />
      <div className="relative z-10" style={{ fontFamily: fontFamilyStyle }}>
        {/* Page Continuation Header (Page 2+) */}
        {isContinuationPage && (
          <header
            data-testid="resume-continuation-header"
            className="resume-continuation-header pb-3 mb-5 border-b-2 flex items-center justify-between"
            style={{ borderColor: theme.primary }}
          >
            <div>
              <h2 className="text-base font-bold tracking-tight uppercase" style={{ color: theme.dark }}>
                {data.personalInfo.fullName || "Candidate"}
              </h2>
              <p className="text-xs font-semibold tracking-wider uppercase mt-0.5" style={{ color: theme.primary }}>
                {data.personalInfo.professionalTitle || "Professional"}{" "}
                <span className="text-[#51607A] font-normal lowercase tracking-normal">
                  (Page {pageNumber} of {totalPages})
                </span>
              </p>
            </div>
            <div className="text-right text-[10.5px] text-[#51607A] space-y-0.5 font-mono">
              <div>{data.personalInfo.email} {data.personalInfo.phone && `• ${data.personalInfo.phone}`}</div>
              {data.personalInfo.location && <div>{data.personalInfo.location}</div>}
            </div>
          </header>
        )}

        {renderTemplateComponent()}

        {/* Free-form Decorative Callout Badges (Automatically omitted in ATS-Safe mode & thumbnails) */}
        {!isThumbnail && !atsSafeMode && pageNumber === 1 && customCanvasElements.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 items-center" data-canvas-free-group="true">
            {customCanvasElements.map((blk) => {
              const isSelected = selectedCanvasItem?.kind === "customBlock" && selectedCanvasItem.id === blk.id;
              return (
                <div
                  key={blk.id}
                  data-canvas-block={blk.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCanvasItem({
                      kind: "customBlock",
                      id: blk.id,
                      label: blk.text || "Callout Badge",
                    });
                  }}
                  style={{
                    backgroundColor: blk.bgColor || "#F4F0FA",
                    color: blk.accentColor || theme.primary,
                    fontSize: `${blk.fontSizePx || 11}px`,
                    borderColor: isSelected ? "#5F4A8B" : `${blk.accentColor || theme.primary}35`,
                  }}
                  className={`px-2.5 py-1 rounded-md border font-semibold cursor-pointer transition-all ${
                    isSelected ? "ring-2 ring-[#5F4A8B]/40 print:ring-0" : ""
                  }`}
                >
                  {blk.text}
                </div>
              );
            })}
          </div>
        )}

        {/* Page 1 Continuation Hint (When multi-page) */}
        {!isLastPage && (
          <div className="mt-6 pt-3 border-t border-dashed border-gray-200 flex items-center justify-between text-[10px] text-gray-400 font-medium select-none print:hidden">
            <span>Page {pageNumber} of {totalPages}</span>
            <span className="text-[#6941F5] font-bold">Continued on Page {pageNumber + 1} &rarr;</span>
          </div>
        )}

        {/* Digital Signature (Rendered on final page) */}
        {isLastPage && signatureType === "typed" && signatureUrl && (
          <div className="mt-8 pt-4 border-t border-gray-100 flex flex-col items-end">
            <span
              className="text-2xl text-gray-800 italic"
              style={{ fontFamily: "'Dancing Script', 'Caveat', cursive, serif" }}
            >
              {signatureUrl}
            </span>
            <span className="text-[9px] uppercase tracking-wider text-gray-400 mt-0.5">
              Verified Candidate Signature
            </span>
          </div>
        )}
      </div>

      {/* Authoritative Bottom Page Footer & Hirevix Studio Watermark */}
      {(effectiveShowWatermark || totalPages > 1) && (
        <footer
          data-testid={effectiveShowWatermark ? "resume-watermark-footer" : "resume-page-number-footer"}
          data-watermark-locked={!isPro ? "true" : "false"}
          className="relative z-10 mt-4 pt-2 border-t border-[#E5E7EB]/85 flex items-center justify-between text-[9.5px] tracking-[0.06em] text-[#64748B] select-none shrink-0"
        >
          <span className="font-medium text-[#64748B]">
            {totalPages > 1 ? `Page ${pageNumber} of ${totalPages}` : ""}
          </span>
          {effectiveShowWatermark && (
            <span
              data-testid="resume-watermark-text"
              className="inline-flex items-center gap-1.5 opacity-50 select-none"
              aria-label={resolvedWatermarkText}
            >
              <img
                src="/images/brand/hirevix-mark-dark.png"
                alt="Hirevix Studio"
                className="w-3.5 h-3.5 object-contain shrink-0"
              />
              <span className="font-bold tracking-[-0.02em] text-[#18181B] text-[10px]">
                hirevix<span className="text-[#174C3C]">.</span>
              </span>
              <span className="px-1 py-[1px] rounded bg-[#18181B] text-white text-[7px] font-bold tracking-[0.14em] uppercase leading-none">
                STUDIO
              </span>
            </span>
          )}
        </footer>
      )}
    </div>
  );
}
