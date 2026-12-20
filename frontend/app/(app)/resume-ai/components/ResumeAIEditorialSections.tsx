"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Target,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Eye,
  FileText,
  Terminal,
  Layers,
  Cpu,
  Zap,
  Check,
  TrendingUp,
} from "lucide-react";

interface RoleKeywordBenchmark {
  role: string;
  category: string;
  shortTitle: string;
  matchScore: number;
  matchedKeywords: string[];
  missingKeywords: { keyword: string; impact: string; recommendation: string }[];
  targetCompanies: string[];
}

const BENCHMARKS: RoleKeywordBenchmark[] = [
  {
    role: "Staff Distributed Systems Engineer",
    category: "Cloud Infrastructure",
    shortTitle: "Staff SRE & Distributed Systems",
    matchScore: 94,
    matchedKeywords: ["Kubernetes", "Kafka", "Go / Rust", "Microservices", "High Availability", "Distributed Consensus"],
    missingKeywords: [
      { keyword: "eBPF Profiling", impact: "+4% ATS Match", recommendation: "Include kernel-level observability metrics in recent role" },
      { keyword: "CockroachDB / Spanner", impact: "+2% ATS Match", recommendation: "Specify multi-region relational database experience" },
    ],
    targetCompanies: ["Stripe", "Datadog", "Google Cloud", "Snowflake"],
  },
  {
    role: "Director of Product Management",
    category: "Enterprise SaaS",
    shortTitle: "Director of Product Management",
    matchScore: 96,
    matchedKeywords: ["Product-Led Growth", "SaaS Metrics (ARR/NRR)", "A/B Experimentation", "Roadmapping", "Executive Hiring"],
    missingKeywords: [
      { keyword: "Enterprise Pricing & Packaging", impact: "+3% ATS Match", recommendation: "Highlight tier restructuring and ACV expansion" },
      { keyword: "AI Agentic Workflows", impact: "+2% ATS Match", recommendation: "Demonstrate generative AI workflow integration" },
    ],
    targetCompanies: ["Atlassian", "Figma", "Salesforce", "Notion"],
  },
  {
    role: "Senior Corporate Finance Lead",
    category: "Strategic FP&A",
    shortTitle: "Corporate Finance & FP&A Lead",
    matchScore: 95,
    matchedKeywords: ["Corporate FP&A", "M&A Due Diligence", "Capital Allocation", "IFRS / US GAAP", "Variance Modeling"],
    missingKeywords: [
      { keyword: "Statutory ESG Reporting", impact: "+3% ATS Match", recommendation: "Add sustainability accounting disclosures (CSRD)" },
      { keyword: "Hyperion Automation", impact: "+2% ATS Match", recommendation: "Quantify hours saved in month-end close cycle" },
    ],
    targetCompanies: ["Goldman Sachs", "Deloitte", "BlackRock", "J.P. Morgan"],
  },
];

interface ResumeAIEditorialSectionsProps {
  onScrollToUpload?: () => void;
}

