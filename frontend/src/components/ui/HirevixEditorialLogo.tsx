"use client";

import React from "react";
import Link from "next/link";

export interface HirevixEditorialLogoProps {
  size?: "sm" | "md" | "lg";
  inverted?: boolean; // For wine-950 / dark backgrounds
  showBadge?: boolean;
  badgeText?: string;
  href?: string;
  className?: string;
}

const SIZES = {
  sm: { icon: "w-6 h-6", text: "text-lg", badge: "text-[10px] px-1.5 py-0.5" },
  md: { icon: "w-8 h-8", text: "text-xl", badge: "text-[11px] px-2 py-0.5" },
  lg: { icon: "w-10 h-10", text: "text-2xl", badge: "text-xs px-2.5 py-0.5" },
};

/**
 * Hirevix. Signature Logo:
 * Wordmark "hirevix" in Fraunces, lowercase, with the "v" as a small wine check/arrow notch (path-forward mark).
 * Favicon = wine rounded square with white "v".
 */
export function HirevixEditorialLogo({
  size = "md",
  inverted = false,
  showBadge = true,
  badgeText = "OS",
  href = "/",
  className = "",
}: HirevixEditorialLogoProps) {
  const { icon, text, badge } = SIZES[size];

  const content = (
    <div className={`inline-flex items-center gap-2 select-none group ${className}`}>
      {/* Icon: Navy rounded square with white path-forward notch "v" */}
      <div
        className={`${icon} rounded-lg flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105 ${
          inverted
            ? "bg-[#FFFFFF] text-[#28252D]"
            : "bg-[#5F4A8B] text-white"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4"
        >
          {/* Path-forward "v" arrow notch */}
          <path d="M6 9l5 6 7-9" />
        </svg>
      </div>

      {/* Wordmark: "hirevix" in crisp typography with navy forward accent */}
      <div className="flex items-baseline gap-1.5 leading-none">
        <span
          className={`font-sans tracking-tight font-bold ${text} ${
            inverted ? "text-white" : "text-[#28252D]"
          }`}
        >
          <span>hire</span>
          {/* Distinctive navy accent 'v' */}
          <span className={inverted ? "text-[#90B0D5]" : "text-[#28252D]"}>
            v
          </span>
          <span>ix</span>
        </span>

        {showBadge && (
          <span
            className={`font-mono font-semibold rounded-md uppercase tracking-wider ${badge} ${
              inverted
                ? "bg-white/10 text-white/90 border border-white/15"
                : "bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]"
            }`}
          >
            {badgeText}
          </span>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000000] rounded-lg">
        {content}
      </Link>
    );
  }

  return content;
}

export default HirevixEditorialLogo;
