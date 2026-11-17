"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ResumeSheet } from "@/src/components/ui/ResumeSheet";
import {
  FileText,
  Search,
  SlidersHorizontal,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  ChevronRight,
  Layers,
  FileCheck,
  Maximize2,
  Lock,
  Zap,
  HelpCircle,
  FolderKanban,
  Download,
  AlertCircle,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { cn } from "@/lib/utils";

const RESUME_FAQS = [
  {
    question: "How does Hirevix guarantee ATS compliance?",
    answer:
      "Our system audits your document against a 28-point deterministic rubric covering font encoding, single/multi-column parsing compatibility, margin boundaries, table-free layouts, and semantic hierarchy. We test output against parsing behaviors common to Workday, Greenhouse, Taleo, and Lever.",
  },
  {
    question: "Will Hirevix AI fabricate experience or add fake metrics?",
    answer:
      "No. Hirevix strictly adheres to a zero-hallucination policy. Our AI models act as editorial assistants—they strengthen sentence structure, highlight action verbs, and structure existing data into STAR format (Situation, Task, Action, Result) without ever inventing credentials or numbers.",
  },
  {
    question: "Can I download my resume as a real vector PDF?",
    answer:
      "Yes. Every resume generated in Hirevix is compiled into a crisp, searchable, text-based PDF using precise typography and layout coordinates. You can also export as raw JSON or plain text for manual copy-pasting.",
  },
  {
    question: "What is the difference between General ATS Check and Job Tailoring?",
    answer:
      "General ATS Check evaluates your document against universal parsing hygiene and quality benchmarks. Job Tailoring takes a specific target Job Description (JD), extracts its explicit hard skills and qualifications, and highlights keyword alignment gaps side-by-side.",
  },
  {
    question: "Are my documents kept private and secure?",
    answer:
      "Your resumes are tied directly to your authenticated Supabase user ID and stored in isolated storage with row-level security. We never sell your data, use your resume for public model training, or share personal contact information.",
  },
];

const RUBRIC_PILLARS = [
  {
    title: "1. Structure & Layout",
    checks: "6 checks",
    description: "Single-column flow, clear section headings, standard margins (0.5\"–1.0\"), zero unparseable text boxes or nested graphics.",
  },
  {
    title: "2. Typography & Fonts",
    checks: "5 checks",
    description: "Standard system fonts (Inter, Arial, Helvetica, Calibri), consistent point scales (10–12pt body, 14–18pt headings), clean line heights.",
  },
  {
    title: "3. Keyword & Competency Match",
    checks: "6 checks",
    description: "Exact industry nomenclature, hard technical competencies, certification acronyms, and relevance frequency calculation.",
  },
  {
    title: "4. STAR Bullet Evidence",
    checks: "6 checks",
    description: "Action-verb lead, quantifiable business impact, tooling citation, and avoidance of weak filler phrases.",
  },
  {
    title: "5. Contact & Hygiene",
    checks: "5 checks",
    description: "Valid email format, LinkedIn profile URI, phone number formatting, location without street address, clean document metadata.",
  },
];

export default function ResumeSuitePage() {
  const [activeTab, setActiveTab] = useState<"build" | "analyze" | "tailor">("build");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [rewriteStatus, setRewriteStatus] = useState<"idle" | "accepted" | "dismissed">("idle");

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#17143F] flex flex-col font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <MarketingNavbar />

      <main className="flex-1">
        {/* ── PANEL 2: RESUME BUILDER SHOWCASE ── */}
        <section className="relative pt-8 pb-16 overflow-hidden border-b border-[#E9E2FF] bg-gradient-to-b from-[#FAF8FF] via-white to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-[#51607A] mb-8 font-medium">
              <Link href="/" className="hover:text-[#6941F5] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#6B6585]" />
              <span className="text-[#6941F5] font-semibold">Resume Builder</span>
            </nav>

            {/* Panel 2 Hero Banner */}
            <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#FAF8FF] via-[#F8F7FF] to-white border border-[#E9E2FF] p-6 sm:p-10 shadow-sm mb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-6 space-y-4 text-left">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold uppercase tracking-wider shadow-2xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Resume Builder</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#17143F] tracking-tight m-0">
                    Resume Builder
                  </h1>

                  <p className="text-base text-[#51607A] leading-relaxed max-w-xl m-0">
                    Create a professional resume in minutes. Intelligent section guidance, deterministic ATS verification, and instant vector PDF export.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href="/resume/builder"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6941F5] hover:bg-[#5427D9] active:bg-[#4D28C4] text-white font-semibold text-xs transition-all shadow-md shadow-[#6941F5]/25 hover:shadow-lg no-underline cursor-pointer"
                    >
                      <span>Start Building</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href="/resume/analyzer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#FAF8FF] text-[#17143F] hover:text-[#6941F5] border border-[#E9E2FF] hover:border-[#6941F5]/40 font-semibold text-xs transition-all shadow-2xs no-underline"
                    >
                      <Search className="w-3.5 h-3.5 text-[#6941F5]" />
                      <span>Analyze Existing</span>
                    </Link>
                  </div>
                </div>

                {/* Right Visual Code-Rendered Preview: Alex Johnson Resume */}
                <div className="lg:col-span-6 relative flex items-center justify-center">
                  <div className="w-full max-w-[420px] transition-transform duration-500 hover:scale-[1.02]">
                    <ResumeSheet
                      name="Alex Johnson"
                      role="Senior Full Stack Engineer"
                      score={94}
                      isScanning={true}
                      className="shadow-soft-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Powerful Features Row (5 Cards) */}
              <div className="mt-8 pt-8 border-t border-[#E9E2FF] text-left">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#51607A]">Powerful Features</span>
                  <span className="text-xs text-[#6941F5] font-semibold">28-Point Deterministic Engine</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {[
                    { title: "AI-Powered Suggestions", desc: "Get smart content ideas", icon: Sparkles },
                    { title: "ATS Optimization", desc: "Pass career screening", icon: ShieldCheck },
                    { title: "Multiple Templates", desc: "Choose your style", icon: Layers },
                    { title: "Modern Designs", desc: "Crisp typography", icon: FileText },
                    { title: "Fully Customizable", desc: "A4 vector precision", icon: SlidersHorizontal },
                  ].map((feat, idx) => {
                    const Icon = feat.icon;
                    return (
                      <div
                        key={idx}
                        className="p-4 rounded-[18px] bg-white border border-[#E9E2FF] text-center shadow-2xs"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center mx-auto mb-2">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="text-xs font-semibold text-[#17143F] m-0">{feat.title}</h4>
                        <p className="text-[10.5px] text-[#51607A] m-0 mt-0.5">{feat.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* How It Works Row (4 Steps) */}
              <div className="mt-8 pt-8 border-t border-[#E9E2FF] text-left">
                <div className="mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#51607A]">How It Works?</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { step: "1", title: "Choose a Template", desc: "Select from 15 ATS-proven layouts" },
                    { step: "2", title: "Add Your Details", desc: "Fill in genuine experience & skills" },
                    { step: "3", title: "Enhance with AI", desc: "Strengthen verbs & STAR impact" },
                    { step: "4", title: "Download & Share", desc: "Export crisp vector PDF instantly" },
                  ].map((step, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-[18px] bg-[#FAF8FF] border border-[#E9E2FF] flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-[#6941F5] text-white flex items-center justify-center text-xs font-bold shrink-0">
                        {step.step}
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-[#17143F] m-0">{step.title}</h4>
                        <p className="text-[11px] text-[#51607A] m-0 mt-0.5">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ── 1. BREADCRUMB & HERO SECTION ── */}
        <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden border-b border-[#E9E2FF]/60 bg-gradient-to-b from-[#FAF8FF] via-[#FFFFFF] to-[#FFFFFF]">
          {/* Subtle ambient lavender glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-[#6941F5]/5 to-transparent blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-[#51607A] mb-8 font-medium">
              <Link href="/" className="hover:text-[#6941F5] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#6B6585]" />
              <span className="text-[#6941F5] font-semibold">Resume Suite</span>
            </nav>

            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Career Operating System · Resume Suite</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#17143F] leading-[1.12]">
                Your Resume, Engineered for Algorithms and Respected by Leaders.
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-[#51607A] leading-relaxed">
                The complete studio to build from scratch, diagnose ATS flaws across 28 deterministic checkpoints, and tailor bullets to real job descriptions—without hallucinations.
              </p>

              {/* Action Cluster */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/resume/builder"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold text-sm transition-all shadow-md shadow-[#6941F5]/20 hover:shadow-lg hover:shadow-[#6941F5]/30 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <FileText className="w-4 h-4" />
                  <span>Build a Resume Free</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>

                <Link
                  href="/resume/analyzer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#F8F7FF] border border-[#E9E2FF] text-[#17143F] hover:text-[#6941F5] font-semibold text-sm transition-all hover:border-[#6941F5]/40 shadow-sm"
                >
                  <Search className="w-4 h-4 text-[#6941F5]" />
                  <span>Analyze Existing Resume</span>
                </Link>

                <Link
                  href="/resume/my-resumes"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-transparent hover:bg-[#F0ECFF]/50 text-[#51607A] hover:text-[#6941F5] font-medium text-sm transition-all"
                >
                  <FolderKanban className="w-4 h-4 text-[#6941F5]" />
                  <span>My Saved Resumes</span>
                </Link>
              </div>

              {/* Micro Trust Indicators */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[#51607A]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  28-point deterministic rubric
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  Zero fabricated claims
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  Vector PDF text export
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. SUPPORTING ARCHITECTURE EXPLANATION ── */}
        <section className="py-16 bg-[#FFFFFF] border-b border-[#E9E2FF]/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Deterministic Precision</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#17143F] mt-2 mb-4">
                  Why Hirevix Outperforms Standard AI Writers
                </h2>
                <p className="text-[#51607A] text-sm leading-relaxed mb-4">
                  Generic LLMs tend to invent past achievements, hallucinate company names, or wrap text in visual columns that ATS software drops entirely.
                </p>
                <p className="text-[#51607A] text-sm leading-relaxed">
                  Hirevix uses a two-tier approach: mathematical scoring for layout parsing hygiene, paired with strictly constrained LLM prompting that only refines tone, action verbs, and quantifiable impact from your genuine experience.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-[20px] bg-[#F8F7FF] border border-[#E9E2FF] flex flex-col justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-3">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-[#17143F]">ATS Verifiable</h3>
                    <p className="text-xs text-[#51607A] mt-1">Single-stream document structure tested on top applicant trackers.</p>
                  </div>
                </div>

                <div className="p-5 rounded-[20px] bg-[#F8F7FF] border border-[#E9E2FF] flex flex-col justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-3">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-[#17143F]">Privacy First</h3>
                    <p className="text-xs text-[#51607A] mt-1">Zero data scraping or sharing. User data remains encrypted and isolated.</p>
                  </div>
                </div>

                <div className="p-5 rounded-[20px] bg-[#F8F7FF] border border-[#E9E2FF] flex flex-col justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-3">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-[#17143F]">Instant Feedback</h3>
                    <p className="text-xs text-[#51607A] mt-1">Live score updates as you type and edit bullet points.</p>
                  </div>
                </div>

                <div className="p-5 rounded-[20px] bg-[#F8F7FF] border border-[#E9E2FF] flex flex-col justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-3">
                    <Download className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-[#17143F]">True Vector PDF</h3>
                    <p className="text-xs text-[#51607A] mt-1">Selectable text coordinates with zero bitmap rendering artifacts.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. FEATURE SELECTION MATRIX (3 PRIMARY CARDS) ── */}
        <section className="py-20 bg-[#FAF8FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Unified Command Center</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#17143F] mt-2">
                Three Distinct Pathways for Any Document Stage
              </h2>
              <p className="text-[#51607A] text-sm mt-3">
                Whether creating your first draft, testing an existing PDF, or customizing for an urgent application.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1: Build */}
              <div className="rounded-[20px] bg-white border border-[#E9E2FF] p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#F0ECFF] border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-6 group-hover:scale-105 transition-transform">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-[#6941F5] uppercase tracking-wider">Option 01</span>
                  <h3 className="text-xl font-bold text-[#17143F] mt-1 mb-3">Resume Builder Studio</h3>
                  <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                    A distraction-free, desktop-class editor with live A4 canvas preview, drag-and-drop sections, and automated typography typesetting.
                  </p>
                  <ul className="space-y-2.5 text-xs text-[#17143F] mb-8">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>15 ATS-proven layout templates</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>STAR framework bullet point guidance</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>Single & multi-page automatic budget</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>Instant Vector PDF download</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/resume/builder"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold text-sm transition-all"
                >
                  <span>Open Builder Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Card 2: Analyze */}
              <div className="rounded-[20px] bg-white border-2 border-[#6941F5]/30 p-8 flex flex-col justify-between shadow-md relative group">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#6941F5] text-white text-[11px] font-bold uppercase tracking-wide">
                  Most Popular
                </div>
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#F0ECFF] border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-6 group-hover:scale-105 transition-transform">
                    <Search className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-[#6941F5] uppercase tracking-wider">Option 02</span>
                  <h3 className="text-xl font-bold text-[#17143F] mt-1 mb-3">ATS Resume Analyzer</h3>
                  <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                    Drop your current PDF or DOCX file to get a 0–100 deterministic score and line-by-line flaw diagnostics across 28 checkpoints.
                  </p>
                  <ul className="space-y-2.5 text-xs text-[#17143F] mb-8">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>Parsing simulation for major ATS platforms</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>Quantifiable metric and action verb audit</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>Missing section and heading alerts</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>1-click &ldquo;Fix in Builder&rdquo; pipeline</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/resume/analyzer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold text-sm transition-all"
                >
                  <span>Scan Resume Free</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Card 3: Tailor */}
              <div className="rounded-[20px] bg-white border border-[#E9E2FF] p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#F0ECFF] border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-6 group-hover:scale-105 transition-transform">
                    <SlidersHorizontal className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-[#6941F5] uppercase tracking-wider">Option 03</span>
                  <h3 className="text-xl font-bold text-[#17143F] mt-1 mb-3">Job Description Tailoring</h3>
                  <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                    Paste a specific job posting to extract required keywords, map competencies, and adapt your genuine bullet points to match the requisition.
                  </p>
                  <ul className="space-y-2.5 text-xs text-[#17143F] mb-8">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>Hard skill and keyword gap extraction</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>Side-by-side bullet diff comparison</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>Individual accept / reject controls</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#6941F5] shrink-0" />
                      <span>Direct sync to Application Tracker</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/resume/tailor"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white font-semibold text-sm transition-all"
                >
                  <span>Open Tailoring Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4, 5, 6. INTERACTIVE PREVIEW TABS (BUILD / ANALYZE / TAILOR) ── */}
        <section className="py-20 bg-[#FFFFFF] border-b border-[#E9E2FF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Interactive Walkthrough</span>
              <h2 className="text-3xl font-bold text-[#17143F] mt-2">
                See the Workflow in Action
              </h2>
              <p className="text-sm text-[#51607A] mt-2">
                Explore how Hirevix eliminates guesswork across each phase of resume crafting.
              </p>

              {/* Tab Selector Buttons */}
              <div className="inline-flex p-1.5 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] mt-8 gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("build")}
                  className={cn(
                    "px-5 py-2 rounded-full text-xs font-semibold transition-all",
                    activeTab === "build"
                      ? "bg-[#6941F5] text-white shadow-sm"
                      : "text-[#51607A] hover:text-[#17143F]"
                  )}
                >
                  1. Builder Studio
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("analyze")}
                  className={cn(
                    "px-5 py-2 rounded-full text-xs font-semibold transition-all",
                    activeTab === "analyze"
                      ? "bg-[#6941F5] text-white shadow-sm"
                      : "text-[#51607A] hover:text-[#17143F]"
                  )}
                >
                  2. 28-Point ATS Scorer
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("tailor")}
                  className={cn(
                    "px-5 py-2 rounded-full text-xs font-semibold transition-all",
                    activeTab === "tailor"
                      ? "bg-[#6941F5] text-white shadow-sm"
                      : "text-[#51607A] hover:text-[#17143F]"
                  )}
                >
                  3. Job Tailoring Diff
                </button>
              </div>
            </div>

            {/* Tab 1: Builder Studio Preview */}
            {activeTab === "build" && (
              <div className="rounded-[20px] border border-[#E9E2FF] bg-[#FAF8FF] p-6 sm:p-8 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5">
                    <span className="text-xs font-bold text-[#6941F5] uppercase tracking-wider">Live Split-Screen Canvas</span>
                    <h3 className="text-2xl font-bold text-[#17143F] mt-1 mb-3">Edit with Instant Visual Feedback</h3>
                    <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                      No surprises upon export. What you type in the structured form workstation renders onto an authentic A4 canvas scaled to your viewport in real-time.
                    </p>
                    <div className="space-y-3">
                      <div className="p-3.5 rounded-xl bg-white border border-[#E9E2FF]">
                        <h4 className="text-xs font-bold text-[#17143F]">Draggable Section Rail</h4>
                        <p className="text-xs text-[#51607A] mt-0.5">Reorder Experience, Skills, Education, and Projects instantly.</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-white border border-[#E9E2FF]">
                        <h4 className="text-xs font-bold text-[#17143F]">STAR Bullet Assistant</h4>
                        <p className="text-xs text-[#51607A] mt-0.5">Evaluates metric presence, action verbs, and readability as you draft.</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-white border border-[#E9E2FF]">
                        <h4 className="text-xs font-bold text-[#17143F]">Template Switcher</h4>
                        <p className="text-xs text-[#51607A] mt-0.5">Switch between 15 layout models without losing a single character.</p>
                      </div>
                    </div>
                    <div className="mt-6">
                      <Link
                        href="/resume/builder"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#6941F5] hover:text-[#5427D9]"
                      >
                        <span>Launch Builder Studio</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E9E2FF] p-6 shadow-sm">
                    <div className="flex items-center justify-between pb-4 border-b border-[#E9E2FF] text-xs text-[#51607A]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                        <span className="font-semibold text-[#17143F]">Priya_Sharma_Staff_Engineer.pdf</span>
                      </div>
                      <span className="text-[11px] font-mono bg-[#F0ECFF] text-[#6941F5] px-2 py-0.5 rounded-full font-semibold">A4 Layout · 100% Fit</span>
                    </div>

                    <div className="mt-5 space-y-4 font-sans text-xs">
                      <div>
                        <h4 className="text-base font-bold text-[#17143F]">PRIYA SHARMA</h4>
                        <p className="text-[#51607A] text-[11px]">Staff Systems Engineer · Bengaluru, KA · priya.sharma@example.com · github.com/priyasharma</p>
                      </div>

                      <div className="pt-2 border-t border-[#E9E2FF]">
                        <span className="font-bold text-[11px] uppercase tracking-wider text-[#6941F5]">Professional Experience</span>
                        <div className="mt-2">
                          <div className="flex justify-between font-semibold text-[#17143F]">
                            <span>Lead Distributed Systems Architect</span>
                            <span className="text-[#51607A] text-[11px]">2022 – Present</span>
                          </div>
                          <p className="text-[#51607A] text-[11px] italic">Razorpay · Core Platform Engineering</p>
                          <ul className="mt-2 space-y-1 text-[#51607A] list-disc list-inside">
                            <li>Architected idempotency layer handling 42,000 transactions/sec with 99.995% availability.</li>
                            <li>Engineered Redis cluster caching strategy, reducing p99 database latency from 140ms to 8ms.</li>
                            <li>Mentored 12 platform engineers and standardized OpenTelemetry distributed tracing specs.</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: 28-Point ATS Scorer Preview */}
            {activeTab === "analyze" && (
              <div className="rounded-[20px] border border-[#E9E2FF] bg-[#FAF8FF] p-6 sm:p-8 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5">
                    <span className="text-xs font-bold text-[#6941F5] uppercase tracking-wider">Deterministic Diagnostics</span>
                    <h3 className="text-2xl font-bold text-[#17143F] mt-1 mb-3">Objective 28-Point Rubric</h3>
                    <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                      Instead of arbitrary scores, Hirevix computes mathematical metrics across 5 foundational vectors so you know exactly what causes ATS rejection.
                    </p>
                    <div className="space-y-3">
                      {RUBRIC_PILLARS.slice(0, 3).map((pillar) => (
                        <div key={pillar.title} className="p-3.5 rounded-xl bg-white border border-[#E9E2FF]">
                          <div className="flex justify-between items-center">
                            <h4 className="text-xs font-bold text-[#17143F]">{pillar.title}</h4>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F0ECFF] text-[#6941F5] font-semibold">{pillar.checks}</span>
                          </div>
                          <p className="text-xs text-[#51607A] mt-1">{pillar.description}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6">
                      <Link
                        href="/resume/analyzer"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#6941F5] hover:text-[#5427D9]"
                      >
                        <span>Run Full Diagnostic Scan</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E9E2FF] p-6 shadow-sm">
                    <div className="flex items-center justify-between pb-4 border-b border-[#E9E2FF]">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-[#10B981]/10 border-2 border-[#10B981] flex items-center justify-center font-bold text-lg text-[#10B981]">
                          88
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#17143F]">ATS Readiness Score</h4>
                          <p className="text-xs text-[#10B981] font-medium">Strong · Passes major corporate applicant filters</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-[#51607A]">26 / 28 Passed</span>
                    </div>

                    <div className="mt-5 space-y-3">
                      <div className="p-3 rounded-xl bg-[#F8F7FF] border border-[#E9E2FF] flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-[#17143F]">Single-Column Flow Validated</p>
                          <p className="text-[11px] text-[#51607A]">No nested tables or floating text frames that confuse OCR parsers.</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-[#F8F7FF] border border-[#E9E2FF] flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-[#17143F]">High Quantifiable Metric Density</p>
                          <p className="text-[11px] text-[#51607A]">78% of experience bullets contain concrete performance numbers ($/%, latency, volume).</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-[#FFF8E6] border border-[#FEF3C7] flex items-start gap-3">
                        <AlertCircle className="w-4 h-4 text-[#D97706] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-[#17143F]">Missing Certification Section</p>
                          <p className="text-[11px] text-[#51607A]">Add explicit certifications (e.g. AWS CKA, HashiCorp) to boost relevance indexing.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Tailoring Diff Preview */}
            {activeTab === "tailor" && (
              <div className="rounded-[20px] border border-[#E9E2FF] bg-[#FAF8FF] p-6 sm:p-8 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5">
                    <span className="text-xs font-bold text-[#6941F5] uppercase tracking-wider">Side-by-Side Verification</span>
                    <h3 className="text-2xl font-bold text-[#17143F] mt-1 mb-3">Job Description Alignment</h3>
                    <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                      See your original bullets compared side-by-side with suggested rewrites that incorporate mandatory keywords from the target job posting.
                    </p>
                    <div className="space-y-3">
                      <div className="p-3.5 rounded-xl bg-white border border-[#E9E2FF]">
                        <h4 className="text-xs font-bold text-[#17143F]">Keyword Gap Audit</h4>
                        <p className="text-xs text-[#51607A] mt-0.5">Identifies critical skills in the job listing not present in your draft.</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-white border border-[#E9E2FF]">
                        <h4 className="text-xs font-bold text-[#17143F]">No Hallucinations</h4>
                        <p className="text-xs text-[#51607A] mt-0.5">Rewrites only reframe your true project details without inventing experience.</p>
                      </div>
                    </div>
                    <div className="mt-6">
                      <Link
                        href="/resume/tailor"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#6941F5] hover:text-[#5427D9]"
                      >
                        <span>Open Tailoring Studio</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E9E2FF] p-6 shadow-sm">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#6941F5]">Side-by-Side Bullet Comparison</span>
                    
                    <div className="mt-4 space-y-4">
                      {/* Original */}
                      <div className="p-3.5 rounded-xl bg-[#F8F7FF] border border-[#E9E2FF]">
                        <div className="flex justify-between text-[11px] font-semibold text-[#51607A] mb-1">
                          <span>Original Bullet</span>
                          <span className="text-rose-600 font-mono">Weak impact & missing JD keywords</span>
                        </div>
                        <p className="text-xs text-[#17143F]">
                          &ldquo;Worked on backend APIs and helped improve system performance for checkout transactions.&rdquo;
                        </p>
                      </div>

                      {/* Tailored */}
                      <div className="p-3.5 rounded-xl bg-[#FAF8FF] border-2 border-[#5B3FD9]/40">
                        <div className="flex justify-between text-[11px] font-bold text-[#5B3FD9] mb-1">
                          <span>Tailored Rewrite (STAR Aligned)</span>
                          <span className="text-[#16A34A] font-mono">+18% Keyword Match</span>
                        </div>
                        <p className="text-xs text-[#1B1535] leading-relaxed">
                          &ldquo;Architected resilient <strong className="text-[#5B3FD9] font-semibold">FastAPI &amp; PostgreSQL</strong> checkout microservices, reducing p95 transaction latency by 44% across 8,500 daily requests.&rdquo;
                        </p>
                        {rewriteStatus === "accepted" ? (
                          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#16A34A] bg-[#F0FDF4] p-2 rounded-lg border border-[#DCFCE7]">
                            <span className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                              <span>Accepted &amp; integrated (+18% Match)</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => setRewriteStatus("idle")}
                              className="text-[10px] text-[#6B6585] underline cursor-pointer"
                            >
                              Undo
                            </button>
                          </div>
                        ) : rewriteStatus === "dismissed" ? (
                          <div className="mt-3 flex items-center justify-between text-xs text-[#6B6585] bg-[#FAF8FF] p-2 rounded-lg border border-[#E7E3F5]">
                            <span>Suggestion dismissed.</span>
                            <button
                              type="button"
                              onClick={() => setRewriteStatus("idle")}
                              className="text-[10px] text-[#5B3FD9] underline cursor-pointer font-semibold"
                            >
                              Restore
                            </button>
                          </div>
                        ) : (
                          <div className="mt-3 flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setRewriteStatus("dismissed")}
                              className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white border border-[#E7E3F5] text-[#3B3558] hover:bg-[#FAF8FF] cursor-pointer"
                            >
                              Dismiss
                            </button>
                            <button
                              type="button"
                              onClick={() => setRewriteStatus("accepted")}
                              className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#5B3FD9] text-white hover:bg-[#4A31B8] cursor-pointer shadow-xs"
                            >
                              Accept Rewrite
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── 7. HOW IT WORKS (4-STEP LIFECYCLE) ── */}
        <section className="py-20 bg-[#FAF8FF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Document Lifecycle</span>
              <h2 className="text-3xl font-bold text-[#17143F] mt-2">
                The 4-Step Engineering Process
              </h2>
              <p className="text-sm text-[#51607A] mt-2">
                From unverified text to an authentic, employer-ready credential document.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-sm">
                <span className="font-mono text-2xl font-bold text-[#6941F5]">01</span>
                <h3 className="font-bold text-base text-[#17143F] mt-3 mb-2">Diagnostic Parse</h3>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Extracts structured entities (roles, dates, bullet claims, contact info) while auditing layout for unreadable blocks.
                </p>
              </div>

              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-sm">
                <span className="font-mono text-2xl font-bold text-[#6941F5]">02</span>
                <h3 className="font-bold text-base text-[#17143F] mt-3 mb-2">Metric Scoring</h3>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Evaluates 28 deterministic vectors including action-verb density, quantifiable metrics, and section completeness.
                </p>
              </div>

              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-sm">
                <span className="font-mono text-2xl font-bold text-[#6941F5]">03</span>
                <h3 className="font-bold text-base text-[#17143F] mt-3 mb-2">STAR Enhancement</h3>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Suggests evidence-anchored rewrites to transform passive descriptions into impactful achievements.
                </p>
              </div>

              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-sm">
                <span className="font-mono text-2xl font-bold text-[#6941F5]">04</span>
                <h3 className="font-bold text-base text-[#17143F] mt-3 mb-2">Vector PDF Export</h3>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Compiles clean, selectable, single-page vector PDFs ready for enterprise recruitment engines.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 8. AI WRITING ASSISTANCE EXPLANATION (STAR FRAMEWORK) ── */}
        <section className="py-20 bg-[#FFFFFF] border-b border-[#E9E2FF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Editorial Quality</span>
                <h2 className="text-3xl font-bold text-[#17143F] mt-2 mb-4">
                  Construct Bullets with the STAR Framework
                </h2>
                <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                  Top engineering and product recruiters evaluate resumes through STAR: <strong>Situation, Task, Action, and Result</strong>. Hirevix highlights missing components in your bullet points so your true contributions stand out.
                </p>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F7FF] border border-[#E9E2FF]">
                    <span className="w-6 h-6 rounded-lg bg-[#6941F5] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">S</span>
                    <div>
                      <h4 className="text-xs font-bold text-[#17143F]">Situation</h4>
                      <p className="text-[11px] text-[#51607A]">The business or technical context: &ldquo;During a peak flash sale event...&rdquo;</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F7FF] border border-[#E9E2FF]">
                    <span className="w-6 h-6 rounded-lg bg-[#6941F5] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">T</span>
                    <div>
                      <h4 className="text-xs font-bold text-[#17143F]">Task</h4>
                      <p className="text-[11px] text-[#51607A]">The specific challenge: &ldquo;...faced with 4x traffic surge and connection timeouts...&rdquo;</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F7FF] border border-[#E9E2FF]">
                    <span className="w-6 h-6 rounded-lg bg-[#6941F5] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">A</span>
                    <div>
                      <h4 className="text-xs font-bold text-[#17143F]">Action</h4>
                      <p className="text-[11px] text-[#51607A]">What YOU built or led: &ldquo;...implemented Redis connection pooling and asynchronous Celery queues...&rdquo;</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F7FF] border border-[#E9E2FF]">
                    <span className="w-6 h-6 rounded-lg bg-[#6941F5] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">R</span>
                    <div>
                      <h4 className="text-xs font-bold text-[#17143F]">Result</h4>
                      <p className="text-[11px] text-[#51607A]">The verified metric: &ldquo;...reducing latency by 62% and eliminating failed checkouts.&rdquo;</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[20px] border border-[#E9E2FF] bg-[#FAF8FF] p-6 shadow-sm">
                <span className="text-xs font-bold text-[#6941F5] uppercase tracking-wider">Before vs After Comparison</span>
                <div className="mt-4 space-y-4">
                  <div className="p-4 rounded-xl bg-white border border-rose-200">
                    <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wide">Common Student Draft</span>
                    <p className="text-xs text-[#17143F] mt-1 italic">
                      &ldquo;Responsible for working on frontend website features in React and helping the engineering team with bug fixes.&rdquo;
                    </p>
                    <p className="text-[10px] text-rose-500 mt-2 font-mono">No metrics · Passive voice · Zero architectural detail</p>
                  </div>

                  <div className="p-4 rounded-xl bg-white border-2 border-[#6941F5]/50">
                    <span className="text-[11px] font-bold text-[#6941F5] uppercase tracking-wide">Hirevix STAR Engineered</span>
                    <p className="text-xs text-[#17143F] mt-1 font-medium">
                      &ldquo;Architected 8 reusable TypeScript React components for the checkout flow, reducing bundle size by 28% and resolving 14 critical edge-case customer drop-offs.&rdquo;
                    </p>
                    <p className="text-[10px] text-[#10B981] mt-2 font-mono">Strong action verb · Clear tech stack · Quantifiable business outcome</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 9. TEMPLATE INTEGRATION GRID ── */}
        <section className="py-20 bg-[#FAF8FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Proven Typesetting</span>
                <h2 className="text-3xl font-bold text-[#17143F] mt-2">
                  Featured ATS-Compliant Layouts
                </h2>
                <p className="text-sm text-[#51607A] mt-1">
                  Crafted for readability, verified with applicant tracking parsers.
                </p>
              </div>
              <Link
                href="/templates/resume"
                className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#6941F5] hover:text-[#5427D9]"
              >
                <span>View All 15 Templates</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  id: "classic",
                  name: "Classic Single Column",
                  badge: "Universal ATS",
                  sampleName: "Sarah Lin",
                  sampleRole: "Backend Engineer",
                  score: 96,
                },
                {
                  id: "ivy-league",
                  name: "Ivy League Serif",
                  badge: "Executive / Academic",
                  sampleName: "Marcus Sterling",
                  sampleRole: "Principal Architect",
                  score: 94,
                },
                {
                  id: "double-column",
                  name: "Double Column Modern",
                  badge: "Tech / Product",
                  sampleName: "Elena Rostova",
                  sampleRole: "Product Manager",
                  score: 91,
                },
                {
                  id: "polished",
                  name: "Polished Minimalist",
                  badge: "Clean Chronological",
                  sampleName: "Devon Clark",
                  sampleRole: "Data Scientist",
                  score: 95,
                },
              ].map((template) => (
                <div
                  key={template.id}
                  className="rounded-[20px] bg-white border border-[#E9E2FF] overflow-hidden group shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-[1/1.25] bg-[#F8F7FF] overflow-hidden p-3 flex flex-col justify-start">
                    <div className="w-[140%] h-[140%] transform scale-[0.7] origin-top-left pointer-events-none select-none">
                      <ResumeSheet
                        name={template.sampleName}
                        role={template.sampleRole}
                        score={template.score}
                        className="border-none shadow-none text-[10px]"
                      />
                    </div>
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-sm text-[10px] font-bold text-[#6941F5] border border-[#E9E2FF] shadow-2xs">
                      {template.badge}
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between border-t border-[#E9E2FF]/60">
                    <div>
                      <h4 className="font-bold text-xs text-[#17143F]">{template.name}</h4>
                      <p className="text-[11px] text-[#51607A]">Deterministic ATS verified</p>
                    </div>
                    <Link
                      href={`/resume/builder?template=${template.id}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white transition-colors"
                      title="Use this template"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 10. PRODUCT BENEFITS ── */}
        <section className="py-20 bg-[#FFFFFF] border-b border-[#E9E2FF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Built for Performance</span>
              <h2 className="text-3xl font-bold text-[#17143F] mt-2">
                Engineered for Long-Term Career Success
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 rounded-[20px] bg-[#F8F7FF] border border-[#E9E2FF]">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-4">
                  <FileCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-[#17143F] mb-2">Zero Parse Loss</h3>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Every section header maps to standard universal ontology tags so recruiter search filters never miss your education, skills, or job titles.
                </p>
              </div>

              <div className="p-6 rounded-[20px] bg-[#F8F7FF] border border-[#E9E2FF]">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-4">
                  <FolderKanban className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-[#17143F] mb-2">Version Management</h3>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Maintain distinct variants for Frontend, Backend, Machine Learning, or Management roles in your private vault with instant clone capabilities.
                </p>
              </div>

              <div className="p-6 rounded-[20px] bg-[#F8F7FF] border border-[#E9E2FF]">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-4">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-[#17143F] mb-2">Private & Encrypted</h3>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Your contact details, employment history, and compensation goals remain strictly confidential and secured behind Supabase authentication.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 11. RESUME FAQ SECTION ── */}
        <section className="py-20 bg-[#FAF8FF]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Clear Answers</span>
              <h2 className="text-3xl font-bold text-[#17143F] mt-2">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {RESUME_FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    className="rounded-[20px] bg-white border border-[#E9E2FF] overflow-hidden transition-all shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full py-4 px-6 text-left flex items-center justify-between gap-4 font-semibold text-sm text-[#17143F] hover:text-[#6941F5] transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronRight
                        className={cn(
                          "w-4 h-4 text-[#6941F5] shrink-0 transition-transform duration-200",
                          isOpen ? "rotate-90" : "rotate-0"
                        )}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-xs text-[#51607A] leading-relaxed border-t border-[#E9E2FF]/50">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 12. PRIMARY ACTION CTA BANNER ── */}
        <section className="py-20 bg-[#FFFFFF]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[24px] bg-gradient-to-br from-[#F8F7FF] via-[#F0ECFF] to-[#E9E2FF] border border-[#E9E2FF] p-10 sm:p-14 text-center shadow-sm relative overflow-hidden">
              <div className="relative z-10 max-w-2xl mx-auto">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Ready to Advance?</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#17143F] mt-2 mb-4">
                  Build a Resume That Opens Real Doors
                </h2>
                <p className="text-sm text-[#51607A] leading-relaxed mb-8">
                  Join candidates crafting verified, algorithm-ready resumes that stand out in competitive screening pipelines.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/resume/builder"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold text-sm transition-all shadow-md shadow-[#6941F5]/20 hover:shadow-lg hover:shadow-[#6941F5]/30"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Start Building Free</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>

                  <Link
                    href="/resume/analyzer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#F8F7FF] border border-[#E9E2FF] text-[#17143F] hover:text-[#6941F5] font-semibold text-sm transition-all"
                  >
                    <Search className="w-4 h-4 text-[#6941F5]" />
                    <span>Run ATS Diagnostic</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <HirevixFooter />
    </div>
  );
}
