import sys, os
sys.path.insert(0, os.path.abspath('scripts'))
import extracted_paths as ep

output_path = r'frontend/src/components/shared/HirevixLogo.tsx'

content = f'''"use client";

import React from "react";
import Link from "next/link";
import {{"motion"}} from "framer-motion";

/* ── Canonical Hirevix Unified Silhouette Path ── */
export const HIREVIX_LOGO_PATH =
  "{ep.UNIFIED_MARK}";

/* ── Canonical Hirevix 3D Faceted Logo Paths ── */
export const HIREVIX_DARK_FACET_PATH =
  "{ep.DARK_FACET}";

export const HIREVIX_LIGHT_FACET_PATH =
  "{ep.LIGHT_FACET}";

/* ── Canonical Hirevix Bold Geometric Wordmark Path ── */
export const HIREVIX_WORDMARK_PATH =
  "{ep.WORDMARK}";

/* ── Canonical Hirevix Official Logo Mark Component ── */
export function ExecutiveCartTieLogo({{
  className = "w-8 h-8 sm:w-8.5 sm:h-8.5",
  color = "var(--hx-primary, #4B0414)",
  faceted = true,
}}: {{
  className?: string;
  color?: string;
  faceted?: boolean;
}}) {{
  const isWhiteOrMono =
    color === "#FFFFFF" ||
    color === "#FFF" ||
    color === "white" ||
    color === "#ffffff" ||
    !faceted;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      className={{`${{className}} transition-transform duration-200 shrink-0`}}
      aria-label="Hirevix"
    >
      {{isWhiteOrMono ? (
        <path
          d={{HIREVIX_LOGO_PATH}}
          fill={{color}}
          fillRule="evenodd"
        />
      ) : (
        <>
          <path
            d={{HIREVIX_DARK_FACET_PATH}}
            fill={{color.startsWith("#") ? color : "#4B0414"}}
            fillRule="evenodd"
          />
          <path
            d={{HIREVIX_LIGHT_FACET_PATH}}
            fill="#7F2738"
            fillRule="evenodd"
          />
        </>
      )}}
    </svg>
  );
}}

// Canonical alias
export const HirevixOfficialLogo = ExecutiveCartTieLogo;

/* ── Hirevix Bespoke Wordmark Component ── */
export function HirevixWordmark({{
  className = "h-[25px] w-auto",
  color = "currentColor",
  isDark = false,
}}: {{
  className?: string;
  color?: string;
  isDark?: boolean;
}}) {{
  const fillColor = isDark ? "#FFFFFF" : color;
  return (
    <svg
      viewBox="0 0 {ep.VIEW_W} {ep.VIEW_H}"
      fill={{fillColor}}
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      className={{`${{className}} shrink-0 transition-colors select-none`}}
      aria-label="Hirevix"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d={{HIREVIX_WORDMARK_PATH}}
      />
    </svg>
  );
}}

interface HirevixLogoProps {{
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  showBadge?: boolean;
  withContainerBadge?: boolean;
  href?: string;
  className?: string;
  iconColor?: string;
  isDark?: boolean;
  forceWhiteText?: boolean;
}}

export function HirevixLogo({{
  size = "md",
  showText = true,
  showBadge = false,
  withContainerBadge = false,
  href = "/",
  className = "",
  iconColor,
  isDark = false,
  forceWhiteText = false,
}}: HirevixLogoProps) {{
  const effectiveIconColor =
    iconColor ||
    (withContainerBadge || isDark
      ? "#FFFFFF"
      : "var(--hx-primary, #4B0414)");
  const isWhiteText = forceWhiteText || isDark;

  const svgSizes = {{
    sm: "w-7 h-7 sm:w-7.5 sm:h-7.5",
    md: "w-8 h-8 sm:w-8.5 sm:h-8.5",
    lg: "w-10 h-10 sm:w-10.5 sm:h-10.5",
    xl: "w-12 h-12 sm:w-13 sm:h-13",
  }};

  const containerSizes = {{
    sm: "w-7 h-7 rounded-[8px]",
    md: "w-8 h-8 rounded-[9px]",
    lg: "w-10 h-10 rounded-[11px]",
    xl: "w-12 h-12 rounded-[13px]",
  }};

  const markInContainerSizes = {{
    sm: "w-4.5 h-4.5",
    md: "w-5 h-5",
    lg: "w-6 h-6",
    xl: "w-7.5 h-7.5",
  }};

  const wordmarkSizes = {{
    sm: "h-[19px] sm:h-[21px]",
    md: "h-[23px] sm:h-[24px]",
    lg: "h-[27px] sm:h-[29px]",
    xl: "h-[33px] sm:h-[35px]",
  }};

  const badgeSizes = {{
    sm: "text-[9px] px-1.5 py-0.5",
    md: "text-[10px] px-2 py-0.5",
    lg: "text-[11px] px-2 py-0.5",
    xl: "text-xs px-2.5 py-1",
  }};

  const content = (
    <div className={{`inline-flex items-center gap-2.5 select-none ${{className}}`}}>
      {{/* Official Enhanced Logo Mark */}}
      <div className="shrink-0 flex items-center justify-center">
        {{withContainerBadge ? (
          <div
            className={{`${{containerSizes[size]}} bg-[#4B0414] border border-[#60051A] shadow-xs flex items-center justify-center shrink-0`}}
          >
            <ExecutiveCartTieLogo
              className={{markInContainerSizes[size]}}
              color="#FFFFFF"
              faceted={{false}}
            />
          </div>
        ) : (
          <ExecutiveCartTieLogo
            className={{svgSizes[size]}}
            color={{effectiveIconColor}}
            faceted={{!isDark && !iconColor}}
          />
        )}}
      </div>

      {{/* Bespoke Geometric Wordmark */}}
      {{showText && (
        <div className="flex items-center self-center leading-none">
          <HirevixWordmark
            className={{`${{wordmarkSizes[size]}} ${{
              isWhiteText ? "text-white" : "text-[var(--hx-text)]"
            }} transition-colors`}}
            isDark={{isWhiteText}}
          />

          {{showBadge && (
            <span
              className={{`rounded-full font-sans font-semibold ml-2 ${{badgeSizes[size]}} bg-[var(--hx-primary-soft)] text-[var(--hx-primary)] border border-[var(--hx-primary)]/15 leading-none shrink-0`}}
            >
              OS
            </span>
          )}}
        </div>
      )}}
    </div>
  );

  if (href) {{
    return (
      <Link
        href={{href}}
        className="inline-flex items-center focus:outline-hidden rounded-md focus-visible:ring-2 focus-visible:ring-burgundy-500/20 no-underline"
      >
        {{content}}
      </Link>
    );
  }}

  return content;
}}

export default HirevixLogo;
'''

with open(output_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated frontend/src/components/shared/HirevixLogo.tsx successfully!")
