"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sliders, Layers } from "lucide-react";

interface MarqueeTemplate {
  id: string;
  name: string;
  category: string;
  accent: string;
  popularFor: string;
}

const TEMPLATES_ROW_1: MarqueeTemplate[] = [
  {
    id: "classic-ats",
    name: "Classic ATS Standard",
    category: "Technology",
    accent: "var(--wine-600)",
    popularFor: "SDE 1 / 2 &bull; Full Stack",
  },
  {
    id: "modern-pro",
    name: "Modern Executive Pro",
    category: "Product & Tech",
    accent: "var(--text-1)",
    popularFor: "Product Manager &bull; Tech Lead",
  },
  {
    id: "corporate-ats",
    name: "Ivy League Corporate",
    category: "Finance & Strategy",
    accent: "var(--wine-700)",
    popularFor: "Investment Banking &bull; Consulting",
  },
  {
    id: "tech-stack",
    name: "Tech Stack Specialist",
    category: "Cloud & DevOps",
    accent: "var(--wine-600)",
    popularFor: "Cloud Architect &bull; DevOps",
  },
];

const TEMPLATES_ROW_2: MarqueeTemplate[] = [
  {
    id: "minimal-ats",
    name: "Linear Minimalist ATS",
    category: "Zero-Risk Parsing",
    accent: "var(--status-success)",
    popularFor: "Early Career &bull; Campus Placements",
  },
  {
    id: "executive-crest",
    name: "Executive Crest",
    category: "Leadership",
    accent: "var(--wine-400)",
    popularFor: "VP Engineering &bull; Director",
  },
  {
    id: "academic-research",
    name: "Academic & Research",
    category: "Publications & Thesis",
    accent: "var(--wine-500)",
    popularFor: "PhD Candidate &bull; Research Scientist",
  },
  {
    id: "compact-impact",
    name: "Compact 1-Page Impact",
    category: "High Density",
    accent: "var(--wine-600)",
    popularFor: "Senior IC &bull; Staff Engineer",
  },
];

function MiniA4Preview({ template }: { template: MarqueeTemplate }) {
  return (
    <div className="relative w-64 h-84 rounded-2xl bg-[var(--surface)] border border-[var(--hairline)] p-4 shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col justify-between overflow-hidden group/card cursor-pointer">
      {/* Document Simulation */}
      <div>
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-[var(--hairline)]">
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: template.accent }}
            />
            <span className="text-[11px] font-semibold text-[var(--text-1)] truncate max-w-[130px]">
              {template.name}
            </span>
          </div>
          <span className="text-[9px] font-mono font-medium text-[var(--status-success)] bg-[var(--status-success-bg)] px-2 py-0.5 rounded-full">
            100% ATS
          </span>
        </div>

        {/* Dummy Resume Lines */}
        <div className="space-y-2">
          <div className="h-1.5 w-1/3 rounded-full" style={{ backgroundColor: template.accent }} />
          <div className="h-1 w-2/3 bg-[var(--hairline)] rounded-full" />
          <div className="h-1 w-full bg-[var(--hairline)] rounded-full" />
          <div className="h-1 w-4/5 bg-[var(--hairline)] rounded-full" />
        </div>

        <div className="mt-4 space-y-1.5 pt-2 border-t border-[var(--hairline)]">
          <div className="h-1.5 w-1/4 rounded-full bg-[var(--text-3)]/30" />
          <div className="h-1 w-full bg-[var(--surface-alt)] rounded-full" />
          <div className="h-1 w-5/6 bg-[var(--surface-alt)] rounded-full" />
          <div className="h-1 w-3/4 bg-[var(--surface-alt)] rounded-full" />
        </div>

        <div className="mt-4 space-y-1.5 pt-2 border-t border-[var(--hairline)]">
          <div className="h-1.5 w-1/4 rounded-full bg-[var(--text-3)]/30" />
          <div className="h-1 w-full bg-[var(--surface-alt)] rounded-full" />
          <div className="h-1 w-5/6 bg-[var(--surface-alt)] rounded-full" />
        </div>
      </div>

      {/* Template Card Meta */}
      <div className="pt-2 border-t border-[var(--hairline)]">
        <div className="text-[10px] font-mono text-[var(--text-3)] uppercase">
          {template.category}
        </div>
        <div
          className="text-[10px] text-[var(--text-2)] truncate mt-0.5"
          dangerouslySetInnerHTML={{ __html: template.popularFor }}
        />
      </div>

      {/* Slide-Up Hover Pill */}
      <div className="absolute inset-x-4 bottom-4 translate-y-16 group-hover/card:translate-y-0 transition-transform duration-200 z-10">
        <Link
          href={`/resume/builder?template=${template.id}`}
          className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[var(--wine-600)] text-white text-xs font-medium shadow-soft hover:bg-[var(--wine-700)] no-underline"
        >
          <span>Use this template</span>
          <ArrowRight size={13} strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}

