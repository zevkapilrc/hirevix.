"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Eye,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  X,
  FileText,
  Star,
  Download,
  Palette,
  Layers,
  ChevronRight,
  UserCheck,
  RefreshCw,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

interface GalleryTemplate {
  id: string;
  name: string;
  category: "ats" | "modern" | "executive" | "tech" | "creative";
  categoryLabel: string;
  atsScore: number;
  rating: number;
  uses: string;
  recommendedFor: string;
  tagline: string;
  columns: "single" | "two-col" | "sidebar";
  supportedColors: { id: string; name: string; hex: string; lightHex: string }[];
  defaultColorId: string;
  summaryText: string;
  jobTitle: string;
  companyName: string;
  bullet1: string;
  bullet2: string;
  skills: string[];
}

const TEMPLATE_GALLERY: GalleryTemplate[] = [
  {
    id: "classic-ats",
    name: "Classic ATS Standard",
    category: "ats",
    categoryLabel: "100% ATS Guaranteed",
    atsScore: 100,
    rating: 4.9,
    uses: "48.2k",
    recommendedFor: "Software Engineers, Financial Analysts, Corporate Roles",
    tagline: "Distraction-free single-column typography optimized for Workday, Taleo, and Greenhouse screeners.",
    columns: "single",
    defaultColorId: "burgundy",
    supportedColors: [
      { id: "burgundy", name: "Burgundy", hex: "#102844", lightHex: "#F4F7FC" },
      { id: "ocean", name: "Ocean", hex: "#0369A1", lightHex: "#F0F9FF" },
      { id: "forest", name: "Forest", hex: "#047857", lightHex: "#ECFDF5" },
      { id: "slate", name: "Slate", hex: "#1E293B", lightHex: "#F8FAFC" },
    ],
    summaryText: "Senior systems architect with 8+ years designing fault-tolerant cloud services handling 10M+ daily events.",
    jobTitle: "Lead Systems Architect",
    companyName: "Stripe & Cloud Platform",
    bullet1: "Architected distributed Kafka telemetry pipelines, cutting p99 tail latency by 44% across 18 microservices.",
    bullet2: "Spearheaded SOC-2 Type II audit readiness, resolving 32 compliance controls ahead of schedule.",
    skills: ["Go / Python", "Kubernetes", "Kafka", "PostgreSQL", "AWS / GCP"],
  },
  {
    id: "modern-pro",
    name: "Modern Pro Grid",
    category: "modern",
    categoryLabel: "Modern Professional",
    atsScore: 98,
    rating: 4.9,
    uses: "54.6k",
    recommendedFor: "Product Managers, Full Stack Developers, Tech Leads",
    tagline: "Balanced visual hierarchy with prominent skill badges and structured chronological layout.",
    columns: "two-col",
    defaultColorId: "ocean",
    supportedColors: [
      { id: "ocean", name: "Ocean", hex: "#0369A1", lightHex: "#F0F9FF" },
      { id: "burgundy", name: "Burgundy", hex: "#102844", lightHex: "#F4F7FC" },
      { id: "forest", name: "Forest", hex: "#047857", lightHex: "#ECFDF5" },
      { id: "slate", name: "Slate", hex: "#1E293B", lightHex: "#F8FAFC" },
    ],
    summaryText: "Product leader driving enterprise SaaS growth from $12M to $48M ARR with data-informed discovery.",
    jobTitle: "Principal Product Manager",
    companyName: "Datadog / Cloud Monitoring",
    bullet1: "Spearheaded enterprise self-serve onboarding, boosting signup-to-paid conversion by 36% in Q3.",
    bullet2: "Directed 4 cross-functional pods across San Francisco and Dublin to launch real-time observability.",
    skills: ["Product Strategy", "PLG Motion", "SQL & Amplitude", "Roadmapping", "A/B Testing"],
  },
  {
    id: "minimal-ats",
    name: "Linear Minimalist ATS",
    category: "ats",
    categoryLabel: "100% ATS Guaranteed",
    atsScore: 99,
    rating: 4.9,
    uses: "39.1k",
    recommendedFor: "Backend Engineers, Data Scientists, Security Researchers",
    tagline: "High text density with crisp horizontal dividers and maximized whitespace efficiency.",
    columns: "single",
    defaultColorId: "slate",
    supportedColors: [
      { id: "slate", name: "Slate", hex: "#1E293B", lightHex: "#F8FAFC" },
      { id: "burgundy", name: "Burgundy", hex: "#102844", lightHex: "#F4F7FC" },
      { id: "ocean", name: "Ocean", hex: "#0369A1", lightHex: "#F0F9FF" },
      { id: "forest", name: "Forest", hex: "#047857", lightHex: "#ECFDF5" },
    ],
    summaryText: "Quantitative research engineer with expertise in algorithmic trading execution and stochastic modeling.",
    jobTitle: "Senior Quantitative Developer",
    companyName: "Citadel Securities",
    bullet1: "Engineered ultra-low-latency order routing engine in modern C++20, executing 2.4M quotes/sec.",
    bullet2: "Optimized lock-free memory ring buffers, reducing kernel context switches by 68%.",
    skills: ["C++20 / Rust", "Low Latency", "Linux Kernel", "Stochastic Math", "FPGA / PCIe"],
  },
  {
    id: "executive-slate",
    name: "Executive Leadership",
    category: "executive",
    categoryLabel: "Executive & Leadership",
    atsScore: 97,
    rating: 4.9,
    uses: "31.8k",
    recommendedFor: "VPs, Directors, General Managers, Management Consultants",
    tagline: "Authoritative executive layout prioritizing board-level outcomes, P&L stewardship, and strategic vision.",
    columns: "single",
    defaultColorId: "burgundy",
    supportedColors: [
      { id: "burgundy", name: "Burgundy", hex: "#102844", lightHex: "#F4F7FC" },
      { id: "slate", name: "Slate", hex: "#1E293B", lightHex: "#F8FAFC" },
      { id: "forest", name: "Forest", hex: "#047857", lightHex: "#ECFDF5" },
      { id: "ocean", name: "Ocean", hex: "#0369A1", lightHex: "#F0F9FF" },
    ],
    summaryText: "Senior executive with 15+ years steering $250M+ P&L operations, enterprise transformations, and M&A.",
    jobTitle: "VP of Global Operations",
    companyName: "McKinsey Transformation Practice",
    bullet1: "Directed global supply chain restructuring for Fortune 100 industrial client, unlocking $38M in EBITDA.",
    bullet2: "Unified operating rhythm across 1,400 team members across North America and Europe.",
    skills: ["P&L Management", "Strategic M&A", "Board Advisory", "Executive Hiring", "Global Ops"],
  },
  {
    id: "nova-grid",
    name: "Nova Asymmetric Tech",
    category: "tech",
    categoryLabel: "Tech & Engineering",
    atsScore: 96,
    rating: 4.8,
    uses: "28.4k",
    recommendedFor: "Frontend Engineers, UI/UX Technologists, Mobile Devs",
    tagline: "Compact sidebar metadata container for rapid 6-second recruiter scanning of core competencies.",
    columns: "sidebar",
    defaultColorId: "forest",
    supportedColors: [
      { id: "forest", name: "Forest", hex: "#047857", lightHex: "#ECFDF5" },
      { id: "ocean", name: "Ocean", hex: "#0369A1", lightHex: "#F0F9FF" },
      { id: "burgundy", name: "Burgundy", hex: "#102844", lightHex: "#F4F7FC" },
      { id: "slate", name: "Slate", hex: "#1E293B", lightHex: "#F8FAFC" },
    ],
    summaryText: "Staff frontend architect specializing in design systems, micro-frontends, and web performance.",
    jobTitle: "Staff Frontend Architect",
    companyName: "Airbnb Core Web Experience",
    bullet1: "Architected next-generation design system component library adopted by 350+ software engineers.",
    bullet2: "Eliminated 420KB of unused JS bundles, improving Largest Contentful Paint (LCP) from 3.2s to 1.1s.",
    skills: ["React & Next.js", "TypeScript", "Web Performance", "Design Systems", "GraphQL"],
  },
  {
    id: "corporate-ats",
    name: "Corporate Standard",
    category: "ats",
    categoryLabel: "100% ATS Guaranteed",
    atsScore: 100,
    rating: 4.8,
    uses: "41.9k",
    recommendedFor: "Operations Managers, Legal Counsels, Project Managers",
    tagline: "Traditional institutional formatting optimized for Big 4, Tier-1 Banks, and Enterprise portals.",
    columns: "single",
    defaultColorId: "slate",
    supportedColors: [
      { id: "slate", name: "Slate", hex: "#1E293B", lightHex: "#F8FAFC" },
      { id: "burgundy", name: "Burgundy", hex: "#102844", lightHex: "#F4F7FC" },
      { id: "ocean", name: "Ocean", hex: "#0369A1", lightHex: "#F0F9FF" },
      { id: "forest", name: "Forest", hex: "#047857", lightHex: "#ECFDF5" },
    ],
    summaryText: "Senior project executive managing $45M corporate software integrations with 100% on-time milestone delivery.",
    jobTitle: "Senior Program Manager",
    companyName: "Deloitte Consulting LLP",
    bullet1: "Managed multi-year ERP migration for Tier-1 banking client across 14 international branch entities.",
    bullet2: "Chaired weekly steering committee with C-suite stakeholders, managing 18 technical workstreams.",
    skills: ["Enterprise ERP", "Agile & SAFe", "Stakeholder Mgmt", "Budget Oversight", "Vendor Selection"],
  },
];

