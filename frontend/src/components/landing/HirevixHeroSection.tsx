"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Zap,
  Star,
  FileText,
  Upload,
  Layers,
  Palette,
  Check,
  Building2,
  Lock,
  ChevronRight,
} from "lucide-react";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

interface HeroTemplate {
  id: string;
  name: string;
  category: string;
  atsScore: number;
  role: string;
  candidateName: string;
  headline: string;
  location: string;
  summary: string;
  experience: {
    title: string;
    company: string;
    period: string;
    bullets: string[];
    highlightedBulletIdx: number;
    beforeBullet: string;
    afterBullet: string;
    impactLabel: string;
  }[];
  skills: string[];
  education: string;
}

const TEMPLATES: HeroTemplate[] = [
  {
    id: "modern-pro",
    name: "Modern Pro",
    category: "Executive Tech",
    atsScore: 98,
    candidateName: "Elena Rostova",
    role: "Staff Distributed Systems Engineer",
    headline: "Distributed Systems • High-Throughput Infrastructure • Cloud Native",
    location: "San Francisco, CA • linkedin.com/in/elena-rostova",
    summary:
      "Principal infrastructure architect with 8+ years designing fault-tolerant distributed systems handling 15M+ events/min. Specializes in Kubernetes orchestration, zero-downtime database migrations, and microservice latency optimization.",
    experience: [
      {
        title: "Senior Lead Infrastructure Engineer",
        company: "Stripe & Cloud Platform Pod",
        period: "2021 - Present",
        highlightedBulletIdx: 0,
        beforeBullet: "Responsible for managing Kafka clusters and scaling our microservices.",
        afterBullet:
          "Architected multi-region Kafka streaming cluster handling 14M events/min, reducing p99 tail latency by 42% and saving $340K in annual cloud egress.",
        impactLabel: "+42% Latency Reduction • $340K Saved",
        bullets: [
          "Architected multi-region Kafka streaming cluster handling 14M events/min, reducing p99 tail latency by 42% and saving $340K in annual cloud egress.",
          "Orchestrated zero-downtime database migration from Aurora to CockroachDB across 28 nodes with 99.999% availability.",
          "Mentored 12 distributed systems engineers and spearheaded RFC governance across 4 cross-functional backend pods.",
        ],
      },
      {
        title: "Software Engineer III (Cloud & Data)",
        company: "Datadog",
        period: "2018 - 2021",
        highlightedBulletIdx: 0,
        beforeBullet: "Built monitoring dashboards and optimized database queries.",
        afterBullet:
          "Engineered automated anomaly detection engine monitoring 45,000 host nodes, slashing Mean Time to Resolution (MTTR) from 48 mins to 6 mins.",
        impactLabel: "87% MTTR Reduction",
        bullets: [
          "Engineered automated anomaly detection engine monitoring 45,000 host nodes, slashing MTTR from 48 mins to 6 mins.",
          "Refactored Go telemetry ingestion pipelines, improving throughput by 3.4x while lowering CPU footprint by 26%.",
        ],
      },
    ],
    skills: ["Distributed Systems", "Go & Rust", "Kubernetes / EKS", "Kafka Streaming", "CockroachDB", "eBPF Profiling"],
    education: "B.S. in Computer Science - UC Berkeley (Magna Cum Laude)",
  },
  {
    id: "classic-ats",
    name: "Classic ATS",
    category: "100% ATS Guaranteed",
    atsScore: 100,
    candidateName: "Marcus Vance, CFA",
    role: "Director of Corporate Finance & FP&A",
    headline: "Strategic FP&A • Capital Allocation • M&A Due Diligence • SEC Reporting",
    location: "New York, NY • (212) 555-0194 • marcus.vance@email.com",
    summary:
      "Results-driven Finance Director with 10+ years driving financial transformation, M&A integrations, and statutory compliance across Fortune 500 fintech and asset management corporations.",
    experience: [
      {
        title: "Head of Financial Planning & Analysis",
        company: "Apex Global Capital",
        period: "2020 - Present",
        highlightedBulletIdx: 0,
        beforeBullet: "Managed annual budget and helped with company acquisition models.",
        afterBullet:
          "Directed $420M annual operating budget and engineered financial sensitivity models for $85M cross-border acquisition, accelerating close cycle by 18 days.",
        impactLabel: "$85M M&A Model • 18 Days Accelerated",
        bullets: [
          "Directed $420M annual operating budget and engineered financial sensitivity models for $85M cross-border acquisition, accelerating close cycle by 18 days.",
          "Implemented automated Hyperion FP&A forecasting, cutting monthly financial variance from 6.8% to under 1.2%.",
          "Presented quarterly capital allocation roadmaps directly to the Board of Directors and executive leadership.",
        ],
      },
      {
        title: "Senior Financial Analyst",
        company: "Goldman Sachs",
        period: "2016 - 2020",
        highlightedBulletIdx: 0,
        beforeBullet: "Prepared financial reports and balance sheet variance analysis.",
        afterBullet:
          "Audited $1.2B statutory liquidity portfolio under Basel III frameworks, uncovering $4.6M in underutilized yields.",
        impactLabel: "$4.6M Yield Unlocked",
        bullets: [
          "Audited $1.2B statutory liquidity portfolio under Basel III frameworks, uncovering $4.6M in underutilized yields.",
          "Engineered automated DCF and LBO models adopted across 16 investment banking associates.",
        ],
      },
    ],
    skills: ["Corporate FP&A", "M&A Modeling", "Capital Allocation", "IFRS & US GAAP", "Hyperion / NetSuite", "Board Presentations"],
    education: "M.B.A. in Finance - Columbia Business School • B.S. in Economics",
  },
  {
    id: "executive-slate",
    name: "Executive Slate",
    category: "Senior Leadership",
    atsScore: 97,
    candidateName: "Sarah Chen",
    role: "VP of Product Management & Growth",
    headline: "Product Strategy • Enterprise SaaS • PLG Motion • 0 → 1 Scaling",
    location: "Austin, TX • linkedin.com/in/sarahchen-product",
    summary:
      "Product executive with 12+ years building enterprise platforms and accelerating SaaS revenues from $12M to $85M ARR. Expert in user-centered discovery, pricing optimization, and cross-functional team leadership.",
    experience: [
      {
        title: "Vice President of Product Management",
        company: "CloudScale Technologies",
        period: "2021 - Present",
        highlightedBulletIdx: 0,
        beforeBullet: "Led the product team and worked on increasing our customer retention.",
        afterBullet:
          "Orchestrated product-led growth redesign for 120-person team, accelerating enterprise ARR from $28M to $64M (+128%) while boosting NRR to 134%.",
        impactLabel: "+128% ARR Growth • 134% NRR",
        bullets: [
          "Orchestrated product-led growth redesign for 120-person team, accelerating enterprise ARR from $28M to $64M (+128%) while boosting NRR to 134%.",
          "Spearheaded enterprise self-serve onboarding, compressing candidate-to-customer conversion cycle from 45 days to 11 days.",
          "Partnered with Sales & Marketing to launch AI-assisted enterprise analytics tier, generating $14M in new ACV.",
        ],
      },
      {
        title: "Director of Product, Core Platform",
        company: "Atlassian",
        period: "2017 - 2021",
        highlightedBulletIdx: 0,
        beforeBullet: "Managed product roadmap for collaborative workspace tools.",
        afterBullet:
          "Scaled daily active user base from 1.2M to 4.8M across 62 countries, maintaining 99.8% customer satisfaction score.",
        impactLabel: "4.8M DAU Scaled • 99.8% CSAT",
        bullets: [
          "Scaled daily active user base from 1.2M to 4.8M across 62 countries, maintaining 99.8% customer satisfaction score.",
          "Directed 8 product managers and 45 software engineers across Austin and Sydney offices.",
        ],
      },
    ],
    skills: ["PLG Strategy", "Enterprise SaaS", "Pricing & Packaging", "0 to 1 Scaling", "Executive Hiring", "Customer Discovery"],
    education: "B.A. in Human-Computer Interaction & Economics - Stanford University",
  },
];

