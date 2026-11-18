"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  SlidersHorizontal,
  Layers,
  Briefcase,
  Clock,
  Download,
  BookOpen,
  Target,
  Cpu,
  Eye,
  Check,
  X,
  Zap,
  BarChart3,
  FileCheck,
  Compass,
  Award,
  Flame,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";
import { ResumeSheet } from "@/src/components/ui/ResumeSheet";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { TemplateMetadata, DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { useAuthStore } from "@/src/store/useAuthStore";
import { cn } from "@/lib/utils";

// ── MOCK/SAMPLE WORKSPACE RESUMES FOR AUTHENTICATED OR PREVIEW USERS ──
const SAMPLE_WORKSPACE_RESUMES = [
  {
    id: "res-swe-v3",
    title: "Software_Engineer_AI_Systems_v3.pdf",
    targetRole: "Senior AI Systems Engineer",
    templateName: "Double Column",
    score: 96,
    checksPassed: 28,
    lastEdited: "Edited 2 hours ago",
    status: "Application Ready",
    tags: ["Distributed Systems", "PyTorch", "Kubernetes"],
  },
  {
    id: "res-prod-v2",
    title: "Product_Management_Executive_v2.pdf",
    targetRole: "Staff Technical Product Manager",
    templateName: "Ivy League",
    score: 92,
    checksPassed: 27,
    lastEdited: "Edited 3 days ago",
    status: "Tailored for Stripe",
    tags: ["API Platforms", "Product Strategy", "Growth"],
  },
  {
    id: "res-data-v1",
    title: "Data_Scientist_Analytics_v1.pdf",
    targetRole: "Senior Data Scientist",
    templateName: "High Performer",
    score: 88,
    checksPassed: 25,
    lastEdited: "Edited 1 week ago",
    status: "Needs Keyword Polish",
    tags: ["SQL Optimization", "Causal Inference", "Snowflake"],
  },
];

// ── TEMPLATE CATEGORIES ──
type TemplateCategory = "all" | "ats" | "executive" | "academic" | "technical" | "modern";

interface CategoryTab {
  id: TemplateCategory;
  label: string;
  badge?: string;
}

const TEMPLATE_TABS: CategoryTab[] = [
  { id: "all", label: "All Formats", badge: "15" },
  { id: "ats", label: "ATS Classic", badge: "Proven" },
  { id: "executive", label: "Executive", badge: "Leadership" },
  { id: "academic", label: "Academic", badge: "Research" },
  { id: "technical", label: "Technical", badge: "High-Density" },
  { id: "modern", label: "Modern", badge: "Clean" },
];

// ── CAREER GUIDES CONTENT ──
const RESUME_GUIDES = [
  {
    id: "ats-28-points",
    title: "The 28-Point ATS Checklist Every Modern Candidate Needs",
    category: "Algorithm Standards",
    readTime: "5 min read",
    snippet: "Modern ATS platforms parse resumes through deterministic tokenizers. Learn the exact rules for font encoding, hierarchy, and table elimination.",
    highlights: [
      "Avoid tables, text boxes, and multi-layer graphics that confuse parsers",
      "Standardize section titles to canonical headings (Experience, Education, Skills)",
      "Encode standard fonts: Arial, Calibri, Helvetica, or Garamond",
      "Ensure all dates include month and year in consistent numerical or text format",
    ],
  },
  {
    id: "star-bullets",
    title: "How to Write High-Impact STAR Bullets That Quantify Real Value",
    category: "Content Craft",
    readTime: "4 min read",
    snippet: "Transform passive job descriptions into active, metric-backed proof. How to structure Situation, Task, Action, and Result without exaggerating.",
    highlights: [
      "Start every bullet with an active verb (Architected, Spearheaded, Reduced)",
      "Include a quantifiable business outcome in at least 70% of bullets",
      "Name the exact toolstack, language, or methodology utilized",
      "Eliminate fluff adjectives like 'seasoned', 'hard-working', and 'team player'",
    ],
  },
  {
    id: "column-debate",
    title: "Single-Column vs. Two-Column: Which Format Fits Your Career?",
    category: "Design Architecture",
    readTime: "6 min read",
    snippet: "Clear the confusion between single and two-column layouts. When two columns pass ATS cleanly, and when single column is non-negotiable.",
    highlights: [
      "Single-column is safest for conservative corporate, banking, and government roles",
      "Two-column 65/35 layouts work excellently for tech when skills are structured cleanly",
      "Never put primary work experience inside a narrow 30% column",
      "Maintain 0.5 to 0.75-inch margins for optimal visual breathing room",
    ],
  },
  {
    id: "six-second-scan",
    title: "The Recruiter 6-Second Scan: What Human Eyes Notice First",
    category: "Recruiter Psychology",
    readTime: "4 min read",
    snippet: "Eye-tracking heatmaps show recruiters read resumes in an F-pattern. Position your strongest signals directly in the line of visual travel.",
    highlights: [
      "The top third of page 1 determines 80% of screening decisions",
      "Company names and job titles should be immediately identifiable in bold",
      "Keep summary sections under 3 sentences or replace with a core skills matrix",
      "Ensure whitespace distribution prevents cognitive overload for the reviewer",
    ],
  },
];

export default function ResumeHubPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>("all");
  const [previewTemplate, setPreviewTemplate] = useState<TemplateMetadata | null>(null);
  const [activeGuide, setActiveGuide] = useState<typeof RESUME_GUIDES[0] | null>(null);

  // Filter templates based on active category
  const filteredTemplates = useMemo(() => {
    if (selectedCategory === "all") {
      return RESUME_TEMPLATES_REGISTRY.slice(0, 6);
    }
    return RESUME_TEMPLATES_REGISTRY.filter((t) => {
      const cats = t.categories || [t.category];
      if (selectedCategory === "ats") return cats.includes("ats") || t.atsScore >= 98;
      if (selectedCategory === "executive") return cats.includes("executive") || t.category === "executive";
      if (selectedCategory === "academic") return cats.includes("academic") || t.category === "academic";
      if (selectedCategory === "technical") return cats.includes("technical") || t.category === "technical";
      if (selectedCategory === "modern") return cats.includes("modern") || t.category === "modern";
      return true;
    }).slice(0, 6);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#1B1535] flex flex-col font-sans selection:bg-[#F0ECFF] selection:text-[#5B3FD9]">
      {/* ── PROTECTED MARKETING NAVBAR ── */}
      <MarketingNavbar />

      <main className="flex-1">
        {/* ═══════════════════════════════════════════════════════════════
            SECTION 01 — HERO SECTION
            - Headline: Create a Resume That Opens Doors.
            - Supporting: Build a professional resume from scratch, analyze
              your existing resume with intelligent insights, and make every
              application count.
            - Dual Primary Actions: Build Resume + Analyze Resume
            - Visual Showcase: ResumeSheet with ATS score & 28-point chips
            - Pattern Overlay: HeroPatternOverlay with calibrated opacity
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative pt-10 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-[#FFFFFF] to-[#FAF8FF] border-b border-[#E7E3F5]">
          {/* Trellis Architectural Pattern Overlay */}
          <HeroPatternOverlay opacity={0.16} />

          {/* Subtle Ambient Radial Lighting */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] bg-gradient-to-b from-[#5B3FD9]/10 via-[#FAF8FF]/40 to-transparent blur-3xl pointer-events-none -z-0" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs text-[#6B6585] mb-8 font-medium">
              <Link href="/" className="hover:text-[#5B3FD9] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#6B6585]" />
              <span className="text-[#5B3FD9] font-bold">Resume Intelligence Hub</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Core Value Proposition & Dual Primary Actions */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Authority Eyebrow Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#5B3FD9]" />
                  <span>Hirevix Resume Intelligence Hub</span>
                </div>

                {/* Primary Headline */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1B1535] leading-[1.12] m-0">
                  Create a Resume That Opens Doors.
                </h1>

                {/* Supporting Description */}
                <p className="text-lg sm:text-xl text-[#3B3558] leading-relaxed max-w-2xl m-0 font-normal">
                  Build a professional resume from scratch, analyze your existing resume with intelligent insights, and make every application count.
                </p>

                {/* Dual Prominent Primary Actions */}
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
                  {/* Action 1: Build Resume */}
                  <Link
                    href="/resume/builder"
                    className="group relative p-5 rounded-2xl bg-gradient-to-br from-[#5B3FD9] to-[#4A31B8] text-white shadow-lg shadow-[#5B3FD9]/20 hover:shadow-xl hover:shadow-[#5B3FD9]/30 transition-all duration-200 hover:-translate-y-0.5 no-underline flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-xs flex items-center justify-center text-white">
                          <Plus className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 text-white">
                          New Document
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white m-0 flex items-center gap-1.5">
                        <span>Build Resume</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </h3>
                      <p className="text-xs text-white/80 mt-1 m-0 leading-normal">
                        Create a polished, professional resume step by step.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/15 flex items-center gap-2 text-[11px] text-white/90 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>15 ATS-ready layouts included</span>
                    </div>
                  </Link>

                  {/* Action 2: Analyze Resume */}
                  <Link
                    href="/resume/analyzer"
                    className="group relative p-5 rounded-2xl bg-white border-2 border-[#E7E3F5] hover:border-[#5B3FD9] text-[#1B1535] shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 no-underline flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] flex items-center justify-center text-[#5B3FD9]">
                          <Search className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F0ECFF] text-[#5B3FD9]">
                          ATS Audit
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#1B1535] m-0 flex items-center gap-1.5 group-hover:text-[#5B3FD9] transition-colors">
                        <span>Analyze Resume</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#5B3FD9]" />
                      </h3>
                      <p className="text-xs text-[#6B6585] mt-1 m-0 leading-normal">
                        Upload your resume and discover how to improve it.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E7E3F5] flex items-center gap-2 text-[11px] text-[#3B3558] font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#5B3FD9]" />
                      <span>28 deterministic checks · Instant score</span>
                    </div>
                  </Link>
                </div>

                {/* Trust Metrics Bar */}
                <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-[#6B6585]">
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>Zero AI hallucinations</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>Real vector PDF compilation</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>Workday, Greenhouse & Taleo tested</span>
                  </div>
                </div>
              </div>

              {/* Right Column: High-Fidelity Product Visual Showcase */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <div className="relative w-full max-w-[440px]">
                  {/* Decorative Back Glow */}
                  <div className="absolute -inset-4 bg-gradient-to-tr from-[#5B3FD9]/15 to-transparent rounded-[32px] blur-xl pointer-events-none" />

                  {/* Main Resume Sheet Primitive Rendered 100% in Code */}
                  <div className="relative rounded-2xl bg-white p-2 sm:p-3 border border-[#E7E3F5] shadow-2xl shadow-[#1B1535]/10">
                    <ResumeSheet
                      name="Arjun Venkat"
                      role="Senior Systems & Distributed Architect"
                      score={96}
                      isScanning={true}
                      className="shadow-inner"
                    />

                    {/* Floating Intelligence Overlay Pill: ATS Score */}
                    <div className="absolute -top-3 -right-3 sm:-right-4 bg-[#1B1535] text-white px-3.5 py-2 rounded-2xl shadow-xl border border-white/20 flex items-center gap-2.5 animate-bounce-subtle">
                      <div className="w-7 h-7 rounded-xl bg-[#10B981] flex items-center justify-center font-bold text-xs text-white">
                        96
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-white/70">ATS Score</div>
                        <div className="text-xs font-bold text-white">28/28 Rubric Passed</div>
                      </div>
                    </div>

                    {/* Floating Recruiter Eye-Scan Badge */}
                    <div className="absolute -bottom-4 -left-3 sm:-left-4 bg-white text-[#1B1535] px-3.5 py-2.5 rounded-2xl shadow-xl border border-[#E7E3F5] flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-xl bg-[#F0ECFF] text-[#5B3FD9] flex items-center justify-center">
                        <Eye className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B6585]">Recruiter Scan</div>
                        <div className="text-xs font-bold text-[#1B1535]">Top 4% Shortlist Tier</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 02 — QUICK ACCESS / RESUME WORKSPACE
            - Headline: Your Resume Workspace
            - Supporting: Everything you've created, organized in one place.
            - Authenticated user resumes / preview cards
            - Empty state & unauthenticated prompt
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-16 md:py-20 bg-white border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-2">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Candidate Document Hub</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1B1535] tracking-tight m-0">
                  Your Resume Workspace
                </h2>
                <p className="text-sm sm:text-base text-[#6B6585] mt-1 m-0">
                  Everything you've created, organized in one place.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/resume/my-resumes"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors"
                >
                  <span>View All Resumes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/resume/builder"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold transition-all shadow-sm shadow-[#5B3FD9]/20"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create New</span>
                </Link>
              </div>
            </div>

            {/* Document Workspace Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SAMPLE_WORKSPACE_RESUMES.map((resume) => (
                <div
                  key={resume.id}
                  className="group rounded-2xl bg-[#FAF8FF] hover:bg-white border border-[#E7E3F5] hover:border-[#5B3FD9]/40 p-5 transition-all duration-200 hover:shadow-md flex flex-col justify-between text-left"
                >
                  <div>
                    {/* Header Row: Document Icon & ATS Score */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#E7E3F5] flex items-center justify-center text-[#5B3FD9] shadow-2xs group-hover:scale-105 transition-transform">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E7E3F5] shadow-2xs">
                        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                        <span className="text-xs font-bold text-[#1B1535]">{resume.score}/100</span>
                      </div>
                    </div>

                    {/* Document Title & Role */}
                    <h3 className="text-sm font-bold text-[#1B1535] m-0 truncate group-hover:text-[#5B3FD9] transition-colors">
                      {resume.title}
                    </h3>
                    <p className="text-xs text-[#3B3558] font-medium mt-1 m-0">
                      Target: {resume.targetRole}
                    </p>

                    {/* Meta Info */}
                    <div className="mt-3 flex items-center gap-3 text-[11px] text-[#6B6585]">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {resume.lastEdited}
                      </span>
                      <span>·</span>
                      <span className="text-[#5B3FD9] font-medium">{resume.templateName}</span>
                    </div>

                    {/* Tags */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {resume.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-white border border-[#E7E3F5] text-[10px] text-[#3B3558] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="mt-5 pt-4 border-t border-[#E7E3F5] flex items-center justify-between gap-2">
                    <Link
                      href="/resume/builder"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors"
                    >
                      <span>Edit in Studio</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                    <div className="flex items-center gap-1.5">
                      <Link
                        href="/resume/tailor"
                        className="p-1.5 rounded-lg bg-white hover:bg-[#F0ECFF] border border-[#E7E3F5] text-[#3B3558] hover:text-[#5B3FD9] transition-colors text-xs font-medium"
                        title="Tailor for Job Description"
                      >
                        <Target className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="/resume/analyzer"
                        className="p-1.5 rounded-lg bg-white hover:bg-[#F0ECFF] border border-[#E7E3F5] text-[#3B3558] hover:text-[#5B3FD9] transition-colors text-xs font-medium"
                        title="Run ATS Check"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Unauthenticated / Guest Guidance Banner */}
            {!isAuthenticated && (
              <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#FAF8FF] to-white border border-[#E7E3F5] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-left">
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-[#1B1535] m-0 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#5B3FD9]" />
                    <span>Your next opportunity starts with your first resume.</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6B6585] m-0">
                    Sign in to sync your active drafts, ATS audit histories, and tailored versions seamlessly across devices.
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href="/auth/login"
                    className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF8FF] border border-[#E7E3F5] text-[#1B1535] text-xs font-bold shadow-2xs transition-all"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/resume/builder"
                    className="px-5 py-2.5 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold transition-all shadow-sm shadow-[#5B3FD9]/20"
                  >
                    Start Building Free
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 03 — RESUME INTELLIGENCE
            - Headline: Understand Your Resume. Improve Your Potential.
            - 4 Feature Areas:
              1. ATS Resume Analysis (28-point rubric)
              2. Resume Optimization (STAR structure & verb impact)
              3. Keyword Intelligence (Role-specific competencies)
              4. Resume Quality Insights (Recruiter 6-sec eye tracking)
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-[#FAF8FF] border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
                <Cpu className="w-3.5 h-3.5" />
                <span>Proprietary Analysis Engine</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight m-0">
                Understand Your Resume. Improve Your Potential.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6B6585] leading-relaxed m-0">
                Hirevix's proprietary intelligence engine audits your document across every vector recruiters and modern ATS platforms evaluate.
              </p>
            </div>

            {/* 4 Feature Areas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {/* Feature 01: ATS Resume Analysis */}
              <div className="rounded-2xl bg-white border border-[#E7E3F5] p-7 sm:p-8 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-[#F0ECFF] text-[#5B3FD9] flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-[#1B1535] m-0">
                    ATS Resume Analysis
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[11px] font-bold text-[#5B3FD9]">
                    28 Checkpoints
                  </span>
                </div>
                <p className="text-sm text-[#6B6585] leading-relaxed m-0 mb-5">
                  Audits single-column flow, standard margins (0.5–1.0"), font encoding, table avoidance, and semantic parsing across Workday, Greenhouse, Taleo, and Lever.
                </p>
                <div className="space-y-2.5 pt-4 border-t border-[#E7E3F5] text-xs text-[#3B3558]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Exact coordinate parsing with zero text box clipping</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Machine-readable contact and certification identification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Clean UTF-8 character encoding with standard ligature handling</span>
                  </div>
                </div>
              </div>

              {/* Feature 02: Resume Optimization */}
              <div className="rounded-2xl bg-white border border-[#E7E3F5] p-7 sm:p-8 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-[#F0ECFF] text-[#5B3FD9] flex items-center justify-center mb-5">
                  <Zap className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-[#1B1535] m-0">
                    Resume Optimization
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[11px] font-bold text-[#5B3FD9]">
                    STAR Precision
                  </span>
                </div>
                <p className="text-sm text-[#6B6585] leading-relaxed m-0 mb-5">
                  Real-time phrasing suggestions that replace weak filler verbs with high-impact action verbs and structure every bullet around Situation, Task, Action, and Result.
                </p>
                <div className="space-y-2.5 pt-4 border-t border-[#E7E3F5] text-xs text-[#3B3558]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Strict zero-hallucination constraint: never invents fake metrics</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Quantification prompt triggers for unmeasured accomplishments</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>One-click editorial sentence rewrites for concise impact</span>
                  </div>
                </div>
              </div>

              {/* Feature 03: Keyword Intelligence */}
              <div className="rounded-2xl bg-white border border-[#E7E3F5] p-7 sm:p-8 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-[#F0ECFF] text-[#5B3FD9] flex items-center justify-center mb-5">
                  <Target className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-[#1B1535] m-0">
                    Keyword Intelligence
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[11px] font-bold text-[#5B3FD9]">
                    Taxonomy Mapped
                  </span>
                </div>
                <p className="text-sm text-[#6B6585] leading-relaxed m-0 mb-5">
                  Evaluates role-specific nomenclature, hard technical competencies, and certification acronyms to ensure algorithmic discoverability without awkward keyword stuffing.
                </p>
                <div className="space-y-2.5 pt-4 border-t border-[#E7E3F5] text-xs text-[#3B3558]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Industry skill taxonomy mapped across 16 professional verticals</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Missing high-priority keyword alerts based on target level</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Semantic variation matching (e.g., K8s ↔ Kubernetes)</span>
                  </div>
                </div>
              </div>

              {/* Feature 04: Resume Quality Insights */}
              <div className="rounded-2xl bg-white border border-[#E7E3F5] p-7 sm:p-8 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-[#F0ECFF] text-[#5B3FD9] flex items-center justify-center mb-5">
                  <Eye className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-[#1B1535] m-0">
                    Resume Quality Insights
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[11px] font-bold text-[#5B3FD9]">
                    Human Recruiter Scan
                  </span>
                </div>
                <p className="text-sm text-[#6B6585] leading-relaxed m-0 mb-5">
                  Simulates the 6-second recruiter visual eye scan, measuring visual cognitive load, bullet density balance, and formatting hierarchy for maximum human recall.
                </p>
                <div className="space-y-2.5 pt-4 border-t border-[#E7E3F5] text-xs text-[#3B3558]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Recruiter eye-tracking heatmap simulation in the top 30% viewport</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Visual density balance auditing to prevent intimidating walls of text</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Executive summary punchiness and core narrative evaluation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 04 — PROFESSIONAL RESUME TEMPLATES
            - Headline: Find the Right Format for Your Story.
            - Filter Tabs: All, ATS Classic, Executive, Academic, Technical, Modern
            - Live Templates rendered via ResumeTemplateRenderer
            - Preview modal & Use Template CTA
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-white border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-3">
                <Layers className="w-3.5 h-3.5" />
                <span>15 High-Fidelity Layouts</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight m-0">
                Find the Right Format for Your Story.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6B6585] leading-relaxed m-0">
                Every template is engineered for 100% parsing fidelity and reviewed by executive talent partners.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
              {TEMPLATE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer",
                    selectedCategory === tab.id
                      ? "bg-[#5B3FD9] text-white shadow-sm shadow-[#5B3FD9]/25"
                      : "bg-[#FAF8FF] text-[#3B3558] hover:bg-[#F0ECFF] hover:text-[#5B3FD9] border border-[#E7E3F5]"
                  )}
                >
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={cn(
                        "text-[10px] px-1.5 py-0.2 rounded-full",
                        selectedCategory === tab.id
                          ? "bg-white/20 text-white"
                          : "bg-white text-[#6B6585] border border-[#E7E3F5]"
                      )}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Template Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  className="group rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#5B3FD9]/50 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Visual Document Thumbnail (A4 Proportions) */}
                  <div className="relative aspect-[1/1.35] bg-white overflow-hidden border-b border-[#E7E3F5] select-none">
                    <div
                      className="absolute top-0 left-0 origin-top-left pointer-events-none transition-transform duration-300 group-hover:scale-[0.35]"
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.33)",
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

                    {/* Floating ATS Score Badge */}
                    <div className="absolute top-3 left-3 pointer-events-none z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#E7E3F5] shadow-2xs text-[11px] font-bold text-[#1B1535]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      <span>ATS {template.atsScore}%</span>
                    </div>

                    {/* Floating Layout Pill */}
                    <div className="absolute top-3 right-3 pointer-events-none z-10">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/95 backdrop-blur-xs text-[#5B3FD9] border border-[#E7E3F5]">
                        {template.categoryLabel || template.category}
                      </span>
                    </div>

                    {/* Hover Overlay with Preview Trigger */}
                    <div className="absolute inset-0 bg-[#1B1535]/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px] p-4">
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(template)}
                        className="px-4 py-2 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#1B1535] text-xs font-bold shadow-md flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#5B3FD9]" />
                        <span>Preview Format</span>
                      </button>
                    </div>
                  </div>

                  {/* Template Meta Information */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-base font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors">
                          {template.name}
                        </h3>
                        <span className="text-xs text-[#6B6585]">{template.pageCount || "1 Page"}</span>
                      </div>
                      <p className="text-xs text-[#6B6585] leading-relaxed line-clamp-2 m-0 mt-1">
                        {template.tagline || template.recommendedFor}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E7E3F5] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(template)}
                        className="text-xs font-bold text-[#3B3558] hover:text-[#5B3FD9] transition-colors cursor-pointer"
                      >
                        Inspect Details
                      </button>

                      <Link
                        href={`/resume/builder?template=${template.id}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold shadow-2xs transition-all hover:shadow-sm"
                      >
                        <span>Use Template</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Gallery Action */}
            <div className="mt-12 text-center">
              <Link
                href="/resume/templates"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E7E3F5] text-[#5B3FD9] hover:text-[#4A31B8] text-xs font-bold transition-all shadow-2xs hover:shadow-sm"
              >
                <span>Browse all 15 ATS-ready templates</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 05 — RESUME TAILORING
            - Headline: One Resume Isn't Enough for Every Opportunity.
            - Visual Flow: Base Resume + Target JD -> Semantic Match -> Tailored Document
            - CTA: Tailor My Resume -> /resume/tailor
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-[#FAF8FF] border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Value Proposition & Details */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider shadow-2xs">
                  <Target className="w-3.5 h-3.5" />
                  <span>Job-Specific Precision</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight leading-[1.15] m-0">
                  One Resume Isn't Enough for Every Opportunity.
                </h2>

                <p className="text-base sm:text-lg text-[#6B6585] leading-relaxed m-0 font-normal">
                  Tailor your resume to any specific job description in seconds without compromising authenticity or fabricating qualifications.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#F0ECFF] text-[#5B3FD9] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1B1535] m-0">Targeted Keyword Alignment</h4>
                      <p className="text-xs text-[#6B6585] m-0 mt-0.5">Maps required competencies from the job description directly to your verified career experiences.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#F0ECFF] text-[#5B3FD9] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1B1535] m-0">Bullet Re-Ranking by Relevance</h4>
                      <p className="text-xs text-[#6B6585] m-0 mt-0.5">Elevates accomplishments directly addressing the job’s most emphasized responsibilities to the top.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#F0ECFF] text-[#5B3FD9] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1B1535] m-0">Side-by-Side Competency Gap Analysis</h4>
                      <p className="text-xs text-[#6B6585] m-0 mt-0.5">Clearly highlights which requirements you meet and alerts you to missing proof before applying.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href="/resume/tailor"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold transition-all shadow-md shadow-[#5B3FD9]/25 hover:shadow-lg"
                  >
                    <span>Tailor My Resume</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Visual 3-Stage Pipeline Diagram */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl bg-white border border-[#E7E3F5] p-6 sm:p-8 shadow-xl shadow-[#1B1535]/5 space-y-6">
                  {/* Step 1: Input */}
                  <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#E7E3F5] flex items-center justify-center text-[#5B3FD9] shadow-2xs">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold text-[#1B1535]">Base Resume + Target Job Description</div>
                        <div className="text-[11px] text-[#6B6585]">Your baseline profile meets the vacancy posting</div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white border border-[#E7E3F5] text-[10px] font-bold text-[#3B3558]">
                      Input
                    </span>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex justify-center -my-2">
                    <div className="w-7 h-7 rounded-full bg-[#F0ECFF] text-[#5B3FD9] flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>

                  {/* Step 2: Processing Engine */}
                  <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#5B3FD9]/30 flex items-center justify-between gap-4 shadow-2xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#5B3FD9] flex items-center justify-center text-white shadow-sm">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold text-[#1B1535]">Semantic Gap & Relevance Matching</div>
                        <div className="text-[11px] text-[#5B3FD9] font-medium">Extracting 18 target skills · Gap score: 91%</div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#5B3FD9] text-white text-[10px] font-bold">
                      Processing
                    </span>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex justify-center -my-2">
                    <div className="w-7 h-7 rounded-full bg-[#F0ECFF] text-[#5B3FD9] flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>

                  {/* Step 3: Output */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FAF8FF] to-white border border-[#10B981]/40 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#10B981] flex items-center justify-center text-white shadow-sm">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold text-[#1B1535]">Application-Ready Tailored Document</div>
                        <div className="text-[11px] text-[#10B981] font-bold">Ready for submission · 98% Interview Match</div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/30 text-[10px] font-bold">
                      Complete
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 06 — CAREER DOCUMENT TOOLS
            - Headline: More Than Just a Resume.
            - 4 Real, Working Tools:
              1. Cover Letter Builder -> /cover-letter
              2. ATS Resume Scanner -> /resume/analyzer
              3. Resume Tailoring Engine -> /resume/tailor
              4. Resume Templates Gallery -> /resume/templates
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-white border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-3">
                <Compass className="w-3.5 h-3.5" />
                <span>Unified Document Suite</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight m-0">
                More Than Just a Resume.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6B6585] leading-relaxed m-0">
                A unified suite of specialized intelligence tools to elevate every artifact in your job search.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {/* Tool 01: Cover Letter Builder */}
              <div className="group rounded-2xl bg-[#FAF8FF] hover:bg-white border border-[#E7E3F5] hover:border-[#5B3FD9]/40 p-6 transition-all duration-200 hover:shadow-md flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#E7E3F5] text-[#5B3FD9] flex items-center justify-center mb-4 shadow-2xs group-hover:scale-105 transition-transform">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors">
                    Cover Letter Builder
                  </h3>
                  <p className="text-xs text-[#6B6585] leading-relaxed mt-2 m-0">
                    Craft bespoke, high-converting cover letters matched directly to your resume achievements and target job requirements.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E7E3F5]">
                  <Link
                    href="/cover-letter"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors"
                  >
                    <span>Launch Builder</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Tool 02: ATS Resume Scanner */}
              <div className="group rounded-2xl bg-[#FAF8FF] hover:bg-white border border-[#E7E3F5] hover:border-[#5B3FD9]/40 p-6 transition-all duration-200 hover:shadow-md flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#E7E3F5] text-[#5B3FD9] flex items-center justify-center mb-4 shadow-2xs group-hover:scale-105 transition-transform">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors">
                    ATS Resume Scanner
                  </h3>
                  <p className="text-xs text-[#6B6585] leading-relaxed mt-2 m-0">
                    Run our rigorous 28-point compliance check for parsing hygiene, margin integrity, and recruiter eye-scans.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E7E3F5]">
                  <Link
                    href="/resume/analyzer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors"
                  >
                    <span>Run Scanner</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Tool 03: Resume Tailoring Engine */}
              <div className="group rounded-2xl bg-[#FAF8FF] hover:bg-white border border-[#E7E3F5] hover:border-[#5B3FD9]/40 p-6 transition-all duration-200 hover:shadow-md flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#E7E3F5] text-[#5B3FD9] flex items-center justify-center mb-4 shadow-2xs group-hover:scale-105 transition-transform">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors">
                    Tailoring Engine
                  </h3>
                  <p className="text-xs text-[#6B6585] leading-relaxed mt-2 m-0">
                    Align your experience with specific job descriptions and eliminate keyword gaps in seconds.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E7E3F5]">
                  <Link
                    href="/resume/tailor"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors"
                  >
                    <span>Open Engine</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Tool 04: Resume Templates Gallery */}
              <div className="group rounded-2xl bg-[#FAF8FF] hover:bg-white border border-[#E7E3F5] hover:border-[#5B3FD9]/40 p-6 transition-all duration-200 hover:shadow-md flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#E7E3F5] text-[#5B3FD9] flex items-center justify-center mb-4 shadow-2xs group-hover:scale-105 transition-transform">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors">
                    Templates Gallery
                  </h3>
                  <p className="text-xs text-[#6B6585] leading-relaxed mt-2 m-0">
                    Explore 15 battle-tested, ATS-compliant layouts engineered for instant readability across all devices.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E7E3F5]">
                  <Link
                    href="/resume/templates"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors"
                  >
                    <span>Explore Gallery</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 07 — HOW IT WORKS
            - Headline: From First Draft to Application-Ready.
            - 3 Steps:
              Step 01: Build or Import
              Step 02: Audit & Analyze
              Step 03: Tailor & Export
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-[#FAF8FF] border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Disciplined Workflow</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight m-0">
                From First Draft to Application-Ready.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6B6585] leading-relaxed m-0">
                A simple, disciplined three-step journey to career documents that get interviews.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left relative">
              {/* Step 01 */}
              <div className="rounded-2xl bg-white border border-[#E7E3F5] p-8 shadow-sm relative">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9] text-white flex items-center justify-center font-bold text-sm mb-6 shadow-sm">
                  01
                </div>
                <h3 className="text-lg font-bold text-[#1B1535] m-0 mb-2">
                  Build or Import
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6585] leading-relaxed m-0">
                  Start from scratch with guided intelligent prompts or import your existing PDF or Word document with zero loss of formatting fidelity.
                </p>
                <div className="mt-6 pt-4 border-t border-[#E7E3F5] text-xs text-[#5B3FD9] font-bold">
                  Step 1 of 3 · Discovery
                </div>
              </div>

              {/* Step 02 */}
              <div className="rounded-2xl bg-white border border-[#E7E3F5] p-8 shadow-sm relative">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9] text-white flex items-center justify-center font-bold text-sm mb-6 shadow-sm">
                  02
                </div>
                <h3 className="text-lg font-bold text-[#1B1535] m-0 mb-2">
                  Audit & Analyze
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6585] leading-relaxed m-0">
                  Run our 28-point deterministic ATS simulation and 6-second recruiter eye scan to uncover hidden friction points and quantify your score.
                </p>
                <div className="mt-6 pt-4 border-t border-[#E7E3F5] text-xs text-[#5B3FD9] font-bold">
                  Step 2 of 3 · Verification
                </div>
              </div>

              {/* Step 03 */}
              <div className="rounded-2xl bg-white border border-[#E7E3F5] p-8 shadow-sm relative">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9] text-white flex items-center justify-center font-bold text-sm mb-6 shadow-sm">
                  03
                </div>
                <h3 className="text-lg font-bold text-[#1B1535] m-0 mb-2">
                  Tailor & Export
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6585] leading-relaxed m-0">
                  Customize keywords for target job descriptions and download pixel-perfect, vector-sharp PDFs ready for submission.
                </p>
                <div className="mt-6 pt-4 border-t border-[#E7E3F5] text-xs text-[#5B3FD9] font-bold">
                  Step 3 of 3 · Deployment
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 08 — RESUME GUIDANCE / LEARNING
            - Headline: Build a Stronger Resume With Better Knowledge.
            - Curated static guides with expandable details
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-white border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-3">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Curated Industry Intelligence</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight m-0">
                Build a Stronger Resume With Better Knowledge.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6B6585] leading-relaxed m-0">
                Expert guides, proven benchmarks, and tactical breakdowns curated by industry hiring managers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {RESUME_GUIDES.map((guide) => (
                <div
                  key={guide.id}
                  className="rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] p-7 sm:p-8 hover:bg-white hover:border-[#5B3FD9]/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-full bg-white border border-[#E7E3F5] text-[10.5px] font-bold text-[#5B3FD9] uppercase tracking-wider">
                        {guide.category}
                      </span>
                      <span className="text-xs text-[#6B6585]">{guide.readTime}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#1B1535] m-0 mb-2 leading-snug">
                      {guide.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#6B6585] leading-relaxed m-0 mb-4">
                      {guide.snippet}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-[#E7E3F5] text-xs text-[#3B3558]">
                      {guide.highlights.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E7E3F5]">
                    <button
                      type="button"
                      onClick={() => setActiveGuide(guide)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors cursor-pointer"
                    >
                      <span>Read Complete Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 09 — FINAL CALL TO ACTION
            - Headline: Your Next Opportunity Deserves a Better Resume.
            - Dual CTAs: Build My Resume + Analyze Existing Resume
            - Trust Badges: 28-point rubric, zero hallucinations, vector PDF
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-[#FAF8FF] via-white to-[#FAF8FF] relative overflow-hidden">
          <HeroPatternOverlay opacity={0.14} />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-6 shadow-2xs">
              <Award className="w-3.5 h-3.5" />
              <span>Career Acceleration Engine</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight m-0 max-w-3xl mx-auto leading-tight">
              Your Next Opportunity Deserves a Better Resume.
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#6B6585] max-w-2xl mx-auto leading-relaxed m-0 font-normal">
              Join thousands of candidates who land interviews at top companies with Hirevix's Career Operating System.
            </p>

            {/* Dual CTAs */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/resume/builder"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold transition-all shadow-lg shadow-[#5B3FD9]/25 hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Build My Resume</span>
              </Link>

              <Link
                href="/resume/analyzer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-[#FAF8FF] border-2 border-[#E7E3F5] hover:border-[#5B3FD9] text-[#1B1535] text-xs font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#5B3FD9]" />
                <span>Analyze Existing Resume</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 pt-8 border-t border-[#E7E3F5] flex flex-wrap items-center justify-center gap-8 text-xs text-[#6B6585]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#5B3FD9]" />
                <span className="font-medium">28-Point Deterministic Rubric</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span className="font-medium">Zero AI Hallucinations</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 text-[#5B3FD9]" />
                <span className="font-medium">Vector-Grade Searchable PDF</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#10B981]" />
                <span className="font-medium">Encrypted & Private</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── MODAL: TEMPLATE PREVIEW ── */}
      {previewTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#1B1535]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#E7E3F5] shadow-2xl p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setPreviewTemplate(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#6B6585] hover:text-[#1B1535] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close Preview"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-left">
              {/* Left Column: Live Scaled Document Preview */}
              <div className="md:col-span-6 bg-[#FAF8FF] rounded-2xl p-4 border border-[#E7E3F5] flex items-center justify-center">
                <div
                  className="relative aspect-[1/1.414] bg-white rounded shadow-md overflow-hidden select-none"
                  style={{ width: "320px", height: "452px" }}
                >
                  <div
                    style={{
                      width: "794px",
                      minHeight: "1123px",
                      transform: "scale(0.40)",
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

              {/* Right Column: Template Intelligence & Actions */}
              <div className="md:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9]">
                    {previewTemplate.categoryLabel || previewTemplate.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/30 text-xs font-bold">
                    ATS Score: {previewTemplate.atsScore}%
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#1B1535] m-0">
                  {previewTemplate.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#6B6585] leading-relaxed m-0">
                  {previewTemplate.tagline || previewTemplate.recommendedFor}
                </p>

                <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5] space-y-2 text-xs">
                  <div className="font-bold text-[#1B1535]">Architectural Specifications:</div>
                  <div className="text-[#3B3558]"><strong>Layout Type:</strong> {previewTemplate.layoutType || "Deterministic Single-Column"}</div>
                  <div className="text-[#3B3558]"><strong>Target Industry:</strong> {previewTemplate.industry || "Technology, Finance & Consulting"}</div>
                  <div className="text-[#3B3558]"><strong>ATS Rationale:</strong> {previewTemplate.aiMatchReason || "Rigid single-column flow with guaranteed parser tokenization."}</div>
                </div>

                <div className="pt-4 flex items-center gap-3">
                  <Link
                    href={`/resume/builder?template=${previewTemplate.id}`}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold text-center transition-all shadow-md shadow-[#5B3FD9]/25"
                  >
                    Use This Template in Builder
                  </Link>
                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(null)}
                    className="py-3 px-4 rounded-xl bg-white hover:bg-[#FAF8FF] border border-[#E7E3F5] text-[#3B3558] text-xs font-bold transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL: CAREER GUIDE READER ── */}
      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#1B1535]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-[#E7E3F5] shadow-2xl p-6 sm:p-8 relative text-left">
            <button
              type="button"
              onClick={() => setActiveGuide(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#6B6585] hover:text-[#1B1535] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close Guide"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9] uppercase tracking-wider inline-block mb-3">
              {activeGuide.category} · {activeGuide.readTime}
            </span>

            <h3 className="text-2xl font-bold text-[#1B1535] m-0 mb-3">
              {activeGuide.title}
            </h3>

            <p className="text-sm text-[#3B3558] leading-relaxed mb-6 font-medium">
              {activeGuide.snippet}
            </p>

            <div className="space-y-4 pt-4 border-t border-[#E7E3F5]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B1535] m-0">Key Actionable Principles</h4>
              <div className="space-y-3 text-xs sm:text-sm text-[#3B3558]">
                {activeGuide.highlights.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5]">
                    <span className="w-5 h-5 rounded-full bg-[#5B3FD9] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E7E3F5] flex items-center justify-between">
              <Link
                href="/resume/builder"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold transition-all shadow-sm"
              >
                <span>Apply in Builder</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="text-xs font-bold text-[#6B6585] hover:text-[#1B1535] transition-colors cursor-pointer"
              >
                Back to Hub
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── PRESERVED HIREVIX FOOTER ── */}
      <HirevixFooter />
    </div>
  );
}
