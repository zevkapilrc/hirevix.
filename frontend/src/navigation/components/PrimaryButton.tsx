"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PrimaryButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  icon?: React.ElementType;
  showArrow?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Hirevix PrimaryButton — Canonical Deep Navy Primary Brand CTA
 * Features Primary Brand (#102844), Hover (#1B1535), Active/Pressed (#0B1D33), text #FFFFFF
 */
export function PrimaryButton({
  href = "/resume-ai",
  onClick,
  children,
  icon: Icon,
  showArrow = false,
  className = "",
  size = "md",
}: PrimaryButtonProps) {
  const sizeClasses =
    size === "sm"
      ? "h-[34px] px-3 text-[13px] gap-1.5"
      : size === "lg"
        ? "h-[44px] px-5 text-[14.5px] gap-2.5 font-semibold"
        : "h-[38px] px-3.5 text-[13.5px] gap-2 font-medium";

  const content = (
    <>
      {Icon && (
        <Icon
          size={14}
          strokeWidth={2.2}
          className="shrink-0 transition-transform duration-150 group-hover:scale-110"
        />
      )}
      <span className="truncate">{children}</span>
      {showArrow && (
        <ArrowRight
          size={14}
          strokeWidth={2.2}
          className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  const baseClasses = `group inline-flex items-center justify-center rounded-[10px] bg-[#6941F5] hover:bg-[#1B1535] active:bg-[#0B1D33] text-white font-semibold tracking-tight transition-all duration-150 border border-[#0B1D33]/25 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 select-none no-underline cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#2B5A8F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] disabled:bg-[#FAF8FF] disabled:text-[#758196] disabled:cursor-not-allowed disabled:transform-none ${sizeClasses} ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={baseClasses}>
        {content}
      </button>
    );
  }

  return (
    <Link href={href} className={baseClasses}>
      {content}
    </Link>
  );
}

export default PrimaryButton;

