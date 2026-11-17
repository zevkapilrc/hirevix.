"use client";

import { TEMPLATE_THEMES, TemplateFont, TemplateSpacing } from "../types/template-types";
import { COVER_LETTER_TEMPLATES_REGISTRY, CoverLetterTemplateMetadata } from "../registry/cover-letter-registry";
import { getFontFamilyCSS } from "./ResumeTemplateRenderer";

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
  salutation: string;
  opening: string;
  bodyParagraph1: string;
  bodyParagraph2: string;
  bulletHighlights?: string[];
  closing: string;
  signOff: string;
}

export const DEFAULT_COVER_LETTER_DATA: CoverLetterData = {
  senderName: "Alex Mercer",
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
  salutation: "Dear Hiring Team,",
  opening: "I am writing to express my strong interest in the Staff Software Engineer position at Stripe. Having spent the last 8+ years architecting distributed transaction pipelines and cloud-native infrastructure, I have long admired Stripe's world-class engineering craftsmanship and developer-first API architecture.",
  bodyParagraph1: "In my recent role at TechCorp, I spearheaded the overhaul of our distributed transaction layer across 14 microservices. This initiative reduced p99 API latency from 180ms to 24ms and improved core transaction availability to 99.99% uptime while handling over 3.2M daily active users.",
  bodyParagraph2: "Beyond technical architecture, I take pride in mentoring high-velocity engineering teams. I have directly mentored 6 engineers, established automated CI/CD security workflows, and partnered cross-functionally with Product to deliver mission-critical payments infrastructure ahead of schedule.",
  bulletHighlights: [
    "Architected real-time event streaming pipeline processing 45k events/sec with zero data loss.",
    "Championed engineering excellence and automated testing, reducing production rollback rates by 38%."
  ],
  closing: "I would welcome the opportunity to discuss how my distributed systems expertise and engineering leadership can accelerate Stripe's infrastructure roadmap. Thank you for your time and consideration.",
  signOff: "Sincerely,"
};

interface CoverLetterTemplateRendererProps {
  data?: Partial<CoverLetterData>;
  templateId?: string;
  themeId?: string;
  font?: TemplateFont;
  spacing?: TemplateSpacing;
  isThumbnail?: boolean;
  scale?: number;
  className?: string;
}

