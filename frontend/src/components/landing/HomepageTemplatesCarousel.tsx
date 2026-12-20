"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, Eye, Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";
import { UnifiedTemplateThumbnail } from "@/src/modules/templates/components/UnifiedTemplateThumbnail";
import { usePersonalizedResumeData } from "@/src/modules/templates/utils/usePersonalizedResumeData";

interface TemplateItem {
  id: string;
  name: string;
  category: "Minimal" | "Tech" | "Executive" | "Fresher";
  score: string;
  image: string;
  description: string;
  verifiedBy: string;
}

const TEMPLATES: TemplateItem[] = [
  {
    id: "classic-ats",
    name: "Classic Ivy League",
    category: "Minimal",
    score: "100% ATS",
    image: "/templates/previews/classic-ats.svg",
    description: "The gold standard single-column serif format preferred by Wall Street, management consulting, and Big Tech.",
    verifiedBy: "Harvard & McKinsey Standard",
  },
  {
    id: "modern-pro",
    name: "Silicon Valley Tech",
    category: "Tech",
    score: "99% ATS",
    image: "/templates/previews/modern-pro.svg",
    description: "Engineered for software engineers, product managers, and distributed systems architects.",
    verifiedBy: "Google & Meta Screeners",
  },
  {
    id: "corporate-ats",
    name: "Campus Fresher",
    category: "Fresher",
    score: "100% ATS",
    image: "/templates/previews/corporate-ats.svg",
    description: "Prioritizes academic projects, coursework, GitHub repositories, and competitive programming rankings.",
    verifiedBy: "Campus Placement Cell Approved",
  },
  {
    id: "minimal-ats",
    name: "Minimalist Precision",
    category: "Minimal",
    score: "100% ATS",
    image: "/templates/previews/minimal-ats.svg",
    description: "Zero decorative fluff. Maximum information density calibrated for executive recruiters.",
    verifiedBy: "Taleo & Workday Certified",
  },
  {
    id: "executive-gold",
    name: "Executive Crest",
    category: "Executive",
    score: "99% ATS",
    image: "/templates/previews/executive-gold.svg",
    description: "Designed for Directors, VPs, and Staff+ leaders carrying large team headcount and P&L scale.",
    verifiedBy: "Executive Search Standard",
  },
  {
    id: "tech-stack",
    name: "Full Stack Specialist",
    category: "Tech",
    score: "Score: 92/100 ATS",
    image: "/templates/previews/tech-stack.svg",
    description: "Highlighted technical taxonomy section grouping languages, frameworks, cloud platforms, and tooling.",
    verifiedBy: "Greenhouse Optical Tested",
  },
];

const FILTER_CHIPS = ["All", "Minimal", "Tech", "Executive", "Fresher"] as const;