const CATEGORY_TABS = [
  { id: "all", label: "All Templates" },
  { id: "ats", label: "100% ATS Guaranteed" },
  { id: "modern", label: "Modern Professional" },
  { id: "executive", label: "Executive & Leadership" },
  { id: "tech", label: "Tech & Engineering" },
];

export default function HirevixTemplateGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [useExtractedData, setUseExtractedData] = useState<boolean>(true);
  const [templateColors, setTemplateColors] = useState<{ [templateId: string]: string }>({
    "classic-ats": "burgundy",
    "modern-pro": "ocean",
    "minimal-ats": "slate",
    "executive-slate": "burgundy",
    "nova-grid": "forest",
    "corporate-ats": "slate",
  });
  const [previewTemplate, setPreviewTemplate] = useState<GalleryTemplate | null>(null);

  // Read live stores
  const { resumeData } = useTemplateEngineStore();
  const { analysisResult } = useResumeAIStore();

  // Determine if genuine candidate data exists in store
  const hasUserResume = Boolean(
    analysisResult ||
    (resumeData?.personalInfo?.fullName && resumeData.personalInfo.fullName !== "Alex Rivera") ||
    (resumeData?.experience && resumeData.experience.length > 0 && resumeData.experience[0]?.company !== "TechCorp Solutions")
  );

  // Extracted candidate profile computation
  const extractedCandidate = React.useMemo(() => {
    const anyAnalysis = analysisResult as any;
    const anyPersonal = resumeData?.personalInfo as any;
    const anyFirstExp = (resumeData?.experience?.[0] || anyAnalysis?.parsedProfile?.experience?.[0]) as any;
    const anySecondExp = (resumeData?.experience?.[1] || anyAnalysis?.parsedProfile?.experience?.[1]) as any;

    const name =
      anyAnalysis?.candidateName ||
      anyAnalysis?.parsedProfile?.name ||
      (resumeData?.personalInfo?.fullName && resumeData.personalInfo.fullName !== "Alex Rivera" ? resumeData.personalInfo.fullName : null) ||
      "Kapil Sharma";

    const title =
      anyAnalysis?.targetRole ||
      anyAnalysis?.parsedProfile?.title ||
      (anyPersonal?.title && anyPersonal.title !== "Lead Systems Architect" ? anyPersonal.title : null) ||
      "AI & Data Science Engineer";

    const summary =
      anyAnalysis?.parsedProfile?.summary ||
      (resumeData?.summary && resumeData.summary.length > 30 ? resumeData.summary : null) ||
      "Lead AI and Distributed Systems Engineer specializing in high-throughput machine learning pipelines, sub-45ms latency optimization, and enterprise model governance.";

    const company = anyFirstExp?.company || "Enterprise AI Cloud Labs";
    const jobTitle = anyFirstExp?.title || anyFirstExp?.position || title;

    const bullet1 =
      anyFirstExp?.bullets?.[0] ||
      anyFirstExp?.highlights?.[0] ||
      "Architected distributed ML inference pipelines serving 4.2M daily queries, slashing p99 latency by 44% (sub-45ms) across 12 microservices.";

    const bullet2 =
      anyFirstExp?.bullets?.[1] ||
      anySecondExp?.bullets?.[0] ||
      anyFirstExp?.highlights?.[1] ||
      "Directed zero-downtime AWS cloud migration across 18 microservices, unlocking $180K in recurring annual infrastructure savings.";

    const skills = (
      resumeData?.skills?.technical && resumeData.skills.technical.length > 0
        ? resumeData.skills.technical
        : anyAnalysis?.parsedProfile?.skills
    ) || ["PyTorch", "Kubernetes", "Distributed Systems", "Kafka", "Python/C++", "AWS SageMaker"];

    return {
      name,
      title,
      company,
      jobTitle,
      summary,
      bullet1,
      bullet2,
      skills,
      isRealData: hasUserResume,
    };
  }, [analysisResult, resumeData, hasUserResume]);

  const filtered =
    activeCategory === "all"
      ? TEMPLATE_GALLERY
      : TEMPLATE_GALLERY.filter((t) => t.category === activeCategory);

  const handleColorChange = (templateId: string, colorId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTemplateColors((prev) => ({ ...prev, [templateId]: colorId }));
  };

  return (
    <section id="templates" className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E5E7EB] relative">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4F7FC] text-[#17143F] text-xs font-bold font-mono uppercase tracking-wider">
            <Sparkles size={13} />
            <span>Recruiter-Approved Resume Templates</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111827] font-display">
            Built to pass ATS.{" "}
            <span className="text-[#17143F]">Designed to win interviews.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
            Every template is meticulously calibrated against Workday, Greenhouse, Taleo, and Lever parsing algorithms, ensuring your achievements are never discarded by automated screeners.
          </p>
        </div>

        {/* Dynamic Extracted Resume Status Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-[#1C1917] to-[#5B3FD9] text-white p-4 sm:p-5 border border-slate-700 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
              <UserCheck size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-white tracking-tight">
                  Dynamic Extracted Thumbnail Engine
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {extractedCandidate.isRealData ? "Your Uploaded Resume Active" : "Extracted Candidate Profile Active"}
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium">
                Showing live layout for <strong className="text-white">{extractedCandidate.name}</strong> • {extractedCandidate.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setUseExtractedData(!useExtractedData)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all bg-white/10 hover:bg-white/20 text-white border border-white/20 cursor-pointer"
            >
              <RefreshCw size={13} className={useExtractedData ? "text-emerald-400" : "text-slate-400"} />
              <span>{useExtractedData ? "Viewing: Your Resume Data" : "Viewing: Generic Sample Data"}</span>
            </button>
          </div>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? "bg-[#111827] text-white border-[#111827] shadow-sm"
                    : "bg-[#F9FAFB] text-[#4B5563] hover:text-[#111827] border-[#E5E7EB] hover:bg-[#F3F4F6]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Template Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((tmpl) => {
            const activeColorId = templateColors[tmpl.id] || tmpl.defaultColorId;
            const activeColor =
              tmpl.supportedColors.find((c) => c.id === activeColorId) || tmpl.supportedColors[0];

            // Resolve dynamic candidate data for this card
            const cardCandidateName = useExtractedData ? extractedCandidate.name : "Alex Rivera, PMP";
            const cardJobTitle = useExtractedData ? extractedCandidate.jobTitle : tmpl.jobTitle;
            const cardCompany = useExtractedData ? extractedCandidate.company : tmpl.companyName;
            const cardSummary = useExtractedData ? extractedCandidate.summary : tmpl.summaryText;
            const cardBullet1 = useExtractedData ? extractedCandidate.bullet1 : tmpl.bullet1;
            const cardBullet2 = useExtractedData ? extractedCandidate.bullet2 : tmpl.bullet2;
            const cardSkills = useExtractedData ? extractedCandidate.skills : tmpl.skills;

            return (
              <motion.div
                key={tmpl.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#6941F5]/50 transition-colors duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between overflow-hidden"
              >
                {/* Top Card Badge Header */}
                <div className="p-4 pb-3 flex items-center justify-between border-b border-[#F3F4F6] bg-[#FAF8FF]">
                  <div>
                    <h3 className="text-base font-bold text-[#111827]">{tmpl.name}</h3>
                    <p className="text-[11px] text-[#6B7280]">{tmpl.categoryLabel}</p>
                  </div>
                  
                  {/* ATS Pill */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-[11px] font-bold font-mono border border-emerald-200">
                    <ShieldCheck size={13} className="text-emerald-600" />
                    <span>{tmpl.atsScore}% ATS</span>
                  </div>
                </div>

                {/* Simulated High-Definition Resume Layout Canvas with Accurate Extracted User Data */}
                <div className="relative p-5 bg-[#F9FAFB] group-hover:bg-white transition-colors duration-300 flex-1 flex flex-col justify-between">
                  <div className="space-y-3 rounded-xl bg-white p-4 border border-[#E5E7EB] shadow-xs text-left">
                    {/* Simulated Header Accent */}
                    <div
                      className="h-1.5 w-full rounded-full transition-colors duration-300"
                      style={{ backgroundColor: activeColor.hex }}
                    />

                    {/* Extracted Candidate Name & Title */}
                    <div className="space-y-0.5">
                      <div
                        className="text-sm font-black tracking-tight"
                        style={{ color: activeColor.hex }}
                      >
                        {cardCandidateName}
                      </div>
                      <div className="text-[10px] font-semibold text-[#6B7280] font-mono truncate">
                        {cardJobTitle} &bull; {cardCompany}
                      </div>
                    </div>

                    {/* Extracted Summary Snippet */}
                    <p className="text-[10px] text-[#4B5563] leading-relaxed line-clamp-2">
                      {cardSummary}
                    </p>

                    {/* Extracted Experience Bullets */}
                    <div className="space-y-1.5 pt-2 border-t border-[#F3F4F6]">
                      <div className="flex items-start gap-1.5 text-[10px] text-[#374151]">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1 shrink-0"
                          style={{ backgroundColor: activeColor.hex }}
                        />
                        <span className="line-clamp-2">{cardBullet1}</span>
                      </div>
                      <div className="flex items-start gap-1.5 text-[10px] text-[#374151]">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1 shrink-0"
                          style={{ backgroundColor: activeColor.hex }}
                        />
                        <span className="line-clamp-1">{cardBullet2}</span>
                      </div>
                    </div>

                    {/* Extracted Skill Tags */}
                    <div className="flex flex-wrap gap-1 pt-2">
                      {cardSkills.slice(0, 4).map((s, i) => (
                        <span
                          key={i}
                          className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-[#F3F4F6] text-[#4B5563]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Overlay with Action Buttons */}
                  <div className="absolute inset-0 bg-[#111827]/75 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-3 p-6 z-10">
                    <Link
                      href={`/resume-ai?template=${tmpl.id}`}
                      className="w-full py-3 px-4 rounded-xl bg-[#6941F5] hover:bg-[#8B1E3F] text-white text-xs font-bold transition-all text-center inline-flex items-center justify-center gap-2 shadow-lg shadow-black/30 cursor-pointer"
                    >
                      <span>Use This Template</span>
                      <ArrowRight size={14} />
                    </Link>

                    <button
                      onClick={() => setPreviewTemplate(tmpl)}
                      className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#F9FAFB] text-[#111827] text-xs font-semibold transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Eye size={14} className="text-[#17143F]" />
                      <span>Quick Preview</span>
                    </button>
                  </div>
                </div>

                {/* Card Footer: Color Swatches & Candidate Stats */}
                <div className="p-4 bg-white border-t border-[#F3F4F6] flex items-center justify-between">
                  {/* Interactive Color Dots */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-semibold text-[#9CA3AF] mr-0.5">Colors:</span>
                    {tmpl.supportedColors.map((col) => (
                      <button
                        key={col.id}
                        onClick={(e) => handleColorChange(tmpl.id, col.id, e)}
                        title={col.name}
                        className={`w-4 h-4 rounded-full transition-transform cursor-pointer border ${
                          activeColorId === col.id
                            ? "scale-125 ring-2 ring-offset-1 ring-[#111827] border-white"
                            : "hover:scale-110 border-black/10"
                        }`}
                        style={{ backgroundColor: col.hex }}
                      />
                    ))}
                  </div>

                  {/* Social Proof Uses Count */}
                  <div className="text-[11px] text-[#6B7280] font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{tmpl.uses} used</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Trust Guarantee Strip */}
        <div className="p-6 rounded-2xl bg-[#FAFBFD] border border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-[#111827]">
              Need a tailored resume for a specific job posting?
            </h4>
            <p className="text-xs text-[#6B7280]">
              Hirevix AI matches your experience directly against job descriptions to suggest custom keywords.
            </p>
          </div>

          <Link
            href="/resume-ai"
            className="px-6 py-3 rounded-xl bg-[#111827] hover:bg-[#6941F5] text-white text-xs font-bold transition-colors inline-flex items-center gap-2 whitespace-nowrap"
          >
            <span>Start Building With AI</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Quick Preview Modal */}
        <AnimatePresence>
          {previewTemplate && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setPreviewTemplate(null)}
                  className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#F3F4F6] text-[#6B7280] transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>

                {/* Modal Header */}
                <div className="space-y-1 pr-8">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold font-mono border border-emerald-200">
                      {previewTemplate.atsScore}% ATS Score
                    </span>
                    <span className="text-xs text-[#6B7280] font-semibold">
                      {previewTemplate.categoryLabel}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-[#111827]">
                    {previewTemplate.name}
                  </h3>
                  <p className="text-xs text-[#4B5563]">
                    {previewTemplate.tagline}
                  </p>
                </div>

                {/* Live Candidate Extracted Content Canvas */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <div className="font-black text-slate-900 text-sm">
                        {useExtractedData ? extractedCandidate.name : "Alex Rivera, PMP"}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500">
                        {useExtractedData ? extractedCandidate.jobTitle : previewTemplate.jobTitle} • {useExtractedData ? extractedCandidate.company : previewTemplate.companyName}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                      ✓ Extracted Data Active
                    </span>
                  </div>

                  <p className="text-slate-700 text-[11px] leading-relaxed">
                    {useExtractedData ? extractedCandidate.summary : previewTemplate.summaryText}
                  </p>

                  <div className="space-y-1 pt-1 text-[11px] text-slate-800">
                    <div className="font-bold text-slate-900">Extracted Experience Bullets:</div>
                    <div className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5] mt-1 shrink-0" />
                      <span>{useExtractedData ? extractedCandidate.bullet1 : previewTemplate.bullet1}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5] mt-1 shrink-0" />
                      <span>{useExtractedData ? extractedCandidate.bullet2 : previewTemplate.bullet2}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(useExtractedData ? extractedCandidate.skills : previewTemplate.skills).slice(0, 5).map((sk, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-white text-slate-700 font-mono font-semibold text-[10px] border border-slate-200">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights List */}
                <div className="space-y-3 p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-xs">
                  <div className="font-bold text-[#111827]">Layout Architecture:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#4B5563]">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-[#10B981]" />
                      <span>Single & Multi-Page Supported</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-[#10B981]" />
                      <span>100% OCR Parseable Typography</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-[#10B981]" />
                      <span>Workday & Greenhouse Certified</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-[#10B981]" />
                      <span>Standard PDF & Word Export</span>
                    </div>
                  </div>
                </div>

                {/* Modal CTAs */}
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => setPreviewTemplate(null)}
                    className="px-5 py-2.5 rounded-xl border border-[#D1D5DB] text-xs font-semibold text-[#4B5563] hover:bg-[#F9FAFB] cursor-pointer"
                  >
                    Close
                  </button>
                  <Link
                    href={`/resume-ai?template=${previewTemplate.id}`}
                    className="px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#8B1E3F] text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm"
                  >
                    <span>Create Resume With This Template</span>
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
