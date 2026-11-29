"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Sparkles,
  Plus,
  Search,
  FileText,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Maximize2,
  Layers,
  Briefcase,
  Clock,
  BookOpen,
  Target,
  Eye,
  Check,
  X,
  FolderOpen,
  SlidersHorizontal,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { ResumeSheet } from "@/src/components/ui/ResumeSheet";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { TemplateMetadata, DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { useAuthStore } from "@/src/store/useAuthStore";
import { cn } from "@/lib/utils";

const SAMPLE_WORKSPACE_RESUMES = [
  {
    id: "res-swe-v3",
    title: "Software_Engineer_AI_Systems_v3.pdf",
    targetRole: "Senior AI Systems Engineer",
    templateName: "Double Column",
    score: 96,
    lastEdited: "Edited 2 hours ago",
    tags: ["Distributed Systems", "PyTorch", "Kubernetes"],
  },
  {
    id: "res-prod-v2",
    title: "Product_Management_Executive_v2.pdf",
    targetRole: "Staff Technical Product Manager",
    templateName: "Ivy League",
    score: 92,
    lastEdited: "Edited 3 days ago",
    tags: ["API Platforms", "Product Strategy", "Growth"],
  },
  {
    id: "res-data-v1",
    title: "Data_Scientist_Analytics_v1.pdf",
    targetRole: "Senior Data Scientist",
    templateName: "High Performer",
    score: 88,
    lastEdited: "Edited 1 week ago",
    tags: ["SQL Optimization", "Causal Inference", "Snowflake"],
  },
];

type TemplateCategory = "all" | "ats" | "executive" | "academic" | "technical" | "modern";

const TEMPLATE_TABS: Array<{ id: TemplateCategory; label: string }> = [
  { id: "all", label: "All Formats" },
  { id: "ats", label: "ATS Classic" },
  { id: "executive", label: "Executive" },
  { id: "technical", label: "Technical" },
  { id: "modern", label: "Modern" },
  { id: "academic", label: "Academic" },
];

const ATS_AUDIT_PILLARS = [
  {
    id: "format",
    label: "Parser Geometry",
    score: "100%",
    summary: "Single & structured 65/35 vector grids free of invisible text-box parser traps.",
    checks: ["Standard font glyph encoding", "Consistent section anchors", "Clean page margins (0.5-0.75 in)"],
  },
  {
    id: "impact",
    label: "STAR Quantification",
    score: "92%",
    summary: "Converts passive duties into measurable engineering & business outcomes.",
    checks: ["Action-verb bullet openings", "Quantified %, latency, or revenue deltas", "Grounded toolstack attribution"],
  },
  {
    id: "keywords",
    label: "JD Alignment",
    score: "94%",
    summary: "Identifies exact missing domain terms directly from your target job description.",
    checks: ["Required stack parity audit", "Role-level vocabulary matching", "Zero fabricated skill padding"],
  },
];

const RESUME_GUIDES = [
  {
    id: "ats-28-points",
    title: "The 28-Point ATS Checklist",
    category: "Algorithm Standards",
    readTime: "4 min",
    snippet: "Exact rules Workday, Greenhouse, and Lever use for font encoding, hierarchy, and clean table elimination.",
    highlights: [
      "Avoid nested floating tables or text boxes that break linear extraction",
      "Use canonical section headings (Experience, Education, Skills, Projects)",
      "Embed crisp standard sans/serif vector typography",
      "Keep all employment timelines consistent in Month Year format",
    ],
  },
  {
    id: "star-bullets",
    title: "Quantified STAR Bullet Playbook",
    category: "Content Craft",
    readTime: "4 min",
    snippet: "Turn passive job duties into crisp metric-backed proof without inventing numbers.",
    highlights: [
      "Open every bullet with a high-signal ownership verb (Architected, Reduced, Shipped)",
      "Pair technical actions with concrete scale, speed, or quality results",
      "Cite specific languages, frameworks, and systems inline",
      "Cut filler adjectives like seasoned or team player",
    ],
  },
  {
    id: "column-debate",
    title: "Single-Column vs. Two-Column Layouts",
    category: "Design Systems",
    readTime: "5 min",
    snippet: "Choose the safest layout density for senior tech, finance, academic, or product applications.",
    highlights: [
      "Single-column is ideal for banking, legal, and conservative enterprise roles",
      "Structured 65/35 two-column excels for high-density engineering skills",
      "Keep chronological work experience in the primary reading column",
      "Preserve balanced whitespace so recruiters scan key metrics in 6 seconds",
    ],
  },
];

export default function ResumeHubPage() {
  const { isAuthenticated } = useAuthStore();
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>("all");
  const [activePillar, setActivePillar] = useState<string>("format");
  const [previewTemplate, setPreviewTemplate] = useState<TemplateMetadata | null>(null);
  const [activeGuide, setActiveGuide] = useState<(typeof RESUME_GUIDES)[0] | null>(null);

  const filteredTemplates = useMemo(() => {
    const pool =
      selectedCategory === "all"
        ? RESUME_TEMPLATES_REGISTRY
        : RESUME_TEMPLATES_REGISTRY.filter((t) => {
            const cats = t.categories || [t.category];
            if (selectedCategory === "ats") return cats.includes("ats") || t.atsScore >= 98;
            return cats.includes(selectedCategory) || t.category === selectedCategory;
          });
    return pool.slice(0, 6);
  }, [selectedCategory]);

  const currentPillar =
    ATS_AUDIT_PILLARS.find((p) => p.id === activePillar) || ATS_AUDIT_PILLARS[0];

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-[#0F172A] flex flex-col font-sans selection:bg-[#EFF6FF] selection:text-[#1D4ED8] pb-20 lg:pb-0">
      <MarketingNavbar />

      <main className="flex-1">
        {/* ── COMPACT SUB-WORKSPACE STRIP ── */}
        <div className="bg-white border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar snap-x">
            <div className="flex items-center gap-1 min-w-max">
              {[
                { label: "Resume Hub", href: "/resume", active: true, icon: Layers },
                { label: "Resume Builder", href: "/resume/builder", active: false, icon: Plus },
                { label: "ATS Analyzer", href: "/resume/analyzer", active: false, icon: Search },
                { label: "Tailor to JD", href: "/resume/tailor", active: false, icon: Target },
                { label: "My Resumes", href: "/resume/my-resumes", active: false, icon: FolderOpen },
                { label: "15 Templates", href: "/templates", active: false, icon: FileText },
              ].map((nav) => {
                const Icon = nav.icon;
                return (
                  <Link
                    key={nav.href}
                    href={nav.href}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[40px] rounded-[9px] text-xs font-semibold whitespace-nowrap no-underline transition-all snap-start",
                      nav.active
                        ? "bg-[#0F172A] text-white shadow-xs"
                        : "text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{nav.label}</span>
                  </Link>
                );
              })}
            </div>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
              28-Point Deterministic Engine
            </span>
          </div>
        </div>

        {/* ── 01. COMPACT EXECUTIVE HERO ── */}
        <section className="relative isolate py-8 sm:py-12 overflow-hidden bg-white border-b border-[#E4E4EA]">
          <HomeHeroBackdrop mode="mesh" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Action Hub */}
              <div className="lg:col-span-7 space-y-4 text-left">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4F4F7] border border-[#E4E4EA] text-[#52525B] font-mono text-[11px] font-semibold uppercase tracking-wider">
                  <span>Resume Intelligence Hub</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.08] m-0 font-display">
                  Create Resumes That{" "}
                  <span className="text-[#2563EB]">Open Doors.</span>
                </h1>

                <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl m-0">
                  Build vector-perfect resumes, run deterministic 28-point ATS diagnostics, and tailor to any job description without fabricated experience.
                </p>

                {/* Compact Action Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <Link
                    href="/resume/builder"
                    className="group p-4 rounded-2xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white shadow-[0_8px_22px_rgba(128,100,216,0.28)] hover:shadow-[0_12px_28px_rgba(128,100,216,0.38)] transition-all no-underline flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                        <Plus className="w-4 h-4" />
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Build Resume</div>
                      <div className="text-[11px] text-white/80 mt-0.5">15 ATS layouts ready</div>
                    </div>
                  </Link>

                  <Link
                    href="/resume/analyzer"
                    className="group p-4 rounded-2xl bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB]/40 text-[#0F172A] shadow-2xs transition-all no-underline flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                        <Search className="w-4 h-4" />
                      </span>
                      <span className="text-[10px] font-mono font-semibold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded">
                        28 Checks
                      </span>
                    </div>
                    <div>
                      <div className="font-bold text-sm group-hover:text-[#2563EB]">ATS Scanner</div>
                      <div className="text-[11px] text-[#475569] mt-0.5">Instant score audit</div>
                    </div>
                  </Link>

                  <Link
                    href="/resume/tailor"
                    className="group p-4 rounded-2xl bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#059669]/40 text-[#0F172A] shadow-2xs transition-all no-underline flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="w-8 h-8 rounded-lg bg-[#ECFDF5] text-[#059669] flex items-center justify-center">
                        <Target className="w-4 h-4" />
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#059669] bg-[#ECFDF5] px-2 py-0.5 rounded">
                        JD Match
                      </span>
                    </div>
                    <div>
                      <div className="font-bold text-sm group-hover:text-[#059669]">Tailor to Job</div>
                      <div className="text-[11px] text-[#475569] mt-0.5">Keyword precision</div>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Right Live Preview Card */}
              <div className="lg:col-span-5 hidden sm:flex justify-center">
                <div className="relative w-full max-w-[380px] rounded-2xl bg-white p-2.5 border border-[#E9E2FF] shadow-xl">
                  <div className="max-h-[340px] overflow-hidden rounded-xl">
                    <ResumeSheet
                      name="Arjun Nair"
                      role="Senior Systems & Distributed Architect"
                      score={96}
                      isScanning={true}
                      className="shadow-none border-none max-w-full"
                    />
                  </div>
                  <div className="absolute -top-3 -right-3 bg-[#17132B] text-white px-3 py-1.5 rounded-xl shadow-lg border border-white/15 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-emerald-500 flex items-center justify-center font-mono font-bold text-[11px]">
                      96
                    </span>
                    <div className="text-left">
                      <div className="text-[9px] font-mono uppercase text-white/70">ATS Score</div>
                      <div className="text-[11px] font-bold">28/28 Passed</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02. ACTIVE RESUMES WORKSPACE ── */}
        <section className="py-8 sm:py-10 bg-hirevix-dotted-soft border-b border-[#E9E2FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                  Active Workspace
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#17143F] tracking-tight m-0 mt-0.5">
                  Recent Resumes &amp; Tailored Versions
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/resume/my-resumes"
                  className="px-3.5 py-2 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#17143F] no-underline transition-colors"
                >
                  All Resumes →
                </Link>
                <Link
                  href="/resume/builder"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold no-underline transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Draft</span>
                </Link>
              </div>
            </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SAMPLE_WORKSPACE_RESUMES.map((resume, idx) => {
                const tplColors = ["text-[#2563EB]", "text-[#0D9488]", "text-[#D97706]"];
                return (
                <div
                  key={resume.id}
                  className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] transition-all flex flex-col justify-between gap-3 text-left"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className={`text-[11px] font-mono font-bold ${tplColors[idx % tplColors.length]}`}>
                        {resume.templateName}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-mono font-bold text-emerald-700">
                        ATS {resume.score}%
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0F172A] m-0 truncate">
                      {resume.title}
                    </h3>
                    <div className="text-xs text-[#475569] mt-0.5">
                      Target: {resume.targetRole}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {resume.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white border border-[#E2E8F0] text-[10px] text-[#334155] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                    <span className="text-[11px] text-[#64748B] flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {resume.lastEdited}
                    </span>
                    <div className="flex items-center gap-2">
                      <Link
                        href="/resume/analyzer"
                        className="font-semibold text-[#475569] hover:text-[#0F172A] no-underline"
                      >
                        Audit
                      </Link>
                      <Link
                        href="/resume/builder"
                        className="font-bold text-[#2563EB] hover:underline no-underline inline-flex items-center gap-0.5"
                      >
                        Edit <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );})}
            </div>

            {!isAuthenticated && (
              <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-[#51607A]">
                  <strong className="text-[#17143F]">Sign in to sync drafts across devices</strong>{" "}
                  and track full ATS version history.
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href="/auth/login"
                    className="px-3.5 py-1.5 rounded-lg bg-white border border-[#E9E2FF] text-xs font-bold text-[#17143F] no-underline"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/resume/builder"
                    className="px-3.5 py-1.5 rounded-lg bg-[#6941F5] text-white text-xs font-bold no-underline"
                  >
                    Start Free
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── 03. CURATED TEMPLATES QUICK PICKER ── */}
        <section className="py-8 sm:py-10 bg-hirevix-dotted border-b border-[#E9E2FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                  ATS-Verified Layouts
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#17143F] tracking-tight m-0 mt-0.5">
                  Pick a Format &amp; Launch Builder
                </h2>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {TEMPLATE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all",
                      selectedCategory === tab.id
                        ? "bg-[#6941F5] text-white"
                        : "bg-white text-[#51607A] border border-[#E9E2FF] hover:text-[#17143F]"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  className="group rounded-2xl bg-white border border-[#E9E2FF] overflow-hidden shadow-2xs hover:shadow-md hover:border-[#6941F5]/40 transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-[1/1.25] bg-white overflow-hidden border-b border-[#E9E2FF]">
                    <div
                      className="absolute top-0 left-0 origin-top-left pointer-events-none"
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.36)",
                        transformOrigin: "top left",
                      }}
                    >
                      <ResumeTemplateRenderer
                        data={DEFAULT_RESUME_DATA}
                        templateId={template.id}
                        themeId={template.defaultTheme || "burgundy"}
                        isThumbnail={true}
                      />
                    </div>

                    <div className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-full bg-white/95 border border-[#E9E2FF] text-[10px] font-mono font-bold text-emerald-700">
                      ATS {template.atsScore}%
                    </div>

                    <div className="absolute inset-0 bg-[#17143F]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(template)}
                        className="px-3.5 py-2 rounded-xl bg-white text-[#17143F] text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#6941F5]" />
                        <span>Quick Preview</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[#17143F] truncate">
                        {template.name}
                      </div>
                      <div className="text-[11px] text-[#51607A] truncate">
                        {template.categoryLabel || template.category}
                      </div>
                    </div>
                    <Link
                      href={`/resume/builder?template=${template.id}`}
                      className="px-3 py-1.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold no-underline shrink-0"
                    >
                      Use →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center pt-1">
              <Link
                href="/templates"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-bold text-[#6941F5] no-underline transition-colors"
              >
                <span>Browse All Templates ({RESUME_TEMPLATES_REGISTRY.length} Resumes + Cover Letters)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── 04. COMPACT ATS AUDIT SPEC + PLAYBOOKS ── */}
        <section className="py-8 sm:py-10 bg-hirevix-dotted-soft">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Deterministic Audit Pillars */}
            <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                    Audit Architecture
                  </span>
                  <h3 className="text-lg font-extrabold text-[#17143F] m-0 mt-0.5">
                    28-Point Deterministic ATS Rubric
                  </h3>
                </div>
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#E9E2FF]">
                  {ATS_AUDIT_PILLARS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePillar(p.id)}
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors",
                        activePillar === p.id
                          ? "bg-[#6941F5] text-white"
                          : "text-[#51607A] hover:text-[#17143F]"
                      )}
                    >
                      {p.label.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E9E2FF] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#17143F]">{currentPillar.label}</span>
                  <span className="font-mono text-xs font-bold text-emerald-700">
                    Target {currentPillar.score}
                  </span>
                </div>
                <p className="text-xs text-[#51607A] m-0">{currentPillar.summary}</p>
                <div className="space-y-1.5 pt-1">
                  {currentPillar.checks.map((chk) => (
                    <div key={chk} className="flex items-center gap-2 text-xs text-[#17143F] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{chk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Playbook Guides */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                  Quick Playbooks
                </span>
                <BookOpen className="w-4 h-4 text-[#6941F5]" />
              </div>

              {RESUME_GUIDES.map((guide) => (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="w-full p-4 rounded-2xl bg-[#FAF8FF] hover:bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 text-left transition-all flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono font-bold uppercase text-[#6941F5]">
                      {guide.category} · {guide.readTime}
                    </div>
                    <div className="font-bold text-sm text-[#17143F] truncate mt-0.5">
                      {guide.title}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#51607A] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Template Preview Modal */}
      {previewTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#17143F]/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#E9E2FF] shadow-2xl p-5 sm:p-7 relative">
            <button
              type="button"
              onClick={() => setPreviewTemplate(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#51607A] flex items-center justify-center cursor-pointer"
              aria-label="Close Template Preview"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-left">
              <div className="md:col-span-6 bg-[#FAF8FF] rounded-2xl p-4 border border-[#E9E2FF] flex justify-center">
                <div className="relative aspect-[1/1.414] bg-white rounded shadow-sm overflow-hidden w-[290px]">
                  <div
                    style={{
                      width: "794px",
                      minHeight: "1123px",
                      transform: "scale(0.365)",
                      transformOrigin: "top left",
                    }}
                  >
                    <ResumeTemplateRenderer
                      data={DEFAULT_RESUME_DATA}
                      templateId={previewTemplate.id}
                      themeId={previewTemplate.defaultTheme || "burgundy"}
                      isThumbnail={false}
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-bold text-[#6941F5]">
                    {previewTemplate.categoryLabel || previewTemplate.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono font-bold">
                    ATS {previewTemplate.atsScore}%
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-[#17143F] m-0">
                  {previewTemplate.name}
                </h3>
                <p className="text-xs text-[#51607A] leading-relaxed m-0">
                  {previewTemplate.tagline || previewTemplate.recommendedFor}
                </p>

                <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-1.5 text-xs text-[#3B3558]">
                  <div><strong>Layout:</strong> {previewTemplate.layoutType || "Single-Column A4"}</div>
                  <div><strong>Industry:</strong> {previewTemplate.industry || "Tech, Product & Analytics"}</div>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <Link
                    href={`/resume/builder?template=${previewTemplate.id}`}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold text-center no-underline"
                  >
                    Use in Builder →
                  </Link>
                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(null)}
                    className="py-2.5 px-4 rounded-xl border border-[#E9E2FF] text-xs font-bold text-[#51607A] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Guide Reader Modal */}
      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#17143F]/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto border border-[#E9E2FF] shadow-2xl p-6 relative text-left space-y-4">
            <button
              type="button"
              onClick={() => setActiveGuide(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FAF8FF] text-[#51607A] flex items-center justify-center cursor-pointer"
              aria-label="Close Guide"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono font-bold uppercase text-[#6941F5]">
              {activeGuide.category} · {activeGuide.readTime}
            </span>
            <h3 className="text-xl font-extrabold text-[#17143F] m-0">{activeGuide.title}</h3>
            <p className="text-xs text-[#51607A] leading-relaxed m-0">{activeGuide.snippet}</p>
            <div className="space-y-2 pt-2 border-t border-[#E9E2FF]">
              {activeGuide.highlights.map((pt, i) => (
                <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#FAF8FF] text-xs text-[#17143F]">
                  <Check className="w-3.5 h-3.5 text-[#6941F5] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 flex items-center justify-between">
              <Link
                href="/resume/builder"
                className="px-4 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold no-underline"
              >
                Open Builder →
              </Link>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="text-xs font-bold text-[#51607A] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <HirevixFooter />
    </div>
  );
}
