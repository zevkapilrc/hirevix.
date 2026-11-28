"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/src/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
  showMarkOnly?: boolean;
  isDark?: boolean;
  showText?: boolean;
  showBadge?: boolean;
  withContainerBadge?: boolean;
  iconColor?: string;
  forceWhiteText?: boolean;
}

export function HirevixMark({
  size = "md",
  className,
  color,
  isDark = false,
  ...props
}: {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  color?: string;
  isDark?: boolean;
  [key: string]: unknown;
}) {
  const sizes = {
    sm: "w-7 h-7",
    md: "w-8 h-8",
    lg: "w-10 h-10",
    xl: "w-12 h-12",
  };

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizes[size], "shrink-0", className)}
      {...props}
    >
      <defs>
        <linearGradient id="hirevixRoyalLavender" x1="2" y1="4" x2="34" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={color || "#9B82E6"} />
          <stop offset="55%" stopColor={color || "#8064D8"} />
          <stop offset="100%" stopColor={color || "#583DB2"} />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="9"
        fill={isDark ? "#251F47" : "#F4F1FC"}
        stroke={isDark ? "rgba(255,255,255,0.14)" : "#E2DAF7"}
        strokeWidth="1.2"
      />
      <path
        d="M10.5 11.5V24.5M10.5 18H19.5M19.5 11.5L26 18L19.5 24.5"
        stroke="url(#hirevixRoyalLavender)"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25.5" cy="11.5" r="2.2" fill="#8064D8" />
    </svg>
  );
}

export function HirevixLogo({
  className,
  size = "md",
  href = "/",
  showMarkOnly = false,
  showText = true,
  isDark = false,
  forceWhiteText = false,
  iconColor,
}: LogoProps) {
  const textSizes = {
    sm: "text-[17px]",
    md: "text-[20px]",
    lg: "text-[24px]",
    xl: "text-[28px]",
  };

  const displayWordmark = showText && !showMarkOnly;
  const whiteInk = isDark || forceWhiteText;

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 select-none group", className)}>
      <HirevixMark size={size} isDark={whiteInk} color={iconColor} />
      {displayWordmark && (
        <span
          className={cn(
            "font-display font-bold tracking-[-0.03em] leading-none transition-colors",
            textSizes[size],
            whiteInk ? "text-white" : "text-[#17132B] group-hover:text-[#6C4EC7]"
          )}
        >
          hirevix
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center no-underline focus:outline-none">
        {content}
      </Link>
    );
  }

  return content;
}

export default HirevixLogo;
