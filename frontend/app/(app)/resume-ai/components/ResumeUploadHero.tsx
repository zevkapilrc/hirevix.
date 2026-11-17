"use client";


import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Upload,
  ArrowRight,
  CheckCircle2,
  FileCheck,
  X,
  Target,
  ChevronDown,
  ChevronUp,
  Sparkles,
  AlertCircle,
  Briefcase,
  ShieldCheck,
  Zap,
  Scan,
  Lock,
} from "lucide-react";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

export interface SampleProfile {
  id: string;
  name: string;
  role: string;
  company: string;
  fileName: string;
  targetRole: string;
  atsScore: number;
  sampleText: string;
}

export const SAMPLE_PROFILES: SampleProfile[] = [
  {
    id: "elena",
    name: "Elena Rostova",
    role: "Staff Distributed Systems Engineer",
    company: "Stripe & Cloud Platform",
    fileName: "elena_rostova_staff_sre.pdf",
    targetRole: "Staff SRE / Distributed Systems Lead",
    atsScore: 98,
    sampleText: `ELENA ROSTOVA
Staff Distributed Systems Engineer • San Francisco, CA • linkedin.com/in/elena-rostova

PROFESSIONAL SUMMARY
Principal infrastructure architect with 8+ years designing fault-tolerant distributed systems handling 15M+ events/min. Specializes in Kubernetes orchestration, zero-downtime database migrations, and microservice latency optimization.

EXPERIENCE
Senior Lead Infrastructure Engineer | Stripe (2021 - Present)
• Architected multi-region Kafka streaming cluster handling 14M events/min, reducing p99 tail latency by 42% and saving $340K in annual cloud egress.
• Orchestrated zero-downtime database migration from Aurora to CockroachDB across 28 nodes with 99.999% availability.
• Mentored 12 distributed systems engineers and spearheaded RFC governance across 4 cross-functional backend pods.

Software Engineer III | Datadog (2018 - 2021)
• Engineered automated anomaly detection engine monitoring 45,000 host nodes, slashing MTTR from 48 mins to 6 mins.
• Refactored Go telemetry ingestion pipelines, improving throughput by 3.4x while lowering CPU footprint by 26%.

EDUCATION & SKILLS
B.S. in Computer Science - UC Berkeley (Magna Cum Laude)
Skills: Go, Rust, Kubernetes, EKS, Kafka, CockroachDB, eBPF, Distributed Consensus, High-Throughput gRPC`,
  },
  {
    id: "marcus",
    name: "Marcus Vance, CFA",
    role: "Director of Corporate Finance & FP&A",
    company: "Apex Global Capital",
    fileName: "marcus_vance_finance_director.pdf",
    targetRole: "Finance Director / Head of FP&A",
    atsScore: 99,
    sampleText: `MARCUS VANCE, CFA
Director of Corporate Finance & FP&A • New York, NY • marcus.vance@email.com

PROFESSIONAL SUMMARY
Results-driven Finance Director with 10+ years driving financial transformation, M&A integrations, and statutory compliance across Fortune 500 fintech and asset management corporations.

EXPERIENCE
Head of Financial Planning & Analysis | Apex Global Capital (2020 - Present)
• Directed $420M annual operating budget and engineered financial sensitivity models for $85M cross-border acquisition, accelerating close cycle by 18 days.
• Implemented automated Hyperion FP&A forecasting, cutting monthly financial variance from 6.8% to under 1.2%.
• Presented quarterly capital allocation roadmaps directly to the Board of Directors and executive leadership.

Senior Financial Analyst | Goldman Sachs (2016 - 2020)
• Audited $1.2B statutory liquidity portfolio under Basel III frameworks, uncovering $4.6M in underutilized yields.
• Engineered automated DCF and LBO models adopted across 16 investment banking associates.

EDUCATION & SKILLS
M.B.A. in Finance - Columbia Business School • B.S. in Economics
Skills: Corporate FP&A, M&A Modeling, Capital Allocation, IFRS & US GAAP, Hyperion, NetSuite`,
  },
  {
    id: "sarah",
    name: "Sarah Chen",
    role: "VP of Product Management & Growth",
    company: "CloudScale Technologies",
    fileName: "sarah_chen_vp_product.pdf",
    targetRole: "VP of Product / Head of Growth",
    atsScore: 97,
    sampleText: `SARAH CHEN
VP of Product Management & Growth • Austin, TX • linkedin.com/in/sarahchen-product

PROFESSIONAL SUMMARY
Product executive with 12+ years building enterprise platforms and accelerating SaaS revenues from $12M to $85M ARR. Expert in user-centered discovery, pricing optimization, and cross-functional team leadership.

EXPERIENCE
Vice President of Product Management | CloudScale Technologies (2021 - Present)
• Directed 18 product managers and designers across 3 core platform pods, launching automated analytics suite generating $24M net-new ARR.
• Revamped product monetization tiers, raising customer LTV by 38% and lowering enterprise churn from 4.2% to 1.1%.
• Spearheaded executive steering committee and quarterly product prioritization with CEO and Board of Directors.

Senior Product Manager | Atlassian (2017 - 2021)
• Led collaborative workflow tooling used by 4.2M daily active developers, growing self-serve conversion by 26%.
• Partnered with engineering leads to migrate core editor to real-time WebSockets, decreasing input latency by 65%.

EDUCATION & SKILLS
B.S. in Engineering & Economics - Northwestern University
Skills: Product Strategy, SaaS Monetization, Growth Architecture, Executive Hiring, OKR Alignment, Data-Driven Roadmap`,
  },
];

