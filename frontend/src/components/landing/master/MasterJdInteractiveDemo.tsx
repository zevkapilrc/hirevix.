"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Check,
  X,
  Layers,
  RotateCcw,
  Target,
} from "lucide-react";
import { ReadinessRing } from "@/src/components/ui/ReadinessRing";
import { EvidenceChip } from "@/src/components/ui/EvidenceChip";

interface JDPreset {
  id: string;
  role: string;
  company: string;
  text: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  baseScore: number;
  originalBullet: string;
  tailoredBullet: {
    prefix: string;
    added: string;
    middle: string;
    highlight: string;
    suffix: string;
  };
  evidenceSource: string;
}

const PRESETS: JDPreset[] = [
  {
    id: "razorpay",
    role: "Frontend Engineer",
    company: "Razorpay · Bengaluru",
    text: "We are seeking a Frontend Engineer proficient in React 18, TypeScript, and micro-frontend architecture. Experience with bundle optimization, Tailwind CSS, Lighthouse performance tuning, and state management (Zustand or Redux) is required. You will build merchant checkout experiences handling high transaction volumes.",
    matchedKeywords: ["React 18", "TypeScript", "Tailwind CSS", "Lighthouse", "Micro-frontends"],
    missingKeywords: ["Zustand", "High-Volume Checkout"],
    baseScore: 84,
    originalBullet: "Developed merchant checkout components using React.",
    tailoredBullet: {
      prefix: "Engineered 24 modular checkout components using ",
      added: "React 18 & TypeScript",
      middle: ", cutting bundle size by 28% and boosting Lighthouse score to ",
      highlight: "96 across high-volume merchant flows",
      suffix: ".",
    },
    evidenceSource: "Experience · Line 12",
  },
  {
    id: "swiggy",
    role: "Backend Developer",
    company: "Swiggy · Core Platform",
    text: "Looking for a Backend SDE to engineer low-latency REST microservices using Node.js, FastAPI, or Go. Must demonstrate strong SQL optimization (PostgreSQL indexing), Redis caching strategies, and Docker container deployment. You will own dispatch order telemetry pipelines.",
    matchedKeywords: ["Node.js", "PostgreSQL Indexing", "REST APIs", "Docker"],
    missingKeywords: ["Redis Caching", "Go / Golang"],
    baseScore: 78,
    originalBullet: "Built REST APIs for order backend and maintained PostgreSQL tables.",
    tailoredBullet: {
      prefix: "Architected 6 low-latency REST microservices in ",
      added: "Node.js & PostgreSQL",
      middle: ", optimizing multi-table indexes to achieve ",
      highlight: "p95 response times under 42ms for dispatch telemetry",
      suffix: ".",
    },
    evidenceSource: "Experience · Line 19",
  },
  {
    id: "zoho",
    role: "Full Stack Engineer",
    company: "Zoho Corporation · Chennai",
    text: "Join our core product engineering team. Strong foundations in JavaScript, single-column DOM architectures, automated test suites (Playwright/Jest), and RESTful client-server contracts. Experience deploying web apps and conducting code reviews.",
    matchedKeywords: ["JavaScript", "Playwright", "REST Contracts", "Test Automation"],
    missingKeywords: ["Java Core", "Enterprise CRM"],
    baseScore: 82,
    originalBullet: "Wrote unit tests and assisted in bug fixing for web portal.",
    tailoredBullet: {
      prefix: "Authored 45+ end-to-end regression tests using ",
      added: "Playwright & TypeScript",
      middle: ", raising test coverage from 64% to 92% and preventing ",
      highlight: "18 staging release regressions",
      suffix: ".",
    },
    evidenceSource: "Projects · Line 34",
  },
];

