"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  FileCheck2,
  FileText,
  Split,
  PenTool,
  Share2,
  FileSearch,
  TrendingUp,
  Target,
  Mic,
  Layers,
  Briefcase,
  Calculator,
  Award,
  BookOpen,
  Search,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { ToolsHubNav } from "./ToolsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export interface CareerTool {
  id: string;
  index: string;
  category: "resume" | "writing" | "career" | "branding" | "interview" | "job";
  title: string;
  tag: string;
  badge: "Diagnostic" | "Studio" | "Drafter" | "Simulator" | "Matrix" | "Calculator" | "Verifier";
  description: string;
  capabilities: string[];
  companionIntegration: string;
  actionLabel: string;
  href: string;
  icon: React.ElementType;
}

export const TOOLS_CATALOG: CareerTool[] = [
  {
    id: "ats-checker",
    index: "01",
    category: "resume",
    title: "28-Point Deterministic ATS Diagnostic",
    tag: "Resume Lab",
    badge: "Diagnostic",
    description:
      "Mathematical layout and text-stream evaluation across 5 calibrated pillars. Simulates Workday, Greenhouse, Taleo, and Lever parsing engines.",
    capabilities: [
      "Single-column typography and OCR font stream verification",
      "Action verb density and STAR metric token extraction",
      "Standard section heading compliance check",
      "Contact coordinate and hyperlink parseability audit",
    ],
    companionIntegration: "Pipes identified flaws directly into Resume Builder Studio",
    actionLabel: "Launch ATS Diagnostic",
    href: "/resume/analyzer",
    icon: FileCheck2,
  },
  {
    id: "resume-builder",
    index: "02",
    category: "resume",
    title: "Live A4 Resume Studio",
    tag: "Document Studio",
    badge: "Studio",
    description:
      "Desktop-grade document studio with real-time vector PDF rendering, single-page budgeting, and drag-and-drop structural sections.",
    capabilities: [
      "15 ATS-proven layout templates with calibrated margins",
      "Real-time STAR bullet point feedback inline",
      "Automated typographic budgeting to eliminate trailing overflow",
      "High-precision vector PDF export with selectable text",
    ],
    companionIntegration: "Integrates with ATS Diagnostic and JD Tailor",
    actionLabel: "Open Resume Studio",
    href: "/resume/builder",
    icon: FileText,
  },
  {
    id: "resume-tailor",
    index: "03",
    category: "resume",
    title: "Job-Specific Resume Tailoring",
    tag: "Targeting Engine",
    badge: "Matrix",
    description:
      "Align candidate experience with specific job requisitions. Extracts mandatory skill keywords and highlights genuine achievement overlaps without fabricating history.",
    capabilities: [
      "Side-by-side keyword match diffing and coverage ratio",
      "Individual bullet review and selective accept/reject controls",
      "Hard requirement versus preferred qualification mapping",
      "Direct export to tailored application package",
    ],
    companionIntegration: "Syncs directly with Job Application Tracker",
    actionLabel: "Tailor to Requisition",
    href: "/resume/tailor",
    icon: Split,
  },
  {
    id: "cover-letter-drafter",
    index: "04",
    category: "writing",
    title: "Targeted Cover Letter Drafter",
    tag: "Writing Studio",
    badge: "Drafter",
    description:
      "Draft concise, narrative-driven cover letters structured around actual qualifications, verifiable achievements, and company mission alignment.",
    capabilities: [
      "Role-tailored 3-4 paragraph persuasive narrative structure",
      "Tone calibration: metric-driven, builder, executive, or early career",
      "Real-time word and reading time counters with clean export",
      "Direct sync to Cover Letter Templates and Live Builder",
    ],
    companionIntegration: "Pairs with Cover Letter Builder and Saved Jobs",
    actionLabel: "Draft Cover Letter",
    href: "/tools/writing?tab=cover-letter",
    icon: PenTool,
  },
  {
    id: "star-bullet-optimizer",
    index: "05",
    category: "writing",
    title: "STAR Achievement Bullet Optimizer",
    tag: "Writing Studio",
    badge: "Drafter",
    description:
      "Transform passive duty statements into high-impact, quantifiable accomplishment bullets anchored by active engineering verbs.",
    capabilities: [
      "Syntactic dissection into Situation, Task, Action, and Metric Result",
      "Active power verb recommendations (Architected, Spearheaded, Refactored)",
      "Quantifiable proof scaffolding (latency %, scale, cost, throughput)",
      "One-click copy to clipboard or direct insertion into resume",
    ],
    companionIntegration: "Available inline across Resume Builder Studio",
    actionLabel: "Optimize Bullets",
    href: "/tools/writing?tab=star-bullet",
    icon: FileText,
  },
  {
    id: "cold-outreach-messages",
    index: "06",
    category: "writing",
    title: "Recruiter & Hiring Manager Outreach Studio",
    tag: "Writing Studio",
    badge: "Drafter",
    description:
      "Craft concise, professional outreach messages for LinkedIn connection requests, cold InMails, and post-interview follow-ups that respect the recipient's time.",
    capabilities: [
      "LinkedIn connection request notes (<300 characters)",
      "Hiring manager cold InMails (<150 words with clear value proposition)",
      "Post-interview thank you notes with technical recap",
      "Customizable placeholders for mutual connections and company context",
    ],
    companionIntegration: "Links directly to Application Tracker notes",
    actionLabel: "Draft Outreach Note",
    href: "/tools/writing?tab=outreach",
    icon: Share2,
  },
  {
    id: "career-trajectory-planner",
    index: "07",
    category: "career",
    title: "Career Trajectory & Seniority Planner",
    tag: "Career Intelligence",
    badge: "Simulator",
    description:
      "Map the architectural skills, leadership milestones, and technical capabilities required to advance from your current role to your next seniority target.",
    capabilities: [
      "Grounded engineering progression ladders (Junior to Principal / Staff)",
      "Estimated velocity timelines based on weekly learning commitment",
      "Phase-by-phase architectural milestone roadmap",
      "Quarterly goal tracking with concrete project deliverable suggestions",
    ],
    companionIntegration: "Powers Dynamic Career Roadmap and Career Twin",
    actionLabel: "Map Trajectory",
    href: "/tools/career?tab=trajectory",
    icon: TrendingUp,
  },
  {
    id: "skill-gap-delta",
    index: "08",
    category: "career",
    title: "Skill Gap Delta & Offer Readiness Audit",
    tag: "Career Intelligence",
    badge: "Matrix",
    description:
      "Isolate the highest-leverage missing capabilities standing between your current profile and recruiter shortlisting thresholds for target roles.",
    capabilities: [
      "Domain competency breakdown across backend, frontend, cloud, and ML",
      "Quantified readiness percentage and prioritized gap list",
      "Estimated hours required to demonstrate competency",
      "Direct bridge to structured learning paths and capstone missions",
    ],
    companionIntegration: "Feeds Adaptive Missions and Proof of Skill Passport",
    actionLabel: "Calculate Skill Delta",
    href: "/tools/career?tab=skill-gap",
    icon: Target,
  },
  {
    id: "linkedin-branding-optimizer",
    index: "09",
    category: "branding",
    title: "LinkedIn Headline & About Narrative Studio",
    tag: "Professional Branding",
    badge: "Drafter",
    description:
      "Format your professional narrative into recruiter-discoverable LinkedIn headlines and authoritative 'About' sections without clichés.",
    capabilities: [
      "120-character recruiter search indexed headline formula",
      "3-part structured About narrative: Specialization, Impact, Core Stack",
      "Simulated desktop profile preview card with banner and avatar",
      "One-click copy and markdown export of your complete profile kit",
    ],
    companionIntegration: "Part of the complete Professional Branding Studio",
    actionLabel: "Optimize Profile",
    href: "/tools/linkedin-summary",
    icon: Share2,
  },
  {
    id: "universal-jd-analyzer",
    index: "10",
    category: "branding",
    title: "Universal Job Description & Keyword Analyzer",
    tag: "Requisition Intelligence",
    badge: "Diagnostic",
    description:
      "Deconstruct corporate job specifications into hard technical requirements, OCR keyword vectors, experience bars, and recruiter screening criteria.",
    capabilities: [
      "Categorized keyword extraction: Languages, Databases, Cloud, Systems",
      "Occurrence frequency ranking and seniority signal detection",
      "Dynamic screening question generation for interview preparation",
      "One-click transfer to Resume Tailoring and Analyzer",
    ],
    companionIntegration: "Transfers parsed keywords to Resume Tailoring",
    actionLabel: "Analyze Job Posting",
    href: "/tools/jd-analyzer",
    icon: FileSearch,
  },
  {
    id: "interview-star-builder",
    index: "11",
    category: "interview",
    title: "Behavioral & Technical STAR Answer Builder",
    tag: "Interview Arena",
    badge: "Studio",
    description:
      "Structure compelling answers to behavioral and technical leadership questions using the proven Situation-Task-Action-Result methodology.",
    capabilities: [
      "Prompt library for 40+ common behavioral questions",
      "Structured STAR input scaffolding with character guidance",
      "Evaluation against ambiguity, ownership, and measurable results",
      "Export answer portfolio for pre-interview revision",
    ],
    companionIntegration: "Directly bridges to Live Mock Interview Arena",
    actionLabel: "Prepare Answers",
    href: "/interview/prep",
    icon: Mic,
  },
  {
    id: "interview-arena-simulator",
    index: "12",
    category: "interview",
    title: "Adaptive Technical & System Design Arena",
    tag: "Interview Arena",
    badge: "Simulator",
    description:
      "Simulate rigorous engineering rounds with calibrated technical scenarios across system design, distributed data, and behavioral defense.",
    capabilities: [
      "Role-specific screeners with multi-turn follow-up probing",
      "System design trade-off evaluation matrices",
      "Structured preparation roadmaps for 1-day, 7-day, or 21-day prep",
      "Multi-dimensional rubric scoring across communication and architecture",
    ],
    companionIntegration: "Records scores to Candidate Readiness Index",
    actionLabel: "Enter Arena",
    href: "/interview",
    icon: Mic,
  },
  {
    id: "application-kanban-tracker",
    index: "13",
    category: "job",
    title: "Job Search Application Pipeline & Kanban",
    tag: "Job Search",
    badge: "Matrix",
    description:
      "Track your entire job search lifecycle through an organized pipeline: Saved, Applied, Screening, Technical Rounds, Onsite, and Offers.",
    capabilities: [
      "Drag-and-drop Kanban pipeline with real-time status counts",
      "Interview notes, contact tracking, and salary log per application",
      "Direct link to customized resume and cover letter versions",
      "Automated follow-up reminders and response rate analytics",
    ],
    companionIntegration: "Linked to Job Matching Engine and Resume Tailor",
    actionLabel: "Open Application Tracker",
    href: "/jobs/tracker",
    icon: Layers,
  },
  {
    id: "offer-compensation-matrix",
    index: "14",
    category: "job",
    title: "Offer Comparison & Compensation Matrix",
    tag: "Job Search",
    badge: "Calculator",
    description:
      "Compare multiple job offers side-by-side across base salary, variable bonus, equity vesting schedules, retirement benefits, and location living costs.",
    capabilities: [
      "Total first-year compensation (CTC) vs. 4-year annualized equity value",
      "Tax band and location cost-of-living normalization",
      "Counter-offer script drafter with market-calibrated percentiles",
      "Side-by-side trade-off matrix across culture, commute, and growth",
    ],
    companionIntegration: "Stores verified figures in Application Tracker",
    actionLabel: "Compare Offers",
    href: "/jobs/tracker",
    icon: Calculator,
  },
];

