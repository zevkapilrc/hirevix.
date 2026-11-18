"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

const FEATURED_TEMPLATES = [
  {
    id: "classic",
    name: "Classic ATS Standard",
    category: "Technical & Systems",
    bestFor: "Software Engineers, SREs, Backend Specialists",
    image: "/marketing/templates/classic.webp",
    badge: "Universal ATS",
  },
  {
    id: "ivy-league",
    name: "Ivy League Traditional",
    category: "Editorial & Academic",
    bestFor: "Leadership, Research, Higher Education",
    image: "/marketing/templates/ivy-league.webp",
    badge: "Executive Serif",
  },
  {
    id: "double-column",
    name: "Modern Dual Column",
    category: "Full Stack & Product",
    bestFor: "Full-Stack Engineers, Product Managers",
    image: "/marketing/templates/double-column.webp",
    badge: "High Density",
  },
  {
    id: "polished",
    name: "Polished Minimalist",
    category: "Clean Engineering",
    bestFor: "Design Systems, Frontend, Specialists",
    image: "/marketing/templates/polished.webp",
    badge: "Zero Fluff",
  },
];

export function MasterTemplatesPreview() {
  return (
    <section id="templates-showcase" className="py-20 sm:py-28 bg-white border-b border-[#E5E9F0] select-none text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs font-bold text-[#6941F5] uppercase tracking-wider block">
              Document Design Repertory
            </span>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-[1.12] m-0"
              style={{ fontWeight: 800, fontFamily: 'var(--font-satoshi), var(--font-heading), sans-serif' }}
            >
              Templates engineered for ATS parsers. <br />
              <span className="text-[#6941F5]">Crafted for executive recruiters.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#475569] mt-2 leading-relaxed m-0">
              15 production-tested designs featuring verified single-column and multi-column hierarchies. Zero floating frames, zero clip paths, and guaranteed selectable text.
            </p>
          </div>

          <Link
            href="/templates/resume"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F0ECFF] hover:bg-[#E9E2FF] border border-[#DDD6FE] text-xs font-bold text-[#6941F5] no-underline shrink-0 shadow-xs transition-all"
          >
            <span>Explore all 15 templates</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#6941F5]" />
          </Link>
        </div>

        {/* Templates Grid — 4 Real 2x A4 Preview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_TEMPLATES.map((tmpl) => (
            <div
              key={tmpl.id}
              className="p-5 rounded-[20px] bg-white border border-[#E5E9F0] hover:border-[#DDD6FE] shadow-[0_4px_20px_-2px_rgba(105,65,245,0.05)] hover:shadow-[0_16px_36px_-6px_rgba(105,65,245,0.12)] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Visual Document Frame */}
                <div className="w-full h-80 rounded-[14px] bg-[#F8F7FF] border border-[#E9E2FF] p-2 mb-4 group-hover:border-[#DDD6FE] transition-colors relative overflow-hidden shadow-xs flex items-center justify-center">
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-[#E5E9F0] shadow-sm bg-white">
                    <img
                      src={tmpl.image}
                      alt={`${tmpl.name} preview`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>

                  {/* Top-Right Pill Badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-xs text-[#6941F5] text-[10px] font-mono font-bold border border-[#DDD6FE] shadow-xs">
                      <ShieldCheck className="w-3 h-3 text-[#10B981]" />
                      <span>{tmpl.badge}</span>
                    </span>
                  </div>
                </div>

                {/* Template Title & Category */}
                <div>
                  <span className="font-mono text-[10px] uppercase font-bold text-[#51607A] block mb-0.5">
                    {tmpl.category}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#6941F5] transition-colors m-0">
                    {tmpl.name}
                  </h3>
                  <p className="font-sans text-xs text-[#475569] leading-relaxed m-0 mt-1">
                    {tmpl.bestFor}
                  </p>
                </div>
              </div>

              {/* Action Link Button */}
              <div className="mt-5 pt-3.5 border-t border-[#E5E9F0] flex items-center justify-between">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#10B981] font-bold">
                  <CheckCircle2 className="w-3 h-3 text-[#10B981]" />
                  <span>ATS Compliant</span>
                </span>

                <Link
                  href={`/resume/builder?template=${tmpl.id}`}
                  className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] no-underline group-hover:translate-x-0.5 transition-all"
                >
                  <span>Use template</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#6941F5]" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default MasterTemplatesPreview;