export function MasterJdInteractiveDemo() {
  const [selectedPreset, setSelectedPreset] = useState<JDPreset>(PRESETS[0]);
  const [customText, setCustomText] = useState<string>(PRESETS[0].text);
  const [isStuffingSimulated, setIsStuffingSimulated] = useState<boolean>(false);

  const handleSelectPreset = (preset: JDPreset) => {
    setSelectedPreset(preset);
    setCustomText(preset.text);
    setIsStuffingSimulated(false);
  };

  const computedScore = isStuffingSimulated
    ? Math.max(35, selectedPreset.baseScore - 22)
    : selectedPreset.baseScore;

  return (
    <section id="jd-interactive-demo" className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-border-light select-none text-left relative overflow-hidden">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-35 pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto mb-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-sage-200 text-forest-700 text-xs font-mono font-bold uppercase tracking-wider">
            <Target className="w-3.5 h-3.5" />
            <span>Job Requisition Calibration · Interactive Demo</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 tracking-tight leading-[1.08] m-0 font-display">
            Match any job description. Penalize{" "}
            <span className="text-[#5F4A8B]">
              keyword stuffing.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 leading-relaxed max-w-2xl mx-auto m-0 font-medium">
            Paste any job description or select a role profile. Hirevix. maps semantic keyword coverage and validates STAR rewrites against your genuine resume evidence.
          </p>
        </div>

        {/* Centered Preset Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          <span className="font-mono text-xs font-bold text-ink-500 mr-1 uppercase">
            Sample Requisitions:
          </span>
          {PRESETS.map((preset) => {
            const isSelected = selectedPreset.id === preset.id && !isStuffingSimulated;

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "btn-glow-primary text-white shadow-xs"
                    : "bg-[#FFFFFF] text-ink-800 border border-border-light hover:border-sage-400"
                }`}
              >
                {preset.company.split("·")[0]} · {preset.role}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setIsStuffingSimulated(!isStuffingSimulated)}
            className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              isStuffingSimulated
                ? "bg-rose-600 text-white shadow-xs"
                : "bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35 hover:bg-[#FEF8D4]"
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Simulate Keyword Stuffing</span>
          </button>
        </div>

        {/* Stuffing Penalty Warning Alert */}
        {isStuffingSimulated && (
          <div className="mb-6 p-4 rounded-2xl bg-[#FEF8D4] border border-[#E6E1EC]/35 flex items-start gap-3 animate-in fade-in duration-200">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-sans text-xs font-bold text-ink-950 block">
                Negative Keyword Stuffing Penalty (-22 ATS Readiness Points)
              </strong>
              <p className="font-sans text-xs text-ink-600 mt-0.5 leading-relaxed m-0 font-medium">
                This resume attempts to repeat target keywords 11 times in white font or artificial lists. Modern ATS parsers (Taleo, Greenhouse) and human reviewers identify unnatural density and flag the application for rejection. Hirevix. rewards honest context.
              </p>
            </div>
          </div>
        )}

        {/* 2-Column Demo Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Sample JD Text & Keyword Coverage Chips (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            <div className="p-6 rounded-3xl bg-[#FFFFFF]/95/95 border border-border-light shadow-xl  space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border-light">
                <div>
                  <span className="font-display text-sm font-bold text-ink-950 block">
                    Target Job Description (Sample)
                  </span>
                  <span className="font-mono text-[11px] text-ink-500">
                    {selectedPreset.company} · {selectedPreset.role}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-forest-700 border border-sage-200">
                  AST Keyword Match
                </span>
              </div>

              {/* JD Text Display */}
              <div className="p-3.5 rounded-2xl bg-sage-50/70 border border-border-light font-sans text-xs text-ink-600 leading-relaxed max-h-36 overflow-y-auto font-medium">
                {isStuffingSimulated
                  ? customText + " [REACT REACT REACT TYPESCRIPT TYPESCRIPT DOCKER DOCKER DOCKER REDIS REDIS]"
                  : customText}
              </div>

              {/* Keywords Categorized */}
              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                    <span className="text-emerald-600 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Matched Competencies ({selectedPreset.matchedKeywords.length})</span>
                    </span>
                    <span className="text-ink-400 text-[10px]">Verified in Resume</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPreset.matchedKeywords.map((kw, i) => (
                      <span
                        key={i}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-xl bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6] font-bold flex items-center gap-1"
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                        <span>{kw}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                    <span className="text-amber-600 flex items-center gap-1.5">
                      <X className="w-3.5 h-3.5" />
                      <span>Missing Requirements ({selectedPreset.missingKeywords.length})</span>
                    </span>
                    <span className="text-ink-400 text-[10px]">Can Learn on Job</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPreset.missingKeywords.map((kw, i) => (
                      <span
                        key={i}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-xl bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35 font-bold"
                      >
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Live Match Gauge + Real-Time Bullet Diff (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            <div className="p-6 rounded-3xl bg-[#FFFFFF]/95/95 border border-border-light shadow-xl  space-y-5">
              
              {/* Header with Readiness Score */}
              <div className="flex items-center justify-between pb-4 border-b border-border-light">
                <div>
                  <span className="font-display text-sm font-bold text-ink-950 block">
                    Grounded Job Match Readiness
                  </span>
                  <span className="font-mono text-[11px] text-ink-500">
                    {isStuffingSimulated ? "Penalty active for keyword stuffing" : "Weighted against requisition requirements"}
                  </span>
                </div>

                <ReadinessRing
                  score={computedScore}
                  size={60}
                  module="jobs"
                  label="Match"
                  showDelta={!isStuffingSimulated}
                  delta={isStuffingSimulated ? -22 : 8}
                />
              </div>

              {/* Before vs After Bullet Diff */}
              <div className="space-y-3">
                <span className="font-mono text-[11px] uppercase font-bold text-ink-500 block">
                  Real-Time Bullet Tailoring Diff
                </span>

                {/* Original Bullet */}
                <div className="p-3.5 rounded-2xl bg-sage-50/70 border border-border-light text-xs">
                  <span className="font-mono text-[10px] font-bold text-[#B74747] uppercase block mb-1">
                    Original Bullet (Passive &amp; Unquantified)
                  </span>
                  <p className="font-sans text-xs text-ink-500 line-through decoration-rose-500/50 m-0 font-medium">
                    &ldquo;{selectedPreset.originalBullet}&rdquo;
                  </p>
                </div>

                {/* Tailored Bullet with Highlighted Tokens */}
                <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border-2 border-emerald-500/70 shadow-xs text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-[#287A55] uppercase flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>JD-Tailored Bullet (Google XYZ Format)</span>
                    </span>
                    <span className="font-mono text-[10px] text-[#287A55] font-bold bg-[#ECF5F0] px-2 py-0.5 rounded-full">
                      +14 Match Pts
                    </span>
                  </div>

                  <p className="font-sans text-xs text-ink-950 leading-relaxed m-0 font-medium">
                    &ldquo;{selectedPreset.tailoredBullet.prefix}
                    <span className="font-bold bg-[#ECF5F0] text-[#287A55] px-1 rounded">
                      {selectedPreset.tailoredBullet.added}
                    </span>
                    {selectedPreset.tailoredBullet.middle}
                    <span className="font-bold text-[#287A55] underline decoration-emerald-500">
                      {selectedPreset.tailoredBullet.highlight}
                    </span>
                    {selectedPreset.tailoredBullet.suffix}&rdquo;
                  </p>

                  <div className="pt-2 border-t border-border-light flex items-center justify-between text-[11px]">
                    <EvidenceChip
                      source={selectedPreset.evidenceSource}
                      quote="Lighthouse score 96"
                      confidence={97}
                    />
                    <span className="font-mono text-ink-500 font-semibold">Validated receipt</span>
                  </div>
                </div>
              </div>

              {/* Action Callout */}
              <div className="pt-2 flex items-center justify-between">
                <Link
                  href="/resume/analyzer"
                  className="btn-glow-primary btn-sheen inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs font-bold transition-all shadow-md no-underline cursor-pointer group"
                >
                  <span>Upload &amp; tailor my resume</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <span className="font-mono text-[11px] text-ink-500 font-semibold">100% Free · No Card</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default MasterJdInteractiveDemo;
