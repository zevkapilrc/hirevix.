"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Eye, ArrowRight, X, Sparkles, FileText, Check } from "lucide-react";
import { RESUME_TEMPLATES, TemplateItem } from "./data/landingData";

const CATEGORIES = [
  { id: "all", label: "All Templates" },
  { id: "minimal", label: "ATS Minimal" },
  { id: "modern", label: "Modern Professional" },
  { id: "student", label: "Student & Grad" },
  { id: "tech", label: "Technology" },
  { id: "executive", label: "Executive" },
];

export default function TemplateShowcase() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateItem | null>(null);

  const filteredTemplates = activeCategory === "all"
    ? RESUME_TEMPLATES
    : RESUME_TEMPLATES.filter((t) => t.category === activeCategory);

  return (
    <section id="templates" className="py-28 sm:py-36 bg-[#090909] text-[#F7F4F4] font-sans border-t border-white/[0.08] relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300">
            <span>Template Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Professional templates without the design struggle.
          </h2>

          <p className="text-sm sm:text-base text-[#B9B2B4] font-normal leading-relaxed">
            Choose a polished layout built for clarity, readability, and role-specific presentation.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold font-mono transition-all cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? "bg-[#6941F5] text-white border-rose-400/40 shadow-lg shadow-[#6941F5]/10/30"
                    : "bg-white/[0.04] text-[#B9B2B4] hover:text-white border-white/[0.08] hover:bg-white/[0.08]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Template Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="p-6 rounded-3xl bg-[#101010] border border-white/[0.09] hover:border-rose-500/40 transition-all duration-300 space-y-5 flex flex-col justify-between shadow-xl group relative overflow-hidden"
            >
              {/* Template Realistic Layout Representation Card */}
              <div className="relative rounded-2xl bg-[#161313] border border-white/[0.08] p-5 space-y-3 font-sans text-xs text-slate-300 aspect-[1/1.2] flex flex-col justify-between overflow-hidden">
                <div className="space-y-1">
                  <div className="h-4 w-28 bg-white/20 rounded" />
                  <div className="h-2.5 w-40 bg-rose-400/40 rounded" />
                </div>

                <div className="space-y-2 border-t border-white/[0.08] pt-2">
                  <div className="h-2 w-16 bg-slate-500 rounded" />
                  <div className="h-2 w-full bg-white/10 rounded" />
                  <div className="h-2 w-4/5 bg-white/10 rounded" />
                </div>

                <div className="space-y-2 border-t border-white/[0.08] pt-2">
                  <div className="h-2 w-20 bg-slate-500 rounded" />
                  <div className="h-2 w-full bg-white/10 rounded" />
                  <div className="h-2 w-3/4 bg-white/10 rounded" />
                </div>

                <div className="flex gap-1.5 pt-2">
                  <div className="h-4 w-12 bg-rose-500/20 border border-rose-500/40 rounded" />
                  <div className="h-4 w-12 bg-white/10 rounded" />
                  <div className="h-4 w-12 bg-white/10 rounded" />
                </div>

                {/* Hover overlay actions */}
                <div className="absolute inset-0 bg-[#050505]/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 p-6">
                  <button
                    onClick={() => setSelectedTemplate(template)}
                    className="w-full py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold font-mono transition-colors flex items-center justify-center gap-2 cursor-pointer border border-white/20"
                  >
                    <Eye size={14} />
                    <span>Quick Preview</span>
                  </button>

                  <Link
                    href="/resume-ai"
                    className="w-full py-2.5 rounded-full bg-[#6941F5] hover:bg-[#961D3B] text-white text-xs font-bold font-mono transition-colors flex items-center justify-center gap-2 no-underline"
                  >
                    <span>Use Template</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Template Metadata */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-white text-base tracking-tight">{template.name}</h3>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                    {template.pageCount} Page
                  </span>
                </div>
                <p className="text-xs text-[#B9B2B4] leading-relaxed">{template.description}</p>
                <div className="pt-1 flex items-center gap-2 text-[11px] font-mono text-rose-300 font-bold">
                  <ShieldCheck size={13} className="text-emerald-400" />
                  <span>{template.atsBadge}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Preview Modal */}
        <AnimatePresence>
          {selectedTemplate && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedTemplate(null)}
                className="fixed inset-0 bg-black/80 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative z-10 w-full max-w-xl rounded-3xl bg-[#101010] border border-white/20 p-6 sm:p-8 space-y-6 text-white font-sans shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <h3 className="font-extrabold text-lg">{selectedTemplate.name}</h3>
                    <p className="text-xs font-mono text-rose-400">{selectedTemplate.categoryLabel} · {selectedTemplate.atsBadge}</p>
                  </div>
                  <button
                    onClick={() => setSelectedTemplate(null)}
                    className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer border-none"
                  >
                    <X size={16} />
                  </button>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans">{selectedTemplate.description}</p>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedTemplate(null)}
                    className="py-2.5 px-5 rounded-full text-xs font-bold text-slate-300 hover:text-white bg-transparent border border-white/10 cursor-pointer"
                  >
                    Close
                  </button>
                  <Link
                    href={`/resume/builder?template=${selectedTemplate.id}`}
                    className="py-2.5 px-6 rounded-full text-xs font-bold text-white bg-[#6941F5] hover:bg-[#961D3B] no-underline flex items-center gap-2"
                  >
                    <span>Use this template</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
