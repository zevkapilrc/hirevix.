"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, ShieldCheck, ArrowRight, Eye, CheckCircle2, Star, Layers } from "lucide-react";
import styles from "./HeroTemplateRotatingCards.module.css";

// ── 12 Curated Real Templates from Hyrevix Template Registry ──
interface TemplateShowcaseItem {
  id: string;
  name: string;
  category: string;
  atsScore: number;
  layout: "double-column" | "ivy-league" | "elegant" | "crest" | "single-column" | "timeline" | "high-performer" | "modern";
  accentColor: string;
  bgGradient: string;
  tagline: string;
  bestFor: string;
}

const SHOWCASE_TEMPLATES: TemplateShowcaseItem[] = [
  {
    id: "double-column",
    name: "Double Column",
    category: "Two-Column ATS",
    atsScore: 98,
    layout: "double-column",
    accentColor: "#102844",
    bgGradient: "radial-gradient(circle at 50% 15%, rgba(45, 7, 21, 0.95) 0%, rgba(48, 0, 12, 0.98) 45%, rgba(15, 11, 12, 1) 100%)",
    tagline: "Balanced 65/35 structure with dedicated skills rail",
    bestFor: "Software, Product & Engineering",
  },
  {
    id: "ivy-league",
    name: "Ivy League",
    category: "Academic & Corporate",
    atsScore: 100,
    layout: "ivy-league",
    accentColor: "#11182D",
    bgGradient: "radial-gradient(circle at 50% 15%, rgba(26, 36, 69, 0.95) 0%, rgba(17, 24, 45, 0.98) 45%, rgba(11, 16, 32, 1) 100%)",
    tagline: "Prestigious serif hierarchy with classical divider rules",
    bestFor: "Finance, Law, Strategy & Consulting",
  },
  {
    id: "elegant",
    name: "Elegant",
    category: "Executive Sidebar",
    atsScore: 96,
    layout: "elegant",
    accentColor: "#0F766E",
    bgGradient: "radial-gradient(circle at 50% 15%, rgba(16, 185, 129, 0.95) 0%, rgba(15, 118, 110, 0.98) 45%, rgba(4, 47, 46, 1) 100%)",
    tagline: "High-contrast dark sidebar with executive monogram",
    bestFor: "Senior Leaders, Creative Directors & C-Suite",
  },
  {
    id: "crest",
    name: "Executive Crest",
    category: "C-Suite Leadership",
    atsScore: 99,
    layout: "crest",
    accentColor: "#B7791F",
    bgGradient: "radial-gradient(circle at 50% 15%, rgba(245, 158, 11, 0.95) 0%, rgba(183, 121, 31, 0.98) 45%, rgba(69, 26, 3, 1) 100%)",
    tagline: "Minimalist executive formatting with heraldic insignia",
    bestFor: "Vice Presidents, Partners & Board Members",
  },
  {
    id: "single-column",
    name: "Single Column ATS",
    category: "Pure ATS Standard",
    atsScore: 100,
    layout: "single-column",
    accentColor: "#102844",
    bgGradient: "radial-gradient(circle at 50% 15%, rgba(45, 7, 21, 0.95) 0%, rgba(48, 0, 12, 0.98) 45%, rgba(15, 11, 12, 1) 100%)",
    tagline: "Uncompromised single column flow for maximum scanner speed",
    bestFor: "High-volume Corporate & Defense Portals",
  },
  {
    id: "high-performer",
    name: "High Performer",
    category: "Quantified Metrics",
    atsScore: 99,
    layout: "high-performer",
    accentColor: "#1B1535",
    bgGradient: "radial-gradient(circle at 50% 15%, rgba(190, 24, 93, 0.95) 0%, rgba(136, 19, 55, 0.98) 45%, rgba(32, 5, 14, 1) 100%)",
    tagline: "Specialized metric cards highlighting growth KPIs",
    bestFor: "Sales Leadership, Growth & Tech Leads",
  },
  {
    id: "modern",
    name: "Modern Tech",
    category: "Product & Engineering",
    atsScore: 97,
    layout: "modern",
    accentColor: "#0284C7",
    bgGradient: "radial-gradient(circle at 50% 15%, rgba(2, 132, 199, 0.95) 0%, rgba(14, 116, 144, 0.98) 45%, rgba(8, 51, 68, 1) 100%)",
    tagline: "Dual-tone contemporary layout with skill pills",
    bestFor: "Full-Stack Engineers & AI Practitioners",
  },
  {
    id: "timeline",
    name: "Timeline",
    category: "Chronological Flow",
    atsScore: 95,
    layout: "timeline",
    accentColor: "#15803D",
    bgGradient: "radial-gradient(circle at 50% 15%, rgba(34, 197, 94, 0.95) 0%, rgba(21, 128, 61, 0.98) 45%, rgba(5, 46, 22, 1) 100%)",
    tagline: "Connected chronological milestone nodes",
    bestFor: "Career Pivoters & Diverse Experience",
  },
];

