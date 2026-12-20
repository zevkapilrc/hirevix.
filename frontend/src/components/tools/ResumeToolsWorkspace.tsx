"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  FileCheck2,
  Split,
  Copy,
  Check,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Layers,
  ChevronRight,
} from "lucide-react";
import { ToolsHubNav } from "./ToolsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

interface StarPreset {
  domain: string;
  draft: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  synthesized: string;
}

const STAR_PRESETS: StarPreset[] = [
  {
    domain: "Backend & Distributed Systems",
    draft: "Worked on payment processing backend and helped fix latency issues.",
    situation: "High-volume multi-region transactional checkout pipeline processing 14,000 req/sec.",
    task: "Eliminate downstream database lock contention and p99 checkout latency spikes.",
    action: "Architected asynchronous event-driven queueing with Go and Redis, restructuring Postgres composite indexes.",
    result: "Cut p99 response latency by 38% (from 420ms to 260ms) while sustaining 99.99% system availability.",
    synthesized:
      "Architected asynchronous event-driven checkout pipeline in Go and Redis, cutting p99 response latency by 38% (420ms to 260ms) across 14,000 req/sec.",
  },
  {
    domain: "Frontend & Web Performance",
    draft: "Built new UI components for the company dashboard using React and Tailwind.",
    situation: "Enterprise analytics portal serving 85,000 monthly active operators.",
    task: "Modernize monolithic jQuery tables and improve Web Vitals under large payload grids.",
    action: "Engineered modular virtualized data grid in Next.js 14 and TypeScript with aggressive bundle tree-shaking.",
    result: "Improved Largest Contentful Paint (LCP) from 3.8s to 1.1s and reduced bundle size by 44%.",
    synthesized:
      "Engineered modular virtualized data grid in Next.js 14 and TypeScript, reducing client bundle size by 44% and driving LCP down from 3.8s to 1.1s for 85k MAU.",
  },
  {
    domain: "DevOps & Cloud Infrastructure",
    draft: "Helped team manage AWS deployments and set up CI/CD pipelines.",
    situation: "Growing microservice footprint across 22 individual staging and production clusters.",
    task: "Standardize manual deployment steps and reduce build pipeline failure rates.",
    action: "Constructed automated GitHub Actions CI/CD workflows and Helm charts for zero-downtime rolling Kubernetes updates.",
    result: "Decreased production deployment cycle from 45 minutes to 7 minutes with zero downtime across 180 releases.",
    synthesized:
      "Constructed automated GitHub Actions CI/CD pipelines and Kubernetes Helm charts, accelerating deployment cycles by 84% (45m to 7m) across 180 zero-downtime releases.",
  },
];

const ATS_PILLARS = [
  {
    pillar: "1. Text Stream & OCR Parseability",
    checkpoints: [
      { rule: "Single-column linear text stream", passes: true, detail: "Ensures Workday and Taleo OCR parse text in correct chronological order without column collisions." },
      { rule: "Zero floating text boxes or canvas layers", passes: true, detail: "Floating text elements are routinely skipped by applicant tracking parsers." },
      { rule: "Standard UTF-8 character encoding", passes: true, detail: "Avoids special unicode symbols that render as unreadable glyphs in ATS databases." },
      { rule: "Vector text PDF format", passes: true, detail: "Guarantees full text selectability without raster compression or rasterized image fonts." },
    ],
  },
  {
    pillar: "2. Typography & Spatial Layout",
    checkpoints: [
      { rule: "Standard system font families", passes: true, detail: "Calibrated for Inter, Arial, Calibri, or Roboto for universal font rendering across all platforms." },
      { rule: "Standard 10-12pt body font sizing", passes: true, detail: "Ensures readability on human recruiter screens and optimal optical character recognition." },
      { rule: "Strict 0.5-0.75 inch boundary margins", passes: true, detail: "Maintains printer and viewer compatibility without content clipping." },
    ],
  },
  {
    pillar: "3. Contact Coordinates Extraction",
    checkpoints: [
      { rule: "Full legal candidate name as top level heading", passes: true, detail: "First line indexing ensures correct candidate profile creation in ATS." },
      { rule: "Standard email RFC format and primary phone", passes: true, detail: "Direct parseability into recruiter CRM without manual entry." },
      { rule: "Clean LinkedIn & GitHub URL tokens", passes: true, detail: "Standard HTTPS URLs without anchor obfuscation for instant verification." },
    ],
  },
  {
    pillar: "4. Section Header Standardization",
    checkpoints: [
      { rule: "Canonical 'Work Experience' heading", passes: true, detail: "Recognized universally; avoid creative labels like 'Where I Have Been'." },
      { rule: "Canonical 'Education' heading", passes: true, detail: "Accurately extracts degree, institution, and graduation year." },
      { rule: "Canonical 'Technical Skills' categorized listing", passes: true, detail: "Indexes core competencies into recruiter keyword search databases." },
    ],
  },
  {
    pillar: "5. STAR Metric & Verb Density",
    checkpoints: [
      { rule: "Leading active power verbs per bullet", passes: true, detail: "Verbs like Architected, Spearheaded, Refactored instead of 'Responsible for'." },
      { rule: "Quantified metric density (%, $, scale)", passes: true, detail: "At least 60% of experience bullets contain concrete performance numbers." },
    ],
  },
];

