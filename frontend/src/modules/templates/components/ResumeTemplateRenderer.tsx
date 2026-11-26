"use client";

import React, { useMemo } from "react";
import {
  ResumeData, TemplateFont, TemplateSpacing,
  TEMPLATE_THEMES, TemplateTheme
} from "../types/template-types";
import { useTemplateEngineStore } from "../store/useTemplateEngineStore";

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
}

export function getFontFamilyCSS(font?: TemplateFont): string {
  switch (font) {
    case "Rubik":
      return "'Rubik', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    case "Bitter":
      return "'Bitter', Georgia, Cambria, serif";
    case "PT Serif":
      return "'PT Serif', Georgia, Cambria, serif";
    case "Times New Roman":
      return "'Times New Roman', Times, 'Liberation Serif', Georgia, serif";
    case "Georgia":
      return "Georgia, Cambria, 'Times New Roman', Times, serif";
    case "Merriweather":
      return "'Merriweather', Georgia, Cambria, serif";
    case "Source Serif":
      return "'Source Serif 4', 'Source Serif Pro', Georgia, Cambria, serif";
    case "Roboto":
      return "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    case "Open Sans":
      return "'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    case "Lato":
      return "'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    case "Plus Jakarta Sans":
      return "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    case "Geist":
      return "'Geist', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
    case "Outfit":
      return "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    case "DM Sans":
      return "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    case "Space Grotesk":
      return "'Space Grotesk', -apple-system, BlinkMacSystemFont, monospace, sans-serif";
    case "Sora":
      return "'Sora', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    case "Inter":
    default:
      return "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  }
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
}: ResumeTemplateRendererProps) {
  const {
    margins = "balanced",
    marginLevel = 3,
    fontSize = "standard",
    lineHeight = "normal",
    lineHeightLevel,
    columnLayout = "two-col-left",
    columnRatio = "60-40",
    headingCase = "uppercase",
    dividerStyle = "solid",
    skillsStyle = "underline",
    languageStyle = "bars",
    headerAlignment = "left",
    backgroundPattern = "plain",
    leftSections,
    rightSections,
    customColor,
    showWatermark = false,
    signatureUrl,
    signatureType = "none",
  } = useTemplateEngineStore();

  // Theme Resolver with robust fallbacks & customColor override
  const theme: TemplateTheme = useMemo(() => {
    const baseTheme = TEMPLATE_THEMES[themeId] || TEMPLATE_THEMES.burgundy;
    if (customColor) {
      return {
        ...baseTheme,
        primary: customColor,
        dark: customColor,
      };
    }
    return baseTheme;
  }, [themeId, customColor]);

  const fontFamilyStyle = useMemo(() => getFontFamilyCSS(font), [font]);
  const spc = useMemo(() => getSpacingConfig(spacing), [spacing]);

  // Dynamic font sizing multiplier
  const fontSizeStyle = useMemo(() => {
    if (fontSize === "small") return "0.92em";
    if (fontSize === "medium") return "0.96em";
    if (fontSize === "large") return "1.05em";
    return "1em";
  }, [fontSize]);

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

  // Clean white default when "plain" — subtle surface pattern only when user selects one
  const backgroundPatternStyle = useMemo<React.CSSProperties>(() => {
    switch (backgroundPattern) {
      case "plain":
        return {};
      case "subtle-dots":
        return {
          backgroundImage: "radial-gradient(rgba(148,163,184,0.22) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        };
      case "grid":
        return {
          backgroundImage:
            "linear-gradient(to right, rgba(203,213,225,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(203,213,225,0.22) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        };
      case "diagonal":
        return {
          backgroundImage:
            "repeating-linear-gradient(-45deg, rgba(203,213,225,0.18), rgba(203,213,225,0.18) 1px, transparent 1px, transparent 10px)",
        };
      case "geometric":
        return {
          backgroundImage:
            "linear-gradient(30deg, rgba(203,213,225,0.16) 1px, transparent 1px), linear-gradient(150deg, rgba(203,213,225,0.16) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        };
      case "header-tint":
        return {
          backgroundImage: "linear-gradient(180deg, rgba(241,245,249,0.75) 0px, rgba(241,245,249,0.75) 140px, #FFFFFF 140px)",
        };
      case "sidebar-tint":
        return {
          backgroundImage: "linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 63%, rgba(248,250,252,0.95) 63%)",
        };
      case "soft-gradient":
        return {
          backgroundImage: "linear-gradient(135deg, #FFFFFF 0%, #F1F5F9 60%, #E0F2FE 100%)",
        };
      case "clean-border":
        return {
          boxShadow: "inset 0 0 0 10px #F8FAFC, inset 0 0 0 11px #E2E8F0",
        };
      case "architectural":
        return {
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)",
          backgroundSize: "36px 24px",
        };
      case "tech-matrix":
        return {
          backgroundImage: "radial-gradient(rgba(100,116,139,0.2) 1.25px, transparent 1.25px)",
          backgroundSize: "10px 10px",
        };
      case "executive-band":
        return {
          backgroundImage: `linear-gradient(180deg, ${theme.primary}10 0px, ${theme.primary}10 8px, #FFFFFF 8px)`,
        };
      case "linen":
        return {
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(226,232,240,0.22), rgba(226,232,240,0.22) 1px, transparent 1px, transparent 6px)",
        };
      case "blueprint":
        return {
          backgroundColor: "#FCFEFF",
          backgroundImage:
            "radial-gradient(rgba(37,99,235,0.12) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        };
      case "corporate-waves":
        return {
          backgroundImage: "radial-gradient(circle at 100% 0%, rgba(226,232,240,0.45) 0%, transparent 45%)",
        };
      case "minimal-accent":
        return {
          backgroundImage: `linear-gradient(135deg, ${theme.primary}12 0%, transparent 22%)`,
        };
      case "blue-circuit":
        return {
          backgroundImage: "radial-gradient(circle at 12% 18%, rgba(56,189,248,0.14) 0%, transparent 28%)",
        };
      case "blue-brackets":
        return {
          backgroundImage: "radial-gradient(circle at 88% 12%, rgba(56,189,248,0.15) 0%, transparent 24%)",
        };
      case "blue-chevrons":
        return {
          backgroundImage: "linear-gradient(180deg, rgba(224,242,254,0.5) 0%, #FFFFFF 30%)",
        };
      case "rainbow-stripes":
        return {
          backgroundImage:
            "linear-gradient(135deg, rgba(244,63,94,0.06) 0%, rgba(245,158,11,0.06) 25%, rgba(16,185,129,0.06) 50%, rgba(59,130,246,0.06) 75%, transparent 100%)",
        };
      case "cream-tint":
        return {
          backgroundColor: "#FDF8EC",
        };
      default:
        return {};
    }
  }, [backgroundPattern, theme.primary]);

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

  // Render Component Mapping for all 15 Templates
  const renderTemplateComponent = () => {
    const props = {
      data,
      theme,
      font,
      spacing,
      pageNumber,
      columnLayout,
      columnRatio,
      headingCase,
      dividerStyle,
      skillsStyle,
      languageStyle,
      headerAlignment,
      leftSections,
      rightSections,
    };

    switch (templateId) {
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
      <div className={`relative overflow-hidden pointer-events-none select-none bg-white rounded shadow-2xs border border-[#E4E2DE] ${className}`}>
        <div
          style={{
            width: "794px", // Standard A4 width at 96 DPI
            minHeight: "1123px", // Standard A4 height at 96 DPI
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            fontFamily: fontFamilyStyle,
          }}
          className={`bg-white text-[#171717] ${spc.fontSizeClass}`}
        >
          {renderTemplateComponent()}
        </div>
      </div>
    );
  }

  const isContinuationPage = pageNumber > 1;
  const isLastPage = pageNumber === totalPages;

  return (
    <div
      id={pageNumber === 1 ? "hirevix-resume-print-canvas" : `hirevix-resume-print-canvas-p${pageNumber}`}
      className={`resume-print-page bg-white mx-auto transition-all relative flex flex-col justify-between ${
        isContinuationPage ? "resume-page-continuation" : ""
      } ${className}`}
      style={{
        width: "794px",
        maxWidth: "794px",
        minHeight: "1123px",
        padding: marginPaddingPx,
        fontFamily: fontFamilyStyle,
        fontSize: fontSizeStyle,
        lineHeight: lineHeightVal,
        ...backgroundPatternStyle,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bitter:wght@400;600;700&family=Inter:wght@400;500;600;700;800&family=Lato:wght@400;700;900&family=Merriweather:wght@400;700&family=PT+Serif:wght@400;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Roboto:wght@400;500;700&family=Rubik:wght@400;500;600;700;800&display=swap');
        .resume-print-page h1,
        .resume-print-page h2,
        .resume-print-page h3 {
          font-family: ${fontFamilyStyle} !important;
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
          }
          .resume-print-page:last-child {
            page-break-after: avoid !important;
            break-after: avoid !important;
          }
          section, .break-inside-avoid {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
        }
      `}</style>
      <div style={{ fontFamily: fontFamilyStyle }}>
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

        {/* Hirevix Subtle Branding Watermark (Rendered on final page) */}
        {isLastPage && showWatermark && (
          <div className="mt-8 pt-3 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-400 font-medium select-none">
            <span>Created with Hirevix Resume Studio</span>
            <span>Page {pageNumber} of {totalPages}</span>
          </div>
        )}
      </div>
    </div>
  );
}
