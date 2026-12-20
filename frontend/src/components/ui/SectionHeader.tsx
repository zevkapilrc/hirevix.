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
 * Uses official Manrope (600) section heading + Inter (400) body copy + Geist Mono (400) eyebrow.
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
        <span className="type-tech-label font-mono text-xs font-normal text-[#28252D] uppercase tracking-widest mb-3 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC]">
          {eyebrow}
        </span>
      )}

      {/* Main Title */}
      <h2
        data-typography-role="section-heading"
        className="type-section-heading font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#28252D] tracking-tight leading-[1.15] pb-1"
      >
        {typeof title === "string" && accentWord && title.includes(accentWord) ? (
          <>
            {title.split(accentWord)[0]}
            <span className="text-[#5F4A8B]">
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
        <p className="type-body font-sans text-base sm:text-lg text-[#4A3F45] font-normal leading-relaxed mt-4 max-w-[64ch]">
          {subtitle || description}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
