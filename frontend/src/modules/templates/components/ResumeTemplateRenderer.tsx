"use client";

import React, { useMemo } from "react";
import {
  ResumeData, TemplateFont, TemplateSpacing,
  TEMPLATE_THEMES, TemplateTheme
} from "../types/template-types";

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
}

export function getFontFamilyCSS(font?: TemplateFont): string {
  switch (font) {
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
}: ResumeTemplateRendererProps) {
  // Theme Resolver with robust fallbacks
  const theme: TemplateTheme = useMemo(() => {
    return TEMPLATE_THEMES[themeId] || TEMPLATE_THEMES.burgundy;
  }, [themeId]);

  const fontFamilyStyle = useMemo(() => getFontFamilyCSS(font), [font]);
  const spc = useMemo(() => getSpacingConfig(spacing), [spacing]);

  // Render Component Mapping for all 15 Templates
  const renderTemplateComponent = () => {
    const props = { data, theme, font, spacing };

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

  return (
    <div
      id="hirevix-resume-print-canvas"
      className={`resume-print-page bg-white shadow-[0_4px_16px_rgba(23,23,23,0.06)] border border-[#E4E2DE] mx-auto transition-all ${className}`}
      style={{
        width: "100%",
        maxWidth: "794px",
        minHeight: "1123px",
        fontFamily: fontFamilyStyle,
      }}
    >
      <style>{`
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
            min-height: auto !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          section, .break-inside-avoid {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
        }
      `}</style>
      <div style={{ fontFamily: fontFamilyStyle }}>
        {renderTemplateComponent()}
      </div>
    </div>
  );
}
