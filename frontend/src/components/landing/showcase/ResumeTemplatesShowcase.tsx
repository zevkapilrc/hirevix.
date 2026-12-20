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
    <section id="templates-showcase" className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E6E1EC] select-none text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
              <span>Production Template Repertory</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#28252D] tracking-tight leading-[1.12] font-sans m-0">
              Designed to make your <br className="hidden sm:inline" />
              <span className="text-[#5F4A8B]">experience stand out.</span>
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#575163] leading-relaxed m-0">
              15 production-tested designs engineered for ATS parser accuracy and recruiter readability. Zero text clipping, clean margins, and guaranteed selectable text.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/templates/resume"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E8DFF0] hover:bg-[#E8DFF0] text-[#5F4A8B] text-sm font-semibold border border-[#E6E1EC] transition-all no-underline"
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
                  ? "bg-[#5F4A8B] text-white shadow-xs font-bold"
                  : "bg-[#FFFFFF] text-[#575163] hover:bg-[#E8DFF0] hover:text-[#28252D] border border-[#E6E1EC]"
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
              className="rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#E6E1EC] shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.1)] transition-all duration-300 p-5 flex flex-col justify-between group"
            >
              <div>
                {/* Visual Document Frame (Consistent 3:4 Aspect Ratio) */}
                <div className="w-full aspect-[3/3.8] rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] p-2 mb-4 group-hover:border-[#E6E1EC] transition-colors relative overflow-hidden shadow-xs flex items-center justify-center">
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-[#E6E1EC] shadow-xs bg-[#FFFFFF]">
                    <img
                      src={tmpl.image}
                      alt={`${tmpl.name} preview`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>

                  {/* Top-Right Pill Badge */}
                  <div className="absolute top-3.5 right-3.5 z-10">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFFFFF]/95  text-[#5F4A8B] text-[10px] font-mono font-bold border border-[#E6E1EC] shadow-xs">
                      <ShieldCheck className="w-3 h-3 text-[#10B981]" />
                      <span>{tmpl.badge}</span>
                    </span>
                  </div>
                </div>

                {/* Template Info */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors m-0">
                      {tmpl.name}
                    </h3>
                    <span className="text-[10px] font-mono text-[#575163]">
                      {tmpl.columnType}
                    </span>
                  </div>
                  <p className="text-xs text-[#575163] leading-relaxed line-clamp-1 m-0">
                    {tmpl.bestFor}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 mt-4 border-t border-[#E6E1EC] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#575163]">
                  {tmpl.category}
                </span>
                <Link
                  href={`/resume/builder?template=${tmpl.id}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold shadow-xs transition-colors no-underline"
                >
                  <span>Use Template</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Note */}
        <div className="mt-14 p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-xs text-[#28252D] block">
                All 15 templates follow strict single-column and multi-column ATS standards.
              </span>
              <span className="text-[11px] text-[#575163]">
                Includes zero floating text frames, standard headings, and selectable text rendering.
              </span>
            </div>
          </div>

          <Link
            href="/templates/resume"
            className="text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] inline-flex items-center gap-1 no-underline shrink-0"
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

