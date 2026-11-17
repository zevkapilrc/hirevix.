"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ModuleColor } from "./Tag";

export interface FeatureTileProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  badge?: string;
  module?: ModuleColor;
  href?: string;
  ctaText?: string;
  className?: string;
  children?: React.ReactNode;
}

const MODULE_ACCENT_MAP: Record<ModuleColor, { border: string; bg: string; iconText: string }> = {
  default: { border: "hover:border-[#3D66A8]", bg: "bg-[#FAF8FF]", iconText: "text-[#17143F]" },
  resume: { border: "hover:border-[#3D66A8]", bg: "bg-[#FDF4F6]", iconText: "text-[#3D66A8]" },
  career: { border: "hover:border-[#6941F5]", bg: "bg-[#F2F4FD]", iconText: "text-[#6941F5]" },
  jobs: { border: "hover:border-[#10B981]", bg: "bg-[#EFF8F7]", iconText: "text-[#10B981]" },
  interview: { border: "hover:border-[#C98A1B]", bg: "bg-[#FDF9F0]", iconText: "text-[#C98A1B]" },
  learning: { border: "hover:border-[#7A4FC2]", bg: "bg-[#F7F4FD]", iconText: "text-[#7A4FC2]" },
  skillgap: { border: "hover:border-[#E0603F]", bg: "bg-[#FDF5F2]", iconText: "text-[#E0603F]" },
};

/**
 * Hirevix Feature Tile
 * Bento tile with 20px radius, 1px line border, subtle hover lift, and module accent icon.
 */
export function FeatureTile({
  title,
  description,
  icon,
  badge,
  module = "default",
  href,
  ctaText,
  className = "",
  children,
}: FeatureTileProps) {
  const accent = MODULE_ACCENT_MAP[module] || MODULE_ACCENT_MAP.default;

  const content = (
    <div
      className={`p-6 sm:p-7 rounded-[20px] bg-white border border-[#E5EAF1] shadow-navy-sm hover:shadow-navy-md transition-all duration-200 flex flex-col justify-between group ${accent.border} ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          {icon && (
            <div className={`w-11 h-11 rounded-xl ${accent.bg} ${accent.iconText} flex items-center justify-center shrink-0 shadow-xs transition-transform group-hover:scale-105`}>
              {icon}
            </div>
          )}

          {badge && (
            <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8FF] text-[#17143F] border border-[#CFD7E2]">
              {badge}
            </span>
          )}
        </div>

        <h3
          className="font-display text-xl font-bold text-[#120D2B] tracking-tight group-hover:text-[#6941F5] transition-colors"
          style={{ fontWeight: 800, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
        >
          {title}
        </h3>

        <p className="font-sans text-sm text-[#4A3F45] leading-relaxed mt-2">
          {description}
        </p>

        {children && <div className="mt-4">{children}</div>}
      </div>

      {ctaText && (
        <div className="mt-5 pt-3 border-t border-[#E5EAF1]/60 flex items-center text-xs font-semibold text-[#17143F] group-hover:text-[#1B1535]">
          <span>{ctaText}</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block no-underline h-full">
        {content}
      </Link>
    );
  }

  return content;
}

export default FeatureTile;
