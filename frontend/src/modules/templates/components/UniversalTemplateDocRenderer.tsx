"use client";

import React, { useMemo } from "react";
import { TEMPLATE_THEMES, TemplateFont, TemplateSpacing, TemplateTheme } from "../types/template-types";
import { getFontFamilyCSS } from "./ResumeTemplateRenderer";
import { BackgroundSvgLayer } from "./BackgroundSvgLayer";
import { sanitizeBackgroundForEntitlement } from "../registry/background-library";
import { useTemplateEngineStore } from "../store/useTemplateEngineStore";
import {
  useStudioEntitlement,
  computeEffectiveShowWatermark,
  HIREVIX_STUDIO_WATERMARK_TEXT,
} from "@/src/modules/builder/hooks/useStudioEntitlement";
import type {
  PortfolioEntryItem,
  ReferenceEntryItem,
  SkillGroupItem,
} from "../registry/career-documents-registry";

export type UniversalDocKind =
  | "career-document"
  | "job-description"
  | "job-application"
  | "professional-branding"
  | "professional-summary";

export interface UniversalStudioDocument {
  kind: UniversalDocKind;
  documentKind?: string;
  title: string;
  subtitle: string;
  authorOrOrg: string;
  metaLine1: string;
  metaLine2: string;
  summary: string;
  bodyParagraphs: string[];
  bullets: string[];
  tags: string[];
  closingNote: string;
  portfolioItems?: PortfolioEntryItem[];
  referenceItems?: ReferenceEntryItem[];
  skillGroups?: SkillGroupItem[];
}

interface UniversalTemplateDocRendererProps {
  doc: UniversalStudioDocument;
  themeId?: string;
  font?: TemplateFont;
  spacing?: TemplateSpacing;
  isThumbnail?: boolean;
  scale?: number;
  className?: string;
  syncWithDesignStore?: boolean;
  pageNumber?: number;
  totalPages?: number;
}

