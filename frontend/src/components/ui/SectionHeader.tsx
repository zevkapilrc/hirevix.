"use client";

import React from "react";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string | React.ReactNode;
  subtitle?: string | React.ReactNode;
  description?: string;
  align?: "left" | "center";
  accentWord?: string;
  className?: string;
}

/**
 * Hirevix Section Header
 * Editorial serif headline in Fraunces, descender clearance, max 64ch body.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  description,
  align = "center",
  accentWord,
  className = "",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className={`flex flex-col max-w-3xl mb-12 sm:mb-16 ${alignClass} ${className}`}>
      {/* Optional Eyebrow (Used with restraint per design guidelines) */}
      {eyebrow && (
        <span className="font-mono text-xs font-semibold text-[#17143F] uppercase tracking-widest mb-3 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#CFD7E2]">
          {eyebrow}
        </span>
      )}

      {/* Main Title */}
      <h2
        className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#120D2B] tracking-tight leading-[1.15] pb-1"
        style={{ fontWeight: 800, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
      >
        {typeof title === "string" && accentWord && title.includes(accentWord) ? (
          <>
            {title.split(accentWord)[0]}
            <span className="text-[#17143F] italic font-normal">
              {accentWord}
            </span>
            {title.split(accentWord)[1]}
          </>
        ) : (
          title
        )}
      </h2>

      {/* Subtitle / Descriptive Prose (Max 64ch) */}
      {(subtitle || description) && (
        <p className="font-sans text-base sm:text-lg text-[#4A3F45] leading-relaxed mt-4 max-w-[64ch]">
          {subtitle || description}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
