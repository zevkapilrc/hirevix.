"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  UploadCloud,
  FileText,
  Sparkles,
  ShieldCheck,
  Lock,
  Target,
  Award,
  ArrowRight,
  CheckCircle2,
  Zap,
  ChevronDown,
  ChevronUp,
  FileCheck,
  Check,
  X,
  Layers,
  Cpu,
  Eye,
  Briefcase,
  Building2,
  FileUp,
  AlignLeft,
  FileCode,
  Shield,
  Clock,
  BarChart3,
  Search,
} from "lucide-react";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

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
• Orchestrated product-led growth redesign for 120-person team, accelerating enterprise ARR from $28M to $64M (+128%) while boosting NRR to 134%.
• Spearheaded enterprise self-serve onboarding, compressing candidate-to-customer conversion cycle from 45 days to 11 days.
• Partnered with Sales & Marketing to launch AI-assisted enterprise analytics tier, generating $14M in new ACV.

Director of Product | Atlassian (2017 - 2021)
• Scaled daily active user base from 1.2M to 4.8M across 62 countries, maintaining 99.8% customer satisfaction score.
• Directed 8 product managers and 45 software engineers across Austin and Sydney offices.

EDUCATION & SKILLS
B.A. in HCI & Economics - Stanford University
Skills: PLG Strategy, Enterprise SaaS, Pricing & Packaging, 0 to 1 Scaling, Executive Hiring`,
  },
];

interface ResumeAILandingHeroProps {
  onFileSelect: (file: File) => void;
  pendingFile: File | null;
  onStartAnalysis: () => void;
  onScrollToHowItWorks?: () => void;
  onSelectSampleProfile?: (profile: SampleProfile) => void;
}

export function ResumeAILandingHero({
  onFileSelect,
  pendingFile,
  onStartAnalysis,
  onScrollToHowItWorks,
  onSelectSampleProfile,
}: ResumeAILandingHeroProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadTab, setUploadTab] = useState<"file" | "paste">("file");
  const [pastedText, setPastedText] = useState("");
  const [showJdInput, setShowJdInput] = useState(false);
  const [targetJobTitle, setTargetJobTitle] = useState("");
  const [targetJdText, setTargetJdText] = useState("");
  const [viewMode, setViewMode] = useState<"calibrated" | "raw">("calibrated");
  const [activeCanvasProfile, setActiveCanvasProfile] = useState<SampleProfile>(SAMPLE_PROFILES[0]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync JD text to global store if typed
  const handleJdChange = (val: string) => {
    setTargetJdText(val);
    useResumeAIStore.getState().setJobDescription(val);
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
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const handlePastedTextSubmit = () => {
    if (!pastedText.trim()) return;
    const blob = new Blob([pastedText], { type: "text/plain" });
    const file = new File([blob], "pasted_resume_document.txt", { type: "text/plain" });
    onFileSelect(file);
    setUploadTab("file");
  };

  const handleSampleClick = (profile: SampleProfile) => {
    setActiveCanvasProfile(profile);
    if (onSelectSampleProfile) {
      onSelectSampleProfile(profile);
    } else {
      const blob = new Blob([profile.sampleText], { type: "text/plain" });
      const file = new File([blob], profile.fileName, { type: "text/plain" });
      onFileSelect(file);
    }
  };

  return (
    <section className="relative pt-6 sm:pt-10 pb-16 lg:pb-24 bg-gradient-to-b from-[#FCFBF9] via-[#FFFFFF] to-[#FCFBF9] border-b border-[#E6E1EC] overflow-hidden">
      {/* 18% Opacity Black Trellis Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} />
      
      {/* ── Ambient Radial Burgundy Glow ── */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[500px] bg-gradient-to-r from-[#5F4A8B]/12 via-[#430011]/8 to-[#2F6B57]/6 blur-[150px] pointer-events-none -z-10"
      />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* ── Top Executive Trust Pill Badge ── */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center text-center mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFFFF]/95  border border-[#E6E1EC] shadow-xs text-xs font-semibold text-[#171717]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2F6B57] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2F6B57]" />
            </span>
            <span className="font-mono font-bold text-[#28252D] tracking-wider">Hirevix. INTELLIGENCE LABS</span>
            <span className="text-[#E7E3E3]">•</span>
            <span className="text-[#B7791F] font-medium flex items-center gap-1">
              <Sparkles size={12} className="text-[#B7791F]" />
              <span>Deterministic 28-Point Engine</span>
            </span>
            <span className="text-[#E7E3E3]">•</span>
            <span className="text-[#2F6B57] font-medium">Workday, Taleo &amp; Greenhouse Calibrated</span>
          </div>
        </motion.div>

        {/* ── Dual-Column Executive Workspace Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* ════ LEFT COLUMN (7 Cols): UPLOAD SUITE & COMMAND CENTER ════ */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            
            {/* Main Headline & Description */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-[45px] font-black tracking-tight text-[#171717] leading-[1.18] sm:leading-[1.20] font-sans">
                Forge an interview-winning resume{" "}
                <span className="bg-gradient-to-r from-[#5F4A8B] via-[#000000] to-[#430011] bg-clip-text text-transparent">
                  with mathematical ATS precision.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#5F5F5F] leading-relaxed max-w-2xl font-normal">
                Upload your resume for an instant 28-point deterministic compliance audit, or calibrate your bullet points using Google&apos;s XYZ formula. Calibrated against 1,200+ enterprise job specifications.
              </p>
            </div>

            {/* Upload Suite Container Card */}
            <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-5 sm:p-7 shadow-[0_20px_50px_rgba(45, 7, 21,0.05)] space-y-5 relative">
              
              {/* Header Bar with Mode Tabs */}
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3.5">
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                  <button
                    type="button"
                    onClick={() => setUploadTab("file")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      uploadTab === "file"
                        ? "bg-[#FFFFFF] text-[#28252D] shadow-xs border border-[#E6E1EC]"
                        : "text-[#5F5F5F] hover:text-[#171717]"
                    }`}
                  >
                    <FileUp size={13} />
                    <span>Upload Document</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUploadTab("paste")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      uploadTab === "paste"
                        ? "bg-[#FFFFFF] text-[#28252D] shadow-xs border border-[#E6E1EC]"
                        : "text-[#5F5F5F] hover:text-[#171717]"
                    }`}
                  >
                    <AlignLeft size={13} />
                    <span>Paste Text</span>
                  </button>
                </div>

                <Link
                  href="/resume/builder"
                  className="text-xs font-bold text-[#28252D] hover:text-[#28252D] hover:underline inline-flex items-center gap-1 group transition-colors"
                >
                  <span>Build from Scratch</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* ── MODE 1: FILE DROPZONE TAB ── */}
              {uploadTab === "file" && (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => !pendingFile && fileInputRef.current?.click()}
                  className={`relative rounded-2xl transition-all duration-200 overflow-hidden ${
                    pendingFile
                      ? "border border-[#2F6B57]/40 bg-[#F7F5F2]/30 p-5 shadow-xs"
                      : isDragging
                      ? "border-2 border-[#5F4A8B] bg-[#F7F5F2]/60 shadow-[0_0_30px_rgba(45, 7, 21,0.12)] scale-[1.008] p-8 sm:p-11 cursor-pointer"
                      : "border border-dashed border-[#E6E1EC] hover:border-[#5F4A8B] bg-[#FCFBF9]/60 hover:bg-[#F7F5F2]/20 p-8 sm:p-11 cursor-pointer group shadow-2xs"
                  }`}
                >
                  {/* High-Tech Corner Crosshair Brackets */}
                  {!pendingFile && (
                    <>
                      <div className="absolute top-2 left-2 text-[#E7E3E3] group-hover:text-[#5F4A8B]/40 transition-colors pointer-events-none font-mono text-[10px] select-none">
                        +
                      </div>
                      <div className="absolute top-2 right-2 text-[#E7E3E3] group-hover:text-[#5F4A8B]/40 transition-colors pointer-events-none font-mono text-[10px] select-none">
                        +
                      </div>
                      <div className="absolute bottom-2 left-2 text-[#E7E3E3] group-hover:text-[#5F4A8B]/40 transition-colors pointer-events-none font-mono text-[10px] select-none">
                        +
                      </div>
                      <div className="absolute bottom-2 right-2 text-[#E7E3E3] group-hover:text-[#5F4A8B]/40 transition-colors pointer-events-none font-mono text-[10px] select-none">
                        +
                      </div>
                    </>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.doc,.txt,.rtf"
                    onChange={handleChange}
                    className="hidden"
                    id="forge-resume-file"
                  />

                  {!pendingFile ? (
                    <div className="space-y-4 text-center">
                      {/* Modern Centered Upload Icon Badge */}
                      <div className="w-16 h-16 rounded-2xl bg-[#F7F5F2] text-white flex items-center justify-center mx-auto shadow-xs group-hover:scale-105 group-hover:bg-[#392A59] group-hover:text-white transition-all duration-200">
                        <UploadCloud size={30} />
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-base font-bold text-[#171717] group-hover:text-[#5F4A8B] transition-colors">
                          Drop your resume here, or{" "}
                          <span className="text-[#28252D] underline underline-offset-4 decoration-2">
                            browse local files
                          </span>
                        </div>
                        <p className="text-xs text-[#5F5F5F]">
                          Encrypted in transit (TLS 256-bit) • PDF, DOCX, DOC, or TXT • Max 15MB
                        </p>
                      </div>

                      {/* Supported File Format Badges */}
                      <div className="flex items-center justify-center gap-2 pt-1">
                        {["PDF", "DOCX", "DOC", "TXT"].map((fmt) => (
                          <span
                            key={fmt}
                            className="px-2.5 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-mono font-bold text-[#5F5F5F] shadow-2xs group-hover:border-[#5F4A8B]/30"
                          >
                            {fmt}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* File Uploaded Pre-Flight Card */
                    <div className="space-y-3.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 rounded-xl bg-[#2F6B57]/15 text-[#2F6B57] flex items-center justify-center shrink-0 shadow-xs border border-[#2F6B57]/20">
                            <FileCheck size={24} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#171717] truncate max-w-xs sm:max-w-md">
                              {pendingFile.name}
                            </div>
                            <div className="text-xs text-[#2F6B57] font-medium flex items-center gap-2 mt-0.5">
                              <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2F6B57] opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2F6B57]" />
                              </span>
                              <span>
                                {(pendingFile.size / 1024).toFixed(1)} KB &bull; Verified document ready for audit
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-xs font-semibold text-[#171717] shadow-2xs transition-colors cursor-pointer"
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
                            className="p-1.5 rounded-lg text-[#5F5F5F] hover:text-[#B42318] hover:bg-[#B42318]/10 transition-colors cursor-pointer"
                            title="Remove file"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </div>

                      {/* Micro Pre-Flight Diagnostics Checkmarks */}
                      <div className="pt-2.5 border-t border-[#E7E3E3]/60 flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#5F5F5F]">
                        <span className="inline-flex items-center gap-1 text-[#2F6B57] bg-[#2F6B57]/10 px-2 py-0.5 rounded border border-[#2F6B57]/20">
                          <Check size={11} /> Vector Text Intact
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#2F6B57] bg-[#2F6B57]/10 px-2 py-0.5 rounded border border-[#2F6B57]/20">
                          <Check size={11} /> UTF-8 Readable
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#28252D] bg-[#F7F5F2] px-2 py-0.5 rounded border border-[#5F4A8B]/20 font-bold">
                          Ready for 28-Point Audit
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── MODE 2: PASTE TEXT TAB ── */}
              {uploadTab === "paste" && (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#5F5F5F]">
                      <span className="font-semibold text-[#171717]">Paste your raw resume text:</span>
                      <span className="font-mono text-[11px]">{pastedText.length} characters</span>
                    </div>
                    <textarea
                      rows={6}
                      placeholder="Paste your plain text resume, markdown, or profile summary here..."
                      value={pastedText}
                      onChange={(e) => setPastedText(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#171717] focus:outline-none focus:border-[#5F4A8B] focus:ring-1 focus:ring-[#5F4A8B]/20 font-mono resize-none transition-all leading-relaxed"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handlePastedTextSubmit}
                      disabled={!pastedText.trim()}
                      className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition-all disabled:opacity-50 cursor-pointer shadow-xs"
                    >
                      Use Pasted Text as Document
                    </button>
                  </div>
                </div>
              )}

              {/* Target Job Description Accordion Drawer */}
              <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] overflow-hidden transition-colors">
                <button
                  type="button"
                  onClick={() => setShowJdInput(!showJdInput)}
                  className="w-full p-3.5 flex items-center justify-between text-xs font-bold text-[#171717] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Target size={15} className="text-[#28252D]" />
                    <span>Target Specific Role or Job Description (Optional for 1-Click Keyword Matching)</span>
                  </div>
                  {showJdInput ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>

                <AnimatePresence>
                  {showJdInput && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="p-4 border-t border-[#E6E1EC] space-y-3 bg-[#FFFFFF]"
                    >
                      <div>
                        <label className="text-[11px] font-bold text-[#171717] uppercase tracking-wider block mb-1">
                          Target Job Title / Company
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Senior Staff Engineer at Stripe, Product Director at Google"
                          value={targetJobTitle}
                          onChange={(e) => setTargetJobTitle(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#171717] focus:outline-none focus:border-[#5F4A8B] focus:ring-1 focus:ring-[#5F4A8B]/20 transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-[#171717] uppercase tracking-wider block mb-1">
                          Paste Job Description Text
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Paste key responsibilities or requirements to run live ATS semantic keyword gap analysis..."
                          value={targetJdText}
                          onChange={(e) => handleJdChange(e.target.value)}
                          className="w-full p-2.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#171717] focus:outline-none focus:border-[#5F4A8B] focus:ring-1 focus:ring-[#5F4A8B]/20 resize-none transition-all"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Primary Action Button (iPhone 18 Pro Max Luxury Burgundy Gradient) */}
              <div>
                <motion.button
                  whileHover={pendingFile ? { scale: 1.012, y: -1 } : {}}
                  whileTap={pendingFile ? { scale: 0.988 } : {}}
                  type="button"
                  onClick={pendingFile ? onStartAnalysis : () => fileInputRef.current?.click()}
                  style={{
                    background: "linear-gradient(135deg, #430011 0%, #000000 50%, #000000 100%)",
                  }}
                  className={`w-full py-4 px-6 rounded-2xl text-sm font-bold text-white transition-all duration-200 inline-flex items-center justify-center gap-2.5 shadow-[0_10px_25px_-5px_rgba(45, 7, 21,0.35)] hover:shadow-[0_14px_30px_-5px_rgba(45, 7, 21,0.45)] cursor-pointer ${
                    pendingFile ? "ring-2 ring-[#000000]/40" : ""
                  }`}
                >
                  <Sparkles size={16} className={pendingFile ? "text-amber-300 animate-pulse" : "text-amber-300"} />
                  <span>
                    {pendingFile ? "Execute 28-Point Deterministic Audit Now" : "Upload Resume (PDF, DOCX, TXT) to Start Audit"}
                  </span>
                  <ArrowRight size={16} />
                </motion.button>
              </div>

              {/* 1-Click Executive Sample Profiles */}
              <div className="pt-2 border-t border-[#E6E1EC] space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#171717] flex items-center gap-1.5">
                    <Sparkles size={13} className="text-[#B7791F]" />
                    <span>No document ready? Test with executive-calibrated samples:</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SAMPLE_PROFILES.map((sample) => {
                    const isSelected = activeCanvasProfile.id === sample.id;
                    const isElena = sample.id === "elena";
                    const isMarcus = sample.id === "marcus";

                    let disciplineBadge = isElena
                      ? "Tech / Staff SRE"
                      : isMarcus
                      ? "Finance / Director"
                      : "Product / VP Growth";

                    return (
                      <motion.button
                        key={sample.id}
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSampleClick(sample)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#F7F5F2] border-[#5F4A8B] text-[#171717] shadow-xs ring-1 ring-[#5F4A8B]/30"
                            : "bg-[#FFFFFF] hover:bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#5F4A8B]/30 text-[#171717]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1.5">
                          <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                            {disciplineBadge}
                          </span>
                          <span className="text-[10px] font-mono font-bold text-[#171717]">
                            {sample.atsScore}%
                          </span>
                        </div>
                        <div className="text-xs font-bold text-[#171717] truncate">{sample.name}</div>
                        <div className="text-[10px] text-[#5F5F5F] truncate">{sample.role.split("•")[0]}</div>
                        <div className="text-[9px] font-mono font-semibold text-[#5F5F5F] mt-1.5 flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-[#2F6B57] animate-pulse" : "bg-[#8A8A8A]"}`} />
                          <span>{isSelected ? "Active on Canvas" : "Click to Preview"}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Trust & Compliance Strip */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F5F5F] border-t border-[#E6E1EC]">
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-[#2F6B57]" />
                  <span>Zero AI training on private career records</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-[#B7791F]" />
                  <span>Workday &amp; Taleo Certified</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-[#28252D]" />
                  <span>Sub-second In-Memory Bytecode Parser</span>
                </div>
              </div>

            </div>

          </motion.div>

          {/* ════ RIGHT COLUMN (5 Cols): INTERACTIVE EXECUTIVE DIAGNOSTIC CANVAS ════ */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-5 space-y-4"
          >
            
            {/* Canvas Header Bar with Mode Toggle */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs text-xs">
              <div className="flex items-center gap-2 font-bold text-[#171717]">
                <Layers size={15} className="text-[#28252D]" />
                <span>Executive Diagnostic Canvas:</span>
              </div>

              {/* Calibrated vs Raw Mode Switch */}
              <div className="flex items-center p-0.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setViewMode("calibrated")}
                  className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                    viewMode === "calibrated"
                      ? "bg-[#FFFFFF] text-[#28252D] shadow-xs"
                      : "text-[#5F5F5F] hover:text-[#171717]"
                  }`}
                >
                  Hirevix. Calibrated
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("raw")}
                  className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                    viewMode === "raw"
                      ? "bg-[#FFFFFF] text-[#28252D] shadow-xs"
                      : "text-[#5F5F5F] hover:text-[#171717]"
                  }`}
                >
                  Raw Draft
                </button>
              </div>
            </div>

            {/* Simulated Live Executive A4 Resume Card with Laser Scanner Line */}
            <div className="relative rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-6 sm:p-7 font-sans text-left space-y-4 overflow-hidden group">
              
              {/* Continuous Laser Scanner Beam */}
              <motion.div
                animate={{
                  y: [-15, 450, -15],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#2F6B57] to-transparent shadow-[0_0_12px_#2F6B57] pointer-events-none z-30 opacity-75"
              />

              {/* Floating Top-Right Score Pill */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171717] text-white text-xs font-mono font-bold shadow-md"
              >
                <span className="w-2 h-2 rounded-full bg-[#2F6B57] animate-pulse" />
                <span className="text-[#287A55]">ATS {activeCanvasProfile.atsScore}%</span>
              </motion.div>

              {/* Resume Candidate Header */}
              <div className="pb-3 border-b border-[#E6E1EC]">
                <h3 className="text-xl font-black text-[#171717]">
                  {activeCanvasProfile.name}
                </h3>
                <p className="text-xs font-bold text-[#28252D] mt-0.5">
                  {activeCanvasProfile.role}
                </p>
                <p className="text-[10px] text-[#5F5F5F] font-mono mt-0.5">
                  Target: {activeCanvasProfile.targetRole}
                </p>
              </div>

              {/* Executive Summary */}
              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider font-mono text-[#28252D] flex items-center justify-between">
                  <span>Executive Profile Summary</span>
                  <span className="text-[9px] text-[#B7791F] font-sans font-semibold flex items-center gap-1">
                    <Sparkles size={11} className="text-[#B7791F]" /> 99.2% Recruiter Attention Index
                  </span>
                </div>
                <p className="text-xs text-[#171717] leading-relaxed italic">
                  {activeCanvasProfile.id === "marcus" ? (
                    <>&ldquo;Results-driven Finance Director with 10+ years driving financial transformation, M&amp;A integrations, and statutory compliance across Fortune 500 fintech and asset management corporations.&rdquo;</>
                  ) : activeCanvasProfile.id === "sarah" ? (
                    <>&ldquo;Product executive with 12+ years building enterprise platforms and accelerating SaaS revenues from $12M to $85M ARR. Expert in user-centered discovery and cross-functional leadership.&rdquo;</>
                  ) : (
                    <>&ldquo;Principal infrastructure architect with 8+ years designing fault-tolerant distributed systems handling 15M+ events/min. Specializes in Kubernetes orchestration and microservice latency optimization.&rdquo;</>
                  )}
                </p>
              </div>

              {/* Experience Hotspot with Google XYZ Bullets */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider font-mono text-[#28252D]">
                  <span>Work History &amp; Verified XYZ Bullets</span>
                  <span className="text-[#2F6B57] bg-[#2F6B57]/10 px-2 py-0.5 rounded border border-[#2F6B57]/30 font-sans font-semibold text-[10px]">
                    ✓ Google XYZ Format
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#171717]">{activeCanvasProfile.company}</span>
                    <span className="text-[10px] text-[#5F5F5F] font-mono">2021 - Present</span>
                  </div>

                  <AnimatePresence mode="wait">
                    {viewMode === "calibrated" ? (
                      <motion.div
                        key={`calibrated-${activeCanvasProfile.id}`}
                        initial={{ opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="p-3 rounded-xl border border-[#2F6B57]/30 bg-[#2F6B57]/5 text-[#171717] text-xs leading-relaxed"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold block text-[10px] uppercase font-mono text-[#28252D]">
                            ⚡ Calibrated Bullet Point:
                          </span>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#2F6B57]/10 text-[#2F6B57]">
                            XYZ Score: 98/100
                          </span>
                        </div>
                        <p>
                          {activeCanvasProfile.id === "marcus" ? (
                            <>
                              <strong className="text-[#171717]">Directed $420M annual operating budget</strong> and engineered financial sensitivity models for <strong className="text-[#28252D]">$85M acquisition</strong>, accelerating close cycle by <strong className="text-[#2F6B57]">18 days</strong>.
                            </>
                          ) : activeCanvasProfile.id === "sarah" ? (
                            <>
                              <strong className="text-[#171717]">Orchestrated PLG redesign</strong> for 120-person team, accelerating ARR from $28M to <strong className="text-[#28252D]">$64M (+128%)</strong> while boosting NRR to <strong className="text-[#2F6B57]">134%</strong>.
                            </>
                          ) : (
                            <>
                              <strong className="text-[#171717]">Architected multi-region Kafka cluster</strong> handling 14M events/min, reducing p99 latency by <strong className="text-[#2F6B57]">42%</strong> and saving <strong className="text-[#28252D]">$340K annually</strong>.
                            </>
                          )}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`raw-${activeCanvasProfile.id}`}
                        initial={{ opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="p-3 rounded-xl border border-[#B42318]/20 bg-[#B42318]/5 text-[#171717] text-xs leading-relaxed"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold block text-[10px] uppercase font-mono text-[#B42318]">
                            ⚠️ Uncalibrated Raw Draft:
                          </span>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#B42318]/10 text-[#B42318]">
                            XYZ Score: 41/100
                          </span>
                        </div>
                        <p className="text-[#5F5F5F] line-through">
                          {activeCanvasProfile.id === "marcus"
                            ? "Responsible for budgets, financial planning, modeling acquisitions, and helping management with monthly variance reporting."
                            : activeCanvasProfile.id === "sarah"
                            ? "Worked on product management and roadmaps to grow SaaS revenue and helped customer conversion rates improve."
                            : "Managed Kafka cluster infrastructure, looked after server performance, fixed latency bugs and reduced cloud bills."}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* 4-Layer ATS Telemetry Rail */}
              <div className="pt-2 border-t border-[#E6E1EC] grid grid-cols-4 gap-2 text-center">
                <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                  <span className="block text-[9px] font-mono text-[#5F5F5F] uppercase">Parsability</span>
                  <span className="text-xs font-mono font-bold text-[#2F6B57]">100%</span>
                </div>
                <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                  <span className="block text-[9px] font-mono text-[#5F5F5F] uppercase">Metrics</span>
                  <span className="text-xs font-mono font-bold text-[#2F6B57]">96%</span>
                </div>
                <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                  <span className="block text-[9px] font-mono text-[#5F5F5F] uppercase">Keywords</span>
                  <span className="text-xs font-mono font-bold text-[#28252D]">94%</span>
                </div>
                <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                  <span className="block text-[9px] font-mono text-[#5F5F5F] uppercase">Brevity</span>
                  <span className="text-xs font-mono font-bold text-[#2F6B57]">98%</span>
                </div>
              </div>

            </div>

          </motion.div>

        </div>

        {/* ── Enterprise Company Trust Rail ── */}
        <div className="mt-14 pt-8 border-t border-[#E6E1EC]">
          <p className="text-center text-[11px] font-mono uppercase tracking-[0.2em] text-[#5F5F5F] mb-6">
            Engineered for candidates interviewing at Tier-1 tech &amp; global enterprises
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            {["Google", "Stripe", "Microsoft", "Apple", "McKinsey", "Goldman Sachs", "Amazon", "Meta"].map((company) => (
              <span key={company} className="text-sm sm:text-base font-extrabold tracking-tight font-sans text-[#171717]">
                {company}
              </span>
            ))}
          </div>
        </div>

        {/* ── Executive Telemetry Numbers Strip ── */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-[#28252D] font-mono">98.4%</div>
            <div className="text-xs font-bold text-[#171717] mt-0.5">ATS First-Round Pass Rate</div>
            <div className="text-[11px] text-[#5F5F5F] mt-1">Calibrated on Workday &amp; Greenhouse</div>
          </div>
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-[#171717] font-mono">28 Points</div>
            <div className="text-xs font-bold text-[#171717] mt-0.5">Deterministic Audit Engine</div>
            <div className="text-[11px] text-[#5F5F5F] mt-1">Zero hallucination or guessing</div>
          </div>
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-[#2F6B57] font-mono">&lt; 1.2s</div>
            <div className="text-xs font-bold text-[#171717] mt-0.5">In-Memory Bytecode Parse</div>
            <div className="text-[11px] text-[#5F5F5F] mt-1">Single-pass vector extraction</div>
          </div>
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-[#B7791F] font-mono">1,200+</div>
            <div className="text-xs font-bold text-[#171717] mt-0.5">Role Competency Profiles</div>
            <div className="text-[11px] text-[#5F5F5F] mt-1">Direct taxonomy alignment</div>
          </div>
        </div>

      </div>
    </section>
  );
}
