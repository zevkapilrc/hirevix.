"use client";

import React, { useMemo } from "react";
import { TEMPLATE_THEMES, TemplateFont, TemplateSpacing, TemplateTheme } from "../types/template-types";
import { COVER_LETTER_TEMPLATES_REGISTRY } from "../registry/cover-letter-registry";
import { getFontFamilyCSS } from "./ResumeTemplateRenderer";
import { BackgroundSvgLayer } from "./BackgroundSvgLayer";
import { sanitizeBackgroundForEntitlement } from "../registry/background-library";
import { useTemplateEngineStore } from "../store/useTemplateEngineStore";
import {
  useStudioEntitlement,
  computeEffectiveShowWatermark,
  HIREVIX_STUDIO_WATERMARK_TEXT,
} from "@/src/modules/builder/hooks/useStudioEntitlement";

export interface CoverLetterData {
  senderName: string;
  senderTitle: string;
  senderEmail: string;
  senderPhone: string;
  senderLocation: string;
  senderLinkedIn?: string;
  senderWebsite?: string;
  date: string;
  recipientName: string;
  recipientTitle: string;
  companyName: string;
  companyAddress: string;
  jobTitle?: string;
  subjectLine?: string;
  salutation: string;
  opening: string;
  bodyParagraph1: string;
  bodyParagraph2: string;
  bulletHighlights?: string[];
  closing: string;
  signOff: string;
}

export const DEFAULT_COVER_LETTER_DATA: CoverLetterData = {
  senderName: "Elsa",
  senderTitle: "Staff Software Engineer & Distributed Systems Architect",
  senderEmail: "alex.mercer@hirevix.io",
  senderPhone: "+1 (555) 389-4412",
  senderLocation: "San Francisco, CA",
  senderLinkedIn: "linkedin.com/in/alex-mercer",
  senderWebsite: "github.com/alexmercer-eng",
  date: "October 24, 2024",
  recipientName: "Engineering Hiring Committee",
  recipientTitle: "Head of Talent Acquisition",
  companyName: "Stripe",
  companyAddress: "510 Townsend St, San Francisco, CA 94103",
  jobTitle: "Staff Software Engineer",
  subjectLine: "Application for Staff Software Engineer — Distributed Systems Architecture",
  salutation: "Dear Hiring Team,",
  opening:
    "I am writing to express my strong interest in the Staff Software Engineer position at Stripe. Having spent the last 8+ years architecting distributed transaction pipelines and cloud-native infrastructure, I have long admired Stripe's world-class engineering craftsmanship and developer-first API architecture.",
  bodyParagraph1:
    "In my recent role at TechCorp, I spearheaded the overhaul of our distributed transaction layer across 14 microservices. This initiative reduced p99 API latency from 180ms to 24ms and improved core transaction availability to 99.99% uptime while handling over 3.2M daily active users.",
  bodyParagraph2:
    "Beyond technical architecture, I take pride in mentoring high-velocity engineering teams. I have directly mentored 6 engineers, established automated CI/CD security workflows, and partnered cross-functionally with Product to deliver mission-critical payments infrastructure ahead of schedule.",
  bulletHighlights: [
    "Architected real-time event streaming pipeline processing 45k events/sec with zero data loss.",
    "Championed engineering excellence and automated testing, reducing production rollback rates by 38%.",
  ],
  closing:
    "I would welcome the opportunity to discuss how my distributed systems expertise and engineering leadership can accelerate Stripe's infrastructure roadmap. Thank you for your time and consideration.",
  signOff: "Sincerely,",
};

interface CoverLetterTemplateRendererProps {
  data?: Partial<CoverLetterData>;
  templateId?: string;
  template?: { id?: string } | any;
  themeId?: string;
  font?: TemplateFont;
  spacing?: TemplateSpacing;
  isThumbnail?: boolean;
  scale?: number;
  className?: string;
  syncWithDesignStore?: boolean;
}