export default function HeroTemplateRotatingCards() {
  const [baseIndex, setBaseIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatically cycle templates every 3 seconds to synchronize with the 3-stage 9s 3D rotation
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setBaseIndex((prev) => (prev + 1) % SHOWCASE_TEMPLATES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  // The 3 cards currently rotating
  const card1 = SHOWCASE_TEMPLATES[baseIndex % SHOWCASE_TEMPLATES.length];
  const card2 = SHOWCASE_TEMPLATES[(baseIndex + 1) % SHOWCASE_TEMPLATES.length];
  const card3 = SHOWCASE_TEMPLATES[(baseIndex + 2) % SHOWCASE_TEMPLATES.length];

  return (
    <div
      className="relative flex flex-col items-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── Floating Top Pill: 15+ Templates Indicator ── */}
      <div className="mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-[#E6E4E0] shadow-sm backdrop-blur-md">
        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
        <span className="text-[11px] font-semibold text-slate-800 tracking-tight">
          15+ Live ATS Templates
        </span>
        <span className="text-slate-300">•</span>
        <span className="text-[11px] text-slate-500 font-medium">Auto-cycling</span>
      </div>

      {/* ── 3D Rotating Stack Wrapper ── */}
      <div className={styles.wrap_card}>
        
        {/* CARD 1 */}
        <div
          className={styles.card}
          style={{ "--bg": card1.bgGradient } as React.CSSProperties}
        >
          <Link href={`/resume-ai?template=${card1.id}`} className={`${styles.content} no-underline`}>
            <MiniResumeContent template={card1} candidateName="Alex Morgan" roleTitle="Lead AI & Systems Architect" />
          </Link>
        </div>

        {/* CARD 2 */}
        <div
          className={styles.card}
          style={{ "--bg": card2.bgGradient } as React.CSSProperties}
        >
          <Link href={`/resume-ai?template=${card2.id}`} className={`${styles.content} no-underline`}>
            <MiniResumeContent template={card2} candidateName="Elena Vance" roleTitle="VP of Product & Strategy" />
          </Link>
        </div>

        {/* CARD 3 */}
        <div
          className={styles.card}
          style={{ "--bg": card3.bgGradient } as React.CSSProperties}
        >
          <Link href={`/resume-ai?template=${card3.id}`} className={`${styles.content} no-underline`}>
            <MiniResumeContent template={card3} candidateName="Marcus Sterling" roleTitle="Senior Engineering Partner" />
          </Link>
        </div>

        {/* ── Hidden SVGs for Gradient Fill Reference ── */}
        <svg style={{ visibility: "hidden", width: 0, height: 0, position: "absolute" }}>
          <defs>
            <linearGradient id="gradient-full" x1="0%" y1="0%" x2="120%" y2="120%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradient-half" x1="-50%" y1="-50%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
            </linearGradient>
          </defs>
        </svg>

        {/* ── Bottom Holographic Pedestal Lines ── */}
        <div className={styles.lines}>
          <div className={styles.line} />
          <div className={styles.line} />
        </div>
      </div>

      {/* ── Floating Badge 1: 100% ATS Compliant (Top-Right) ── */}
      <div className="absolute -top-1 -right-2 sm:-right-4 hidden sm:flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/95 border border-[#E6E4E0] shadow-lg backdrop-blur-md z-10">
        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#16A34A] flex items-center justify-center font-black text-xs">
          <ShieldCheck size={18} />
        </div>
        <div className="text-left">
          <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-400">
            Compliance
          </div>
          <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
            <span>100% ATS Safe</span>
          </div>
        </div>
      </div>

      {/* ── Floating Badge 2: 1-Click Switch (Mid-Left) ── */}
      <div className="absolute top-24 -left-4 sm:-left-8 hidden lg:flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/95 border border-[#E6E4E0] shadow-lg backdrop-blur-md z-10">
        <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#6366F1] flex items-center justify-center font-black text-xs">
          <Layers size={17} />
        </div>
        <div className="text-left">
          <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-400">
            Zero Data Loss
          </div>
          <div className="text-xs font-bold text-slate-900">
            Instant 1-Click Switch
          </div>
        </div>
      </div>

      {/* ── Interactive Template Controller & Indicator ── */}
      <div className="mt-6 w-full max-w-[420px] flex flex-col items-center">
        {/* Active Template Bar */}
        <div className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/90 border border-[#E6E4E0] shadow-2xs backdrop-blur-md mb-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <span className="text-xs font-bold text-slate-800 truncate">
              {card1.name}
            </span>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-slate-100 text-slate-700 shrink-0">
              {card1.category}
            </span>
          </div>

          <Link
            href={`/resume-ai?template=${card1.id}`}
            className="no-underline inline-flex items-center gap-1 text-[11px] font-semibold text-[#17143F] hover:text-[#1B1535] transition-colors shrink-0 group"
          >
            <span>Use Template</span>
            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Template Selector Dots */}
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          {SHOWCASE_TEMPLATES.map((tmpl, idx) => {
            const isActive = idx === baseIndex % SHOWCASE_TEMPLATES.length;
            return (
              <button
                key={tmpl.id}
                type="button"
                onClick={() => setBaseIndex(idx)}
                title={tmpl.name}
                className={`transition-all duration-300 rounded-full ${
                  isActive
                    ? "w-6 h-2 bg-[#6941F5]"
                    : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Miniature Resume Canvas Content Component ──
function MiniResumeContent({
  template,
  candidateName,
  roleTitle,
}: {
  template: TemplateShowcaseItem;
  candidateName: string;
  roleTitle: string;
}) {
  return (
    <div className="w-full h-full p-3 sm:p-3.5 flex flex-col justify-between text-left select-none overflow-hidden bg-white text-slate-800">
      
      {/* ── Document Mini Header Bar ── */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div className="flex items-center gap-1.5">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
            <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
          </div>
          <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider ml-1">
            {template.name}
          </span>
        </div>

        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-emerald-50 text-[#16A34A] border border-emerald-200/60">
          ★ {template.atsScore}% ATS
        </span>
      </div>

      {/* ── Miniature Template-Specific Layout Body ── */}
      <div className="my-auto py-1">
        {template.layout === "ivy-league" ? (
          /* IVY LEAGUE: Prestigious Academic Serif Centered */
          <div className="space-y-2 font-serif text-center">
            <div className="border-b-2 border-slate-900 pb-1.5">
              <h3 className="text-[13px] font-bold tracking-wider uppercase text-slate-900">
                {candidateName}
              </h3>
              <p className="text-[9px] italic text-slate-600 font-sans mt-0.5">
                {roleTitle} • Princeton & Stanford Alum
              </p>
            </div>

            <div className="text-left space-y-1.5 pt-1">
              <div className="text-[8px] font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-0.5">
                Education & Honors
              </div>
              <div className="text-[8.5px] leading-tight text-slate-700">
                <strong>M.S. in Computer Science</strong> - Stanford University (GPA: 3.98)
              </div>
              <div className="text-[8px] font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-0.5 mt-2">
                Executive Experience
              </div>
              <div className="text-[8px] text-slate-600 leading-snug space-y-1">
                <div>• Spearheaded global engineering initiatives with 99.99% availability.</div>
                <div>• Supervised 24 cross-functional researchers on generative modeling.</div>
              </div>
            </div>
          </div>
        ) : template.layout === "elegant" ? (
          /* ELEGANT: High-Contrast Dark Sidebar */
          <div className="flex gap-2 h-[220px]">
            <div className="w-[32%] bg-slate-900 text-white rounded-lg p-2 flex flex-col justify-between text-[8px]">
              <div>
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-[10px] mx-auto mb-1.5 shadow-sm">
                  {candidateName.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="text-center font-bold text-[9px] leading-tight text-white mb-2">
                  {candidateName}
                </div>
                <div className="space-y-1 text-slate-300">
                  <div className="font-semibold text-emerald-400 uppercase text-[7px] tracking-wider">Skills</div>
                  <div>• Next.js / React</div>
                  <div>• Python / PyTorch</div>
                  <div>• Distributed APIs</div>
                </div>
              </div>
              <div className="text-[7px] text-slate-400">
                100% Verified ATS
              </div>
            </div>

            <div className="w-[68%] text-left space-y-1.5 py-0.5">
              <div>
                <div className="text-[11px] font-bold text-slate-900 leading-tight">
                  {roleTitle}
                </div>
                <div className="text-[8px] text-slate-500">
                  Stripe & Anthropic Ecosystem
                </div>
              </div>

              <div className="p-1.5 rounded bg-slate-50 border border-slate-200">
                <div className="text-[8.5px] font-bold text-slate-800">
                  Lead Infrastructure Engineer
                </div>
                <div className="text-[8px] text-[#16A34A] font-semibold mt-0.5">
                  +42% Latency Optimization
                </div>
                <p className="text-[7.5px] text-slate-600 leading-snug mt-1">
                  Engineered distributed event streams scaling to 1.8M requests per second.
                </p>
              </div>

              <div className="flex gap-1 pt-1 flex-wrap">
                {["Cloud", "Kubernetes", "GraphQL"].map((tag) => (
                  <span key={tag} className="px-1.5 py-0.2 rounded text-[7px] bg-slate-100 text-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : template.layout === "crest" ? (
          /* CREST: Executive Heraldic / C-Suite Format */
          <div className="space-y-2 text-center">
            <div className="flex justify-center mb-0.5">
              <div className="w-6 h-6 rounded-md bg-amber-100 text-amber-800 border border-amber-300 flex items-center justify-center font-bold text-[10px]">
                ✦
              </div>
            </div>
            <div>
              <h3 className="text-[13px] font-extrabold tracking-wide uppercase text-slate-900">
                {candidateName}
              </h3>
              <p className="text-[9px] font-medium text-amber-900 mt-0.5 tracking-tight">
                {roleTitle}
              </p>
            </div>

            <div className="text-left space-y-1.5 pt-1 border-t border-slate-200">
              <div className="text-[8px] font-mono font-bold uppercase tracking-wider text-slate-400">
                Executive Highlights
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="p-1 rounded bg-amber-50/70 border border-amber-200/60 text-center">
                  <div className="text-[10px] font-extrabold text-amber-900">$18.4M</div>
                  <div className="text-[7px] text-amber-700">P&L Managed</div>
                </div>
                <div className="p-1 rounded bg-emerald-50/70 border border-emerald-200/60 text-center">
                  <div className="text-[10px] font-extrabold text-emerald-900">+145%</div>
                  <div className="text-[7px] text-emerald-700">ARR Growth</div>
                </div>
              </div>
              <p className="text-[8px] text-slate-600 leading-snug">
                Advising high-growth portfolio startups on product strategy and multi-region cloud security.
              </p>
            </div>
          </div>
        ) : template.layout === "high-performer" ? (
          /* HIGH PERFORMER: Dedicated Metrics Rail */
          <div className="space-y-2">
            <div>
              <h3 className="text-[12px] font-black text-slate-900 tracking-tight">
                {candidateName}
              </h3>
              <p className="text-[8.5px] font-semibold text-[#17143F]">
                {roleTitle}
              </p>
            </div>

            <div className="bg-rose-50/70 border border-rose-200/70 rounded-lg p-2">
              <div className="text-[8px] font-mono font-bold uppercase text-[#17143F] mb-1">
                Quantified Career Impact
              </div>
              <div className="flex justify-between text-center">
                <div>
                  <div className="text-[11px] font-extrabold text-slate-900">+64%</div>
                  <div className="text-[7px] text-slate-600">Dev Speed</div>
                </div>
                <div className="w-px bg-rose-200" />
                <div>
                  <div className="text-[11px] font-extrabold text-slate-900">$3.2M</div>
                  <div className="text-[7px] text-slate-600">Cost Saved</div>
                </div>
                <div className="w-px bg-rose-200" />
                <div>
                  <div className="text-[11px] font-extrabold text-slate-900">99.98%</div>
                  <div className="text-[7px] text-slate-600">Uptime SLA</div>
                </div>
              </div>
            </div>

            <div className="text-[8px] text-slate-600 space-y-1">
              <div className="font-semibold text-slate-800">Key Responsibilities:</div>
              <div>• Scaled microservices deployment pipeline across 4 AWS availability zones.</div>
              <div>• Authored patent-pending caching layer reducing database pressure by 48%.</div>
            </div>
          </div>
        ) : (
          /* DOUBLE COLUMN & STANDARD: 65/35 Balanced Split */
          <div className="flex gap-2">
            <div className="w-[65%] space-y-1.5">
              <div>
                <h3 className="text-[12px] font-bold text-slate-900 tracking-tight">
                  {candidateName}
                </h3>
                <p className="text-[8.5px] font-semibold text-[#17143F]">
                  {roleTitle}
                </p>
              </div>

              <div className="text-[8px] font-mono font-bold uppercase text-slate-400 pt-1">
                Experience
              </div>
              <div className="p-1.5 rounded bg-slate-50 border border-slate-200">
                <div className="text-[8.5px] font-bold text-slate-900">
                  Principal Engineer
                </div>
                <div className="text-[7.5px] text-[#16A34A] font-semibold">
                  +38% Latency Reduction
                </div>
                <p className="text-[7.5px] text-slate-600 leading-snug mt-0.5">
                  Spearheaded microservices migration and automated ATS compliance validator.
                </p>
              </div>
            </div>

            <div className="w-[35%] border-l border-slate-200 pl-2 space-y-1.5">
              <div className="text-[8px] font-mono font-bold uppercase text-slate-400">
                Skills
              </div>
              <div className="space-y-1 text-[7.5px] text-slate-700">
                <div className="px-1.5 py-0.5 rounded bg-slate-100 font-medium">TypeScript</div>
                <div className="px-1.5 py-0.5 rounded bg-slate-100 font-medium">Next.js</div>
                <div className="px-1.5 py-0.5 rounded bg-slate-100 font-medium">Python</div>
                <div className="px-1.5 py-0.5 rounded bg-slate-100 font-medium">Docker</div>
              </div>
              <div className="pt-1 text-[7px] text-slate-400 font-mono">
                100% Parsable
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Document Mini Footer Bar ── */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[8.5px] font-medium text-slate-500">
          {template.bestFor}
        </span>
        <span className="text-[9px] font-bold text-[#17143F] flex items-center gap-0.5">
          <span>Apply</span>
          <ArrowRight size={10} />
        </span>
      </div>

    </div>
  );
}