export function UniversalTemplateDocRenderer({
  doc,
  themeId = "indigo",
  font = "Inter",
  spacing = "normal",
  isThumbnail = false,
  scale = 1,
  className = "",
  syncWithDesignStore = true,
  pageNumber = 1,
  totalPages = 1,
}: UniversalTemplateDocRendererProps) {
  const store = useTemplateEngineStore();
  const activeFont = syncWithDesignStore ? store.font : font;
  const activeSpacing = syncWithDesignStore ? store.spacing : spacing;
  const rawBgPattern = syncWithDesignStore
    ? store.previewBackgroundPattern || store.backgroundPattern
    : "plain";
  const { isPro, watermarkText } = useStudioEntitlement();
  const activeBgPattern =
    syncWithDesignStore && store.previewBackgroundPattern
      ? sanitizeBackgroundForEntitlement(rawBgPattern, true)
      : sanitizeBackgroundForEntitlement(rawBgPattern, isPro);
  const effectiveShowWatermark =
    !isThumbnail && computeEffectiveShowWatermark(isPro, store.showWatermark);
  const activeHeaderAlign = syncWithDesignStore ? store.headerAlignment : "left";
  const activeCustomColor = syncWithDesignStore ? store.customColor : undefined;
  const activeFontSize = syncWithDesignStore ? store.fontSize : "standard";
  const activeMarginLevel = syncWithDesignStore ? store.marginLevel : 3;
  const activeLineHeightLevel = syncWithDesignStore ? store.lineHeightLevel : 2;
  const activeColumnLayout = syncWithDesignStore ? store.columnLayout : "single";
  const activeSignature = syncWithDesignStore ? store.signatureUrl : undefined;

  const theme: TemplateTheme = useMemo(() => {
    const base = TEMPLATE_THEMES[themeId] || TEMPLATE_THEMES.indigo;
    if (activeCustomColor) {
      return { ...base, primary: activeCustomColor, dark: activeCustomColor };
    }
    return base;
  }, [themeId, activeCustomColor]);

  const rfScale =
    activeFontSize === "small" ? 0.85 : activeFontSize === "medium" ? 0.94 : activeFontSize === "large" ? 1.16 : 1.0;

  const lineHeightVal =
    ({ 1: 1.25, 2: 1.4, 3: 1.55, 4: 1.68, 5: 1.8 }[activeLineHeightLevel] || 1.5);

  const paddingPx =
    ({ 1: "26px", 2: "32px", 3: "40px", 4: "46px", 5: "52px", 6: "58px" }[activeMarginLevel] || "40px");

  const fontFamily = getFontFamilyCSS(activeFont);
  const gapClass =
    activeSpacing === "compact" ? "space-y-4" : activeSpacing === "relaxed" ? "space-y-7" : "space-y-5";

  const isTwoCol = activeColumnLayout !== "single" && !isThumbnail;
  const gridCols =
    activeColumnLayout === "two-col-balanced"
      ? "1fr 1fr"
      : activeColumnLayout === "two-col-right"
      ? "3.5fr 6.5fr"
      : "6.5fr 3.5fr";

  const kindLabel =
    doc.kind === "career-document"
      ? (doc.documentKind || "CAREER DOCUMENT").replace(/-/g, " ").toUpperCase()
      : doc.kind === "job-description"
      ? "ROLE SPECIFICATION & BENCHMARK"
      : doc.kind === "job-application"
      ? "OUTREACH & APPLICATION BRIEF"
      : doc.kind === "professional-branding"
      ? "EXECUTIVE BRANDING PROFILE"
      : "CAREER SUMMARY FRAMEWORK";

  const headerAlignClass =
    activeHeaderAlign === "center"
      ? "text-center"
      : activeHeaderAlign === "right"
      ? "text-right"
      : "text-left";
  const headerFlexJustify =
    activeHeaderAlign === "center"
      ? "justify-center"
      : activeHeaderAlign === "right"
      ? "justify-end"
      : "justify-start";

  const bodyContent = (
    <div className={gapClass}>
      <header className={`pb-4 border-b-2 ${headerAlignClass}`} style={{ borderColor: theme.primary }}>
        <span
          className="text-[10px] font-bold uppercase tracking-widest block mb-1"
          style={{ color: theme.primary }}
        >
          {kindLabel}
        </span>
        <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#0F172A] leading-tight">
          {doc.title}
        </h1>
        {doc.subtitle && (
          <p className="text-xs font-semibold mt-1" style={{ color: theme.primary }}>
            {doc.subtitle}
          </p>
        )}
        <div className={`flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-[#475569] pt-2 ${headerFlexJustify}`}>
          {doc.authorOrOrg && <span>{doc.authorOrOrg}</span>}
          {doc.metaLine1 && <span>• {doc.metaLine1}</span>}
          {doc.metaLine2 && <span>• {doc.metaLine2}</span>}
        </div>
      </header>

      <div
        className={isTwoCol ? "gap-6 items-start" : gapClass}
        style={isTwoCol ? { display: "grid", gridTemplateColumns: gridCols } : undefined}
      >
        <div
          className={gapClass}
          style={isTwoCol ? { order: activeColumnLayout === "two-col-right" ? 2 : 1 } : undefined}
        >
          {doc.summary && (
            <section className="space-y-1.5">
              <h2
                className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2"
                style={{ color: theme.primary, borderColor: "#0F172A" }}
              >
                Overview
              </h2>
              <p className="text-[12.5px] text-[#1E293B] leading-relaxed whitespace-pre-line">
                {doc.summary}
              </p>
            </section>
          )}

          {doc.bodyParagraphs.some((p) => p.trim()) && (
            <section className="space-y-2.5">
              <h2
                className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2"
                style={{ color: theme.primary, borderColor: "#0F172A" }}
              >
                Core Content
              </h2>
              {doc.bodyParagraphs
                .filter((p) => p.trim())
                .map((p, i) => (
                  <p key={i} className="text-[12.5px] text-[#1E293B] leading-relaxed whitespace-pre-line">
                    {p}
                  </p>
                ))}
            </section>
          )}

          {doc.portfolioItems && doc.portfolioItems.length > 0 && (
            <section className="space-y-2.5">
              <h2
                className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2"
                style={{ color: theme.primary, borderColor: "#0F172A" }}
              >
                Featured Case Studies &amp; Builds
              </h2>
              <div className="space-y-2.5">
                {doc.portfolioItems.map((entry, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border border-[#E2E8F0] bg-[#FAF9F6]/70 space-y-1"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[12.5px] font-bold text-[#0F172A]">{entry.title}</h3>
                      <span className="text-[10px] font-mono text-[#64748B] shrink-0">{entry.timeframe}</span>
                    </div>
                    <div className="text-[11px] font-semibold" style={{ color: theme.primary }}>
                      {entry.roleOrOrg}
                    </div>
                    <p className="text-[11.5px] text-[#334155] leading-relaxed">{entry.summary}</p>
                    {entry.outcome && (
                      <p className="text-[11px] text-[#174C3C] font-medium">Outcome: {entry.outcome}</p>
                    )}
                    {entry.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {entry.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-1.5 py-0.5 rounded bg-white border border-[#E2E8F0] text-[9.5px] font-mono text-[#334155]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {doc.referenceItems && doc.referenceItems.length > 0 && (
            <section className="space-y-2.5">
              <h2
                className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2"
                style={{ color: theme.primary, borderColor: "#0F172A" }}
              >
                Verified Referees Directory
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {doc.referenceItems.map((refItem, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border border-[#E2E8F0] bg-[#FAF9F6]/70 space-y-0.5"
                  >
                    <div className="text-[12.5px] font-bold text-[#0F172A]">{refItem.name}</div>
                    <div className="text-[11px] font-semibold" style={{ color: theme.primary }}>
                      {refItem.role} · {refItem.organization}
                    </div>
                    <div className="text-[10.5px] text-[#475569]">{refItem.relationship}</div>
                    <div className="text-[10px] font-mono text-[#64748B] pt-1">{refItem.contact}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {doc.skillGroups && doc.skillGroups.length > 0 && (
            <section className="space-y-2.5">
              <h2
                className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2"
                style={{ color: theme.primary, borderColor: "#0F172A" }}
              >
                Capability Matrix
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {doc.skillGroups.map((grp, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg border border-[#E2E8F0] bg-white/80 space-y-1.5">
                    <div className="text-[10.5px] font-bold uppercase tracking-wide" style={{ color: theme.primary }}>
                      {grp.category}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {grp.items.map((item) => (
                        <span
                          key={item}
                          className="px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[#0F172A] text-[10px] font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {doc.bullets.length > 0 && (
            <section className="space-y-2">
              <h2
                className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2"
                style={{ color: theme.primary, borderColor: "#0F172A" }}
              >
                Key Highlights &amp; Deliverables
              </h2>
              <ul className="list-disc list-outside ml-4 space-y-1.5 text-[12px] text-[#1E293B]">
                {doc.bullets.filter(Boolean).map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div
          className={gapClass}
          style={isTwoCol ? { order: activeColumnLayout === "two-col-right" ? 1 : 2 } : undefined}
        >
          {doc.tags.length > 0 && (
            <section className="space-y-2">
              <h2
                className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2"
                style={{ color: theme.primary, borderColor: "#0F172A" }}
              >
                Keywords &amp; Competencies
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {doc.tags.filter(Boolean).map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded border border-[#CBD5E1] bg-white/75 text-[10.5px] font-semibold text-[#0F172A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          )}

          {doc.closingNote && (
            <section className="space-y-1.5">
              <h2
                className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2"
                style={{ color: theme.primary, borderColor: "#0F172A" }}
              >
                Notes &amp; Alignment
              </h2>
              <p className="text-[11.5px] text-[#475569] leading-relaxed whitespace-pre-line">
                {doc.closingNote}
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );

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
          className="bg-white text-[#0F172A]"
        >
          {bodyContent}
        </div>
      </div>
    );
  }

  return (
    <div
      id="hirevix-universal-doc-canvas"
      data-has-bg={activeBgPattern !== "plain" ? "true" : "false"}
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
      className={`resume-sheet-container resume-print-page bg-white shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-[#E2E8F0] text-[#0F172A] transition-all relative overflow-hidden flex flex-col justify-between ${className}`}
    >
      <BackgroundSvgLayer pattern={activeBgPattern} primaryColor={theme.primary} />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        #hirevix-universal-doc-canvas h1 {
          font-family: ${fontFamily} !important;
          font-size: calc(25px * ${rfScale}) !important;
        }
        #hirevix-universal-doc-canvas h2 {
          font-family: ${fontFamily} !important;
          color: ${theme.primary} !important;
        }
        #hirevix-universal-doc-canvas p,
        #hirevix-universal-doc-canvas li {
          font-size: calc(12.5px * ${rfScale}) !important;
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
          #hirevix-universal-doc-canvas {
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

      <div className="relative z-10">{bodyContent}</div>

      <div className="relative z-10 mt-8 space-y-4">
        {activeSignature && (
          <div className="pt-4 border-t border-gray-200/70 flex flex-col items-end">
            <span
              className="text-2xl text-gray-800 italic"
              style={{ fontFamily: "'Dancing Script', 'Caveat', cursive, serif" }}
            >
              {activeSignature}
            </span>
          </div>
        )}
        {(effectiveShowWatermark || totalPages > 1) && (
          <footer
            data-testid={effectiveShowWatermark ? "resume-watermark-footer" : "resume-page-number-footer"}
            data-watermark-locked={!isPro ? "true" : "false"}
            className="pt-2 border-t border-[#E5E7EB]/85 flex items-center justify-between text-[9.5px] tracking-[0.06em] text-[#64748B] select-none shrink-0"
          >
            <span className="font-medium text-[#64748B]">
              {totalPages > 1 ? `Page ${pageNumber} of ${totalPages}` : ""}
            </span>
            {effectiveShowWatermark && (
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
            )}
          </footer>
        )}
      </div>
    </div>
  );
}
