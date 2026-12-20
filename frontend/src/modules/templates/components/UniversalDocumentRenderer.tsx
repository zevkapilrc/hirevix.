"use client";

import React from "react";
import { TEMPLATE_THEMES, TemplateFont, TemplateSpacing } from "../types/template-types";
import { getFontFamilyCSS } from "./ResumeTemplateRenderer";
import { VariableContext, DEFAULT_VARIABLE_CONTEXT, interpolateSmartVariables } from "../engine/variable-engine";

export interface UniversalDocumentRendererProps {
  content: string;
  subject?: string;
  categoryLabel?: string;
  title?: string;
  context?: VariableContext;
  themeId?: string;
  font?: TemplateFont;
  spacing?: TemplateSpacing;
  isThumbnail?: boolean;
  scale?: number;
  highlightVariables?: boolean;
  className?: string;
}

export function UniversalDocumentRenderer({
  content,
  subject,
  categoryLabel,
  title,
  context = DEFAULT_VARIABLE_CONTEXT,
  themeId = "burgundy",
  font = "Inter",
  spacing = "normal",
  isThumbnail = false,
  scale = 1,
  highlightVariables = false,
  className = "",
}: UniversalDocumentRendererProps) {
  const theme = TEMPLATE_THEMES[themeId] || TEMPLATE_THEMES.burgundy;
  const fontFamily = getFontFamilyCSS(font);

  // If highlightVariables is true, keep tokens but colorize them; otherwise interpolate
  const processedContent = highlightVariables ? content : interpolateSmartVariables(content, context);
  const processedSubject = subject ? (highlightVariables ? subject : interpolateSmartVariables(subject, context)) : "";

  const spacingClass = {
    compact: "space-y-2.5 text-[12px] leading-[1.5]",
    normal: "space-y-4 text-[13px] leading-[1.65]",
    relaxed: "space-y-5 text-[14px] leading-[1.8]",
  }[spacing];

  // Helper to render text with paragraphs and optional variable badges
  const renderParagraphs = (text: string) => {
    return text.split("\n\n").map((para, idx) => {
      // Check if paragraph is bullet list
      if (para.includes("•") || para.includes("- ")) {
        const lines = para.split("\n");
        return (
          <ul key={idx} className="space-y-1 list-disc pl-5 my-2 text-[#171717]">
            {lines.map((line, lIdx) => (
              <li key={lIdx} className="pl-1">
                {line.replace(/^[•\-]\s*/, "")}
              </li>
            ))}
          </ul>
        );
      }

      return (
        <p key={idx} className="text-[#171717] whitespace-pre-wrap">
          {para}
        </p>
      );
    });
  };

  return (
    <div
      style={{
        fontFamily,
        width: isThumbnail ? "794px" : "100%",
        maxWidth: "840px",
        minHeight: isThumbnail ? "1123px" : "600px",
        transform: isThumbnail ? `scale(${scale})` : undefined,
        transformOrigin: isThumbnail ? "top left" : undefined,
      }}
      className={`bg-white shadow-[0_4px_20px_rgba(23,23,23,0.06)] border border-[#E4E2DE] text-[#171717] rounded-xl relative transition-all ${
        isThumbnail ? "" : "p-8 sm:p-12"
      } ${className}`}
    >
      {/* Top Document Header Accent Strip */}
      <div
        className="h-1.5 w-full rounded-t-xl absolute top-0 left-0 right-0"
        style={{ backgroundColor: theme.primary }}
      />

      <div className={isThumbnail ? "p-8 space-y-6" : "space-y-6"}>
        
        {/* Optional Document Type Badge & Title */}
        {(categoryLabel || title) && (
          <div className="border-b border-[#E4E2DE] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              {categoryLabel && (
                <span
                  className="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border mb-1 inline-block"
                  style={{
                    backgroundColor: theme.primary + "12",
                    borderColor: theme.primary + "30",
                    color: theme.primary,
                  }}
                >
                  {categoryLabel}
                </span>
              )}
              {title && (
                <h2 className="text-xl font-bold text-[#171717] tracking-tight">{title}</h2>
              )}
            </div>

            <div className="text-[11px] text-[#73706D] font-mono">
              Hirevix. Smart Document
            </div>
          </div>
        )}

        {/* Email Header Block if Subject exists */}
        {processedSubject && (
          <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E7E3F5] space-y-1.5 text-xs font-mono">
            <div className="flex items-center gap-2 text-[#51607A]">
              <span className="font-bold text-[#0B1220] min-w-[55px]">Subject:</span>
              <span className="font-semibold text-[#0B1220]">{processedSubject}</span>
            </div>
            <div className="flex items-center gap-2 text-[#51607A]">
              <span className="font-bold text-[#0B1220] min-w-[55px]">From:</span>
              <span>{context.candidate.name} &lt;{context.candidate.email}&gt;</span>
            </div>
          </div>
        )}

        {/* Main Body Content */}
        <div className={`text-[#171717] font-normal ${spacingClass}`}>
          {renderParagraphs(processedContent)}
        </div>

      </div>
    </div>
  );
}