export function ResumeAIEditorialSections({ onScrollToUpload }: ResumeAIEditorialSectionsProps) {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);
  const [viewerMode, setViewerMode] = useState<"parser" | "eyetracking">("parser");

  const benchmark = BENCHMARKS[selectedRoleIdx];

  return (
    <div className="space-y-16 sm:space-y-20 pt-6 pb-20 bg-[#FFFFFF] text-[#171717]">
      
      {/* ─────────────────────────────────────────────────────────────
          MODULE 1 - INTERACTIVE TARGET ROLE & KEYWORD GAP SIMULATOR
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-10 shadow-sm space-y-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E6E1EC]">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F5F2] text-[#28252D] text-xs font-bold font-mono uppercase tracking-wider border border-[#E6E1EC]/35">
                <Target size={13} />
                <span>Domain Semantic Alignment</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171717] tracking-tight font-sans">
                Real-Time Keyword &amp; Competency Gap Simulation
              </h2>
              <p className="text-xs sm:text-sm text-[#5F5F5F] max-w-xl">
                See how Hirevix. calculates semantic match density against real job requisitions without artificial keyword stuffing.
              </p>
            </div>

            {/* Role Switcher with Full Clean Titles */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {BENCHMARKS.map((b, i) => (
                <button
                  key={b.role}
                  type="button"
                  onClick={() => setSelectedRoleIdx(i)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border ${
                    selectedRoleIdx === i
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                      : "bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#5F5F5F] hover:text-[#171717] border-[#E6E1EC]"
                  }`}
                >
                  {b.shortTitle}
                </button>
              ))}
            </div>
          </div>

          {/* Benchmark Metrics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Col: Match Score & Companies */}
            <div className="lg:col-span-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] p-5 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#171717] block">{benchmark.role}</span>
                  <span className="text-[11px] text-[#5F5F5F]">{benchmark.category}</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-[#2F6B57]/10 text-[#2F6B57] font-mono font-bold text-sm border border-[#2F6B57]/20">
                  {benchmark.matchScore}% Match
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-[#5F5F5F] block mb-2">
                  Target Calibrated Portals:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {benchmark.targetCompanies.map((comp, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-medium text-[#171717] shadow-2xs"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#2F6B57]/10 border border-[#2F6B57]/20 text-xs text-[#2F6B57] leading-relaxed">
                <span className="font-bold block mb-0.5 text-[#171717]">✓ ATS Verification:</span>
                Matches standard Workday &amp; Greenhouse skill ontologies with zero parser friction.
              </div>
            </div>

            {/* Right Col: Matched vs Missing Keywords */}
            <div className="lg:col-span-8 space-y-5">
              {/* Matched Keywords */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#2F6B57]">
                  <CheckCircle2 size={15} />
                  <span>Verified Competencies Detected in Resume:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {benchmark.matchedKeywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-[#2F6B57]/10 border border-[#2F6B57]/20 text-[#2F6B57] text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Check size={13} className="text-[#2F6B57]" />
                      <span>{kw}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing High-Priority Keywords */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#B7791F]">
                  <AlertTriangle size={15} className="text-[#B7791F]" />
                  <span>High-Priority Gaps &bull; Recommended to Boost Interview Rate:</span>
                </div>
                <div className="space-y-2">
                  {benchmark.missingKeywords.map((gap, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-bold text-[#171717]">{gap.keyword}</span>
                        <span className="text-[#5F5F5F] ml-2">&bull; {gap.recommendation}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-[#F7F5F2] font-mono font-bold text-[#28252D] border border-[#5F4A8B]/20 text-[11px] shrink-0">
                        {gap.impact}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          MODULE 2 - MACHINE PARSER TERMINAL VS. 6-SECOND RECRUITER HEATMAP
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-[#5F4A8B] text-white p-6 sm:p-10 shadow-2xl border border-white/10 space-y-8">
          
          {/* Module Header & View Mode Switcher */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#287A55] font-bold uppercase tracking-wider">
                <Cpu size={14} />
                <span>Machine Inspection Suite</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-sans text-white">
                How Machines &amp; Humans Actually Scan Your Resume
              </h3>
            </div>

            <div className="flex items-center p-1 rounded-xl bg-white/10 border border-white/15">
              <button
                type="button"
                onClick={() => setViewerMode("parser")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewerMode === "parser"
                    ? "bg-[#5F4A8B] text-white shadow-xs"
                    : "text-[#F1EFEC]/70 hover:text-white"
                }`}
              >
                ATS Parser Terminal (OCR)
              </button>
              <button
                type="button"
                onClick={() => setViewerMode("eyetracking")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewerMode === "eyetracking"
                    ? "bg-[#5F4A8B] text-white shadow-xs"
                    : "text-[#F1EFEC]/70 hover:text-white"
                }`}
              >
                6-Second Recruiter F-Pattern
              </button>
            </div>
          </div>

          {/* Interactive Screen Display */}
          {viewerMode === "parser" ? (
            <div className="rounded-2xl bg-[#0F0B0C] border border-white/10 p-5 sm:p-7 font-mono text-xs text-[#287A55] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[11px] text-white/50">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="ml-2 font-mono text-white">WORKDAY_OCR_EXTRACTION_BUFFER.raw</span>
                </div>
                <span className="text-[#287A55] font-bold">100% PARSE ACCURACY &bull; ZERO DROPOUTS</span>
              </div>

              <div className="space-y-2 leading-relaxed text-white/80 overflow-x-auto">
                <p className="text-[#287A55] font-bold">&gt; EXTRACTED_ENTITY_MAP: CANDIDATE_NAME: &quot;Elena Rostova&quot; | SENIORITY: &quot;Staff Infrastructure&quot;</p>
                <p>&gt; PARSED_SECTION [EXPERIENCE.0]: &quot;Senior Lead Infrastructure Engineer @ Stripe (2021-Present)&quot;</p>
                <p className="text-white">&gt; PARSED_BULLET.0.0: &quot;Architected multi-region Kafka streaming cluster handling 14M events/min, reducing p99 tail latency by 42% and saving $340K in annual cloud compute.&quot;</p>
                <p className="text-[#287A55]">&gt;&gt; DETECTED_METRICS: [QUANTITY: &quot;14M events/min&quot;, LATENCY: &quot;42%&quot;, FINANCIAL: &quot;$340,000&quot;] &bull; STATUS: VALIDATED</p>
                <p>&gt; PARSED_SECTION [EDUCATION]: &quot;B.S. in Computer Science - UC Berkeley (Magna Cum Laude)&quot;</p>
                <p className="text-white/60">&gt; VERIFICATION_LOG: Single-column OCR stream confirmed. 0 table collisions. 0 font encoding traps.</p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#FFFFFF] text-[#171717] p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#28252D]">
                  <Eye size={15} />
                  <span>Recruiter F-Pattern Heatmap Simulation (6.2 Seconds Average Scan)</span>
                </div>
                <span className="text-xs font-mono font-bold text-[#2F6B57] bg-[#2F6B57]/10 px-2.5 py-0.5 rounded border border-[#2F6B57]/20">
                  Optimal Shortlist Pattern
                </span>
              </div>

              <div className="space-y-4 text-left">
                {/* Zone 1: Top Name & Role */}
                <div className="p-3.5 rounded-xl bg-[#F7F5F2] border border-[#5F4A8B]/20 text-xs">
                  <div className="flex items-center justify-between font-bold text-[#28252D] mb-1">
                    <span>HOTSPOT 1 (0.8s): Candidate Identity &amp; Title</span>
                    <span className="text-[10px] bg-[#FFFFFF] px-2 py-0.5 rounded text-[#28252D] font-mono border border-[#5F4A8B]/20">100% Gaze Fixation</span>
                  </div>
                  <p className="text-[#5F5F5F] leading-snug">
                    Recruiter instantly anchors on your current title (&quot;Staff Distributed Systems Engineer&quot;) and verified pedigree.
                  </p>
                </div>

                {/* Zone 2: Recent Role Top Bullet */}
                <div className="p-3.5 rounded-xl bg-[#FEF8D4] border border-[#E6E1EC]/35 text-xs">
                  <div className="flex items-center justify-between font-bold text-amber-950 mb-1">
                    <span>HOTSPOT 2 (2.4s): Most Recent Impact Bullet</span>
                    <span className="text-[10px] bg-[#FFFFFF] px-2 py-0.5 rounded text-[#5F4A8B] font-mono border border-[#E6E1EC]/35">High Fixation Depth</span>
                  </div>
                  <p className="text-[#5F5F5F] leading-snug">
                    Eyes track directly to the first number: &quot;14M events/min, reducing latency by 42%&quot;. Measurable proof triggers the shortlist decision.
                  </p>
                </div>

                {/* Zone 3: Core Skill Pillars */}
                <div className="p-3.5 rounded-xl bg-[#2F6B57]/10 border border-[#2F6B57]/20 text-xs">
                  <div className="flex items-center justify-between font-bold text-[#2F6B57] mb-1">
                    <span>HOTSPOT 3 (1.2s): Scannable Competency Badges</span>
                    <span className="text-[10px] bg-[#FFFFFF] px-2 py-0.5 rounded text-[#2F6B57] font-mono border border-[#2F6B57]/20">Rapid Scan Zone</span>
                  </div>
                  <p className="text-[#5F5F5F] leading-snug">
                    Clean categorization (Go, Kubernetes, Kafka) allows instant technical stack validation in under 2 seconds.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          MODULE 3 - 28-POINT DETERMINISTIC ARCHITECTURE CHECKLIST
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-10 shadow-sm space-y-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] tracking-tight font-sans">
              The 28-Point Deterministic Evaluation Architecture
            </h3>
            <p className="text-xs sm:text-sm text-[#5F5F5F]">
              Every resume uploaded to Resume Forge is evaluated across 4 rigorous technical layers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "1. Parsing & Flow Structure",
                score: "100%",
                items: ["Single-column flow without text drops", "Standard UTF-8 font glyph encoding", "Zero floating text containers", "Consistent chronological dating"],
              },
              {
                title: "2. XYZ Metric Density",
                score: "96%",
                items: ["STAR / XYZ formula consistency", "Dollar/percentage validation", "Strong active verbs (no 'assisted with')", "Concise 18-26 words per bullet"],
              },
              {
                title: "3. Skill & Role Taxonomy",
                score: "98%",
                items: ["Core industry competency coverage", "Acronym & full-form pairing", "Zero invisible white-text spam", "Target job description alignment"],
              },
              {
                title: "4. Recruiter Readability",
                score: "99%",
                items: ["6-second optical F-pattern hierarchy", "Balanced margins and whitespace", "Single/two page overflow prevention", "Prominent professional presence URLs"],
              },
            ].map((col, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-4 text-left"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
                  <span className="text-xs font-bold text-[#171717]">{col.title}</span>
                  <span className="text-xs font-mono font-bold text-[#2F6B57] bg-[#2F6B57]/10 px-2 py-0.5 rounded border border-[#2F6B57]/20">
                    {col.score}
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-[#5F5F5F]">
                  {col.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={13} className="text-[#2F6B57] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          MODULE 4 - FAST-TRACK ACTION CALLOUT (DEEP BURGUNDY LUXURY)
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div 
          style={{
            background: "linear-gradient(135deg, #430011 0%, #000000 60%, #28252D 100%)",
          }}
          className="rounded-3xl text-white p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Ready to verify your resume against enterprise ATS standards?
            </h3>
            <p className="text-sm text-[#F1EFEC]/80 leading-relaxed">
              Upload your resume for an instant audit, or explore our certified ATS templates in the builder.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onScrollToUpload}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#28252D] text-xs font-bold transition-all shadow-md cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>Upload Your Resume Free</span>
                <ArrowRight size={14} />
              </button>
              <Link
                href="/resume/builder"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-black/20 hover:bg-black/30 text-white border border-white/20 text-xs font-bold transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Open Resume Builder</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