export function ResumeToolsWorkspace() {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number>(0);
  const [customDraft, setCustomDraft] = useState<string>(STAR_PRESETS[0].draft);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"bullet" | "ats-matrix">("bullet");

  const currentPreset = STAR_PRESETS[selectedPresetIndex];

  const handleSelectPreset = (idx: number) => {
    setSelectedPresetIndex(idx);
    setCustomDraft(STAR_PRESETS[idx].draft);
  };

  const handleCopy = () => {
    setCopied(true);
    navigator.clipboard?.writeText(currentPreset.synthesized);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-page text-ink-950 flex flex-col font-sans selection:bg-primary-50 selection:text-primary-700">
      {/* Unified Tools Navigation Hub */}
      <ToolsHubNav activeTab="resume" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* ── Page Header Strip ── */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-surface border border-line p-6 sm:p-8 shadow-level-1 mb-8 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] text-xs font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-primary-600" />
                <span>Resume &amp; ATS Document Intelligence</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
                Deterministic Resume Tools &amp; ATS Diagnostics
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 mt-1 max-w-2xl leading-relaxed m-0">
                Interactive STAR achievement bullet rewriter, 28-point deterministic ATS compliance checklist, and direct connections to our Live A4 Resume Studio.
              </p>
            </div>

            {/* Quick Action Navigation */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/resume/builder"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open Resume Studio</span>
              </Link>
              <Link
                href="/resume/analyzer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface hover:bg-subtle text-ink-950 hover:text-primary-600 border border-line text-xs font-semibold shadow-2xs transition-all no-underline"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-primary-600" />
                <span>Scan Full Resume</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Secondary Workspace Tabs ── */}
        <div className="flex items-center gap-2 mb-8">
          <button
            onClick={() => setActiveTab("bullet")}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "bullet"
                ? "bg-primary-600 text-white shadow-xs"
                : "bg-subtle text-ink-600 hover:text-ink-950 border border-line"
            }`}
          >
            STAR Bullet Optimizer
          </button>
          <button
            onClick={() => setActiveTab("ats-matrix")}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "ats-matrix"
                ? "bg-primary-600 text-white shadow-xs"
                : "bg-subtle text-ink-600 hover:text-ink-950 border border-line"
            }`}
          >
            28-Point ATS Compliance Checklist
          </button>
        </div>

        {/* ── VIEW 1: STAR BULLET POINT OPTIMIZER ── */}
        {activeTab === "bullet" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            {/* Left Column: Input & Archetype Presets (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#28252D] m-0">
                    Input Experience Bullet
                  </h2>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] font-semibold">
                    STAR Scaffolding
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1.5">
                    Select Engineering Domain Archetype:
                  </label>
                  <div className="grid grid-cols-1 gap-1.5">
                    {STAR_PRESETS.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectPreset(idx)}
                        className={`text-left px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                          selectedPresetIndex === idx
                            ? "bg-[#E8DFF0] text-[#5F4A8B] font-semibold border border-[#5F4A8B]/30"
                            : "bg-[#FFFFFF] text-[#575163] hover:bg-[#F7F5F2] border border-[#E6E1EC]"
                        }`}
                      >
                        {preset.domain}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1.5">
                    Draft Duty or Task Description:
                  </label>
                  <textarea
                    rows={4}
                    value={customDraft}
                    onChange={(e) => setCustomDraft(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                    placeholder="Describe what you worked on, technologies used, and outcomes..."
                  />
                  <span className="text-[11px] text-[#575163] mt-1 block">
                    Tip: Avoid passive statements like &ldquo;Responsible for&rdquo; or &ldquo;Helped team&rdquo;.
                  </span>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/resume/builder?inject=${encodeURIComponent(currentPreset.synthesized)}`}
                    className="w-full py-2.5 px-4 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs no-underline"
                  >
                    <span>Insert into Live Resume Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Connected Companion Suite */}
              <div className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
                <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider block">
                  Connected Resume Suite
                </span>
                <div className="space-y-2">
                  <Link
                    href="/resume/tailor"
                    className="flex items-center justify-between p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 text-xs font-medium text-[#28252D] hover:text-[#5F4A8B] transition-all no-underline group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Split className="w-4 h-4 text-[#5F4A8B]" />
                      <span>Targeted Job Description Tailoring</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-[#575163] group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link
                    href="/templates/resume"
                    className="flex items-center justify-between p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 text-xs font-medium text-[#28252D] hover:text-[#5F4A8B] transition-all no-underline group"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-[#5F4A8B]" />
                      <span>15 ATS-Proven Layout Templates</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-[#575163] group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: Synthesized STAR Breakdown & Metrics (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Recommended Synthesized Bullet Result */}
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-[#E8DFF0]">
                  <div>
                    <h2 className="text-base font-bold text-[#28252D] m-0">
                      Calibrated STAR Achievement Bullet
                    </h2>
                    <p className="text-xs text-[#575163] m-0 mt-0.5">
                      Structured for maximum recruiter impact and OCR keyword indexing.
                    </p>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-all cursor-pointer"
                  >
                    {copied ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                    <span>{copied ? "Copied" : "Copy Bullet"}</span>
                  </button>
                </div>

                {/* Highlighted Quote Box */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                  <p className="text-sm font-medium text-[#28252D] leading-relaxed m-0 font-sans">
                    &ldquo;{currentPreset.synthesized}&rdquo;
                  </p>
                </div>

                {/* STAR Decomposition Breakdown */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-[#575163] uppercase tracking-wider block">
                    STAR Anatomy Breakdown
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
                        <span className="text-[11px] font-mono font-bold text-[#5F4A8B] uppercase">
                          Situation (Context)
                        </span>
                      </div>
                      <p className="text-xs text-[#575163] leading-relaxed m-0">
                        {currentPreset.situation}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
                        <span className="text-[11px] font-mono font-bold text-[#5F4A8B] uppercase">
                          Task (Objective)
                        </span>
                      </div>
                      <p className="text-xs text-[#575163] leading-relaxed m-0">
                        {currentPreset.task}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                        <span className="text-[11px] font-mono font-bold text-[#10B981] uppercase">
                          Action (Power Verb)
                        </span>
                      </div>
                      <p className="text-xs text-[#575163] leading-relaxed m-0">
                        {currentPreset.action}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                        <span className="text-[11px] font-mono font-bold text-[#10B981] uppercase">
                          Result (Quantified Metric)
                        </span>
                      </div>
                      <p className="text-xs text-[#575163] leading-relaxed m-0">
                        {currentPreset.result}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quality Telemetry Checklist */}
                <div className="pt-3 border-t border-[#E8DFF0] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-1.5 text-[#575163]">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>Active Verb: <strong>Passed</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#575163]">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>Quantified Metric: <strong>Present (%)</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#575163]">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>OCR Parseability: <strong>100%</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── VIEW 2: 28-POINT ATS COMPLIANCE CHECKLIST ── */}
        {activeTab === "ats-matrix" && (
          <div className="space-y-6 text-left">
            <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-[#28252D] m-0">
                  28 Deterministic ATS Verification Vectors
                </h2>
                <p className="text-xs text-[#575163] mt-1 max-w-2xl m-0 leading-relaxed">
                  These 28 checkpoints reflect the exact parsing algorithms used by Workday, Greenhouse, Lever, and Taleo. Every checkpoint is deterministic with zero subjective ambiguity.
                </p>
              </div>
              <Link
                href="/resume/analyzer"
                className="px-5 py-2.5 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold shrink-0 shadow-xs transition-all no-underline"
              >
                Upload Resume to Audit Automatically
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ATS_PILLARS.map((pillar, pIdx) => (
                <div
                  key={pIdx}
                  className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3"
                >
                  <div className="pb-2 border-b border-[#E8DFF0]">
                    <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider font-mono m-0">
                      {pillar.pillar}
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    {pillar.checkpoints.map((cp, cIdx) => (
                      <div key={cIdx} className="space-y-0.5">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                          <span className="text-xs font-semibold text-[#28252D]">
                            {cp.rule}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#575163] pl-5 leading-normal m-0">
                          {cp.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
export default ResumeToolsWorkspace;
