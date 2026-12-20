"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Upload,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  FileText,
  Sliders,
  Sparkles,
  Search,
  Cpu,
  Target,
  ChevronRight,
  Zap,
} from "lucide-react";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

interface SampleCandidate {
  name: string;
  role: string;
  filename: string;
  score: number;
  percentile: string;
  checksPassed: string;
  bulletLead: string;
  bulletMetric: string;
  bulletTail: string;
  bulletGroundedCitation: string;
  bulletSecondary: string;
  draftText: string;
  optimizedText: string;
  radarRole: string;
  radarAlignment: string;
  skills: string;
}

const SAMPLES: SampleCandidate[] = [
  {
    name: "Elena Rostova, RN",
    role: "Clinical Nurse Specialist · Critical Care & Patient Protocols",
    filename: "elena_rostova_clinical_rn.pdf",
    score: 95,
    percentile: "Top 2% Candidate",
    checksPassed: "27 of 28 checks passed",
    bulletLead: "Led emergency triage and rapid response resuscitation protocols across 32-bed ICU, ",
    bulletMetric: "reducing adverse medication events by 74%",
    bulletTail: " and maintaining 100% NABH/JCI clinical protocol compliance.",
    bulletGroundedCitation: "Clinical evidence grounded in source: Rotations Log, Page 1",
    bulletSecondary: "Orchestrated hospital-wide infection control initiative, achieving zero hospital-acquired infections over 18 consecutive months.",
    draftText: '"Responsible for monitoring ICU patient vitals and administering prescribed medications during rotating shifts."',
    optimizedText: '"Administered critical care pharmacotherapy for 120+ high-acuity patients, achieving a 99.8% medication safety record with automated EHR verification."',
    radarRole: "Lead Clinical Care Coordinator @ Apollo Hospitals / NHS",
    radarAlignment: "96%",
    skills: "Critical Care (ICU), BLS / ACLS, Patient Assessment, EHR Documentation, Infection Control",
  },
  {
    name: "David Sterling, CA",
    role: "Senior Financial Analyst · Corporate Audit & Valuation",
    filename: "david_sterling_finance_lead.pdf",
    score: 94,
    percentile: "Top 3% Candidate",
    checksPassed: "27 of 28 checks passed",
    bulletLead: "Led statutory audit reconciliation and working capital optimization across 14 entities, ",
    bulletMetric: "recovering $3.2M in unapplied vendor credits",
    bulletTail: " and accelerating quarterly close cycle by 4.5 days.",
    bulletGroundedCitation: "Audit evidence grounded in source: Work History, Page 1",
    bulletSecondary: "Engineered three-statement DCF financial models and sensitivity matrices for $45M cross-border corporate acquisition.",
    draftText: '"Helped audit team with quarterly financial statements and checked balance sheet numbers for variance."',
    optimizedText: '"Audited $85M statutory ledger compliance under IFRS standards, eliminating 12 historical reconciliation flags and securing unreserved signoff."',
    radarRole: "Senior Financial Controller @ Deloitte / Goldman Sachs",
    radarAlignment: "93%",
    skills: "Financial Modeling, IFRS / GAAP, Statutory Audit, GST & Tax Compliance, TallyPrime",
  },
  {
    name: "Ananya Sen",
    role: "Principal Product Experience Designer · Design Systems",
    filename: "ananya_sen_product_design.pdf",
    score: 96,
    percentile: "Top 1% Candidate",
    checksPassed: "28 of 28 checks passed",
    bulletLead: "Spearheaded unified multi-platform design system spanning 450+ accessible components, ",
    bulletMetric: "accelerating design-to-engineering sprint velocity by 52%",
    bulletTail: " with 100% WCAG AAA contrast compliance.",
    bulletGroundedCitation: "Portfolio evidence grounded in source: Case Study 2, Page 2",
    bulletSecondary: "Conducted contextual inquiry and usability benchmarking across 80+ international users to revamp checkout friction.",
    draftText: '"Created wireframes and Figma components for the mobile and web application redesign."',
    optimizedText: '"Architected responsive tokenized component library adopted across 6 cross-functional engineering pods, eliminating 320 redundant design assets."',
    radarRole: "Head of Product Experience @ IDEO / Pentagram",
    radarAlignment: "97%",
    skills: "Figma Design Systems, User Research, Wireframing & IA, WCAG Accessibility, Usability Testing",
  },
  {
    name: "Sarah Jenkins",
    role: "Staff Systems Engineer · Distributed Cloud Infrastructure",
    filename: "sarah_jenkins_staff_sre_v3.pdf",
    score: 94,
    percentile: "Top 3% Candidate",
    checksPassed: "27 of 28 checks passed",
    bulletLead: "Architected multi-region Kafka streaming cluster handling 14M events/min, ",
    bulletMetric: "reducing p99 tail latency by 42%",
    bulletTail: " and saving $340k in annual egress bandwidth.",
    bulletGroundedCitation: "STAR metric grounded in source: Sentence 14, Page 1",
    bulletSecondary: "Led zero-downtime database migration from Aurora to CockroachDB across 18 nodes with zero data loss.",
    draftText: '"Responsible for managing the Kubernetes cluster and working with developers to deploy apps faster."',
    optimizedText: '"Orchestrated 24-node production EKS cluster across 3 AWS regions, accelerating CI/CD deployment frequency by 3.8x for 45 engineers."',
    radarRole: "Staff Distributed Systems Engineer @ Stripe / Google Cloud",
    radarAlignment: "94%",
    skills: "Kafka, gRPC, Go, Kubernetes, eBPF",
  },
];