export function CoverLetterTemplateRenderer({
  data = DEFAULT_COVER_LETTER_DATA,
  templateId = "cl-modern-executive",
  template,
  themeId = "burgundy",
  font = "Inter",
  spacing = "normal",
  isThumbnail = false,
  scale = 1,
  className = "",
  syncWithDesignStore = false,
}: CoverLetterTemplateRendererProps) {
  const effectiveTemplateId = template?.id || templateId;
  const store = useTemplateEngineStore();
  const tmpl =
    COVER_LETTER_TEMPLATES_REGISTRY.find((t) => t.id === effectiveTemplateId) ||
    COVER_LETTER_TEMPLATES_REGISTRY[0];

  const activeFont = syncWithDesignStore ? store.font : font;
  const activeSpacing = syncWithDesignStore ? store.spacing : spacing;
  const rawBgPattern = syncWithDesignStore
    ? store.previewBackgroundPattern || store.backgroundPattern
    : "plain";
  const { isPro, watermarkText } = useStudioEntitlement();
  const activeBgPattern = syncWithDesignStore && store.previewBackgroundPattern
    ? sanitizeBackgroundForEntitlement(rawBgPattern, true)
    : sanitizeBackgroundForEntitlement(rawBgPattern, isPro);
  const effectiveShowWatermark =
    !isThumbnail && computeEffectiveShowWatermark(isPro, store.showWatermark);
  const activeCustomColor = syncWithDesignStore ? store.customColor : undefined;
  const activeFontSize = syncWithDesignStore ? store.fontSize : "standard";
  const activeMarginLevel = syncWithDesignStore ? store.marginLevel : 3;
  const activeLineHeightLevel = syncWithDesignStore ? store.lineHeightLevel : 2;
  const activeHeaderAlign = syncWithDesignStore ? store.headerAlignment : "left";
  const activeSignature = syncWithDesignStore ? store.signatureUrl : undefined;

  const theme: TemplateTheme = useMemo(() => {
    const base = TEMPLATE_THEMES[themeId] || TEMPLATE_THEMES.burgundy;
    if (activeCustomColor) {
      return { ...base, primary: activeCustomColor, dark: activeCustomColor };
    }
    return base;
  }, [themeId, activeCustomColor]);

  const rfScale =
    activeFontSize === "small" ? 0.85 : activeFontSize === "medium" ? 0.94 : activeFontSize === "large" ? 1.16 : 1.0;

  const lineHeightVal =
    ({ 1: 1.25, 2: 1.4, 3: 1.55, 4: 1.68, 5: 1.8 }[activeLineHeightLevel] || 1.55);

  const paddingPx =
    ({ 1: "26px", 2: "32px", 3: "40px", 4: "46px", 5: "52px", 6: "58px" }[activeMarginLevel] || "40px");

  const letter: CoverLetterData = {
    ...DEFAULT_COVER_LETTER_DATA,
    ...tmpl.sampleLetter,
    ...data,
    senderName: data.senderName || DEFAULT_COVER_LETTER_DATA.senderName,
    senderTitle: data.senderTitle || DEFAULT_COVER_LETTER_DATA.senderTitle,
    senderEmail: data.senderEmail || DEFAULT_COVER_LETTER_DATA.senderEmail,
    senderPhone: data.senderPhone || DEFAULT_COVER_LETTER_DATA.senderPhone,
    senderLocation: data.senderLocation || DEFAULT_COVER_LETTER_DATA.senderLocation,
    date: data.date || DEFAULT_COVER_LETTER_DATA.date,
  };

  const spacingClasses = {
    compact: "space-y-3 text-[12px]",
    normal: "space-y-4 text-[13px]",
    relaxed: "space-y-5 text-[14px]",
  }[activeSpacing];

  const fontFamily = getFontFamilyCSS(activeFont);

  const renderModernExecutive = () => (
    <div className="space-y-6">
      <div className="pb-5 border-b-2" style={{ borderColor: theme.primary }}>
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: theme.primary }}>
              {letter.senderName}
            </h1>
            <p className="text-xs font-semibold text-[#475569] tracking-wide uppercase mt-0.5">
              {letter.senderTitle}
            </p>
          </div>
          <div className="text-[11px] text-[#475569] font-mono flex flex-wrap gap-x-3 gap-y-1 sm:text-right">
            <span>{letter.senderEmail}</span>
            <span>{letter.senderPhone}</span>
            <span>{letter.senderLocation}</span>
          </div>
        </div>
      </div>

      <div className="text-xs text-[#475569] space-y-1 pt-1 font-mono">
        <div className="font-semibold text-[#0F172A]">{letter.date}</div>
        <div className="font-bold text-[#0F172A] pt-2">{letter.recipientName}</div>
        <div>{letter.recipientTitle}</div>
        <div className="font-semibold" style={{ color: theme.primary }}>{letter.companyName}</div>
        <div>{letter.companyAddress}</div>
      </div>

      <div className={`text-[#1E293B] ${spacingClasses}`}>
        {letter.subjectLine && (
          <div className="text-xs font-bold tracking-tight text-[#0F172A] pb-1 border-b border-[#E2E8F0]">
            RE: {letter.subjectLine}
          </div>
        )}
        <p className="font-semibold">{letter.salutation}</p>
        <p>{letter.opening}</p>
        <p>{letter.bodyParagraph1}</p>
        <p>{letter.bodyParagraph2}</p>

        {letter.bulletHighlights && letter.bulletHighlights.length > 0 && (
          <ul className="space-y-1.5 list-disc pl-5 my-2">
            {letter.bulletHighlights.map((b, i) => (
              <li key={i} className="pl-1">{b}</li>
            ))}
          </ul>
        )}

        <p>{letter.closing}</p>

        <div className="pt-4 space-y-1">
          <p>{letter.signOff}</p>
          <p className="font-bold text-base pt-2" style={{ color: theme.primary }}>
            {letter.senderName}
          </p>
        </div>
      </div>
    </div>
  );

  const renderCorporateFormal = () => (
    <div className="space-y-6">
      <div className="text-center pb-4 border-b-2 space-y-1" style={{ borderColor: theme.primary }}>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: theme.primary }}>
          {letter.senderName}
        </h1>
        <div className="text-xs text-[#475569] flex items-center justify-center gap-3 font-mono">
          <span>{letter.senderEmail}</span>
          <span>•</span>
          <span>{letter.senderPhone}</span>
          <span>•</span>
          <span>{letter.senderLocation}</span>
        </div>
      </div>

      <div className="text-xs text-[#0F172A] space-y-1 pt-2 font-mono">
        <div>{letter.date}</div>
        <div className="pt-3 font-bold">{letter.recipientName}</div>
        <div>{letter.recipientTitle}</div>
        <div className="font-semibold" style={{ color: theme.primary }}>{letter.companyName}</div>
        <div>{letter.companyAddress}</div>
      </div>

      <div className={`text-[#1E293B] ${spacingClasses}`}>
        {letter.subjectLine && (
          <div className="text-xs font-bold tracking-tight text-[#0F172A]">
            Subject: {letter.subjectLine}
          </div>
        )}
        <p className="font-semibold">{letter.salutation}</p>
        <p>{letter.opening}</p>
        <p>{letter.bodyParagraph1}</p>
        <p>{letter.bodyParagraph2}</p>

        {letter.bulletHighlights && letter.bulletHighlights.length > 0 && (
          <ul className="space-y-1.5 list-disc pl-5 my-2">
            {letter.bulletHighlights.map((b, i) => (
              <li key={i} className="pl-1">{b}</li>
            ))}
          </ul>
        )}

        <p>{letter.closing}</p>

        <div className="pt-4 space-y-1">
          <p>{letter.signOff}</p>
          <p className="font-bold text-sm pt-2" style={{ color: theme.primary }}>{letter.senderName}</p>
        </div>
      </div>
    </div>
  );

  const renderTechStartup = () => (
    <div className="space-y-6 relative pl-4 border-l-4" style={{ borderColor: theme.primary }}>
      <div className="flex justify-between items-start border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: theme.primary }}>
            {letter.senderName}
          </h1>
          <p className="text-xs font-mono font-semibold text-[#475569] mt-0.5">
            {letter.senderTitle}
          </p>
        </div>
        <div className="text-[11px] text-[#64748B] font-mono text-right space-y-0.5">
          <div>{letter.senderEmail}</div>
          <div>{letter.senderPhone}</div>
          <div>{letter.senderLocation}</div>
        </div>
      </div>

      <div className="text-xs space-y-0.5 font-mono text-[#475569]">
        <span className="text-[#0F172A] font-semibold">{letter.date}</span>
        <div className="pt-2 font-bold text-[#0F172A]">
          {letter.recipientName} · <span style={{ color: theme.primary }}>{letter.companyName}</span>
        </div>
        <div>{letter.recipientTitle}</div>
      </div>

      <div className={`text-[#1E293B] ${spacingClasses}`}>
        {letter.subjectLine && (
          <div className="text-xs font-mono font-bold text-[#0F172A] border-l-2 pl-2.5" style={{ borderColor: theme.primary }}>
            RE: {letter.subjectLine}
          </div>
        )}
        <p className="font-semibold text-[#0F172A]">{letter.salutation}</p>
        <p>{letter.opening}</p>
        <p>{letter.bodyParagraph1}</p>
        <p>{letter.bodyParagraph2}</p>

        {letter.bulletHighlights && letter.bulletHighlights.length > 0 && (
          <div className="p-3.5 rounded-xl bg-white/75 border border-[#E2E8F0] my-3 space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase" style={{ color: theme.primary }}>
              Key Quantifiable Highlights:
            </div>
            <ul className="space-y-1 list-disc pl-4 text-xs">
              {letter.bulletHighlights.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        )}

        <p>{letter.closing}</p>

        <div className="pt-4 space-y-1">
          <p>{letter.signOff}</p>
          <p className="font-bold text-base" style={{ color: theme.primary }}>{letter.senderName}</p>
        </div>
      </div>
    </div>
  );

  const renderHarvardSerif = () => (
    <div className="space-y-6">
      <div className="text-center pb-5 border-b border-[#171717]/25 space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-normal" style={{ color: theme.primary }}>
          {letter.senderName.toUpperCase()}
        </h1>
        <p className="text-xs font-serif italic text-[#475569]">{letter.senderTitle}</p>
        <div className="text-[11px] font-mono text-[#475569] flex items-center justify-center gap-3">
          <span>{letter.senderEmail}</span>
          <span>|</span>
          <span>{letter.senderPhone}</span>
          <span>|</span>
          <span>{letter.senderLocation}</span>
        </div>
      </div>

      <div className="text-xs space-y-1 font-serif text-[#0F172A]">
        <div>{letter.date}</div>
        <div className="pt-3 font-bold">{letter.recipientName}</div>
        <div>{letter.recipientTitle}</div>
        <div className="font-semibold" style={{ color: theme.primary }}>{letter.companyName}</div>
        <div>{letter.companyAddress}</div>
      </div>

      <div className={`text-[#1E293B] font-serif ${spacingClasses}`}>
        {letter.subjectLine && (
          <div className="text-xs font-serif font-bold text-[#0F172A]">
            Re: {letter.subjectLine}
          </div>
        )}
        <p className="font-semibold">{letter.salutation}</p>
        <p>{letter.opening}</p>
        <p>{letter.bodyParagraph1}</p>
        <p>{letter.bodyParagraph2}</p>

        {letter.bulletHighlights && letter.bulletHighlights.length > 0 && (
          <ul className="space-y-1.5 list-disc pl-5 my-2 font-serif">
            {letter.bulletHighlights.map((b, i) => (
              <li key={i} className="pl-1">{b}</li>
            ))}
          </ul>
        )}

        <p>{letter.closing}</p>

        <div className="pt-6 space-y-1">
          <p>{letter.signOff}</p>
          <p className="font-bold text-sm pt-4 font-serif" style={{ color: theme.primary }}>{letter.senderName}</p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (tmpl.layoutType) {
      case "Modern Header":
      case "Executive Strategic":
        return renderModernExecutive();
      case "Classical Formal":
      case "Minimalist Single":
        return renderCorporateFormal();
      case "Tech Metrics":
      case "Startup Pitch":
      case "Creative Portfolio":
        return renderTechStartup();
      case "Harvard Serif":
        return renderHarvardSerif();
      default:
        return renderModernExecutive();
    }
  };

  if (isThumbnail) {
    return (
      <div
        style={{
          width: `${Math.round(794 * scale)}px`,
          height: `${Math.round(1123 * scale)}px`,
        }}
        className={`relative overflow-hidden pointer-events-none select-none bg-white rounded border border-[#E2E8F0] shadow-2xs ${className}`}
      >
        <div
          style={{
            fontFamily,
            width: "794px",
            minHeight: "1123px",
            padding: "36px",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          className="bg-white text-[#171717]"
        >
          {renderContent()}
        </div>
      </div>
    );
  }

  return (
    <div
      id="hirevix-cover-letter-canvas"
      data-has-bg={activeBgPattern !== "plain" ? "true" : "false"}
      data-header-align={activeHeaderAlign}
      style={{
        fontFamily,
        width: "794px",
        minHeight: "1123px",
        paddingTop: paddingPx,
        paddingLeft: paddingPx,
        paddingRight: paddingPx,
        paddingBottom: effectiveShowWatermark ? "18px" : paddingPx,
        lineHeight: lineHeightVal,
      }}
      className={`resume-sheet-container resume-print-page bg-white shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-[#E2E8F0] text-[#171717] transition-all relative overflow-hidden flex flex-col justify-between ${className}`}
    >
      <BackgroundSvgLayer pattern={activeBgPattern} primaryColor={theme.primary} />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        #hirevix-cover-letter-canvas h1 {
          font-family: ${fontFamily} !important;
          font-size: calc(25px * ${rfScale}) !important;
        }
        #hirevix-cover-letter-canvas p,
        #hirevix-cover-letter-canvas li {
          font-size: calc(13px * ${rfScale}) !important;
        }
        #hirevix-cover-letter-canvas[data-header-align="center"] > .relative.z-10 > div > div:first-child {
          text-align: center !important;
        }
        #hirevix-cover-letter-canvas[data-header-align="right"] > .relative.z-10 > div > div:first-child {
          text-align: right !important;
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
          #hirevix-cover-letter-canvas {
            box-shadow: none !important;
            border: none !important;
            width: 100% !important;
            min-height: 297mm !important;
            padding: 0 !important;
          }
        }
      `,
        }}
      />

      <div className="relative z-10">{renderContent()}</div>

      <div className="relative z-10 mt-8 space-y-4">
        {activeSignature && (
          <div className="pt-4 border-t border-gray-200/70 flex flex-col items-end">
            <span
              className="text-2xl text-gray-800 italic"
              style={{ fontFamily: "'Dancing Script', 'Caveat', cursive, serif" }}
            >
              {activeSignature}
            </span>
            <span className="text-[9px] uppercase tracking-wider text-gray-500 mt-0.5">
              Signature
            </span>
          </div>
        )}

        {effectiveShowWatermark && (
          <footer
            data-testid="resume-watermark-footer"
            data-watermark-locked={!isPro ? "true" : "false"}
            className="pt-2 border-t border-[#E5E7EB]/85 flex items-center justify-between text-[9.5px] tracking-[0.06em] text-[#64748B] select-none shrink-0"
          >
            <span />
            <span
              data-testid="resume-watermark-text"
              className="inline-flex items-center gap-1.5 opacity-50 select-none"
              aria-label={watermarkText || HIREVIX_STUDIO_WATERMARK_TEXT}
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
          </footer>
        )}
      </div>
    </div>
  );
}
