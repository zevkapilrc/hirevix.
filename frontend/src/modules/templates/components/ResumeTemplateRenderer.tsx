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

  // Crisp full-sheet inline SVG pattern overlays strictly inside the A4 sheet at 50% opacity
  const renderBackgroundOverlay = () => {
    if (backgroundPattern === "plain") return null;

    const svgWrap = (content: React.ReactNode) => (
      <div
        aria-hidden="true"
        data-testid="resume-background-layer"
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
        style={{ opacity: 0.5 }}
      >
        {content}
      </div>
    );

    switch (backgroundPattern) {
      case "geometric":
        return svgWrap(
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hyv-hex" width="44" height="38" patternUnits="userSpaceOnUse">
                <path d="M11 0 L22 6.5 L22 19 L11 25.5 L0 19 L0 6.5 Z M33 19 L44 25.5 L44 38 L33 44.5 L22 38 L22 25.5 Z" fill="none" stroke="#94A3B8" strokeWidth="1.1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hyv-hex)" />
          </svg>
        );
      case "corporate-waves":
        return svgWrap(
          <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <path
                key={i}
                d={`M0 ${140 + i * 145} Q 260 ${70 + i * 145}, 520 ${170 + i * 145} T 794 ${130 + i * 145}`}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.4"
              />
            ))}
          </svg>
        );
      case "architectural":
        return svgWrap(
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hyv-iso" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M0 24 L24 0 L48 24 M0 48 L24 24 L48 48 M24 0 L24 48" fill="none" stroke="#94A3B8" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hyv-iso)" />
          </svg>
        );
      case "diagonal":
        return svgWrap(
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hyv-diag" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="16" stroke="#94A3B8" strokeWidth="1.2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hyv-diag)" />
          </svg>
        );
      case "grid":
        return svgWrap(
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hyv-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#94A3B8" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hyv-grid)" />
          </svg>
        );
      case "subtle-dots":
        return svgWrap(
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hyv-dots" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="4" cy="4" r="1.4" fill="#64748B" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hyv-dots)" />
          </svg>
        );
      case "tech-matrix":
        return svgWrap(
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hyv-ticks" width="26" height="26" patternUnits="userSpaceOnUse">
                <path d="M6 12 L12 6 M18 22 L24 16" stroke="#64748B" strokeWidth="1.3" strokeLinecap="round" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hyv-ticks)" />
          </svg>
        );
      case "linen":
        return svgWrap(
          <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={`M0 ${860 + i * 24} Q 340 ${720 + i * 24}, 794 ${820 + i * 24}`}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.2"
              />
            ))}
          </svg>
        );
      case "blueprint":
        return svgWrap(
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hyv-bp" width="22" height="22" patternUnits="userSpaceOnUse">
                <circle cx="11" cy="11" r="1.5" fill="#2563EB" opacity="0.55" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="#EFF6FF" />
            <rect width="100%" height="100%" fill="url(#hyv-bp)" />
          </svg>
        );
      case "minimal-accent":
        return svgWrap(
          <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
            <polygon points="0,0 280,0 0,280" fill={theme.primary} opacity="0.18" />
            <polygon points="794,1123 520,1123 794,850" fill={theme.primary} opacity="0.14" />
          </svg>
        );
      case "clean-border":
        return svgWrap(
          <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
            <circle cx="0" cy="1123" r="320" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
            <circle cx="0" cy="1123" r="460" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
            <circle cx="794" cy="0" r="260" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
          </svg>
        );
      case "blue-circuit":
        return svgWrap(
          <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
            <path d="M540 0 Q640 160 794 210" fill="none" stroke="#0284C7" strokeWidth="3" />
            <circle cx="645" cy="128" r="8" fill="#38BDF8" />
            <path d="M0 900 Q170 960 250 1123" fill="none" stroke="#0284C7" strokeWidth="2.5" />
            <circle cx="145" cy="990" r="7" fill="#38BDF8" />
          </svg>
        );
      case "blue-brackets":
        return svgWrap(
          <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
            <path d="M36 36 V110 H110 M62 62 V136 H136" fill="none" stroke="#38BDF8" strokeWidth="5" />
            <path d="M758 1087 V1013 H684 M732 1061 V987 H658" fill="none" stroke="#7DD3FC" strokeWidth="5" />
          </svg>
        );
      case "blue-chevrons":
        return svgWrap(
          <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
            <path d="M620 40 l18 18 l18 -18 M675 78 l18 18 l18 -18 M80 980 l18 18 l18 -18" fill="none" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        );
      case "rainbow-stripes":
        return svgWrap(
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(244,63,94,0.34) 0%, rgba(245,158,11,0.34) 28%, rgba(16,185,129,0.34) 55%, rgba(59,130,246,0.34) 82%, transparent 100%)",
            }}
          />
        );
      case "executive-band":
        return svgWrap(
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `linear-gradient(180deg, ${theme.primary}45 0px, ${theme.primary}45 14px, transparent 14px), linear-gradient(0deg, ${theme.primary}30 0px, ${theme.primary}30 8px, transparent 8px)`,
            }}
          />
        );
      case "header-tint":
        return svgWrap(
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(203,213,225,0.75) 0px, rgba(203,213,225,0.75) 170px, transparent 170px)",
            }}
          />
        );
      case "sidebar-tint":
        return svgWrap(
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(90deg, transparent 0%, transparent 62%, rgba(203,213,225,0.65) 62%)",
            }}
          />
        );
      case "soft-gradient":
        return svgWrap(
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(209,250,229,0.85) 0%, rgba(224,242,254,0.85) 55%, rgba(253,230,138,0.85) 100%)",
            }}
          />
        );
      case "cream-tint":
        return svgWrap(<div className="w-full h-full bg-[#FDE68A]" />);
      default:
        return null;
    }
  };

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
      data-col-layout={columnLayout}
      data-has-bg={backgroundPattern !== "plain" ? "true" : "false"}
      className={`resume-print-page bg-white mx-auto transition-all relative overflow-hidden flex flex-col justify-between ${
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
      }}
    >
      {/* Dedicated 50% opacity background SVG/pattern strictly inside the A4 sheet */}
      {renderBackgroundOverlay()}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bitter:wght@400;600;700&family=Inter:wght@400;500;600;700;800&family=Lato:wght@400;700;900&family=Merriweather:wght@400;700&family=PT+Serif:wght@400;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Roboto:wght@400;500;700&family=Rubik:wght@400;500;600;700;800&display=swap');
        .resume-print-page {
          --rf: ${rfScale};
          --resume-accent: ${theme.primary};
        }
        .resume-print-page h1,
        .resume-print-page h2,
        .resume-print-page h3 {
          font-family: ${fontFamilyStyle} !important;
        }
        .resume-print-page h2:not(.text-white):not(.text-amber-300) {
          color: ${theme.primary} !important;
        }
        .resume-print-page[data-has-bg="true"] .bg-\[\#FAF9F7\],
        .resume-print-page[data-has-bg="true"] .bg-\[\#F8FAFC\] {
          background-color: rgba(255, 255, 255, 0.65) !important;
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
        .resume-print-page[data-col-layout="two-col-left"] .md\\:grid-cols-12 {
          display: grid !important;
          grid-template-columns: 6.2fr 3.8fr !important;
        }
        .resume-print-page[data-col-layout="two-col-left"] .md\\:grid-cols-12 > :first-child {
          grid-column: auto !important;
          order: 1 !important;
        }
        .resume-print-page[data-col-layout="two-col-left"] .md\\:grid-cols-12 > :last-child {
          grid-column: auto !important;
          order: 2 !important;
        }
        .resume-print-page[data-col-layout="two-col-balanced"] .md\\:grid-cols-12 {
          display: grid !important;
          grid-template-columns: 1fr 1fr !important;
        }
        .resume-print-page[data-col-layout="two-col-balanced"] .md\\:grid-cols-12 > * {
          grid-column: auto !important;
        }
        .resume-print-page[data-col-layout="two-col-right"] .md\\:grid-cols-12 {
          display: grid !important;
          grid-template-columns: 3.8fr 6.2fr !important;
        }
        .resume-print-page[data-col-layout="two-col-right"] .md\\:grid-cols-12 > :first-child {
          grid-column: auto !important;
          order: 2 !important;
        }
        .resume-print-page[data-col-layout="two-col-right"] .md\\:grid-cols-12 > :last-child {
          grid-column: auto !important;
          order: 1 !important;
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

        {/* Hyrevix Studio Always-ON Subtle Branding Footer */}
        {isLastPage && (
          <div
            data-testid="resume-branding-footer"
            className="mt-8 pt-3 border-t border-gray-200/80 flex items-center justify-between text-[10px] text-gray-500 font-medium select-none"
          >
            <span>Made in Hyrevix Studio</span>
            <span>Page {pageNumber} of {totalPages}</span>
          </div>
        )}
      </div>
    </div>
  );
}