export default function HeroSectionV3() {
  const [activeTab, setActiveTab] = useState<"audit" | "optimizer" | "radar">("audit");
  const [sampleIdx, setSampleIdx] = useState(0);

  const candidate = SAMPLES[sampleIdx];

  return (
    <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 bg-[#FFFFFF] overflow-hidden">
      {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} />

      {/* Background Grid Pattern & Ambient Radial Glow */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-[#5F4A8B]/10 to-amber-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 w-full">
        {/* Top Centered Header & Outcome Copy */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-semibold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#5F4A8B] animate-pulse" />
            <span className="tracking-wide uppercase font-mono text-[11px]">
              UNIVERSAL AI CAREER INTELLIGENCE &bull; CALIBRATED FOR EVERY PATH
            </span>
          </div>

          {/* Outcome Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-tight text-[#28252D] leading-[1.12] max-w-4xl font-display">
            Your career,{" "}
            <span className="text-[#28252D]">intelligently understood.</span>
          </h1>

          {/* Subhead */}
          <p className="text-base sm:text-lg text-[#4B5563] max-w-2xl font-normal leading-relaxed">
            AI career intelligence built for every discipline. Audit your resume against 28 verifiable ATS criteria, discover personalized career trajectories, match opportunities, and prepare for interviews.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 w-full sm:w-auto">
            <Link
              href="/resume-ai"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm font-semibold transition-all duration-200 inline-flex items-center justify-center gap-2.5 no-underline shadow-sm hover:shadow hover:scale-[1.01]"
            >
              <Upload size={16} />
              <span>Audit my resume free</span>
              <ArrowRight size={14} className="opacity-80" />
            </Link>

            <Link
              href="/tools"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-[#E6E1EC] hover:border-[#D1D5DB] bg-[#FFFFFF] hover:bg-[#F9FAFB] text-[#374151] text-sm font-medium transition-all duration-150 inline-flex items-center justify-center gap-2 no-underline shadow-xs"
            >
              <span>Explore 12 Career Engines</span>
              <ChevronRight size={14} className="text-[#7E778B]" />
            </Link>
          </div>

          {/* Interactive Preset Switcher */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-[#7E778B] font-mono mr-1 hidden sm:inline">
              Instant Live Preview:
            </span>
            {SAMPLES.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setSampleIdx(idx)}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                  sampleIdx === idx
                    ? "bg-[#5F4A8B] text-white font-bold shadow-2xs"
                    : "bg-[#FFFFFF] border border-[#E6E1EC] text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF]"
                }`}
              >
                {s.name} ({s.score}/100)
              </button>
            ))}
          </div>
        </div>

        {/* ── Product UI Mockup (Light, High-Precision, Interactive) ── */}
        <div className="mt-12 sm:mt-14 max-w-5xl mx-auto">
          <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-2xl shadow-black/[0.04] overflow-hidden">
            {/* Window Header */}
            <div className="h-12 px-4 sm:px-6 bg-[#F9FAFB] border-b border-[#E6E1EC] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="ml-2 text-xs font-mono text-[#7E778B] hidden sm:inline">
                  {candidate.filename}
                </span>
              </div>

              {/* View Switcher Tabs */}
              <div className="flex items-center gap-1 bg-[#E5E7EB]/60 p-0.5 rounded-lg text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setActiveTab("audit")}
                  className={`px-3 py-1 rounded-md transition-all ${
                    activeTab === "audit"
                      ? "bg-[#FFFFFF] text-[#28252D] shadow-xs font-semibold"
                      : "text-[#7E778B] hover:text-[#28252D]"
                  }`}
                >
                  28-Point Audit
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("optimizer")}
                  className={`px-3 py-1 rounded-md transition-all ${
                    activeTab === "optimizer"
                      ? "bg-[#FFFFFF] text-[#28252D] shadow-xs font-semibold"
                      : "text-[#7E778B] hover:text-[#28252D]"
                  }`}
                >
                  STAR Optimizer
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("radar")}
                  className={`px-3 py-1 rounded-md transition-all ${
                    activeTab === "radar"
                      ? "bg-[#FFFFFF] text-[#28252D] shadow-xs font-semibold"
                      : "text-[#7E778B] hover:text-[#28252D]"
                  }`}
                >
                  Role Match Radar
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-[#15803D]">
                <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                <span className="hidden sm:inline">ATS Verified</span>
              </div>
            </div>

            {/* Window Content */}
            <div className="p-5 sm:p-7">
              {activeTab === "audit" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left: Document View with Grounded Evidence Badges */}
                  <div className="lg:col-span-7 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 space-y-4 text-left">
                    <div className="border-b border-[#E6E1EC] pb-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-base font-bold text-[#28252D]">{candidate.name}</h3>
                          <p className="text-xs text-[#7E778B]">{candidate.role}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]">
                          OCR VERIFIED
                        </span>
                      </div>
                    </div>

                    {/* Highlighted Work Experience Bullet */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-[#7E778B]">
                        <span className="font-semibold text-[#374151]">Principal Role Highlight</span>
                        <span>Recent Accomplishment</span>
                      </div>

                      <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                        <div className="flex items-start gap-2 text-xs leading-relaxed text-[#1F2937]">
                          <span className="text-[#15803D] mt-0.5">&bull;</span>
                          <div>
                            <span>{candidate.bulletLead}</span>
                            <span className="bg-[#DCFCE7] text-[#166534] px-1 py-0.5 rounded font-mono font-semibold">
                              {candidate.bulletMetric}
                            </span>
                            <span>{candidate.bulletTail}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-1 border-t border-[#F3F4F6] text-[11px] font-mono text-[#7E778B]">
                          <CheckCircle2 size={12} className="text-[#16A34A]" />
                          <span>{candidate.bulletGroundedCitation}</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                        <div className="flex items-start gap-2 text-xs leading-relaxed text-[#1F2937]">
                          <span className="text-[#15803D] mt-0.5">&bull;</span>
                          <div>
                            <span>{candidate.bulletSecondary}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: 28-Point Deterministic Score Breakdown */}
                  <div className="lg:col-span-5 space-y-4 text-left">
                    <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                      <div>
                        <div className="text-xs font-medium text-[#7E778B]">Deterministic Score</div>
                        <div className="text-3xl font-extrabold font-display text-[#28252D] tracking-tight mt-0.5">
                          {candidate.score}<span className="text-sm font-normal text-[#9CA3AF]">/100</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-[#DCFCE7] text-[#166534]">
                          {candidate.percentile}
                        </span>
                        <div className="text-[11px] text-[#7E778B] mt-1">{candidate.checksPassed}</div>
                      </div>
                    </div>

                    {/* Pillar Checks */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-semibold text-[#374151] uppercase tracking-wider">
                        Calibrated Pillars
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                          <span className="font-medium text-[#374151]">Layout &amp; ATS OCR Parsing</span>
                          <span className="font-mono font-semibold text-[#166534] flex items-center gap-1">
                            <CheckCircle2 size={12} /> 20/20 pts
                          </span>
                        </div>

                        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                          <span className="font-medium text-[#374151]">STAR Impact &amp; Metrics</span>
                          <span className="font-mono font-semibold text-[#166534] flex items-center gap-1">
                            <CheckCircle2 size={12} /> 24/25 pts
                          </span>
                        </div>

                        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                          <span className="font-medium text-[#374151]">Skill Keyword Extraction</span>
                          <span className="font-mono font-semibold text-[#166534] flex items-center gap-1">
                            <CheckCircle2 size={12} /> 20/20 pts
                          </span>
                        </div>

                        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#FFFFFF] border border-[#FED7AA] bg-[#FFF7ED]">
                          <span className="font-medium text-[#9A3412]">Brevity &amp; Bullet Density</span>
                          <span className="font-mono font-semibold text-[#C2410C] flex items-center gap-1">
                            <AlertCircle size={12} /> 16/18 pts
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "optimizer" && (
                <div className="space-y-4 text-left">
                  <div className="text-xs font-medium text-[#7E778B]">
                    Evidence-Grounded Bullet Upgrade (Never invents unverified metrics)
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Before */}
                    <div className="p-4 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#991B1B]">
                        <span>Draft Input (Unquantified)</span>
                        <span className="text-[11px] font-mono">Score: 42/100</span>
                      </div>
                      <p className="text-xs text-[#7F1D1D] leading-relaxed font-mono">
                        {candidate.draftText}
                      </p>
                      <div className="text-[11px] text-[#B91C1C] flex items-center gap-1">
                        <AlertCircle size={12} />
                        <span>Passive verb, missing quantifiable metrics, weak scope</span>
                      </div>
                    </div>

                    {/* After */}
                    <div className="p-4 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#166534]">
                        <span>Hirevix. Grounded Rewrite</span>
                        <span className="text-[11px] font-mono">Score: 98/100</span>
                      </div>
                      <p className="text-xs text-[#14532D] leading-relaxed font-medium">
                        {candidate.optimizedText}
                      </p>
                      <div className="text-[11px] text-[#15803D] flex items-center gap-1 font-mono">
                        <CheckCircle2 size={12} />
                        <span>Grounded in source facts &bull; Zero hallucinated credentials</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "radar" && (
                <div className="space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-[#7E778B]">
                        Target Role Benchmark
                      </div>
                      <h4 className="text-sm font-bold text-[#28252D] mt-0.5">
                        {candidate.radarRole}
                      </h4>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-extrabold font-mono text-[#28252D] font-display">
                        {candidate.radarAlignment}
                      </span>
                      <div className="text-[11px] text-[#7E778B]">Semantic Alignment</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                    <div className="p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-1">
                      <div className="text-[11px] font-semibold text-[#575163]">Core Stack Match</div>
                      <div className="text-xs text-[#287A55] font-mono font-medium flex items-center gap-1">
                        <CheckCircle2 size={12} /> 100% Match
                      </div>
                      <p className="text-[11px] text-[#7E778B]">{candidate.skills}</p>
                    </div>

                    <div className="p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-1">
                      <div className="text-[11px] font-semibold text-[#575163]">Seniority Signals</div>
                      <div className="text-xs text-[#287A55] font-mono font-medium flex items-center gap-1">
                        <CheckCircle2 size={12} /> 94% Match
                      </div>
                      <p className="text-[11px] text-[#7E778B]">Multi-region DR, Tech Lead, RFCs</p>
                    </div>

                    <div className="p-3 rounded-xl border border-[#E6E1EC]/35 bg-amber-50/50 space-y-1">
                      <div className="text-[11px] font-semibold text-[#5F4A8B]">Recommended Delta</div>
                      <div className="text-xs text-[#5F4A8B] font-mono font-medium flex items-center gap-1">
                        <AlertCircle size={12} /> High-Leverage Delta
                      </div>
                      <p className="text-[11px] text-[#5F4A8B]">Add patent citations or SLA breach mitigations</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Proof Strip */}
            <div className="px-5 py-3.5 bg-[#F9FAFB] border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-3 text-xs text-[#7E778B]">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-[#15803D]" />
                <span className="font-mono text-[11px]">Calibrated vs 10,000+ Fortune 500 Job Descriptions</span>
              </div>
              <Link
                href="/resume-ai"
                className="text-[#28252D] hover:text-[#28252D] font-semibold inline-flex items-center gap-1 no-underline text-xs"
              >
                <span>Run full audit on your resume</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
