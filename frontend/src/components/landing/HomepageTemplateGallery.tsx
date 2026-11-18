"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { TemplateCard, ResumeTemplate } from "@/src/components/cards/TemplateCard";

const GALLERY_TEMPLATES: ResumeTemplate[] = [
  {
    id: "classic-ats",
    name: "Classic ATS Standard",
    category: "Technology",
    atsScore: 100,
    popularFor: ["SDE 1 / 2", "Data Engineer", "Full Stack"],
    colors: ["#B42318", "#1D1D1F", "#2D5A27", "#8A6D3B"],
    isAtsSafe: true,
    isPopular: true,
  },
  {
    id: "modern-pro",
    name: "Modern Executive Pro",
    category: "Product & Tech",
    atsScore: 99,
    popularFor: ["Product Manager", "Tech Lead", "Architect"],
    colors: ["#1D1D1F", "#B42318", "#2D5A27", "#1E40AF"],
    isAtsSafe: true,
    isPopular: false,
  },
  {
    id: "corporate-ats",
    name: "Ivy League Corporate",
    category: "Finance & Strategy",
    atsScore: 100,
    popularFor: ["Investment Banking", "Consulting", "Finance"],
    colors: ["#B42318", "#1D1D1F", "#8A6D3B"],
    isAtsSafe: true,
    isPopular: false,
  },
  {
    id: "tech-stack",
    name: "Tech Stack Specialist",
    category: "Cloud & DevOps",
    atsScore: 98,
    popularFor: ["DevOps", "Cloud Architect", "Backend Lead"],
    colors: ["#B42318", "#1D1D1F", "#2D5A27"],
    isAtsSafe: true,
    isPopular: true,
  },
  {
    id: "minimal-ats",
    name: "Linear Minimalist ATS",
    category: "Zero-Risk Parsing",
    atsScore: 100,
    popularFor: ["Campus Fresher", "Internship", "Early Career"],
    colors: ["#1D1D1F", "#B42318", "#2D5A27"],
    isAtsSafe: true,
    isPopular: false,
  },
  {
    id: "executive-crest",
    name: "Executive Crest Gold",
    category: "Leadership",
    atsScore: 99,
    popularFor: ["Director", "VP Engineering", "Founder"],
    colors: ["#B42318", "#8A6D3B", "#1D1D1F"],
    isAtsSafe: true,
    isPopular: false,
  },
];

const CATEGORIES = [
  { id: "all", label: "All Templates (15+)" },
  { id: "Technology", label: "Technology & Engineering" },
  { id: "Finance & Strategy", label: "Finance & Strategy" },
  { id: "Zero-Risk Parsing", label: "Campus & Freshers" },
];

export default function HomepageTemplateGallery() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTemplates =
    activeCategory === "all"
      ? GALLERY_TEMPLATES
      : GALLERY_TEMPLATES.filter((t) => t.category === activeCategory);

  return (
    <section className="py-20 lg:py-28 bg-[var(--bg)] border-b border-[var(--hairline)] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-xs font-mono font-medium tracking-wide text-[var(--wine-800)] bg-[var(--wine-50)] px-3.5 py-1 rounded-full border border-[var(--hairline)] inline-block mb-3">
            Template architecture &bull; 15+ verified ATS layouts
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[var(--text-1)] tracking-tight leading-[1.15] mb-4">
            Engineered for ATS algorithms. Styled for human eyes.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] leading-relaxed">
            Every template is tested against Workday, Greenhouse, and Taleo parsers with 100% text glyph preservation.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border min-h-[36px]",
                  activeCategory === cat.id
                    ? "bg-[var(--wine-600)] text-white border-[var(--wine-600)] shadow-soft font-semibold"
                    : "bg-[var(--surface)] text-[var(--text-2)] border-[var(--hairline)] hover:text-[var(--text-1)] hover:bg-[var(--surface-alt)]"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid using TemplateCard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredTemplates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>

        {/* Footer Link to Full Gallery */}
        <div className="mt-12 text-center">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--surface)] border border-[var(--hairline)] text-[var(--text-1)] text-xs font-medium hover:bg-[var(--surface-alt)] hover:border-[var(--wine-200)] shadow-soft hover:shadow-hover transition-all no-underline min-h-[44px]"
          >
            <span>Explore all 15+ verified ATS templates</span>
            <ArrowRight size={14} strokeWidth={1.5} className="text-[var(--wine-600)]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
