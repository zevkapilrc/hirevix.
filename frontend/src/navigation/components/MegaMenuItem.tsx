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
      className={`group relative flex items-start gap-3 p-2.5 rounded-[10px] transition-all duration-150 no-underline select-none outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B]/30 hover:bg-[#F7F5F2] ${className}`}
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
          <span className="text-[13.5px] font-semibold text-[#28252D] tracking-[-0.01em] transition-colors duration-150 group-hover:text-[#5F4A8B] truncate">
            {item.label}
          </span>
          {item.badge && (
            <span className="text-[9.5px] font-bold px-1.5 py-0.2 rounded-full bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC]/50 shrink-0 tracking-tight leading-none">
              {item.badge}
            </span>
          )}
        </div>

        {item.description && (
          <p className="text-[12px] text-[#7E778B] leading-[1.38] mt-[3px] line-clamp-1 font-normal transition-colors duration-150 group-hover:text-[#28252D]">
            {item.description}
          </p>
        )}
      </div>

      {/* ── Optional Template Thumbnail Preview ── */}
      {item.thumbnail && (
        <div className="hidden sm:block shrink-0 w-9 h-12 rounded-[6px] border border-[#E6E1EC] bg-[#FFFFFF] overflow-hidden shadow-2xs group-hover:border-[#E6E1EC] transition-all">
          <img
            src={item.thumbnail}
            alt={item.label}
            aria-hidden="true"
            className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200 bg-[#FFFFFF]"
            loading="lazy"
          />
        </div>
      )}

      {/* ── Subtle Hover Chevron ── */}
      {!item.thumbnail && (
        <div className="self-center shrink-0 pr-1 text-[#7E778B] group-hover:text-[#5F4A8B] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-150">
          <ChevronRight size={13} strokeWidth={2.2} />
        </div>
      )}
    </Link>
  );
}

export default MegaMenuItem;
