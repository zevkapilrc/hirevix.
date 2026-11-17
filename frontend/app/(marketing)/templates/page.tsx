"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FileText,
  Check,
  ArrowRight,
  Search,
  ShieldCheck,
  CheckCircle2,
  SlidersHorizontal,
  ChevronRight,
  Layers,
  Briefcase,
  FileCode,
  UserCheck,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { cn } from "@/lib/utils";

type TemplateCategory =
  | "all"
  | "executive"
  | "modern"
  | "minimal"
  | "technical"
  | "graduate"
  | "creative"
  | "traditional"
  | "compact"
  | "cover-letter";

interface TemplateItem {
  id: string;
  category: TemplateCategory;
  name: string;
  eyebrow: string;
  atsScore: number;
  testedEngines: string[];
  description: string;
  candidateName: string;
  candidateRole: string;
  candidateLocation: string;
  candidateEdu: string;
  experienceSnippet: {
    role: string;
    company: string;
    period: string;
    bullets: string[];
  };
  skillsList: string[];
}

const TEMPLATES: TemplateItem[] = [
  {
    id: "classic",
    category: "minimal",
    name: "01 — Classic Single Column",
    eyebrow: "ATS GOLD STANDARD",
    atsScore: 99,
    testedEngines: ["Workday", "Greenhouse", "Taleo", "Lever"],
    description: "The zero-risk single-column layout engineered for high-volume corporate portals. Standard semantic headings, 0.75-inch margins, zero floating frames.",
    candidateName: "Arjun Sharma",
    candidateRole: "VP of Engineering / Principal Systems Architect",
    candidateLocation: "Bengaluru, KA · arjun.sharma@example.com · linkedin.com/in/arjunsharma",
    candidateEdu: "B.Tech in Computer Science · Anna University (2014–2018)",
    experienceSnippet: {
      role: "Director of Platform Engineering",
      company: "Razorpay · Core Transaction Infrastructure",
      period: "Jan 2022 – Present",
      bullets: [
        "Architected multi-region payment gateway microservices in Go, sustaining 14,000 requests/sec with 99.99% uptime during festive flash sales.",
        "Refactored PostgreSQL transaction isolation levels and distributed sharding keys, reducing p99 checkout query latency by 42%.",
        "Scaled engineering department from 18 to 74 engineers across 6 squads while maintaining zero unplanned downtime.",
      ],
    },
    skillsList: ["Go", "Distributed Systems", "PostgreSQL", "Redis", "Kafka", "Kubernetes", "AWS", "gRPC"],
  },
  {
    id: "ivy-league",
    category: "traditional",
    name: "02 — Ivy League Traditional Serif",
    eyebrow: "ACADEMIC & LEGAL PRESTIGE",
    atsScore: 98,
    testedEngines: ["Taleo", "Workday", "SAP SuccessFactors"],
    description: "Formal, dignified typography tailored for banking, financial services, legal compliance, and tier-1 management consultancies. Strict standard serif headers and balanced chronology.",
    candidateName: "Siddharth Mehta",
    candidateRole: "Associate Director — Corporate Finance & M&A",
    candidateLocation: "New Delhi, DL · siddharth.mehta@alumni.srcc.edu",
    candidateEdu: "Chartered Accountant (ICAI, Top 50 Rank) · B.Com (Hons), SRCC (2015–2018)",
    experienceSnippet: {
      role: "Manager — Mergers & Acquisitions Advisory",
      company: "Deloitte India · Financial Advisory Services",
      period: "May 2020 – Present",
      bullets: [
        "Led financial due diligence and transaction valuation modeling for 8 cross-border acquisitions totaling $680M in transaction value.",
        "Built dynamic 3-statement financial models, discounted cash flow (DCF), and leveraged buyout (LBO) debt repayment schedules.",
        "Managed client relationships with C-suite executives and prepared confidential information memorandums (CIM) for institutional bids.",
      ],
    },
    skillsList: ["Financial Modeling", "Valuation (DCF, LBO)", "Due Diligence", "M&A", "Corporate Finance", "SAP", "Advanced Excel"],
  },
  {
    id: "double-column",
    category: "modern",
    name: "03 — Double Column Modernist",
    eyebrow: "BALANCED ENGINEERING",
    atsScore: 96,
    testedEngines: ["Greenhouse", "Lever", "Ashby"],
    description: "Carefully calibrated 65/35 dual-column layout where core experience dominates and skills/certifications remain scannable.",
    candidateName: "Priya Sundaram",
    candidateRole: "Lead Full Stack & Design Systems Engineer",
    candidateLocation: "Hyderabad, TS · priya.sundaram@example.com · github.com/priyasundaram",
    candidateEdu: "B.Tech in Information Technology · NIT Warangal (2018–2022)",
    experienceSnippet: {
      role: "Lead Frontend Architect",
      company: "Zeta Suite · Modern Banking Stack",
      period: "Jul 2022 – Present",
      bullets: [
        "Authored accessible design system component library in React, TypeScript, and Tailwind, achieving 100% WCAG 2.2 AA compliance across 64 components.",
        "Engineered virtualized financial statement table rendering 50,000 transaction rows with 60 FPS scrolling and zero memory leaks.",
        "Partnered with security leads to integrate biometric WebAuthn verification across 1.2M active user sessions.",
      ],
    },
    skillsList: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "Jest", "Storybook", "Figma"],
  },
  {
    id: "polished",
    category: "executive",
    name: "04 — Polished Executive Minimal",
    eyebrow: "PURE FACTUAL DENSITY",
    atsScore: 99,
    testedEngines: ["Workday", "iCIMS", "Greenhouse", "Brassring"],
    description: "Monochrome, high-contrast typography with disciplined whitespace and zero decorative noise. Designed for software engineers who value strict factual density.",
    candidateName: "Devansh Nair",
    candidateRole: "Staff Site Reliability Engineer",
    candidateLocation: "Bengaluru, KA · devansh.nair@sre.dev · linkedin.com/in/devanshnair",
    candidateEdu: "B.E. in Computer Science · BITS Pilani, Goa (2015–2019)",
    experienceSnippet: {
      role: "Staff SRE & Incident Commander",
      company: "Swiggy · Core Delivery Platform",
      period: "Aug 2021 – Present",
      bullets: [
        "Spearheaded multi-cloud migration from AWS to hybrid GCP infrastructure, achieving $1.4M annual compute cost savings.",
        "Designed automated chaos engineering experiments in Kubernetes clusters using Chaos Mesh, reducing mean-time-to-recovery (MTTR) by 54%.",
        "Authored SLO/SLI observability dashboards with Prometheus and Grafana alerting on p99.9 latencies for order routing pipelines.",
      ],
    },
    skillsList: ["Kubernetes", "Terraform", "AWS", "GCP", "Prometheus", "Grafana", "Python", "Chaos Engineering"],
  },
  {
    id: "compact",
    category: "compact",
    name: "05 — Compact High-Density Engineer",
    eyebrow: "SPACE-EFFICIENT MAXIMUM IMPACT",
    atsScore: 98,
    testedEngines: ["Greenhouse", "Lever", "Workday", "Taleo"],
    description: "Engineered for mid-to-senior professionals with 6+ years of dense experience who need to fit complete achievements and 15+ competencies onto a single elegant A4 sheet.",
    candidateName: "Vikram Sen",
    candidateRole: "Senior Full Stack Tech Lead",
    candidateLocation: "Bengaluru, KA · vikram.sen@techlead.dev · github.com/vsen",
    candidateEdu: "B.Tech in Information Science · PES University (2016–2020)",
    experienceSnippet: {
      role: "Senior Engineering Lead",
      company: "Postman · API Workflow Platform",
      period: "Oct 2021 – Present",
      bullets: [
        "Architected multi-tenant collaboration workspace serving 25M developers worldwide with real-time WebSocket diffing.",
        "Reduced Electron client boot memory consumption by 38% via V8 heap snapshot analysis and lazy AST parsing.",
        "Mentored 8 junior and mid-level engineers and established weekly technical RFC review standards.",
      ],
    },
    skillsList: ["TypeScript", "Node.js", "Electron", "React", "PostgreSQL", "Redis", "Docker", "REST & GraphQL"],
  },
  {
    id: "evidence-cl",
    category: "cover-letter",
    name: "06 — Evidence-Backed Cover Letter",
    eyebrow: "METRIC-ANCHORED OUTREACH",
    atsScore: 95,
    testedEngines: ["Greenhouse", "Lever", "Workday", "Human Reviewers"],
    description: "A three-paragraph editorial cover letter that references exact technical achievements and github repos rather than generic flatteries.",
    candidateName: "Arjun Sharma",
    candidateRole: "Backend Software Engineer",
    candidateLocation: "Bengaluru, KA · arjun.sharma@alumni.annauniv.edu",
    candidateEdu: "Subject: Application for Backend Engineer (Payments Infrastructure) — Requisition #ENG-882",
    experienceSnippet: {
      role: "Application Narrative",
      company: "Hiring Team at Razorpay",
      period: "October 2026",
      bullets: [
        "Dear Engineering Team — Having built high-concurrency webhook retries handling 4,200 events/sec during my internship, I am excited to apply for your Payments Core infrastructure team.",
        "In my previous work, I focused specifically on eliminating race conditions in distributed systems using Redis idempotency locks. I noticed your team recently published an engineering teardown on handling merchant settlement retries — this is directly aligned with the database transaction optimizations I implemented.",
        "I have attached my verified ATS resume and would welcome the opportunity to walk through my open-source transaction benchmarking repo. Thank you for your time.",
      ],
    },
    skillsList: ["Single-Column", "3-Paragraph Rule", "Direct Metric Citations", "Clean PDF Typesetting"],
  },
];

