"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "popular", label: "Popular" },
  { id: "ats-friendly", label: "ATS-Friendly" },
  { id: "minimal", label: "Minimal" },
  { id: "modern", label: "Modern" },
  { id: "professional", label: "Professional" },
  { id: "executive", label: "Executive" },
  { id: "creative", label: "Creative" },
  { id: "student", label: "Student" },
  { id: "tech", label: "Tech" },
  { id: "academic", label: "Academic" },
  { id: "entry-level", label: "Entry-Level" },
];

interface TemplateCategoryNavProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const TemplateCategoryNav: React.FC<TemplateCategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 240;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="sticky top-[64px] z-30 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center">
        {/* Left Scroll Arrow (Mobile/Tablet) */}
        <button
          onClick={() => scroll("left")}
          className="hidden sm:flex md:hidden items-center justify-center w-7 h-7 rounded-full bg-[#FFFFFF] border border-slate-200 text-[#6B6585] hover:text-navy-900 shrink-0 mr-1 shadow-xs"
          aria-label="Scroll categories left"
        >
          <ChevronLeft size={14} />
        </button>

        {/* Scrollable Navigation Track */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-3 no-scrollbar scroll-smooth w-full"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#6941F5] text-white shadow-xs"
                    : "text-[#6B6585] hover:text-navy-900 hover:bg-navy-50"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Right Scroll Arrow (Mobile/Tablet) */}
        <button
          onClick={() => scroll("right")}
          className="hidden sm:flex md:hidden items-center justify-center w-7 h-7 rounded-full bg-[#FFFFFF] border border-slate-200 text-[#6B6585] hover:text-navy-900 shrink-0 ml-1 shadow-xs"
          aria-label="Scroll categories right"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};
