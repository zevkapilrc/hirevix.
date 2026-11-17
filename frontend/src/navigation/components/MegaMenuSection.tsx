"use client";

import React from "react";
import { NavDropdownCategory } from "../types";
import { MegaMenuItem } from "./MegaMenuItem";

interface MegaMenuSectionProps {
  category: NavDropdownCategory;
  categoryKey?: string;
  onItemClick?: () => void;
  className?: string;
}

export function MegaMenuSection({
  category,
  categoryKey,
  onItemClick,
  className = "",
}: MegaMenuSectionProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {category.title && (
        <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8C827A] pb-1.5 mb-1 border-b border-[#ECE7E2]/60 select-none">
          {category.title}
        </div>
      )}

      <div className="space-y-0.5">
        {category.items.map((item) => (
          <MegaMenuItem
            key={item.id}
            item={item}
            categoryKey={categoryKey}
            onClick={onItemClick}
          />
        ))}
      </div>
    </div>
  );
}

export default MegaMenuSection;