const THEME_COLORS = [
  { id: "burgundy", name: "Executive Burgundy (Primary)", hex: "#102844", lightHex: "#F4F7FC" },
  { id: "gold", name: "Champagne Gold", hex: "#B45309", lightHex: "#FAF8FF" },
  { id: "ocean", name: "Sapphire Ocean", hex: "#0369A1", lightHex: "#F0F9FF" },
  { id: "forest", name: "Emerald Forest", hex: "#047857", lightHex: "#ECFDF5" },
  { id: "midnight", name: "Obsidian Slate", hex: "#0F172A", lightHex: "#F8FAFC" },
];

export default function HirevixHeroSection() {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>("modern-pro");
  const [selectedColor, setSelectedColor] = useState(THEME_COLORS[0]);
  const [showBulletDiff, setShowBulletDiff] = useState(false);

  const activeTemplate = TEMPLATES.find((t) => t.id === selectedTemplateId) || TEMPLATES[0];
  const primaryExp = activeTemplate.experience[0];

  return (
    <section className="relative pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-[#FAFBFD] via-[#FFFFFF] to-[#F9FAFB] overflow-hidden border-b border-[#E5E7EB]">
      {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} />

      {/* Ambient background architectural glow blending Burgundy, Champagne Gold, and Emerald */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[450px] bg-gradient-to-b from-[#6941F5]/12 via-[#D97706]/8 to-[#10B981]/6 blur-[140px] pointer-events-none -z-10" />
      
      {/* Subtle fine dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none -z-10"
        style={{
          backgroundImage: "radial-gradient(#111827 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Social Trust Bar */}
        <div className="flex flex-col items-center justify-center text-center mb-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#E5E7EB] shadow-xs text-xs font-semibold text-[#111827]">
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-bold text-[#111827]">4.9 / 5</span>
            <span className="text-[#9CA3AF]">•</span>
            <span className="text-[#4B5563]">Over 450,000+ resumes crafted</span>
            <span className="hidden sm:inline text-[#9CA3AF]">•</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[#10B981] font-medium">
              <ShieldCheck size={13} /> 98.4% ATS Pass Rate
            </span>
          </div>
        </div>

        {/* Two-Column Responsive Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Magnetic Copy & High-Converting CTAs */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Primary Magnetic Headline */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F4F7FC] border border-[#6941F5]/15 text-[#17143F] text-xs font-bold font-mono uppercase tracking-wider shadow-2xs">
                <Sparkles size={13} className="text-[#D97706]" />
                <span>Next-Generation Resume Intelligence</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-[#111827] leading-[1.1] font-display">
                Only 2% of resumes win.{" "}
                <span className="bg-gradient-to-r from-[#6941F5] via-[#9F1239] to-[#D97706] bg-clip-text text-transparent">
                  Yours will be the one that gets the interview.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
                Build recruiter-approved, 100% ATS-compliant resumes with deterministic scoring, calibrated XYZ bullet optimization, and verified templates tested against Workday, Greenhouse, and Taleo.
              </p>
            </div>

            {/* High-Converting CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <Link
                href="/resume-ai"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#6941F5] hover:bg-[#8B1E3F] text-white text-base font-bold transition-all duration-200 inline-flex items-center justify-center gap-2.5 shadow-lg shadow-[#6941F5]/10/25 hover:shadow-xl hover:shadow-[#6941F5]/10/35 hover:-translate-y-0.5"
              >
                <span>Create My Resume - Free</span>
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/resume-ai?tab=audit"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white hover:bg-[#F9FAFB] text-[#111827] text-base font-semibold border border-[#D1D5DB] transition-all duration-200 inline-flex items-center justify-center gap-2 shadow-xs hover:border-[#9CA3AF]"
              >
                <Upload size={17} className="text-[#17143F]" />
                <span>Upload & Free ATS Scan</span>
              </Link>
            </div>

            {/* Friction Reducers / Trust Signals */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-[#6B7280]">
              <div className="flex items-center gap-1.5">
                <Check size={14} className="text-[#10B981] stroke-[2.5]" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check size={14} className="text-[#10B981] stroke-[2.5]" />
                <span>Free instant PDF download preview</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check size={14} className="text-[#10B981] stroke-[2.5]" />
                <span>28-point deterministic ATS verification</span>
              </div>
            </div>

            {/* Recruiter Placement Endorsement */}
            <div className="pt-4 border-t border-[#E5E7EB]/80 max-w-lg mx-auto lg:mx-0">
              <p className="text-xs text-[#6B7280] mb-2 font-medium">
                Hyrevix candidates get hired by top recruiters at:
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-5 opacity-75 grayscale hover:grayscale-0 transition-all text-xs font-bold text-[#4B5563]">
                <span>Google</span>
                <span>•</span>
                <span>Stripe</span>
                <span>•</span>
                <span>Amazon</span>
                <span>•</span>
                <span>Meta</span>
                <span>•</span>
                <span>McKinsey</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Resume Canvas & Simulator */}
          <div className="lg:col-span-6 relative">
            
            {/* Interactive Customization Floating Controls Bar */}
            <div className="mb-4 bg-white/95 backdrop-blur-md p-2.5 rounded-2xl border border-[#E5E7EB] shadow-md flex flex-wrap items-center justify-between gap-3">
              {/* Template Picker */}
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] px-2 py-1 mr-1">
                  <Layers size={14} className="text-[#17143F]" />
                  <span>Layout:</span>
                </div>
                {TEMPLATES.map((tmpl) => {
                  const isSelected = tmpl.id === selectedTemplateId;
                  return (
                    <button
                      key={tmpl.id}
                      onClick={() => setSelectedTemplateId(tmpl.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? "bg-[#111827] text-white shadow-xs"
                          : "text-[#4B5563] hover:bg-[#F3F4F6]"
                      }`}
                    >
                      {tmpl.name}
                    </button>
                  );
                })}
              </div>

              {/* Color Theme Selector */}
              <div className="flex items-center gap-1.5 px-2">
                <Palette size={13} className="text-[#6B7280]" />
                <div className="flex items-center gap-1.5">
                  {THEME_COLORS.map((col) => (
                    <button
                      key={col.id}
                      onClick={() => setSelectedColor(col)}
                      title={col.name}
                      aria-label={col.name}
                      className={`w-5 h-5 rounded-full transition-transform cursor-pointer border ${
                        selectedColor.id === col.id
                          ? "scale-110 ring-2 ring-offset-1 ring-[#111827] border-white"
                          : "hover:scale-105 border-black/10"
                      }`}
                      style={{ backgroundColor: col.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Live Interactive Resume Card Container */}
            <div className="relative rounded-2xl bg-white border border-[#E5E7EB] shadow-2xl p-6 sm:p-8 font-sans text-left transition-all duration-300 overflow-hidden">
              
              {/* Continuous AI Laser Scanner Line */}
              <motion.div
                animate={{
                  y: [-20, 520, -20],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#5427D9] to-transparent shadow-[0_0_12px_#102844] pointer-events-none z-30 opacity-70"
              />

              {/* Floating Live Badge 1: Top-Right ATS Score Indicator */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 right-6 sm:right-8 z-20 flex items-center gap-2 bg-[#111827] text-white px-3.5 py-1.5 rounded-full shadow-lg border border-white/20 text-xs font-semibold"
              >
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
                <span className="text-[#10B981] font-bold font-mono">ATS {activeTemplate.atsScore}/100</span>
                <span className="text-white/60">|</span>
                <span className="text-[11px] text-slate-200">Workday & Greenhouse Verified</span>
              </motion.div>

              {/* Resume Header */}
              <div
                className="pb-4 mb-4 border-b border-[#E5E7EB] transition-colors"
                style={{ borderBottomColor: `${selectedColor.hex}30` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h2
                    className="text-2xl sm:text-3xl font-black tracking-tight transition-colors"
                    style={{ color: selectedColor.hex }}
                  >
                    {activeTemplate.candidateName}
                  </h2>
                  <span className="text-xs font-semibold text-[#6B7280] font-mono">
                    {activeTemplate.location}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#1F2937] mt-0.5">
                  {activeTemplate.role}
                </p>
                <p className="text-xs text-[#4B5563] mt-2 leading-relaxed italic">
                  &ldquo;{activeTemplate.summary}&rdquo;
                </p>
              </div>

              {/* Experience Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3
                    className="text-xs font-black uppercase tracking-wider font-mono flex items-center gap-1.5"
                    style={{ color: selectedColor.hex }}
                  >
                    <FileText size={13} />
                    <span>Experience & High-Impact Bullets</span>
                  </h3>
                  <button
                    onClick={() => setShowBulletDiff(!showBulletDiff)}
                    className="text-[11px] font-bold text-[#17143F] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles size={12} />
                    <span>{showBulletDiff ? "Hide AI Diff" : "Click to Inspect AI Optimization"}</span>
                  </button>
                </div>

                {/* Primary Role with Interactive Bullet Focus */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-[#111827]">{primaryExp.title}</span>
                      <span className="text-[#6B7280]"> &bull; {primaryExp.company}</span>
                    </div>
                    <span className="text-[#6B7280] font-mono text-[11px]">{primaryExp.period}</span>
                  </div>

                  {/* Highlighted Interactive Bullet Card */}
                  <div
                    onClick={() => setShowBulletDiff(!showBulletDiff)}
                    className="group relative p-3 rounded-xl border transition-all cursor-pointer"
                    style={{
                      backgroundColor: selectedColor.lightHex,
                      borderColor: `${selectedColor.hex}40`,
                    }}
                  >
                    <div className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                        style={{ backgroundColor: selectedColor.hex }}
                      />
                      <div className="text-xs leading-relaxed text-[#1F2937]">
                        {primaryExp.bullets[0]}
                      </div>
                    </div>

                    {/* Inline Hover Pill */}
                    <div className="mt-2 flex items-center justify-between text-[10px]">
                      <span
                        className="px-2 py-0.5 rounded-md font-bold font-mono"
                        style={{
                          backgroundColor: `${selectedColor.hex}15`,
                          color: selectedColor.hex,
                        }}
                      >
                        ✓ {primaryExp.impactLabel}
                      </span>
                      <span className="text-[#6B7280] group-hover:text-[#111827] transition-colors flex items-center gap-0.5">
                        {showBulletDiff ? "Click to collapse" : "Click to view Before / After"}
                        <ChevronRight size={11} />
                      </span>
                    </div>

                    {/* Expandable Before / After Comparison Drawer */}
                    <AnimatePresence>
                      {showBulletDiff && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="mt-3 pt-3 border-t border-black/10 space-y-2 text-[11px]"
                        >
                          <div className="p-2 rounded-lg bg-rose-50 border border-rose-200/80 text-rose-900">
                            <span className="font-bold uppercase tracking-wider text-[9px] text-rose-700 block mb-0.5">
                              ❌ Generic Draft (Fails Recruiter Screen):
                            </span>
                            &ldquo;{primaryExp.beforeBullet}&rdquo;
                          </div>

                          <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200/80 text-emerald-900">
                            <span className="font-bold uppercase tracking-wider text-[9px] text-emerald-700 block mb-0.5">
                              ✅ Calibrated Hyrevix XYZ Formula:
                            </span>
                            &ldquo;{primaryExp.afterBullet}&rdquo;
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Secondary Bullets */}
                  <ul className="space-y-1.5 text-xs text-[#4B5563] pl-2">
                    {primaryExp.bullets.slice(1).map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#9CA3AF] mt-2 shrink-0" />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Strip */}
                <div className="pt-3 border-t border-[#E5E7EB]">
                  <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider block mb-1.5">
                    ATS Calibrated Keywords:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeTemplate.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-[#F3F4F6] text-[#374151] text-[11px] font-medium border border-[#E5E7EB]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Bottom Card: Recruiter Seal */}
              <div className="mt-5 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#6B7280]">
                <div className="flex items-center gap-1.5 text-[#10B981] font-semibold text-[11px]">
                  <CheckCircle2 size={14} />
                  <span>100% Deterministic Formatting - No Parsing Dropouts</span>
                </div>
                <Link
                  href={`/resume-ai?template=${activeTemplate.id}`}
                  className="font-bold text-[#111827] hover:text-[#6941F5] inline-flex items-center gap-1 transition-colors text-[11px]"
                >
                  <span>Edit this in Builder</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            {/* Subtle background card stack effect for depth */}
            <div className="absolute -bottom-3 left-4 right-4 h-6 bg-slate-200/60 rounded-2xl -z-10 blur-xs" />
          </div>
        </div>
      </div>
    </section>
  );
}
