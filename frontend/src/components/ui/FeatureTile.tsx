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
  default: { border: "hover:border-[#5F4A8B]", bg: "bg-[#FFFFFF]", iconText: "text-[#28252D]" },
  resume: { border: "hover:border-[#5F4A8B]", bg: "bg-[#FDF4F6]", iconText: "text-[#5F4A8B]" },
  career: { border: "hover:border-[#5F4A8B]", bg: "bg-[#F2F4FD]", iconText: "text-[#5F4A8B]" },
  jobs: { border: "hover:border-[#10B981]", bg: "bg-[#EFF8F7]", iconText: "text-[#10B981]" },
  interview: { border: "hover:border-[#C98A1B]", bg: "bg-[#FDF9F0]", iconText: "text-[#C98A1B]" },
  learning: { border: "hover:border-[#7A4FC2]", bg: "bg-[#F7F4FD]", iconText: "text-[#7A4FC2]" },
  skillgap: { border: "hover:border-[#E0603F]", bg: "bg-[#FDF5F2]", iconText: "text-[#E0603F]" },
};

/**
 * Hirevix. Feature Tile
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
      className={`p-6 sm:p-7 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-navy-sm hover:shadow-navy-md transition-all duration-200 flex flex-col justify-between group ${accent.border} ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          {icon && (
            <div className={`w-11 h-11 rounded-xl ${accent.bg} ${accent.iconText} flex items-center justify-center shrink-0 shadow-xs transition-transform group-hover:scale-105`}>
              {icon}
            </div>
          )}

          {badge && (
            <span className="type-tech-label font-mono text-[11px] font-normal px-2.5 py-0.5 rounded-full bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]">
              {badge}
            </span>
          )}
        </div>

        <h3
          data-typography-role="section-heading"
          className="type-section-heading font-heading text-xl font-semibold text-[#28252D] tracking-tight group-hover:text-[#5F4A8B] transition-colors"
        >
          {title}
        </h3>

        <p className="type-body font-sans font-normal text-sm text-[#4A3F45] leading-relaxed mt-2">
          {description}
        </p>

        {children && <div className="mt-4">{children}</div>}
      </div>

      {ctaText && (
        <div className="mt-5 pt-3 border-t border-[#E6E1EC]/60 flex items-center text-xs font-semibold text-[#28252D] group-hover:text-[#28252D]">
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