export default function HomepageTemplatesCarousel() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedPreview, setSelectedPreview] = useState<TemplateItem | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const { isPersonalized, candidateName } = usePersonalizedResumeData();

  const filteredTemplates = TEMPLATES.filter((t) =>
    activeFilter === "All" ? true : t.category === activeFilter
  );

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -340 : 340;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E6E1EC]">
      <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-navy-50 border border-[#E6E1EC] text-[#28252D] text-xs font-ui font-semibold uppercase tracking-wider mb-3.5 shadow-2xs">
            <ShieldCheck size={13} className="text-[#28252D]" />
            <span>Recruiter-Approved Typography</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-tight text-navy-900 leading-[1.08] mb-3">
            Tested across 10,000+{" "}
            <span className="text-[#28252D] italic">Workday & Taleo scans.</span>
          </h2>

          {/* Dynamic Personalized Candidate Banner if Logged In */}
          {isPersonalized ? (
            <div className="mb-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[6px] bg-navy-50 border border-[#E6E1EC] text-[#28252D] text-xs font-ui font-bold shadow-2xs animate-in fade-in duration-300">
              <Sparkles size={13} className="text-[#28252D] animate-pulse" />
              <span>Live Previews: Rendered with your profile data ({candidateName})</span>
            </div>
          ) : (
            <p className="font-body text-base sm:text-lg text-[#7E778B] leading-relaxed font-normal max-w-2xl mx-auto">
              Every template is mathematically vetted for single-column OCR parsing, standard font encoding, and zero text drops.
            </p>
          )}

          {/* Filter Chips */}
          <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
            {FILTER_CHIPS.map((chip) => {
              const isSelected = activeFilter === chip;

              return (
                <button
                  key={chip}
                  onClick={() => setActiveFilter(chip)}
                  className={`px-3.5 py-1.5 rounded-[8px] text-xs font-ui font-semibold transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                      : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC] hover:border-[#E6E1EC] hover:bg-[#FFFFFF] hover:text-navy-900"
                  }`}
                >
                  {chip === "All" ? "All Formats (15+)" : chip}
                </button>
              );
            })}
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Scroll Navigation Arrows */}
          <div className="flex items-center justify-end gap-2 mb-4">
            <button
              onClick={() => scroll("left")}
              className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] text-navy-900 flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
              aria-label="Scroll left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] text-navy-900 flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
              aria-label="Scroll right"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Cards Track */}
          <div
            ref={scrollContainerRef}
            className="flex items-stretch gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory no-scrollbar"
          >
            {filteredTemplates.map((template) => {
              const categoryBadge =
                template.category === "Tech"
                  ? "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]"
                  : template.category === "Executive"
                  ? "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]/35"
                  : template.category === "Fresher"
                  ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                  : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]";

              return (
                <div
                  key={template.id}
                  className="w-[280px] sm:w-[320px] shrink-0 snap-start bg-[#FFFFFF] rounded-[12px] border border-[#E6E1EC] p-4 flex flex-col justify-between shadow-2xs hover:shadow-sm hover:border-[#5F4A8B]/40 transition-all text-left group"
                >
                  <div>
                    {/* Visual Preview Frame with Unified Dynamic Thumbnail */}
                    <div className="relative w-full h-[360px] rounded-[8px] overflow-hidden bg-[#FFFFFF] border border-[#E6E1EC] mb-4 flex items-center justify-center group-hover:border-[#5F4A8B]/30 transition-colors">
                      <UnifiedTemplateThumbnail
                        templateId={template.id}
                        templateName={template.name}
                        previewImage={template.image}
                        score={template.score}
                        aspectRatio="h-full w-full"
                        className="h-full w-full rounded-none border-0"
                      />

                      {/* Hover Quick View Button */}
                      <div className="absolute inset-0 bg-navy-900/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-20">
                        <Link
                          href={`/resume/builder?template=${template.id}`}
                          className="px-4 py-2 rounded-[8px] bg-[#FFFFFF] text-navy-900 text-xs font-ui font-bold shadow-md hover:bg-[#F1EAE5] transition-all no-underline"
                        >
                          Use Template
                        </Link>
                      </div>
                    </div>

                    {/* Template Meta */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-ui font-bold text-navy-900 m-0">
                          {template.name}
                        </h3>
                        <span className="text-[10px] font-ui font-semibold px-2 py-0.5 rounded-[4px] border bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]">
                          {template.category}
                        </span>
                      </div>
                      <p className="font-body text-xs text-[#7E778B] leading-relaxed m-0">
                        {template.description}
                      </p>
                    </div>
                  </div>

                  {/* Footer Link */}
                  <div className="pt-3 mt-3 border-t border-[#E6E1EC] flex items-center justify-between text-xs">
                    <span className="text-[10px] font-ui text-[#7E778B]">
                      {template.verifiedBy}
                    </span>
                    <Link
                      href={`/resume/builder?template=${template.id}`}
                      className="font-ui font-semibold text-[#28252D] hover:text-[#28252D] flex items-center gap-1 no-underline"
                    >
                      <span>Edit</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Callout */}
        <div className="mt-12 text-center">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 text-sm font-ui font-semibold text-navy-900 hover:text-[#5F4A8B] transition-colors no-underline"
          >
            <span>Explore all 15+ recruiter-vetted templates</span>
            <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  );
}
