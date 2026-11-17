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
    <section id="jd-interactive-demo" className="py-20 sm:py-28 bg-white border-b border-[#E9E2FF] text-left">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto mb-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8EEFF] border border-[#2F5BFF]/20 text-[#2F5BFF] font-mono text-[11px] font-bold uppercase tracking-wider">
            <span>Job Description Calibration &amp; Fit Analysis</span>
            <span>&bull;</span>
            <span className="text-[#10B981]">Interactive Demo</span>
          </div>

          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0B1535] tracking-tight leading-[1.1] m-0 text-balance"
            style={{ fontWeight: 900, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
          >
            Match any job description. Penalize <span className="text-[#2F5BFF] underline decoration-[#2F5BFF]/30 underline-offset-8">keyword stuffing.</span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#4A5578] leading-relaxed max-w-2xl mx-auto m-0 text-balance">
            Paste any job description or select a role profile. Hirevix maps semantic keyword coverage and validates STAR rewrites against your genuine resume evidence.
          </p>
        </div>

        {/* Centered Preset Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          <span className="font-mono text-xs font-bold text-[#4A5578] mr-1 uppercase">
            Sample Requisitions:
          </span>
          {PRESETS.map((preset) => {
            const isSelected = selectedPreset.id === preset.id && !isStuffingSimulated;

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#2F5BFF] text-white shadow-soft-sm"
                    : "bg-[#F5F7FC] text-[#0B1535] border border-[#E9E2FF] hover:border-[#2F5BFF]/40"
                }`}
              >
                {preset.company.split("·")[0]} · {preset.role}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setIsStuffingSimulated(!isStuffingSimulated)}
            className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              isStuffingSimulated
                ? "bg-[#E5484D] text-white shadow-soft-sm"
                : "bg-[#F5A524]/10 text-[#F5A524] border border-[#F5A524]/30 hover:bg-[#F5A524]/20"
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Simulate Keyword Stuffing</span>
          </button>
        </div>

        {/* Stuffing Penalty Warning Alert */}
        {isStuffingSimulated && (
          <div className="mb-6 p-4 rounded-xl bg-[#F5A524]/10 border border-[#F5A524]/30 flex items-start gap-3 animate-in fade-in duration-200">
            <AlertTriangle className="w-5 h-5 text-[#F5A524] shrink-0 mt-0.5" />
            <div>
              <strong className="font-sans text-xs font-bold text-[#0B1535] block">
                Negative Keyword Stuffing Penalty (-22 ATS Readiness Points)
              </strong>
              <p className="font-sans text-xs text-[#4A5578] mt-0.5 leading-relaxed m-0">
                This resume attempts to repeat target keywords 11 times in white font or artificial lists. Modern ATS parsers (Taleo, Greenhouse) and human reviewers identify unnatural density and flag the application for rejection. Hirevix rewards honest context.
              </p>
            </div>
          </div>
        )}

        {/* 2-Column Demo Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Sample JD Text & Keyword Coverage Chips (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-soft-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
                <div>
                  <span className="font-display text-sm font-black text-[#0B1535] block">
                    Target Job Description (Sample)
                  </span>
                  <span className="font-mono text-[11px] text-[#4A5578]">
                    {selectedPreset.company} · {selectedPreset.role}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#E8EEFF] text-[#2F5BFF] border border-[#2F5BFF]/20">
                  AST Keyword Match
                </span>
              </div>

              {/* JD Text Display */}
              <div className="p-3.5 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] font-sans text-xs text-[#4A5578] leading-relaxed max-h-36 overflow-y-auto">
                {isStuffingSimulated
                  ? customText + " [REACT REACT REACT TYPESCRIPT TYPESCRIPT DOCKER DOCKER DOCKER REDIS REDIS]"
                  : customText}
              </div>

              {/* Keywords Categorized */}
              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                    <span className="text-[#10B981] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Matched Competencies ({selectedPreset.matchedKeywords.length})</span>
                    </span>
                    <span className="text-[#4A5578] text-[10px]">Verified in Resume</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPreset.matchedKeywords.map((kw, i) => (
                      <span
                        key={i}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20 font-semibold flex items-center gap-1"
                      >
                        <Check className="w-3 h-3" />
                        <span>{kw}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                    <span className="text-[#FF8A3D] flex items-center gap-1.5">
                      <X className="w-3.5 h-3.5" />
                      <span>Missing Requirements ({selectedPreset.missingKeywords.length})</span>
                    </span>
                    <span className="text-[#4A5578] text-[10px]">Can Learn on Job</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPreset.missingKeywords.map((kw, i) => (
                      <span
                        key={i}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-[#FF8A3D]/10 text-[#FF8A3D] border border-[#FF8A3D]/20 font-semibold"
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
            <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-soft-sm space-y-5">
              
              {/* Header with Readiness Score */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E9E2FF]">
                <div>
                  <span className="font-display text-sm font-black text-[#0B1535] block">
                    Grounded Job Match Readiness
                  </span>
                  <span className="font-mono text-[11px] text-[#4A5578]">
                    {isStuffingSimulated ? "Penalty active for keyword stuffing" : "Weighted against requisition requirements"}
                  </span>
                </div>

                <ReadinessRing
                  score={computedScore}
                  size="sm"
                  module="jobs"
                  label="Match"
                  showDelta={!isStuffingSimulated}
                  delta={isStuffingSimulated ? -22 : 8}
                />
              </div>

              {/* Before vs After Bullet Diff */}
              <div className="space-y-3">
                <span className="font-mono text-[11px] uppercase font-bold text-[#4A5578] block">
                  Real-Time Bullet Tailoring Diff
                </span>

                {/* Original Bullet */}
                <div className="p-3.5 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] text-xs">
                  <span className="font-mono text-[10px] font-bold text-[#E5484D] uppercase block mb-1">
                    Original Bullet (Passive &amp; Unquantified)
                  </span>
                  <p className="font-sans text-xs text-[#4A5578] line-through decoration-[#E5484D]/50 m-0">
                    &ldquo;{selectedPreset.originalBullet}&rdquo;
                  </p>
                </div>

                {/* Tailored Bullet with Highlighted Tokens */}
                <div className="p-3.5 rounded-xl bg-white border-2 border-[#10B981] shadow-soft-sm text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-[#10B981] uppercase flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>JD-Tailored Bullet (Google XYZ Format)</span>
                    </span>
                    <span className="font-mono text-[10px] text-[#10B981] font-semibold bg-[#10B981]/10 px-2 py-0.5 rounded-full">
                      +14 Match Pts
                    </span>
                  </div>

                  <p className="font-sans text-xs text-[#0B1535] leading-relaxed m-0">
                    &ldquo;{selectedPreset.tailoredBullet.prefix}
                    <span className="font-semibold bg-[#10B981]/15 text-[#10B981] px-1 rounded">
                      {selectedPreset.tailoredBullet.added}
                    </span>
                    {selectedPreset.tailoredBullet.middle}
                    <span className="font-semibold underline decoration-[#10B981]">
                      {selectedPreset.tailoredBullet.highlight}
                    </span>
                    {selectedPreset.tailoredBullet.suffix}&rdquo;
                  </p>

                  <div className="pt-2 border-t border-[#E9E2FF] flex items-center justify-between text-[11px]">
                    <EvidenceChip
                      source={selectedPreset.evidenceSource}
                      quote="Lighthouse score 96"
                      confidence={97}
                    />
                    <span className="font-mono text-[#4A5578]">Validated receipt</span>
                  </div>
                </div>
              </div>

              {/* Action Callout */}
              <div className="pt-2 flex items-center justify-between">
                <Link
                  href="/resume/analyze"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2F5BFF] hover:bg-[#5B84FF] active:bg-[#0A1F5C] text-white font-sans text-xs font-bold transition-all shadow-soft-sm hover:shadow-soft-md no-underline"
                >
                  <span>Upload &amp; tailor my resume</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </Link>
                <span className="font-mono text-[11px] text-[#4A5578]">100% Free · No Card</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default MasterJdInteractiveDemo;
