"use client";

import React from "react";
import { PersonalBrandingTemplate } from "../registry/personal-branding-registry";

interface BrandingBannerPreviewProps {
  template: PersonalBrandingTemplate;
  name?: string;
  designation?: string;
  tagline?: string;
  email?: string;
  compact?: boolean;
}

export function BrandingBannerPreview({
  template,
  name = "Elsa",
  designation = "Senior Product Engineer",
  tagline = "Distributed Systems Â· AI Products Â· A4 Precision",
  email = "elsa@hirevix.ai",
  compact = false,
}: BrandingBannerPreviewProps) {
  const style = template.bannerStyle || {
    bgFrom: "#5F4A8B",
    bgTo: "#2D2147",
    accent: "#FEF8D4",
    textColor: "#FFFFFF",
    pattern: "grid" as const,
  };

  if (template.subcategory === "linkedin-banner" || template.subcategory === "business-card") {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[#E6E1EC] flex flex-col justify-between ${
          compact ? "aspect-[16/9] p-4" : "aspect-[4/1] p-6 sm:p-8"
        }`}
        style={{
          background: `linear-gradient(135deg, ${style.bgFrom} 0%, ${style.bgTo} 100%)`,
          color: style.textColor,
        }}
      >
        {/* Subtle Architectural Geometry Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              style.pattern === "dots"
                ? `radial-gradient(${style.accent} 1.2px, transparent 1.2px)`
                : style.pattern === "grid"
                ? `linear-gradient(to right, ${style.accent}33 1px, transparent 1px), linear-gradient(to bottom, ${style.accent}33 1px, transparent 1px)`
                : "none",
            backgroundSize: style.pattern === "dots" ? "14px 14px" : "24px 24px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider border"
            style={{ borderColor: `${style.accent}55`, color: style.accent }}
          >
            {template.dimensions || "1584 x 396 px"}
          </span>
          <span className="text-[9px] font-mono opacity-80">{template.exportFormat || "PNG"}</span>
        </div>

        <div className="relative z-10 space-y-1 text-left">
          <div className={`${compact ? "text-sm" : "text-xl sm:text-2xl"} font-display font-bold tracking-tight leading-tight`}>
            {name}
          </div>
          <div className={`${compact ? "text-[11px]" : "text-xs sm:text-sm"} font-semibold`} style={{ color: style.accent }}>
            {designation}
          </div>
          <div className={`${compact ? "text-[10px] line-clamp-1" : "text-xs"} opacity-85`}>
            {tagline}
          </div>
        </div>
      </div>
    );
  }

  if (template.subcategory === "email-signature") {
    return (
      <div className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 text-left space-y-2 shadow-2xs">
        <div className="flex items-center gap-3">
          <div
            className="w-1 self-stretch rounded-full shrink-0"
            style={{ backgroundColor: style.bgFrom }}
          />
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#28252D]">{name}</div>
            <div className="text-xs font-semibold" style={{ color: style.bgFrom }}>
              {designation}
            </div>
            <div className="mt-1.5 text-[11px] font-mono text-[#575163] truncate">
              {email} Â· linkedin.com/in/elsa
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 text-left space-y-2 shadow-2xs">
      <div className="flex items-center justify-between gap-2">
        <span className="px-2 py-0.5 rounded-full bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] text-[9.5px] font-mono font-bold uppercase">
          {template.subcategoryLabel}
        </span>
        <span className="text-[10px] font-mono text-[#7E778B]">{template.wordCountEstimate}</span>
      </div>
      <p className="text-[11px] text-[#575163] leading-relaxed line-clamp-4 m-0 font-serif">
        {template.contentTemplate
          .replace(/\{\{candidate\.name\}\}/g, name)
          .replace(/\{\{candidate\.role\}\}/g, designation)
          .replace(/\{\{candidate\.primarySkill\}\}/g, "Distributed Systems")
          .replace(/\{\{candidate\.skills\}\}/g, "TypeScript, Python, React")
          .replace(/\{\{candidate\.experienceYears\}\}/g, "5+ years")
          .replace(/\{\{candidate\.college\}\}/g, "IIT Madras")
          .replace(/\{\{candidate\.degree\}\}/g, "B.Tech CS")
          .replace(/\{\{candidate\.topProject\}\}/g, "High-Throughput API Mesh")
          .replace(/\{\{candidate\.location\}\}/g, "Bengaluru, India")
          .replace(/\{\{candidate\.email\}\}/g, email)
          .replace(/\{\{target\.role\}\}/g, designation)
          .replace(/\{\{target\.company\}\}/g, "Leading Tech Teams")}
      </p>
    </div>
  );
}
