"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Layout,
  Layers,
  ChevronRight,
} from "lucide-react";

interface TemplateItem {
  id: string;
  name: string;
  category: "Technical & Systems" | "Full Stack & Product" | "Executive & Editorial" | "Minimalist & Clean";
  bestFor: string;
  image: string;
  badge: string;
  columnType: string;
}

const TEMPLATES_REPERTORY: TemplateItem[] = [
  {
    id: "classic",
    name: "Classic ATS Standard",
    category: "Technical & Systems",
    bestFor: "Software Engineers, SREs, Systems Specialists",
    image: "/marketing/templates/classic.webp",
    badge: "Universal ATS",
    columnType: "Single-Column Standard",
  },
  {
    id: "ivy-league",
    name: "Ivy League Traditional",
    category: "Executive & Editorial",
    bestFor: "Research, Higher Education, Leadership",
    image: "/marketing/templates/ivy-league.webp",
    badge: "Executive Serif",
    columnType: "Academic Format",
  },
  {
    id: "double-column",
    name: "Modern Dual Column",
    category: "Full Stack & Product",
    bestFor: "Full-Stack Engineers, Product Managers",
    image: "/marketing/templates/double-column.webp",
    badge: "High Density",
    columnType: "Sidebar Layout",
  },
  {
    id: "polished",
    name: "Polished Minimalist",
    category: "Minimalist & Clean",
    bestFor: "Frontend Specialists, Systems Designers",
    image: "/marketing/templates/polished.webp",
    badge: "Zero Fluff",
    columnType: "Modern Hierarchy",
  },
  {
    id: "contemporary",
    name: "Contemporary Tech",
    category: "Technical & Systems",
    bestFor: "Early Career Developers, Career Switchers",
    image: "/marketing/templates/contemporary.webp",
    badge: "High Clarity",
    columnType: "Project-Centric",
  },
  {
    id: "high-performer",
    name: "High Performer Impact",
    category: "Full Stack & Product",
    bestFor: "Senior Specialists, Engineering Managers",
    image: "/marketing/templates/high-performer.webp",
    badge: "Metrics First",
    columnType: "Quantified Layout",
  },
];

export function ResumeTemplatesShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Technical & Systems", "Full Stack & Product", "Executive & Editorial", "Minimalist & Clean"];

  const filteredTemplates = TEMPLATES_REPERTORY.filter((tmpl) => {
    if (selectedCategory === "All") return true;
    return tmpl.category === selectedCategory;
  });

  return (
    <section id="templates-showcase" className="py-20 sm:py-28 bg-white border-b border-[#E9E2FF] select-none text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5]" />
              <span>Production Template Repertory</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#17143F] tracking-tight leading-[1.12] font-sans m-0">
              Designed to make your <br className="hidden sm:inline" />
              <span className="text-[#6941F5]">experience stand out.</span>
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#51607A] leading-relaxed m-0">
              15 production-tested designs engineered for ATS parser accuracy and recruiter readability. Zero text clipping, clean margins, and guaranteed selectable text.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/templates/resume"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F0ECFF] hover:bg-[#E9E2FF] text-[#6941F5] text-sm font-semibold border border-[#DDD6FE] transition-all no-underline"
            >
              <span>Explore All 15 Templates</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#6941F5] text-white shadow-xs font-bold"
                  : "bg-[#FAF8FF] text-[#51607A] hover:bg-[#F0ECFF] hover:text-[#17143F] border border-[#E9E2FF]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Templates Gallery Grid — Consistent Dimensions & Real WebP Previews */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((tmpl) => (
            <div
              key={tmpl.id}
              className="rounded-[22px] bg-white border border-[#E9E2FF] hover:border-[#DDD6FE] shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(105,65,245,0.1)] transition-all duration-300 p-5 flex flex-col justify-between group"
            >
              <div>
                {/* Visual Document Frame (Consistent 3:4 Aspect Ratio) */}
                <div className="w-full aspect-[3/3.8] rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] p-2 mb-4 group-hover:border-[#DDD6FE] transition-colors relative overflow-hidden shadow-xs flex items-center justify-center">
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-[#E9E2FF] shadow-xs bg-white">
                    <img
                      src={tmpl.image}
                      alt={`${tmpl.name} preview`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>

                  {/* Top-Right Pill Badge */}
                  <div className="absolute top-3.5 right-3.5 z-10">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[#6941F5] text-[10px] font-mono font-bold border border-[#E9E2FF] shadow-xs">
                      <ShieldCheck className="w-3 h-3 text-[#10B981]" />
                      <span>{tmpl.badge}</span>
                    </span>
                  </div>
                </div>

                {/* Template Info */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#17143F] group-hover:text-[#6941F5] transition-colors m-0">
                      {tmpl.name}
                    </h3>
                    <span className="text-[10px] font-mono text-[#51607A]">
                      {tmpl.columnType}
                    </span>
                  </div>
                  <p className="text-xs text-[#51607A] leading-relaxed line-clamp-1 m-0">
                    {tmpl.bestFor}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 mt-4 border-t border-[#E9E2FF] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#51607A]">
                  {tmpl.category}
                </span>
                <Link
                  href={`/resume/builder?template=${tmpl.id}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-xs transition-colors no-underline"
                >
                  <span>Use Template</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Note */}
        <div className="mt-14 p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-xs text-[#17143F] block">
                All 15 templates follow strict single-column and multi-column ATS standards.
              </span>
              <span className="text-[11px] text-[#51607A]">
                Includes zero floating text frames, standard headings, and selectable text rendering.
              </span>
            </div>
          </div>

          <Link
            href="/templates/resume"
            className="text-xs font-bold text-[#6941F5] hover:text-[#5427D9] inline-flex items-center gap-1 no-underline shrink-0"
          >
            <span>Browse Full Gallery</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default ResumeTemplatesShowcase;

