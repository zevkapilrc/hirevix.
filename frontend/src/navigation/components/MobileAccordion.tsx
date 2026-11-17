"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  FileText,
  LayoutTemplate,
  Compass,
  Target,
  GraduationCap,
  Briefcase,
  Mic,
  Building2,
} from "lucide-react";
import { NavDropdownSection } from "../types";
import { CategoryIcon } from "./CategoryIcon";

interface MobileAccordionProps {
  section: NavDropdownSection;
  onNavigate?: () => void;
}

function getSectionIcon(key: string) {
  switch (key) {
    case "resume":
      return FileText;
    case "templates":
      return LayoutTemplate;
    case "tools":
      return Compass;
    case "career":
      return Target;
    case "learning":
      return GraduationCap;
    case "jobs":
      return Briefcase;
    case "interview":
      return Mic;
    case "organizations":
      return Building2;
    default:
      return Compass;
  }
}

export function MobileAccordion({ section, onNavigate }: MobileAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const SectionIcon = getSectionIcon(section.categoryKey);

  // Flatten items for concise mobile presentation
  const allItems = section.categories.flatMap((cat) => cat.items);

  return (
    <div className="border-b border-[#E9E2FF]/80 py-1">
      {/* ── Accordion Header Button ── */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between py-2.5 px-3 rounded-xl transition-all text-left group cursor-pointer border ${
          isOpen
            ? "bg-[#F0ECFF] border-[#6941F5]/25 text-[#6941F5] font-bold shadow-2xs"
            : "hover:bg-[#FAF8FF] border-transparent text-[#17143F] font-semibold"
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
              isOpen
                ? "bg-white text-[#6941F5] border-[#6941F5]/25 shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] group-hover:text-[#6941F5] group-hover:bg-white border-[#E9E2FF]"
            }`}
          >
            <SectionIcon size={16} strokeWidth={2} />
          </div>

          <span className="text-sm tracking-tight">
            {section.label}
          </span>
        </div>

        <ChevronDown
          size={16}
          className={`text-[#51607A] transition-transform duration-200 group-hover:text-[#6941F5] ${
            isOpen ? "rotate-180 text-[#6941F5]" : ""
          }`}
        />
      </button>

      {/* ── Expandable Body ── */}
      {isOpen && (
        <div className="pt-1.5 pb-2 pl-3 pr-2 space-y-1 animate-in fade-in slide-in-from-top-1 duration-150">
          {allItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onNavigate}
                className="flex items-start gap-2.5 py-2 px-2.5 rounded-xl hover:bg-[#FAF8FF] text-[#17143F] hover:text-[#6941F5] transition-colors no-underline group"
              >
                {Icon ? (
                  <CategoryIcon
                    icon={Icon}
                    categoryKey={item.categoryKey || section.categoryKey}
                    size={15}
                    strokeWidth={1.9}
                    className="w-7 h-7 min-w-[28px] min-h-[28px] rounded-lg mt-0.5"
                  />
                ) : item.thumbnail ? (
                  <div className="w-6 h-8 min-w-[24px] rounded-md border border-[#E9E2FF] overflow-hidden shrink-0 mt-0.5 bg-white shadow-2xs">
                    <img
                      src={item.thumbnail}
                      alt={item.label}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                ) : null}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs sm:text-[13.5px] font-semibold tracking-tight text-[#17143F] group-hover:text-[#6941F5] transition-colors">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="text-[9.5px] font-bold px-1.5 py-0.2 rounded-full bg-[#F0ECFF] text-[#6941F5] border border-[#6941F5]/20">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p className="text-[11px] text-[#51607A] line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MobileAccordion;

