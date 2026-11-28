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
}

export function HirevixMark({
  size = "md",
  className,
  ...props
}: {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  color?: string;
  [key: string]: any;
}) {
  const sizeMap = {
    sm: "w-6 h-6 rounded-[7px]",
    md: "w-8 h-8 rounded-[9px]",
    lg: "w-10 h-10 rounded-[11px]",
    xl: "w-12 h-12 rounded-[13px]",
  };

  const svgSize = {
    sm: 13,
    md: 17,
    lg: 21,
    xl: 25,
  };

  return (
    <div
      className={cn(
        "bg-[#09090B] dark:bg-[#5B3FD9] flex items-center justify-center shadow-[0_1px_2px_rgba(9,9,11,0.18)] text-white shrink-0 select-none transition-transform duration-150 hover:scale-[1.03] border border-white/10",
        sizeMap[size],
        className
      )}
      aria-hidden="true"
      {...props}
    >
      <svg
        width={svgSize[size]}
        height={svgSize[size]}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4.5 7.5L10.5 17.5C11.1 18.5 12.9 18.5 13.5 17.5L19.5 7.5"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 15L16.5 7.5"
          stroke="#A78BFA"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function HirevixLogo({
  className,
  size = "md",
  href = "/",
  showMarkOnly = false,
  isDark = false,
}: LogoProps) {
  const textSizeMap = {
    sm: "text-lg tracking-tight",
    md: "text-[21px] tracking-[-0.03em]",
    lg: "text-3xl tracking-[-0.03em]",
    xl: "text-4xl tracking-[-0.04em]",
  };

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 group cursor-pointer", className)}>
      <HirevixMark size={size} />
      {!showMarkOnly && (
        <span
          className={cn(
            "font-sans font-bold transition-colors lowercase select-none flex items-center tracking-tight",
            textSizeMap[size],
            isDark ? "text-white" : "text-[#09090B] dark:text-white"
          )}
        >
          hire
          <span className="relative inline-flex items-center">
            <span className={isDark ? "text-[#A78BFA]" : "text-[#5B3FD9]"}>v</span>
          </span>
          ix
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="Hirevix Home"
        className="no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3FD9] rounded-[8px]"
      >
        {content}
      </Link>
    );
  }

  return content;
}

export default HirevixLogo;