export function TemplatesMarqueeSection() {
  return (
    <section className="py-20 lg:py-28 bg-[var(--bg)] border-b border-[var(--hairline)] overflow-hidden select-none">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 mb-14 text-center">
        
        {/* Section Header */}
        <span className="text-xs font-mono font-medium tracking-wide text-[var(--wine-800)] bg-[var(--wine-50)] px-3.5 py-1 rounded-full border border-[var(--hairline)] inline-block mb-3.5">
          15+ Recruiter-Vetted Single-Column Layouts
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold text-[var(--text-1)] tracking-[-0.03em] leading-[1.12] mb-4">
          Pick a template, build in minutes.
        </h2>
        <p className="text-base sm:text-lg text-[var(--text-2)] max-w-2xl mx-auto leading-relaxed">
          Every template is calibrated against Workday, Greenhouse, and Taleo parsers with 100% optical character extraction fidelity.
        </p>
      </div>

      {/* Infinite Horizontal Marquee Rows */}
      <div className="space-y-6">
        
        {/* Row 1: Leftward moving */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused] will-change-transform">
            {[...TEMPLATES_ROW_1, ...TEMPLATES_ROW_1, ...TEMPLATES_ROW_1].map((template, idx) => (
              <MiniA4Preview key={`row1-${template.id}-${idx}`} template={template} />
            ))}
          </div>
        </div>

        {/* Row 2: Rightward moving */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-6 w-max animate-marquee-reverse hover:[animation-play-state:paused] will-change-transform">
            {[...TEMPLATES_ROW_2, ...TEMPLATES_ROW_2, ...TEMPLATES_ROW_2].map((template, idx) => (
              <MiniA4Preview key={`row2-${template.id}-${idx}`} template={template} />
            ))}
          </div>
        </div>

      </div>

      {/* Feature Trio Beneath & Browse CTA */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-12 border-t border-[var(--hairline)]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mb-12">
          
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] flex items-center justify-center shrink-0 border border-[var(--status-success)]/20">
              <ShieldCheck size={18} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-1)] m-0">ATS-Guaranteed</h3>
              <p className="text-xs text-[var(--text-2)] leading-relaxed mt-1 m-0">
                100% single-column linear flow. Eliminates the table and header traps that scramble enterprise OCR scanners.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[var(--wine-50)] text-[var(--wine-600)] flex items-center justify-center shrink-0 border border-[var(--hairline)]">
              <Sliders size={18} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-1)] m-0">Fully Customizable</h3>
              <p className="text-xs text-[var(--text-2)] leading-relaxed mt-1 m-0">
                Adjust section hierarchy, margin density, typography weights, and brand accent colors with live vector PDF output.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[var(--wine-50)] text-[var(--wine-600)] flex items-center justify-center shrink-0 border border-[var(--hairline)]">
              <Layers size={18} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-1)] m-0">Multi-Trajectory Formats</h3>
              <p className="text-xs text-[var(--text-2)] leading-relaxed mt-1 m-0">
                Curated layouts tailored for final-year students, career switchers, and staff-level engineering leadership.
              </p>
            </div>
          </div>

        </div>

        {/* Browse Templates CTA */}
        <div className="text-center">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[var(--surface-alt)] hover:bg-[var(--wine-50)] text-[var(--wine-700)] hover:text-[var(--wine-800)] border border-[var(--hairline)] hover:border-[var(--wine-300)] text-xs font-semibold shadow-soft transition-all no-underline min-h-[44px]"
          >
            <span>Browse all 15+ verified templates</span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default TemplatesMarqueeSection;
