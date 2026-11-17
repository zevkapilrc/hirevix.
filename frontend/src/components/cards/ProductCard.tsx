"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type CardAccent = "resume" | "radar" | "interview" | "jobs" | "skills" | "tools";

const ACCENT_MAP: Record<CardAccent, { tint: string; ink: string; borderHover: string; borderFocus: string }> = {
  resume: {
    tint: "bg-[#FAF8FF]",
    ink: "text-[#5B3FD9]",
    borderHover: "hover:border-[#4F46E5]",
    borderFocus: "focus-visible:ring-[#4F46E5]",
  },
  radar: {
    tint: "bg-[#FAF8FF]",
    ink: "text-[#0D9488]",
    borderHover: "hover:border-[#0D9488]",
    borderFocus: "focus-visible:ring-[#0D9488]",
  },
  interview: {
    tint: "bg-[#FAF8FF]",
    ink: "text-[#D97706]",
    borderHover: "hover:border-[#F59E0B]",
    borderFocus: "focus-visible:ring-[#F59E0B]",
  },
  jobs: {
    tint: "bg-[#FAF8FF]",
    ink: "text-[#16A34A]",
    borderHover: "hover:border-[#10B981]",
    borderFocus: "focus-visible:ring-[#10B981]",
  },
  skills: {
    tint: "bg-[#F0ECFF]",
    ink: "text-[#5B3FD9]",
    borderHover: "hover:border-[#6941F5]",
    borderFocus: "focus-visible:ring-[#6941F5]",
  },
  tools: {
    tint: "bg-[#FAF8FF]",
    ink: "text-[#DC2626]",
    borderHover: "hover:border-[#DC2626]",
    borderFocus: "focus-visible:ring-[#DC2626]",
  },
};

const SIZE_MAP = {
  "1x1": "col-span-1 row-span-1",
  "2x1": "col-span-1 md:col-span-2 row-span-1",
  "1x2": "col-span-1 row-span-2",
  "2x2": "col-span-1 md:col-span-2 row-span-2",
};

export interface ProductCardProps {
  title: string;
  description: string;
  accent: CardAccent;
  icon: React.ReactNode;
  size?: "1x1" | "2x1" | "1x2" | "2x2";
  widget?: React.ReactNode;
  href?: string;
  linkText?: string;
  className?: string;
}

export function ProductCard({
  title,
  description,
  accent,
  icon,
  size = "1x1",
  widget,
  href,
  linkText = "Explore feature",
  className,
}: ProductCardProps) {
  const colors = ACCENT_MAP[accent];

  return (
    <div
      tabIndex={0}
      className={cn(
        "group relative flex flex-col justify-between rounded-[14px] bg-white border border-[#FAF8FF]",
        "p-5 sm:p-7 transition-all duration-200 select-none",
        "hover:-translate-y-1 hover:shadow-md active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        colors.borderHover,
        colors.borderFocus,
        SIZE_MAP[size],
        className
      )}
    >
      {/* Top Header: 40px Icon Chip + Title + Description */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div
            className={cn(
              "w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105",
              colors.tint,
              colors.ink
            )}
          >
            {icon}
          </div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6B6585] group-hover:text-[#6B6585] transition-colors">
            {accent.toUpperCase()}
          </span>
        </div>

        <div>
          <h3 className="font-ui font-semibold text-lg text-[#120D2B] tracking-tight group-hover:text-[#6941F5] transition-colors">
            {title}
          </h3>
          <p className="font-ui text-[15px] leading-relaxed text-[#6B6585] mt-1 line-clamp-2">
            {description}
          </p>
        </div>
      </div>

      {/* Middle Interactive Widget Stage (if provided) */}
      {widget && <div className="my-5 w-full flex-1 flex items-center justify-center">{widget}</div>}

      {/* Footer Link */}
      {href && (
        <div className="pt-3 border-t border-[#FAF8FF]/60 flex items-center justify-between">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 font-ui text-xs font-semibold text-[#120D2B] group-hover:text-[#6941F5] transition-colors no-underline"
          >
            <span>{linkText}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