export default function TemplatesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryParam = searchParams?.get("category") || searchParams?.get("type") || "all";

  const resolveCategory = (param: string): TemplateCategory => {
    if (param === "cover-letter") return "cover-letter";
    if (param === "executive") return "executive";
    if (param === "modern" || param === "editorial") return "modern";
    if (param === "minimal") return "minimal";
    if (param === "technical") return "technical";
    if (param === "graduate" || param === "campus") return "graduate";
    if (param === "creative") return "creative";
    if (param === "traditional") return "traditional";
    if (param === "compact") return "compact";
    return "all";
  };

  const [activeCategory, setActiveCategory] = useState<TemplateCategory>(resolveCategory(queryParam));
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTemplates = TEMPLATES.filter((t) => {
    const matchesCategory = activeCategory === "all" || t.category === activeCategory;
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.candidateRole.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.skillsList.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#17143F] font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5] flex flex-col">
      <MarketingNavbar />

      <main id="main-content" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 flex-1">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#51607A] mb-8 font-medium">
          <Link href="/" className="hover:text-[#6941F5] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6B6585]" />
          <span className="text-[#6941F5] font-semibold">Templates</span>
        </nav>

        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-semibold text-[#6941F5] mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#6941F5]" />
            <span>ATS-Calibrated Template Repertory</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#E9E2FF]">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#17143F] tracking-tight leading-tight m-0">
                Premium Templates
              </h1>
              <p className="text-base text-[#51607A] mt-3 leading-relaxed m-0">
                Stand out with professionally designed templates. Single-column architecture, standard section headings, and zero OCR crashes.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/templates/resume"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6941F5] hover:bg-[#5427D9] active:bg-[#4D28C4] text-white font-semibold text-xs transition-all shadow-md shadow-[#6941F5]/25 hover:shadow-lg no-underline cursor-pointer"
              >
                <span>Browse Templates</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* ── Core Category Hubs (4 Cards) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Link
            href="/templates/resume"
            className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#17143F] group-hover:text-[#6941F5] transition-colors">Resume Templates</h3>
            <p className="text-xs text-[#51607A] mt-1.5">15 production-ready layouts for freshers, engineers, and executives.</p>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#6941F5]">
              <span>Explore Gallery (15)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/templates/cover-letter"
            className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <FileCode className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#17143F] group-hover:text-[#6941F5] transition-colors">Cover Letter Templates</h3>
            <p className="text-xs text-[#51607A] mt-1.5">Evidence-anchored outreach letters that cite real metrics and projects.</p>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#6941F5]">
              <span>View Outreach Formats</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/templates/job-applications"
            className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#17143F] group-hover:text-[#6941F5] transition-colors">Job Descriptions</h3>
            <p className="text-xs text-[#51607A] mt-1.5">Reverse-engineer competency frameworks used by top tech employers.</p>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#6941F5]">
              <span>View JD Frameworks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/templates/professional-branding"
            className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#17143F] group-hover:text-[#6941F5] transition-colors">Personal Branding</h3>
            <p className="text-xs text-[#51607A] mt-1.5">LinkedIn headlines, bio summaries, and portfolio presentation structures.</p>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#6941F5]">
              <span>View Branding Kits</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>

        {/* ── Filter & Search Toolbar ── */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E9E2FF]">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF8FF] border border-[#E9E2FF] rounded-full">
            {[
              { id: "all", label: "All Designs" },
              { id: "executive", label: "Executive" },
              { id: "modern", label: "Modern" },
              { id: "minimal", label: "Minimal" },
              { id: "compact", label: "Compact A4" },
              { id: "traditional", label: "Traditional" },
              { id: "cover-letter", label: "Cover Letter" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id as TemplateCategory)}
                className={cn(
                  "px-4 py-1.5 text-xs font-semibold rounded-full transition-all cursor-pointer",
                  activeCategory === cat.id
                    ? "bg-[#6941F5] text-white shadow-sm font-bold"
                    : "text-[#51607A] hover:text-[#17143F] hover:bg-white"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-72">
            <input
              type="text"
              placeholder="Search by role, engine, or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-full bg-white border border-[#E9E2FF] text-xs text-[#17143F] placeholder:text-[#51607A] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/20 transition-all"
            />
            <Search className="w-3.5 h-3.5 text-[#51607A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* ── True-to-Scale A4 Gallery ── */}
        <div className="space-y-12">
          {filteredTemplates.map((tmpl, idx) => (
            <div
              key={tmpl.id}
              className="bg-white rounded-[20px] border border-[#E9E2FF] p-6 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row gap-8 items-start justify-between"
            >
              {/* Left Side: True-to-Scale A4 Sheet Simulation */}
              <div className="w-full lg:w-[60%] bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl p-6 sm:p-8 shadow-inner text-left font-sans select-none relative overflow-hidden">
                {/* Simulated Sheet Header */}
                <div className="border-b border-[#E9E2FF] pb-4 mb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-[#17143F] tracking-tight">
                        {tmpl.candidateName}
                      </h3>
                      <p className="text-xs font-mono font-medium text-[#6941F5] mt-0.5">
                        {tmpl.candidateRole}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20">
                      ATS {tmpl.atsScore}%
                    </span>
                  </div>
                  <p className="text-[11px] text-[#51607A] font-mono mt-1">
                    {tmpl.candidateLocation}
                  </p>
                </div>

                {/* Simulated Education */}
                <div className="mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] block mb-1">
                    EDUCATION
                  </span>
                  <p className="text-xs text-[#17143F] font-medium leading-snug">
                    {tmpl.candidateEdu}
                  </p>
                </div>

                {/* Simulated Experience */}
                <div className="mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] block mb-1">
                    RELEVANT EXPERIENCE
                  </span>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-[#17143F]">{tmpl.experienceSnippet.role}</span>
                    <span className="text-[11px] font-mono text-[#51607A]">{tmpl.experienceSnippet.period}</span>
                  </div>
                  <p className="text-[11px] font-mono text-[#6941F5] font-medium mb-2">{tmpl.experienceSnippet.company}</p>
                  <ul className="space-y-1.5 text-xs text-[#51607A] leading-relaxed list-disc list-outside pl-3.5">
                    {tmpl.experienceSnippet.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                </div>

                {/* Simulated Skills */}
                <div className="pt-3 border-t border-[#E9E2FF]">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] block mb-1.5">
                    VERIFIED TECHNICAL SKILLS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {tmpl.skillsList.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white border border-[#E9E2FF] text-[#51607A]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side: Specification & Actions */}
              <div className="w-full lg:w-[38%] flex flex-col justify-between self-stretch text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono uppercase text-[#6941F5] font-bold tracking-wider">
                      {tmpl.eyebrow}
                    </span>
                    <span className="text-xs text-[#51607A] font-mono">· 0{idx + 1}</span>
                  </div>

                  <h2 className="text-2xl font-bold text-[#17143F] mb-2">
                    {tmpl.name}
                  </h2>
                  <p className="text-xs text-[#51607A] leading-relaxed mb-6">
                    {tmpl.description}
                  </p>

                  <div className="space-y-3 p-4 rounded-xl bg-[#F8F7FF] border border-[#E9E2FF] text-xs mb-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#51607A]">Deterministic Score:</span>
                      <span className="font-mono font-bold text-[#10B981]">{tmpl.atsScore} / 100</span>
                    </div>
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-xs text-[#51607A]">Parser Tested:</span>
                      <span className="font-mono text-xs text-[#17143F] text-right">
                        {tmpl.testedEngines.join(", ")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#51607A]">Layout Format:</span>
                      <span className="font-mono text-xs text-[#17143F]">Strict Single-Column (A4)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#51607A]">Export Type:</span>
                      <span className="font-mono text-xs text-[#17143F]">Clean PDF + Word DOCX</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-6 border-t border-[#E9E2FF]">
                  <Link
                    href={`/resume/builder?template=${tmpl.id}`}
                    className="w-full py-3 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm shadow-[#6941F5]/20 no-underline text-center cursor-pointer"
                  >
                    <span>Use this template in Builder</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/resume/analyzer`}
                    className="w-full py-2.5 px-4 rounded-full border border-[#E9E2FF] hover:border-[#6941F5] text-[#51607A] hover:text-[#6941F5] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors no-underline text-center cursor-pointer bg-white"
                  >
                    <span>Check my current resume against this</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── ATS Engineering Commitments ── */}
        <div className="mt-20 p-8 rounded-[20px] bg-[#F8F7FF] border border-[#E9E2FF] text-left">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span className="text-xs font-mono uppercase text-[#6941F5] tracking-wider font-bold">
              PARSER INTEGRITY GUARANTEE
            </span>
          </div>
          <h3 className="font-bold text-lg text-[#17143F] mb-2">
            Why our templates do not include multi-column graphics or headshot boxes
          </h3>
          <p className="text-xs text-[#51607A] leading-relaxed">
            Applicant Tracking Systems read PDFs linearly from top-to-bottom. Multi-column tables cause skills, job dates, and company titles to interleave into unintelligible text blobs. Every Hirevix template adheres strictly to linear A4 single-column typography, ensuring your credentials are parsed accurately every single time.
          </p>
        </div>
      </main>

      <HirevixFooter />
    </div>
  );
}