export function AllToolsWorkspace() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredTools = useMemo(() => {
    return TOOLS_CATALOG.filter((tool) => {
      const matchesCategory =
        selectedCategory === "all" || tool.category === selectedCategory;
      const matchesSearch =
        tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.capabilities.some((c) =>
          c.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      {/* Unified Tools Navigation Hub */}
      <ToolsHubNav activeTab="all" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* ── Editorial Header Banner ── */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E9E2FF] p-6 sm:p-10 shadow-sm mb-10">
          <HomeHeroBackdrop />
          <div className="relative z-10">
          <div className="max-w-3xl space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#6941F5]" />
              <span>Career Utilities & Micro-Tools Hub</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#17143F] tracking-tight m-0">
              Purpose-Built Career Utilities.
            </h1>

            <p className="text-base text-[#51607A] leading-relaxed m-0">
              Focused, deterministic tools designed to accelerate your job search, sharpen your professional documents, and measure real technical readiness. Zero synthetic filler.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold text-xs transition-all shadow-sm cursor-pointer no-underline"
              >
                <span>Browse All Utilities ({TOOLS_CATALOG.length})</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                href="/resume/analyzer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#FAF8FF] text-[#17143F] hover:text-[#6941F5] border border-[#E9E2FF] font-semibold text-xs transition-all shadow-2xs no-underline"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Run 28-Point ATS Diagnostic</span>
              </Link>
            </div>
          </div>

          {/* Quick Access Top Bar */}
          <div className="mt-8 pt-8 border-t border-[#E9E2FF]">
            <div className="flex items-center justify-between mb-3 text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-[#51607A]">
                High-Frequency Career Utilities
              </span>
              <span className="text-xs text-[#6941F5] font-semibold">
                Instant Execution · No Signup Required
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-left">
              {[
                {
                  title: "28-Point ATS Lab",
                  desc: "Deterministic compliance audit",
                  href: "/resume/analyzer",
                  icon: FileCheck2,
                  badge: "ATS",
                },
                {
                  title: "STAR Bullet Optimizer",
                  desc: "Quantify engineering impact",
                  href: "/tools/writing?tab=star-bullet",
                  icon: PenTool,
                  badge: "Writing",
                },
                {
                  title: "JD Keyword Analyzer",
                  desc: "Extract skills & screening rubrics",
                  href: "/tools/jd-analyzer",
                  icon: FileSearch,
                  badge: "Requisition",
                },
                {
                  title: "LinkedIn Narrative Studio",
                  desc: "Recruiter-indexed headlines & bios",
                  href: "/tools/linkedin-summary",
                  icon: Share2,
                  badge: "Branding",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={idx}
                    href={item.href}
                    className="flex items-center gap-3 p-3.5 rounded-[16px] bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-2xs hover:shadow-sm transition-all group no-underline"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h2 className="text-xs font-bold text-[#17143F] group-hover:text-[#6941F5] transition-colors truncate m-0">
                          {item.title}
                        </h2>
                      </div>
                      <p className="text-[11px] text-[#51607A] m-0 truncate mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
          </div>
        </section>

        {/* ── Search & Filter Controls ── */}
        <div id="catalog" className="scroll-mt-24 pb-6 border-b border-[#E9E2FF] mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF8FF] border border-[#E9E2FF] rounded-full">
              {[
                { id: "all", label: `All Tools (${TOOLS_CATALOG.length})` },
                { id: "resume", label: "Resume & ATS" },
                { id: "writing", label: "Writing Studio" },
                { id: "career", label: "Career & Gaps" },
                { id: "branding", label: "Branding & JD" },
                { id: "interview", label: "Interview Arena" },
                { id: "job", label: "Job Search" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-[#6941F5] text-white shadow-xs font-bold"
                      : "text-[#51607A] hover:text-[#17143F] hover:bg-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Live Search Input */}
            <div className="relative w-full lg:w-72">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#51607A]"
              />
              <input
                type="text"
                placeholder="Search utilities by keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 pl-9 pr-3 rounded-full bg-white border border-[#E9E2FF] text-xs text-[#17143F] placeholder:text-[#51607A] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 transition-all"
              />
            </div>
          </div>
        </div>

        {/* ── Catalog Cards List ── */}
        {filteredTools.length === 0 ? (
          <div className="text-center py-16 px-4 bg-[#FAF8FF] border border-[#E9E2FF] rounded-[20px]">
            <Compass className="w-10 h-10 text-[#6941F5] mx-auto mb-3 opacity-60" />
            <h3 className="text-base font-bold text-[#17143F] mb-1">No matching tools found</h3>
            <p className="text-xs text-[#51607A] max-w-sm mx-auto mb-4">
              We couldn&apos;t find any career utilities matching &ldquo;{searchQuery}&rdquo;. Try selecting another category or clear your search term.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded-full bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-5">
            {filteredTools.map((tool) => {
              const IconComponent = tool.icon;
              return (
                <div
                  key={tool.id}
                  className="p-5 sm:p-6 rounded-[20px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 transition-all shadow-2xs hover:shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 group text-left"
                >
                  {/* Left: Identification & Core Metadata */}
                  <div className="flex items-start gap-4 sm:gap-5 max-w-3xl">
                    <div className="shrink-0 pt-0.5">
                      <span className="font-mono text-xs font-bold text-[#6941F5] block mb-1.5">
                        {tool.index}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center shadow-2xs group-hover:bg-[#6941F5] group-hover:text-white transition-all">
                        <IconComponent size={18} />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[11px] font-mono text-[#6941F5] uppercase tracking-wider font-semibold">
                          {tool.tag}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#51607A] font-medium">
                          {tool.badge}
                        </span>
                        <span className="text-[11px] text-[#51607A] hidden sm:inline">
                          • {tool.companionIntegration}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#17143F] group-hover:text-[#6941F5] transition-colors leading-snug m-0">
                        {tool.title}
                      </h3>

                      <p className="text-xs text-[#51607A] leading-relaxed mt-1 mb-3">
                        {tool.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#51607A]">
                        {tool.capabilities.map((cap, cIdx) => (
                          <div key={cIdx} className="flex items-center gap-1.5">
                            <CheckCircle2 size={13} className="text-[#10B981] shrink-0" />
                            <span className="truncate">{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Direct Action */}
                  <div className="shrink-0 w-full lg:w-auto pt-4 lg:pt-0 border-t lg:border-t-0 border-[#E9E2FF]">
                    <Link
                      href={tool.href}
                      className="w-full lg:w-auto px-5 py-2.5 rounded-full bg-[#FAF8FF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#E9E2FF] hover:border-transparent text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-2xs no-underline"
                    >
                      <span>{tool.actionLabel}</span>
                      <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Editorial Methodology Strip ── */}
        <section className="mt-14 p-6 sm:p-8 rounded-[20px] bg-[#FAF8FF] border border-[#E9E2FF] w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-left">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              <span className="text-xs font-mono uppercase text-[#6941F5] font-bold tracking-wider">
                Verifiable Engineering Standards
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#17143F] m-0">
              Deterministic Rubrics over Generative Guesswork
            </h3>
            <p className="text-xs text-[#51607A] leading-relaxed m-0">
              Every Hyrevix tool operates with deterministic rules and clear criteria citations. We never hallucinate credentials, never sell candidate data, and build all tools to export clean, standard formats.
            </p>
          </div>

          <Link
            href="/resume/analyzer"
            className="px-6 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shrink-0 inline-flex items-center gap-2 shadow-sm transition-all no-underline"
          >
            <span>Scan Resume Free</span>
            <ArrowRight size={14} />
          </Link>
        </section>
      </main>
    </div>
  );
}
export default AllToolsWorkspace;

