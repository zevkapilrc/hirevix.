"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { NavItem } from "../types";
import { CategoryIcon } from "./CategoryIcon";

interface MegaMenuItemProps {
  item: NavItem;
  categoryKey?: string;
  onClick?: () => void;
  className?: string;
}

export function MegaMenuItem({
  item,
  categoryKey,
  onClick,
  className = "",
}: MegaMenuItemProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onClick}
      role="menuitem"
      tabIndex={0}
      className={`group relative flex items-start gap-3 p-2.5 rounded-[10px] transition-all duration-150 no-underline select-none outline-none focus-visible:ring-2 focus-visible:ring-[#6941F5]/30 hover:bg-[#EEE9E0] ${className}`}
    >
      {/* ── Category Icon Container ── */}
      {Icon && (
        <CategoryIcon
          icon={Icon}
          categoryKey={item.categoryKey || categoryKey}
          className="mt-0.5"
        />
      )}

      {/* ── Text Content ── */}
      <div className="flex-1 min-w-0 pr-1">
        <div className="flex items-center gap-2">
          <span className="text-[13.5px] font-semibold text-[#1B1535] tracking-[-0.01em] transition-colors duration-150 group-hover:text-[#6941F5] truncate">
            {item.label}
          </span>
          {item.badge && (
            <span className="text-[9.5px] font-bold px-1.5 py-0.2 rounded-full bg-[#FAF8FF] text-[#6B6585] border border-[#E7E3F5]/50 shrink-0 tracking-tight leading-none">
              {item.badge}
            </span>
          )}
        </div>

        {item.description && (
          <p className="text-[12px] text-[#6B6585] leading-[1.38] mt-[3px] line-clamp-1 font-normal transition-colors duration-150 group-hover:text-[#1B1535]">
            {item.description}
          </p>
        )}
      </div>

      {/* ── Optional Template Thumbnail Preview ── */}
      {item.thumbnail && (
        <div className="hidden sm:block shrink-0 w-9 h-12 rounded-[6px] border border-[#E7E3F5] bg-white overflow-hidden shadow-2xs group-hover:border-[#E7E3F5] transition-all">
          <img
            src={item.thumbnail}
            alt={item.label}
            aria-hidden="true"
            className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200 bg-white"
            loading="lazy"
          />
        </div>
      )}

      {/* ── Subtle Hover Chevron ── */}
      {!item.thumbnail && (
        <div className="self-center shrink-0 pr-1 text-[#6B6585] group-hover:text-[#6941F5] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-150">
          <ChevronRight size={13} strokeWidth={2.2} />
        </div>
      )}
    </Link>
  );
}

export default MegaMenuItem;
