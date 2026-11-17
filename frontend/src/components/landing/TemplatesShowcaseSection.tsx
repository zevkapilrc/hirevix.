"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutTemplate,
  ShieldCheck,
  ArrowRight,
  Eye,
  Check,
  Star,
  Sparkles,
} from "lucide-react";

interface TemplateShowcaseItem {
  id: string;
  name: string;
  category: string;
  atsScore: number;
  targetRoles: string;
  badge?: string;
  accentColor: string;
  previewSnippet: {
    title: string;
    role: string;
    summary: string;
    skills: string[];
  };
}

const FEATURED_TEMPLATES: TemplateShowcaseItem[] = [
  {
    id: "vanguard-ats",
    name: "Vanguard ATS Minimal",
    category: "ATS Friendly",
    atsScore: 99,
    badge: "Most Popular",
    targetRoles: "Software, Engineering, Tech Leads",
    accentColor: "#102844",
    previewSnippet: {
      title: "Alex Morgan",
      role: "Staff Software Engineer",
      summary: "Distributed systems architect with 8+ years experience scaling high-concurrency microservices at high throughput.",
      skills: ["Go", "Kubernetes", "PostgreSQL", "Kafka", "AWS"],
    },
  },
  {
    id: "executive-crest",
    name: "Executive Leadership",
    category: "Executive",
    atsScore: 98,
    badge: "Top Rated",
    targetRoles: "VP, Director, Head of Product",
    accentColor: "#7C3AED",
    previewSnippet: {
      title: "Sarah Jenkins",
      role: "VP of Product Strategy",
      summary: "Product executive with $45M+ P&L ownership and demonstrated track record scaling SaaS ARR from $5M to $60M.",
      skills: ["Product Strategy", "P&L Management", "Team Leadership", "GTM"],
    },
  },
  {
    id: "clean-metro",
    name: "Modern Professional",
    category: "Modern Minimal",
    atsScore: 97,
    targetRoles: "Finance, Consulting, Operations",
    accentColor: "#10B981",
    previewSnippet: {
      title: "Marcus Vance",
      role: "Senior Financial Analyst",
      summary: "Quantitative financial analyst specializing in cross-border M&A valuations and corporate debt restructurings.",
      skills: ["Financial Modeling", "Valuations", "M&A", "Python", "PowerBI"],
    },
  },
  {
    id: "creative-aurora",
    name: "Tech Minimalist",
    category: "Creative / Tech",
    atsScore: 96,
    badge: "New",
    targetRoles: "Full Stack, AI Engineers, Data Scientists",
    accentColor: "#0284C7",
    previewSnippet: {
      title: "Elena Rostova",
      role: "Machine Learning Engineer",
      summary: "Specialized in fine-tuning multi-modal LLMs, vector database retrieval, and deploying sub-50ms inference pipelines.",
      skills: ["PyTorch", "LangChain", "Vector DBs", "Docker", "FastAPI"],
    },
  },
];

const CATEGORIES = ["All Templates", "ATS Friendly", "Executive", "Modern Minimal", "Creative / Tech"];

export default function TemplatesShowcaseSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Templates");

  const filtered = selectedCategory === "All Templates"
    ? FEATURED_TEMPLATES
    : FEATURED_TEMPLATES.filter((t) => t.category === selectedCategory);

  return (
    <section className="py-20 lg:py-28 bg-white text-slate-900 border-b border-slate-200/80 relative overflow-hidden">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl text-left space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-50 border border-navy-200/60 text-xs font-semibold text-navy-900">
              <LayoutTemplate size={13} />
              <span>ATS-Optimized Template Gallery</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Battle-tested resume templates.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-navy-900 to-violet-600">
                Crafted for success.
              </span>
            </h2>
            <p className="text-base text-slate-600">
              Every template is pre-formatted for seamless reading by both AI algorithms and hiring managers.
            </p>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shrink-0 self-start md:self-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border-none ${
                  selectedCategory === cat
                    ? "bg-white text-navy-900 shadow-sm"
                    : "bg-transparent text-slate-600 hover:text-slate-900 hover:bg-white/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((template) => (
            <div
              key={template.id}
              className="group bg-slate-50/80 hover:bg-white rounded-3xl p-4 border border-slate-200/80 hover:border-burgundy-400 hover:shadow-2xl hover:shadow-soft-500/10 transition-all duration-300 flex flex-col justify-between text-left"
            >
              {/* Paper Preview Card */}
              <div className="relative bg-white rounded-2xl p-5 border border-slate-200 shadow-sm overflow-hidden aspect-[1/1.32] flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-300">
                {/* Top Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: template.accentColor }}
                    />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                      ATS {template.atsScore}%
                    </span>
                  </div>

                  {template.badge && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-navy-50 text-navy-900 border border-navy-200/50">
                      {template.badge}
                    </span>
                  )}
                </div>

                {/* Simulated Document Content */}
                <div className="my-auto space-y-3 pt-2">
                  <div className="border-b pb-2.5" style={{ borderColor: `${template.accentColor}30` }}>
                    <h4 className="text-sm font-black text-slate-900 leading-tight">
                      {template.previewSnippet.title}
                    </h4>
                    <p className="text-[11px] font-medium" style={{ color: template.accentColor }}>
                      {template.previewSnippet.role}
                    </p>
                  </div>

                  <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-3">
                    {template.previewSnippet.summary}
                  </p>

                  <div className="space-y-1 pt-1">
                    <div className="text-[9px] font-mono uppercase font-bold text-slate-400">Core Stack</div>
                    <div className="flex flex-wrap gap-1">
                      {template.previewSnippet.skills.slice(0, 4).map((sk) => (
                        <span key={sk} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover overlay with button */}
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-4">
                  <Link
                    href={`/resume-ai?template=${template.id}`}
                    className="px-4 py-2 rounded-xl bg-white text-slate-950 text-xs font-bold shadow-lg hover:scale-105 transition-transform no-underline inline-flex items-center gap-1.5"
                  >
                    <span>Use Template</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* Card Meta Footer */}
              <div className="mt-4 px-1 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-navy-900 transition-colors">
                    {template.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {template.targetRoles}
                  </p>
                </div>

                <Link
                  href={`/resume-ai?template=${template.id}`}
                  className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-navy-900 text-slate-600 group-hover:text-white flex items-center justify-center transition-colors no-underline shrink-0"
                  aria-label={`Use ${template.name}`}
                >
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-sm font-semibold transition-colors no-underline"
          >
            <span>Browse All 30+ Certified Templates</span>
            <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  );
}