export function CoverLetterTemplateRenderer({
  data = DEFAULT_COVER_LETTER_DATA,
  templateId = "cl-modern-executive",
  themeId = "burgundy",
  font = "Inter",
  spacing = "normal",
  isThumbnail = false,
  scale = 1,
  className = "",
}: CoverLetterTemplateRendererProps) {
  const tmpl = COVER_LETTER_TEMPLATES_REGISTRY.find((t) => t.id === templateId) || COVER_LETTER_TEMPLATES_REGISTRY[0];
  const theme = TEMPLATE_THEMES[themeId] || TEMPLATE_THEMES.burgundy;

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
    compact: "space-y-3.5 text-[12px] leading-[1.5]",
    normal: "space-y-4 text-[13px] leading-[1.65]",
    relaxed: "space-y-5 text-[13.5px] leading-[1.75]",
  }[spacing];

  const fontFamily = getFontFamilyCSS(font);

  // ── 1. MODERN EXECUTIVE LAYOUT ──
  const renderModernExecutive = () => (
    <div className="p-8 sm:p-12 space-y-6">
      {/* Header with Top Color Accent */}
      <div className="pb-5 border-b-2" style={{ borderColor: theme.primary }}>
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: theme.primary }}>
              {letter.senderName}
            </h1>
            <p className="text-xs font-semibold text-[#5F5F5F] tracking-wide uppercase mt-0.5">
              {letter.senderTitle}
            </p>
          </div>
          <div className="text-[11px] text-[#5F5F5F] font-mono flex flex-wrap gap-x-3 gap-y-1 sm:text-right">
            <span>{letter.senderEmail}</span>
            <span>{letter.senderPhone}</span>
            <span>{letter.senderLocation}</span>
          </div>
        </div>
      </div>

      {/* Date & Recipient Info */}
      <div className="text-xs text-[#5F5F5F] space-y-1 pt-1 font-mono">
        <div className="font-semibold text-[#171717]">{letter.date}</div>
        <div className="font-bold text-[#171717] pt-2">{letter.recipientName}</div>
        <div>{letter.recipientTitle}</div>
        <div>{letter.companyName}</div>
        <div>{letter.companyAddress}</div>
      </div>

      {/* Body Content */}
      <div className={`text-[#171717] ${spacingClasses}`}>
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
          <p className="font-bold text-base pt-2" style={{ color: theme.primary }}>{letter.senderName}</p>
        </div>
      </div>
    </div>
  );

  // ── 2. CLASSICAL FORMAL / CORPORATE LAYOUT ──
  const renderCorporateFormal = () => (
    <div className="p-8 sm:p-12 space-y-6">
      {/* Centered Formal Header */}
      <div className="text-center pb-4 border-b border-[#D5D2CD] space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-[#171717]">
          {letter.senderName}
        </h1>
        <div className="text-xs text-[#5F5F5F] flex items-center justify-center gap-3 font-mono">
          <span>{letter.senderEmail}</span>
          <span>•</span>
          <span>{letter.senderPhone}</span>
          <span>•</span>
          <span>{letter.senderLocation}</span>
        </div>
      </div>

      {/* Date & Recipient Block */}
      <div className="text-xs text-[#171717] space-y-1 pt-2 font-mono">
        <div>{letter.date}</div>
        <div className="pt-3 font-bold">{letter.recipientName}</div>
        <div>{letter.recipientTitle}</div>
        <div className="font-semibold">{letter.companyName}</div>
        <div>{letter.companyAddress}</div>
      </div>

      {/* Body Content */}
      <div className={`text-[#171717] ${spacingClasses}`}>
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
          <p className="font-bold text-sm pt-2">{letter.senderName}</p>
        </div>
      </div>
    </div>
  );

  // ── 3. TECH METRICS / STARTUP PITCH LAYOUT ──
  const renderTechStartup = () => (
    <div className="p-8 sm:p-12 space-y-6 relative overflow-hidden">
      {/* Left Vertical Theme Accent Bar */}
      <div className="absolute top-0 left-0 bottom-0 w-2" style={{ backgroundColor: theme.primary }} />

      <div className="flex justify-between items-start border-b border-[#E4E2DE] pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#171717]">
            {letter.senderName}
          </h1>
          <p className="text-xs font-mono font-semibold text-[#5F5F5F] mt-0.5">
            {letter.senderTitle}
          </p>
        </div>
        <div className="text-[11px] text-[#73706D] font-mono text-right space-y-0.5">
          <div>{letter.senderEmail}</div>
          <div>{letter.senderPhone}</div>
          <div>{letter.senderLocation}</div>
        </div>
      </div>

      {/* Recipient */}
      <div className="text-xs space-y-0.5 font-mono text-[#5F5F5F]">
        <span className="text-[#171717] font-semibold">{letter.date}</span>
        <div className="pt-2 font-bold text-[#171717]">{letter.recipientName} · {letter.companyName}</div>
        <div>{letter.recipientTitle}</div>
      </div>

      {/* Body Content */}
      <div className={`text-[#171717] ${spacingClasses}`}>
        <p className="font-semibold text-[#171717]">{letter.salutation}</p>
        <p>{letter.opening}</p>
        <p>{letter.bodyParagraph1}</p>
        <p>{letter.bodyParagraph2}</p>

        {letter.bulletHighlights && letter.bulletHighlights.length > 0 && (
          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E7E3F5] my-3 space-y-2">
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

  // ── 4. HARVARD SERIF / ACADEMIC LAYOUT ──
  const renderHarvardSerif = () => (
    <div className="p-10 sm:p-14 space-y-6">
      <div className="text-center pb-6 border-b border-[#171717]/20 space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-normal text-[#171717]">
          {letter.senderName.toUpperCase()}
        </h1>
        <p className="text-xs font-serif italic text-[#5F5F5F]">
          {letter.senderTitle}
        </p>
        <div className="text-[11px] font-mono text-[#5F5F5F] flex items-center justify-center gap-3">
          <span>{letter.senderEmail}</span>
          <span>|</span>
          <span>{letter.senderPhone}</span>
          <span>|</span>
          <span>{letter.senderLocation}</span>
        </div>
      </div>

      <div className="text-xs space-y-1 font-serif text-[#171717]">
        <div>{letter.date}</div>
        <div className="pt-3 font-bold">{letter.recipientName}</div>
        <div>{letter.recipientTitle}</div>
        <div>{letter.companyName}</div>
        <div>{letter.companyAddress}</div>
      </div>

      <div className={`text-[#171717] font-serif ${spacingClasses}`}>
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
          <p className="font-bold text-sm pt-4 font-serif">{letter.senderName}</p>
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

  return (
    <div
      style={{
        fontFamily,
        width: "794px",
        minHeight: "1123px",
        transform: isThumbnail ? `scale(${scale})` : undefined,
        transformOrigin: isThumbnail ? "top left" : undefined,
      }}
      className={`bg-white shadow-[0_4px_16px_rgba(23,23,23,0.06)] border border-[#E4E2DE] text-[#171717] transition-all relative ${className}`}
    >
      {renderContent()}
    </div>
  );
}
