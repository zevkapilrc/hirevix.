"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { TemplateMarketplaceItem } from "./types";
import { TemplateDocumentPreview } from "./TemplateDocumentPreview";

interface FeaturedTemplateCarouselProps {
  templates: TemplateMarketplaceItem[];
  onPreview: (template: TemplateMarketplaceItem) => void;
  onUseTemplate: (template: TemplateMarketplaceItem) => void;
  onViewAllClick: () => void;
}

export const FeaturedTemplateCarousel: React.FC<FeaturedTemplateCarouselProps> = ({
  templates = [],
  onPreview,
  onUseTemplate,
  onViewAllClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Calculate items per view based on typical viewport
  const safeTemplates = templates || [];
  const totalItems = safeTemplates.length;

  const updateScrollStatus = useCallback(() => {
    if (!containerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

    // Calculate approximate active page/index
    const itemWidth = clientWidth > 1200 ? clientWidth / 4.2 : clientWidth > 768 ? clientWidth / 2.5 : clientWidth * 0.85;
    const newIdx = Math.round(scrollLeft / itemWidth);
    setCurrentIndex(Math.min(Math.max(0, newIdx), totalItems - 1));
  }, [totalItems]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollStatus, { passive: true });
    updateScrollStatus();
    return () => el.removeEventListener("scroll", updateScrollStatus);
  }, [updateScrollStatus]);

  const scrollToIndex = (index: number) => {
    if (!containerRef.current) return;
    const clampedIndex = Math.min(Math.max(0, index), totalItems - 1);
    const container = containerRef.current;
    const clientWidth = container.clientWidth;
    const itemWidth = clientWidth > 1200 ? clientWidth / 4.2 : clientWidth > 768 ? clientWidth / 2.5 : clientWidth * 0.85;
    
    container.scrollTo({
      left: clampedIndex * (itemWidth + 24),
      behavior: "smooth",
    });
    setCurrentIndex(clampedIndex);
  };

  const handlePrev = () => {
    if (!containerRef.current) return;
    const step = containerRef.current.clientWidth > 1024 ? 3 : 1;
    scrollToIndex(currentIndex - step);
  };

  const handleNext = () => {
    if (!containerRef.current) return;
    const step = containerRef.current.clientWidth > 1024 ? 3 : 1;
    scrollToIndex(currentIndex + step);
  };

  // Mouse Drag to Scroll handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      handlePrev();
    } else if (e.key === "ArrowRight") {
      handleNext();
    }
  };

  // Dot indicators (group by chunks for clean pagination)
  const dotsCount = Math.max(1, Math.ceil(totalItems / 2));

  return (
    <section 
      aria-label="Popular resume templates carousel"
      className="relative w-full py-8 sm:py-12 bg-[#FFFFFF] border-y border-slate-200"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#6941F5]" />
              <span className="text-[12px] font-bold tracking-wider uppercase text-[#17143F]">
                Featured Collection
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
              Popular resume templates
            </h2>
            <p className="text-sm sm:text-base text-[#6B6585] mt-1 max-w-xl">
              Start with a professionally designed foundation and make it yours in seconds.
            </p>
          </div>

          <button
            onClick={onViewAllClick}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17143F] hover:text-[#1B1535] group cursor-pointer transition-colors self-start sm:self-end pb-1 border-b border-transparent hover:border-[#6941F5]"
          >
            <span>View all templates</span>
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Carousel Track Wrapper with Floating Circular Buttons */}
        <div className="relative group/carousel">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canScrollLeft}
            aria-label="Previous templates"
            className={`absolute left-0 -translate-x-3 sm:-translate-x-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#FFFFFF] border border-slate-200 shadow-[0_4px_16px_rgba(0,0,0,0.06)] flex items-center justify-center text-[#17143F] transition-all duration-200 cursor-pointer ${
              !canScrollLeft
                ? "opacity-0 pointer-events-none scale-90"
                : "opacity-100 hover:bg-navy-50 hover:border-[#6941F5]/40 hover:scale-105 active:scale-95 text-[#17143F]"
            }`}
          >
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={handleNext}
            disabled={!canScrollRight}
            aria-label="Next templates"
            className={`absolute right-0 translate-x-3 sm:translate-x-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#FFFFFF] border border-slate-200 shadow-[0_4px_16px_rgba(0,0,0,0.06)] flex items-center justify-center text-[#17143F] transition-all duration-200 cursor-pointer ${
              !canScrollRight
                ? "opacity-0 pointer-events-none scale-90"
                : "opacity-100 hover:bg-navy-50 hover:border-[#6941F5]/40 hover:scale-105 active:scale-95 text-[#17143F]"
            }`}
          >
            <ChevronRight size={22} strokeWidth={2.5} />
          </button>

          {/* Scrollable Document Track */}
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            className={`flex items-stretch gap-5 sm:gap-6 overflow-x-auto scroll-smooth pb-4 pt-2 px-1 select-none no-scrollbar cursor-grab active:cursor-grabbing ${
              isDragging ? "scroll-auto" : ""
            }`}
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                className="shrink-0 w-[270px] sm:w-[290px] md:w-[310px] lg:w-[280px] xl:w-[292px] transition-all duration-300"
              >
                <TemplateDocumentPreview
                  template={tpl}
                  onPreview={onPreview}
                  onUseTemplate={onUseTemplate}
                  cardHeight="h-[390px] sm:h-[415px]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: dotsCount }).map((_, idx) => {
            const isActive = Math.floor(currentIndex / 2) === idx;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide group ${idx + 1}`}
                onClick={() => scrollToIndex(idx * 2)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  isActive
                    ? "w-7 h-2 bg-[#6941F5]"
                    : "w-2 h-2 bg-slate-200 hover:bg-[#D9CDD6]"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
