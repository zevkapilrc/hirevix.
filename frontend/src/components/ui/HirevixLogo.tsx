"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/src/lib/utils";

export interface HirevixLogoProps {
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
    <img
      src={isDark ? "/images/brand/hirevix-mark-light.png" : "/images/brand/hirevix-mark-dark.png"}
      alt="hirevix. mark"
      className={cn(sizes[size], "object-contain shrink-0 select-none block", className)}
      {...(props as React.ImgHTMLAttributes<HTMLImageElement>)}
    />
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
}: HirevixLogoProps) {
  const textSizes = {
    sm: "text-[18px]",
    md: "text-[21px]",
    lg: "text-[25px]",
    xl: "text-[30px]",
  };

  const displayWordmark = showText && !showMarkOnly;
  const whiteInk = Boolean(isDark || forceWhiteText);

  const content = (
    <span className={cn("inline-flex items-center gap-2 select-none group", className)}>
      <HirevixMark size={size} isDark={whiteInk} />
      {displayWordmark && (
        <span
          className={cn(
            "font-bold tracking-[-0.035em] leading-none transition-colors",
            textSizes[size],
            whiteInk ? "text-[#FFFFFF]" : "text-[#28252D] group-hover:text-[#5F4A8B]"
          )}
          style={{ fontFamily: 'var(--font-sora), "Sora", sans-serif' }}
        >
          hirevix<span className="text-[#34D399]">.</span>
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