interface ResumeUploadHeroProps {
  pendingFile: File | null;
  onFileSelect: (file: File) => void;
  onStartAnalysis: () => void;
  onScrollToHowItWorks?: () => void;
  onSelectSampleProfile?: (profile: SampleProfile) => void;
}

const SUPPORTED_EXTENSIONS = ["pdf", "docx", "doc", "txt", "png", "jpg", "jpeg"];
const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15MB

export function ResumeUploadHero({
  pendingFile,
  onFileSelect,
  onStartAnalysis,
  onScrollToHowItWorks,
  onSelectSampleProfile,
}: ResumeUploadHeroProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showJobMatchDrawer, setShowJobMatchDrawer] = useState(false);
  const [showCareerContextDrawer, setShowCareerContextDrawer] = useState(false);

  // Optional Context Inputs
  const [targetJobTitle, setTargetJobTitle] = useState("");
  const [targetJdText, setTargetJdText] = useState("");
  const [targetIndustry, setTargetIndustry] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Mid-Senior Level");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync JD text to global store if entered
  const handleJdChange = (val: string) => {
    setTargetJdText(val);
    useResumeAIStore.getState().setJobDescription(val);
  };

  // Validate file type & size
  const validateAndProcessFile = (file: File) => {
    setValidationError(null);

    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!SUPPORTED_EXTENSIONS.includes(ext)) {
      setValidationError(
        `Unsupported format (${ext.toUpperCase() || "file"}). Please upload a PDF, DOCX, TXT, or image format (PNG/JPG).`
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setValidationError("File exceeds the 15MB limit. Please upload a smaller document.");
      return;
    }

    if (file.size === 0) {
      setValidationError("The selected file appears to be empty. Please choose a valid resume.");
      return;
    }

    onFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const handleSampleClick = (profile: SampleProfile) => {
    setValidationError(null);
    if (onSelectSampleProfile) {
      onSelectSampleProfile(profile);
    } else {
      const blob = new Blob([profile.sampleText], { type: "text/plain" });
      const file = new File([blob], profile.fileName, { type: "text/plain" });
      onFileSelect(file);
    }
  };

  return (
    <section className="relative pt-8 sm:pt-12 lg:pt-16 pb-16 sm:pb-24 lg:pb-28 bg-[#FAF8FF] border-b border-[#E7E3F5] overflow-hidden">
      
      {/* ── Luxury Ambient Lighting & Dynamic Radial Gradients ── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[480px] bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(101,0,21,0.08),transparent_75%)] pointer-events-none -z-10" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#FAF8FF]/60 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#FAF8FF]/40 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* ── Subtle Background Architectural Grid ── */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#E7E3F528_1px,transparent_1px),linear-gradient(to_bottom,#E7E3F528_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* ── EXPANSIVE TWO-COLUMN HERO COMPOSITION ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* ════ LEFT COLUMN (~45%, 5 cols): VALUE PROPOSITION & TRUST SIGNALS ════ */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-7 text-left">
            
            {/* ── HIGH-CONTRAST EXECUTIVE INTELLIGENCE CAPSULE (HIREVIX • RESUME INTELLIGENCE • 28-POINT AUDIT) ── */}
            <div className="inline-flex flex-wrap items-center gap-2 sm:gap-2.5 p-1.5 pr-3.5 rounded-full bg-[#120D2B] border border-[#1B1535] shadow-md hover:border-[#6941F5]/60 transition-all select-none">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6941F5] hover:bg-[#B42318] text-white text-[10px] font-mono font-bold tracking-wider uppercase transition-colors no-underline shadow-xs"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span>Hirevix</span>
              </Link>

              <Link
                href="/resume-ai"
                className="text-xs font-semibold text-[#FAF8FF] hover:text-[#FAF8FF] transition-colors no-underline px-1"
              >
                Resume Intelligence
              </Link>

              <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:inline-block" />

              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>28-Point Audit</span>
              </span>
            </div>

            {/* Expansive Headline in Premium Brand Font */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-black tracking-[-0.035em] text-[#171316] leading-[1.05] font-brand">
                Understand your resume.{" "}
                <span className="text-[#17143F] block mt-1.5 sm:mt-2 relative">
                  Improve your career.
                  <span className="absolute bottom-1.5 sm:bottom-2.5 left-0 right-0 h-2 bg-[#6941F5]/10 rounded-full -z-10" />
                </span>
              </h1>

              {/* Supporting Copy */}
              <p className="text-base sm:text-lg text-[#5F5F5F] leading-relaxed font-normal max-w-2xl">
                Upload your current resume and let Hirevix analyze your experience, skills, achievements, structure, and committee calibration with high-precision intelligence.
              </p>
            </div>

            {/* 3 Prominent Trust Signals with Emerald Badges */}
            <div className="space-y-3 pt-2 border-t border-[#E7E3F5]">
              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#171316]">
                <div className="w-5 h-5 rounded-full bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5 border border-[#16A34A]/25">
                  <CheckCircle2 size={13} strokeWidth={2.5} />
                </div>
                <div>
                  <span className="font-semibold text-[#171316]">Content-aware deep extraction</span>
                  <span className="text-[#6E6367] block text-xs">Evaluates concrete achievements, action verbs & impact metrics across 16 domains.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#171316]">
                <div className="w-5 h-5 rounded-full bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5 border border-[#16A34A]/25">
                  <CheckCircle2 size={13} strokeWidth={2.5} />
                </div>
                <div>
                  <span className="font-semibold text-[#171316]">Preserves 100% of original formatting</span>
                  <span className="text-[#6E6367] block text-xs">Your original document stays intact with zero forced layout modifications.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#171316]">
                <div className="w-5 h-5 rounded-full bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5 border border-[#16A34A]/25">
                  <CheckCircle2 size={13} strokeWidth={2.5} />
                </div>
                <div>
                  <span className="font-semibold text-[#171316]">Role-calibrated hiring benchmarks</span>
                  <span className="text-[#6E6367] block text-xs">Scored against top 1% accepted engineering, finance, and product talent.</span>
                </div>
              </div>
            </div>

            {/* Reassurance & Alternative Builder Route */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6E6367]">
              <span className="italic text-[#6E6367] flex items-center gap-1.5">
                <Lock size={12} className="text-[#16A34A]" />
                Encrypted Upload &bull; Private & Secure Storage
              </span>
              <Link
                href="/resume/builder"
                className="font-bold text-[#17143F] hover:text-[#B42318] hover:underline transition-colors no-underline inline-flex items-center gap-1.5 shrink-0"
              >
                <span>Don&apos;t have a resume? Build one</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* ════ RIGHT COLUMN (~55%, 7 cols): HIGH-TECH ATTRACTIVE UPLOAD WORKSPACE ════ */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* The Main Dropzone / Workspace Container */}
            <div className="relative group">
              
              {/* Outer ambient glow halo on hover */}
              <div className="absolute -inset-1.5 rounded-[32px] bg-gradient-to-r from-[#6941F5]/10 via-[#B42318]/5 to-[#5B3FD9]/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10 pointer-events-none" />

              {/* Main Container Shell */}
              <div
                className={`relative rounded-3xl bg-white border transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.04)] group-hover:shadow-[0_20px_50px_rgba(101,0,21,0.08)] overflow-hidden ${
                  pendingFile
                    ? "border-[#16A34A]/40 p-5 sm:p-7"
                    : isDragging
                    ? "border-[#6941F5] p-3 sm:p-4 scale-[1.01]"
                    : "border-[#E7E3F5] hover:border-[#6941F5]/40 p-3 sm:p-4"
                }`}
              >
                {/* Subtle Top Accent Hairline */}
                <div className="absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r from-transparent via-[#5427D9]/35 to-transparent pointer-events-none" />

                {/* Hidden Native File Input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.doc,.txt,.png,.jpg,.jpeg"
                  onChange={handleFileInputChange}
                  className="hidden"
                  id="hirevix-resume-file-input"
                />

                {/* ── STATE A: IDLE / DRAG DROPZONE (NO FILE SELECTED YET) ── */}
                {!pendingFile ? (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    aria-label="Upload resume dropzone"
                    className={`relative rounded-2xl border-2 border-dashed transition-all duration-300 p-8 sm:p-11 cursor-pointer flex flex-col items-center justify-center text-center overflow-hidden ${
                      isDragging
                        ? "border-[#6941F5] bg-[#FAF8FF]/70 shadow-inner"
                        : "border-[#E7E3F5] hover:border-[#6941F5]/50 bg-gradient-to-b from-[#FAF8FF] via-white to-[#FAF8FF]/70"
                    }`}
                    style={{ minHeight: "440px" }}
                  >
                    {/* Minimalist Corner Reticle Accents */}
                    <div className="absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-[#6941F5]/20 group-hover:border-[#6941F5]/50 rounded-tl-xs transition-colors pointer-events-none" />
                    <div className="absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-[#6941F5]/20 group-hover:border-[#6941F5]/50 rounded-tr-xs transition-colors pointer-events-none" />
                    <div className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-[#6941F5]/20 group-hover:border-[#6941F5]/50 rounded-bl-xs transition-colors pointer-events-none" />
                    <div className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-[#6941F5]/20 group-hover:border-[#6941F5]/50 rounded-br-xs transition-colors pointer-events-none" />

                    {/* 3D Multi-Layered Document Artwork */}
                    <div className="relative mb-5 flex items-center justify-center select-none pt-2">
                      {/* Back tilted document sheet */}
                      <div className="absolute w-20 h-28 rounded-xl bg-[#FAF8FF] border border-[#6941F5]/20 shadow-xs -rotate-6 -translate-x-3 translate-y-1 transition-transform duration-300 group-hover:-rotate-8 group-hover:-translate-x-4">
                        <div className="p-2 space-y-1.5 opacity-40">
                          <div className="w-8 h-1 bg-[#6941F5]/60 rounded-full" />
                          <div className="w-12 h-0.5 bg-[#6941F5]/40 rounded-full" />
                          <div className="w-10 h-0.5 bg-[#6941F5]/40 rounded-full" />
                        </div>
                      </div>

                      {/* Secondary tilted document sheet */}
                      <div className="absolute w-20 h-28 rounded-xl bg-white border border-[#E7E3F5] shadow-xs rotate-6 translate-x-3 translate-y-1 transition-transform duration-300 group-hover:rotate-8 group-hover:translate-x-4">
                        <div className="p-2 space-y-1.5 opacity-40">
                          <div className="w-10 h-1 bg-[#171316]/50 rounded-full" />
                          <div className="w-14 h-0.5 bg-[#6E6367]/40 rounded-full" />
                          <div className="w-8 h-0.5 bg-[#6E6367]/40 rounded-full" />
                        </div>
                      </div>

                      {/* Primary central document card */}
                      <div className="relative w-24 h-32 rounded-xl bg-white border border-[#E7E3F5] group-hover:border-[#6941F5]/40 shadow-md flex flex-col p-2.5 justify-between transition-all duration-300 group-hover:shadow-lg group-hover:scale-105 z-10 overflow-hidden">
                        {/* Folded top corner */}
                        <div className="absolute top-0 right-0 w-5 h-5 bg-[#FAF8FF] border-b border-l border-[#6941F5]/20 rounded-bl-lg" />
                        
                        {/* Faux text lines */}
                        <div className="space-y-1.5 pt-0.5">
                          <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-3.5 rounded-full bg-[#6941F5]/15 flex items-center justify-center">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5]" />
                            </div>
                            <div className="w-10 h-1.5 rounded-full bg-[#171316]/75" />
                          </div>
                          <div className="w-full h-1 bg-[#E7E3F5] rounded-full" />
                          <div className="w-4/5 h-1 bg-[#E7E3F5] rounded-full" />
                          <div className="w-full h-1 bg-[#E7E3F5]/70 rounded-full" />
                          <div className="w-3/4 h-1 bg-[#E7E3F5]/70 rounded-full" />
                        </div>

                        {/* Mini skill tag bars */}
                        <div className="flex gap-1 pt-1 border-t border-[#E7E3F5]/50">
                          <span className="w-4 h-1 rounded-sm bg-[#6941F5]/30" />
                          <span className="w-5 h-1 rounded-sm bg-[#16A34A]/35" />
                          <span className="w-3 h-1 rounded-sm bg-[#6941F5]/30" />
                        </div>
                      </div>

                      {/* Floating Upload Badge */}
                      <motion.div
                        className="absolute -bottom-2 -right-2 z-20"
                        animate={{ y: [-3, 3, -3] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-[#B42318] via-[#5427D9] to-[#120D2B] text-white flex items-center justify-center shadow-lg shadow-[#6941F5]/10/35 border-2 border-white group-hover:scale-110 transition-transform">
                          <Upload size={18} strokeWidth={2.4} />
                        </div>
                      </motion.div>
                    </div>

                    {/* Dropzone Headline & Prompt */}
                    <div className="space-y-1.5 max-w-md">
                      <h3 className="text-xl sm:text-2xl font-bold text-[#171316] group-hover:text-[#6941F5] transition-colors tracking-tight">
                        {isDragging ? "Drop your resume here" : "Upload your current resume"}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6E6367] leading-relaxed">
                        {isDragging
                          ? "Release document to initiate 28-point intelligence inspection"
                          : "Drag & drop your document here, or click to browse from your device"}
                      </p>
                    </div>

                    {/* Dominant Burgundy CTA Button (Uiverse Style) */}
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          fileInputRef.current?.click();
                        }}
                        className="btn-crafted inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white font-semibold text-xs shadow-xs cursor-pointer"
                      >
                        <Upload size={16} strokeWidth={2.2} />
                        <span>Upload Your Resume</span>
                      </button>
                    </div>

                    {/* Supported Format Badges */}
                    <div className="flex flex-wrap items-center justify-center gap-1.5 pt-3">
                      {["PDF", "DOCX", "TXT", "JPG", "PNG"].map((fmt) => (
                        <span
                          key={fmt}
                          className="px-2.5 py-1 rounded-md bg-white border border-[#E7E3F5] text-[10px] font-mono font-bold text-[#6E6367] shadow-2xs hover:border-[#6941F5]/30 hover:text-[#6941F5] transition-colors"
                        >
                          {fmt}
                        </span>
                      ))}
                      <span className="text-[11px] text-[#6E6367] ml-1 font-mono font-medium">
                        &bull; Max 15MB
                      </span>
                    </div>

                    {/* Micro Trust Tag */}
                    <div className="flex items-center gap-2 text-xs text-[#6E6367] pt-2">
                      <ShieldCheck size={14} className="text-[#16A34A]" />
                      <span>Original document layout & structure preserved</span>
                    </div>
                  </div>
                ) : (
                  /* ── STATE B: FILE SELECTED PREVIEW CARD ── */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-5 text-left relative z-10"
                  >
                    {/* File Metadata Header */}
                    <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E7E3F5]">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-14 h-14 rounded-2xl bg-[#FAF8FF] text-[#17143F] border border-[#6941F5]/20 flex items-center justify-center shrink-0 shadow-sm relative overflow-hidden">
                          <FileCheck size={28} />
                          <span className="absolute bottom-0 inset-x-0 bg-[#6941F5] text-[9px] font-mono font-black text-white text-center py-0.5 uppercase tracking-wider">
                            {pendingFile.name.split(".").pop() || "DOC"}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="text-base font-bold text-[#171316] truncate max-w-xs sm:max-w-md">
                            {pendingFile.name}
                          </div>
                          <div className="text-xs text-[#16A34A] font-semibold flex items-center gap-2 mt-1">
                            <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
                            <span>
                              {(pendingFile.size / (1024 * 1024)).toFixed(2)} MB &bull; Document Verified & Locked
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Actions: Replace / Remove */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            fileInputRef.current?.click();
                          }}
                          className="px-3.5 py-1.5 rounded-lg border border-[#E7E3F5] bg-white hover:bg-[#FAF8FF] hover:text-[#6941F5] text-xs font-semibold text-[#171316] transition-colors cursor-pointer"
                        >
                          Replace
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (fileInputRef.current) fileInputRef.current.value = "";
                            onFileSelect(null as any);
                          }}
                          className="p-1.5 rounded-lg text-[#6E6367] hover:text-[#B42318] hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Remove file"
                          aria-label="Remove selected resume"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    </div>

                    {/* Pre-Flight Diagnostics Checkmarks */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                      <div className="flex items-center gap-2 text-[#16A34A] bg-[#16A34A]/10 px-3 py-2 rounded-xl border border-[#16A34A]/20 font-semibold">
                        <CheckCircle2 size={14} className="shrink-0" />
                        <span className="truncate">MIME Validated</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#16A34A] bg-[#16A34A]/10 px-3 py-2 rounded-xl border border-[#16A34A]/20 font-semibold">
                        <CheckCircle2 size={14} className="shrink-0" />
                        <span className="truncate">Vector OCR Ready</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#17143F] bg-[#FAF8FF] px-3 py-2 rounded-xl border border-[#6941F5]/20 font-bold">
                        <Zap size={14} className="shrink-0" />
                        <span className="truncate">28-Point Audit Ready</span>
                      </div>
                    </div>

                    {/* Primary Analyze CTA Button (Uiverse Style) */}
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartAnalysis();
                        }}
                        className="w-full btn-crafted inline-flex items-center justify-center gap-2 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white font-semibold !py-4.5 !text-sm shadow-xs cursor-pointer"
                      >
                        <Sparkles size={18} className="text-[#FAF8FF] animate-pulse" />
                        <span>Run Deep Intelligence Audit &rarr;</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Validation Error Message Box */}
            {validationError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-[#B42318] flex items-center gap-2.5 animate-in fade-in duration-150">
                <AlertCircle size={16} className="shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* ── OPTIONAL JOB MATCH ACCORDION WITH ANIMATION ── */}
            <div className="rounded-2xl border border-[#E7E3F5] bg-white overflow-hidden transition-all shadow-xs">
              <button
                type="button"
                onClick={() => setShowJobMatchDrawer(!showJobMatchDrawer)}
                className="w-full p-3.5 flex items-center justify-between text-xs font-semibold text-[#171316] hover:bg-[#FAF8FF]/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Target size={15} className="text-[#17143F]" />
                  <span>Analyzing for a specific job target? (Optional)</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#6E6367]">
                  <span>{showJobMatchDrawer ? "Close" : "Add Target JD"}</span>
                  {showJobMatchDrawer ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>
              </button>

              <AnimatePresence>
                {showJobMatchDrawer && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 border-t border-[#E7E3F5] space-y-3.5 bg-[#FAF8FF]">
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6E6367] block mb-1">
                          Target Role / Company
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Senior Machine Learning Engineer at Stripe"
                          value={targetJobTitle}
                          onChange={(e) => setTargetJobTitle(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E3F5] bg-white text-xs text-[#171316] focus:outline-none focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6E6367] block mb-1">
                          Job Description Requirements
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Paste job description requirements to compare keywords, qualifications, and domain alignment..."
                          value={targetJdText}
                          onChange={(e) => handleJdChange(e.target.value)}
                          className="w-full p-3 rounded-lg border border-[#E7E3F5] bg-white text-xs text-[#171316] focus:outline-none focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 resize-none transition-all font-mono leading-relaxed"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ── OPTIONAL CAREER CONTEXT ACCORDION WITH ANIMATION ── */}
            <div className="rounded-2xl border border-[#E7E3F5] bg-white overflow-hidden transition-all shadow-xs">
              <button
                type="button"
                onClick={() => setShowCareerContextDrawer(!showCareerContextDrawer)}
                className="w-full p-3.5 flex items-center justify-between text-xs font-semibold text-[#171316] hover:bg-[#FAF8FF]/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Briefcase size={15} className="text-[#17143F]" />
                  <span>Calibrate experience & industry level (Optional)</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#6E6367]">
                  <span>{showCareerContextDrawer ? "Close" : "Configure Level"}</span>
                  {showCareerContextDrawer ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>
              </button>

              <AnimatePresence>
                {showCareerContextDrawer && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 border-t border-[#E7E3F5] grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-[#FAF8FF]">
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6E6367] block mb-1">
                          Target Industry
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Technology, Finance, Healthcare"
                          value={targetIndustry}
                          onChange={(e) => setTargetIndustry(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E3F5] bg-white text-xs text-[#171316] focus:outline-none focus:border-[#6941F5] transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6E6367] block mb-1">
                          Experience Level
                        </label>
                        <select
                          value={experienceLevel}
                          onChange={(e) => setExperienceLevel(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E3F5] bg-white text-xs text-[#171316] focus:outline-none focus:border-[#6941F5] transition-all"
                        >
                          <option value="Entry Level (0-2 years)">Entry Level (0-2 years)</option>
                          <option value="Mid-Level (3-5 years)">Mid-Level (3-5 years)</option>
                          <option value="Senior Level (5-8 years)">Senior Level (5-8 years)</option>
                          <option value="Staff / Lead (8-12 years)">Staff / Lead (8-12 years)</option>
                          <option value="Executive / Director (12+ years)">Executive / Director (12+ years)</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Sample Profiles Trigger */}
            <div className="flex flex-wrap items-center justify-between text-xs text-[#6E6367] px-1 pt-1 gap-2">
              <span>Or test with a calibrated sample profile:</span>
              <div className="flex items-center gap-2">
                {SAMPLE_PROFILES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSampleClick(p)}
                    className="font-semibold text-[#17143F] hover:text-[#B42318] hover:underline cursor-pointer transition-colors px-2 py-0.5 rounded bg-[#FAF8FF]/60 hover:bg-[#FAF8FF]"
                  >
                    {p.name.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

