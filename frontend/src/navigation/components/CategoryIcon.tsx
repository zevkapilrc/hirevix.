"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { NavigationCategoryKey } from "../theme";

interface CategoryIconProps {
  icon: React.ElementType | LucideIcon;
  categoryKey?: NavigationCategoryKey | string;
  size?: number; // default 18
  strokeWidth?: number; // default 1.9
  className?: string;
}

export function CategoryIcon({
  icon: Icon,
  size = 18,
  strokeWidth = 1.9,
  className = "",
}: CategoryIconProps) {
  return (
    <div
      className={`w-[34px] h-[34px] min-w-[34px] min-h-[34px] rounded-[8px] bg-[#EEE9E0] group-hover:bg-[#FAF8FF] border border-[#E7E3F5] group-hover:border-[#E7E3F5] flex items-center justify-center shrink-0 transition-all duration-150 text-[#6B6585] group-hover:text-[#6941F5] shadow-2xs ${className}`}
      aria-hidden="true"
    >
      <Icon
        size={size}
        strokeWidth={strokeWidth}
        className="transition-colors duration-150"
      />
    </div>
  );
}

export default CategoryIcon;
