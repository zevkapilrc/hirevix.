"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  UploadCloud,
  ShieldCheck,
  CheckCircle2,
  FileEdit,
  Briefcase,
  Mic,
  Compass,
  ArrowRight,
  Sparkles,
  Check,
  AlertCircle,
  Clock,
  Layers,
} from "lucide-react";
import { ReadinessRing } from "@/src/components/ui/ReadinessRing";
import { MarginNote } from "@/src/components/ui/MarginNote";
import { EvidenceChip } from "@/src/components/ui/EvidenceChip";

interface Stage {
  id: string;
  stepNumber: string;
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STAGES: Stage[] = [
  {
    id: "upload",
    stepNumber: "01",
    name: "Upload",
    eyebrow: "01 / Dual-Parser Ingestion",
    title: "Extract vector layout without graphic table traps.",
    description:
      "Drop any PDF or Word document. Our dual-parser extracts text glyphs, vector geometries, and section hierarchy without getting tripped by multi-column tables or header graphics.",
    badge: "Under 10 Seconds",
    icon: UploadCloud,
  },
  {
    id: "scan",
    stepNumber: "02",
    name: "Scan",
    eyebrow: "02 / Deterministic 28-Point Audit",
    title: "Audited against 28 screening heuristics.",
    description:
      "Evaluated across the exact parsing rules used by Workday, Greenhouse, Taleo, and Lever: contact encoding, typography hierarchy, bullet structure, and date consistency.",
    badge: "28 Checks",
    icon: ShieldCheck,
  },
  {
    id: "score",
    stepNumber: "03",
    name: "Score",
    eyebrow: "03 / Multi-Dimensional Readiness",
    title: "One honest score with visible category weights.",
    description:
      "No unexplained grades. See your overall ATS Readiness Ring plus breakdowns across ATS formatting, impact metrics, technical alignment, and recruiter readability.",
    badge: "Weighted Heuristics",
    icon: Compass,
  },
  {
    id: "fix",
    stepNumber: "04",
    name: "Fix",
    eyebrow: "04 / Evidence-Backed Rewrites",
    title: "Ask for your numbers instead of inventing them.",
    description:
      "Margin notes pinpoint weak verbs and missing numbers with 'Needs your number' callouts. Apply Google XYZ rewrites backed by real evidence from your resume.",
    badge: "Zero Hallucination",
    icon: FileEdit,
  },
  {
    id: "match",
    stepNumber: "05",
    name: "Match",
    eyebrow: "05 / Requisition Matching",
    title: "Match against genuine Indian tech openings.",
    description:
      "Benchmarked against live Bengaluru, Hyderabad, and remote engineering requisitions. See exact matched competencies and missing skills you can learn.",
    badge: "Live Openings",
    icon: Briefcase,
  },
  {
    id: "practice",
    stepNumber: "06",
    name: "Practice",
    eyebrow: "06 / Targeted Interview Prep",
    title: "Interview rounds generated from your own projects.",
    description:
      "No generic leetcode questions. The interviewer drills into the specific architectures, databases, and trade-offs written on your resume.",
    badge: "Voice & Text",
    icon: Mic,
  },
  {
    id: "learn",
    stepNumber: "07",
    name: "Learn",
    eyebrow: "07 / Skill Gap Closure",
    title: "Close priority skill gaps along your career path.",
    description:
      "Curated learning trajectories targeting the exact high-value gaps (e.g. Redis caching, Docker containerization) that unlock higher ATS and job match percentiles.",
    badge: "Roadmap Milestones",
    icon: Layers,
  },
];

export function MasterCareerThreadStory() {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const activeStage = STAGES[activeStageIndex];

  return (
    <section id="career-thread-story" className="py-20 sm:py-28 bg-white border-b border-[#E5EAF1] relative">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16 text-left">
          <span className="font-mono text-xs font-bold text-[#17143F] uppercase tracking-wider block mb-2">
            The Continuous Journey · 7 Connected Stages
          </span>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#120D2B] tracking-tight leading-[1.12] m-0"
            style={{ fontWeight: 800, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
          >
            One unbroken career thread. <br />
            From <span className="text-[#17143F]">upload</span> to offer.
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#6B6585] mt-2.5 leading-relaxed m-0">
            Never re-upload documents or lose context between tools. Hirevix maintains one connected candidate intelligence model across every step.
          </p>
        </div>

        {/* 7-Stage Horizontal Navigation Tabs */}
        <div className="mb-10 pb-2 border-b border-[#E5EAF1] overflow-x-auto scrollbar-none flex items-center gap-2">
          {STAGES.map((stage, idx) => {
            const isActive = activeStageIndex === idx;
            const IconComp = stage.icon;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageIndex(idx)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-[#6941F5] text-white shadow-wine-sm"
                    : "bg-[#F4F6F9] text-[#6B6585] hover:bg-[#FAF8FF] hover:text-[#6941F5]"
                }`}
              >
                <span>{stage.stepNumber}</span>
                <span className="font-sans font-medium">{stage.name}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Split: Left Stage Copy (5 cols) vs Right Sticky Product Panel (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">
          
          {/* Left Column: Stage Copy & Next Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#17143F] uppercase tracking-wider">
                  {activeStage.eyebrow}
                </span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#FAF8FF] text-[#17143F] border border-[#CFD7E2] font-semibold">
                  {activeStage.badge}
                </span>
              </div>

              <h3
                className="font-display text-2xl sm:text-3xl font-bold text-[#120D2B] tracking-tight leading-snug"
                style={{ fontWeight: 800, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
              >
                {activeStage.title}
              </h3>

              <p className="font-sans text-sm sm:text-base text-[#6B6585] leading-relaxed">
                {activeStage.description}
              </p>
            </div>

            {/* Stage Quick Highlights */}
            <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#CFD7E2]/60 space-y-2.5">
              <div className="font-mono text-[11px] font-bold text-[#17143F] uppercase tracking-wider">
                Stage Guarantee
              </div>
              <div className="space-y-1.5 text-xs text-[#120D2B] font-sans">
                {activeStageIndex === 0 && (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Extracts clean unicode text without OCR character drops</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Preserves single-column visual reading order</span>
                    </div>
                  </>
                )}
                {activeStageIndex === 1 && (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>28 deterministic checks benchmarked against enterprise parsers</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Identifies table structures and header parsing errors</span>
                    </div>
                  </>
                )}
                {activeStageIndex === 2 && (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Readiness Ring updates live as changes are made</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Penalizes unnatural keyword stuffing visibly</span>
                    </div>
                  </>
                )}
                {activeStageIndex === 3 && (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Margin notes pinpoint weak verbs and missing numbers</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Never hallucinates fictional percentage outcomes</span>
                    </div>
                  </>
                )}
                {activeStageIndex === 4 && (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Matched against real Indian requisitions (Bengaluru, Remote)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Tailor resume to target JD with live diff accept/reject</span>
                    </div>
                  </>
                )}
                {activeStageIndex === 5 && (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Questions grounded in candidate&apos;s verified tech stack</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Structured STAR evaluation with audio waveform recorder</span>
                    </div>
                  </>
                )}
                {activeStageIndex === 6 && (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Prioritizes gaps that yield the highest ATS score bump</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B]" />
                      <span>Continuous roadmap integrated into Dashboard</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <Link
                href="/resume/analyze"
                className="btn-crafted inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white font-sans text-sm font-semibold transition-all shadow-wine-sm no-underline"
              >
                <span>Check my resume</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => setActiveStageIndex((prev) => (prev + 1) % STAGES.length)}
                className="px-4 py-3 rounded-xl bg-transparent hover:bg-[#F4F6F9] text-[#120D2B] font-sans text-xs font-semibold border border-[#E5EAF1] transition-all cursor-pointer"
              >
                Next stage ({STAGES[(activeStageIndex + 1) % STAGES.length].name}) &rarr;
              </button>
            </div>
          </div>

          {/* Right Column: Sticky Real UI Product Mockup */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-7 rounded-[26px] bg-white border border-[#E5EAF1] shadow-wine-md relative min-h-[420px] flex flex-col justify-between corner-ticks">
              
              {/* Product Panel Chrome Bar */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5EAF1]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E5EAF1]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E5EAF1]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E5EAF1]" />
                  <span className="font-mono text-[11px] text-[#6B6585] ml-2">
                    hirevix.app/{activeStage.id}
                  </span>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#17143F] bg-[#FAF8FF] px-2.5 py-0.5 rounded-full border border-[#CFD7E2]">
                  Live UI View
                </span>
              </div>

              {/* Dynamic UI Content per Stage */}
              <div className="flex-1">
                {/* 01. UPLOAD UI */}
                {activeStageIndex === 0 && (
                  <div className="space-y-4 text-center py-4">
                    <div className="border-2 border-dashed border-[#6941F5]/40 hover:border-[#6941F5] rounded-2xl p-8 bg-[#F4F6F9]/40 flex flex-col items-center justify-center transition-colors">
                      <div className="w-12 h-12 rounded-2xl bg-[#FAF8FF] text-[#17143F] flex items-center justify-center mb-3">
                        <UploadCloud className="w-6 h-6" />
                      </div>
                      <div className="font-serif text-base font-bold text-[#120D2B]">
                        Drag and drop your resume here
                      </div>
                      <div className="font-mono text-xs text-[#6B6585] mt-1">
                        PDF or DOCX · Up to 5 MB
                      </div>
                      <div className="mt-4 px-4 py-1.5 rounded-full bg-white border border-[#E5EAF1] text-[11px] font-mono text-[#1F8A5B] font-semibold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Ready for dual-engine vector parsing</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 02. SCAN UI */}
                {activeStageIndex === 1 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-[#E5EAF1] text-xs font-mono">
                      <span className="text-[#120D2B] font-bold">28 Deterministic Screening Checks</span>
                      <span className="text-[#1F8A5B] font-semibold">26 Passed · 2 Flags</span>
                    </div>

                    {[
                      { name: "Single-Column Layout Hierarchy", status: "PASS", category: "Formatting", note: "Clean top-to-bottom parse stream" },
                      { name: "Quantified Accomplishments (STAR)", status: "PASS", category: "Content", note: "Metrics detected on 8 out of 10 bullets" },
                      { name: "Action Verb Sentence Openers", status: "FLAG", category: "Impact", note: "2 bullets start with passive responsibility verbs" },
                      { name: "Unicode Contact & Profile Links", status: "PASS", category: "ATS", note: "GitHub, LinkedIn, and email verified" },
                    ].map((chk, i) => (
                      <div key={i} className="p-3 rounded-xl bg-white border border-[#E5EAF1] flex items-center justify-between gap-3 text-xs">
                        <div>
                          <div className="font-sans font-semibold text-[#120D2B]">{chk.name}</div>
                          <div className="font-mono text-[11px] text-[#6B6585] mt-0.5">{chk.note}</div>
                        </div>
                        <span
                          className={`font-mono text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            chk.status === "PASS"
                              ? "bg-[#E8F6EF] text-[#1F8A5B] border border-[#A3DFC0]"
                              : "bg-[#FCF4E8] text-[#C98A1B] border border-[#F4DBAF]"
                          }`}
                        >
                          {chk.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* 03. SCORE UI */}
                {activeStageIndex === 2 && (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center py-3">
                    <div className="sm:col-span-5 flex flex-col items-center justify-center p-4 rounded-2xl bg-[#F4F6F9] border border-[#CFD7E2]">
                      <ReadinessRing score={84} size="lg" label="Overall Readiness" module="resume" showDelta delta={6} />
                      <span className="font-mono text-[10px] text-[#6B6585] mt-2">
                        Benchmark: 70th Percentile
                      </span>
                    </div>
                    <div className="sm:col-span-7 space-y-2.5">
                      {[
                        { label: "ATS Formatting Compliance", score: 94, color: "#1F8A5B" },
                        { label: "Impact & Google XYZ Structure", score: 78, color: "#C98A1B" },
                        { label: "Technical Competencies Match", score: 86, color: "#1F8A5B" },
                        { label: "6-Second Recruiter Readability", score: 82, color: "#1F8A5B" },
                      ].map((item, i) => (
                        <div key={i} className="space-y-1">
                          <div className="flex justify-between text-xs font-sans font-medium text-[#120D2B]">
                            <span>{item.label}</span>
                            <span className="font-mono font-bold" style={{ color: item.color }}>{item.score}%</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-[#E5EAF1] overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${item.score}%`, backgroundColor: item.color }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 04. FIX UI */}
                {activeStageIndex === 3 && (
                  <div className="space-y-3">
                    <div className="text-[11px] font-mono text-[#6B6585] uppercase font-bold">
                      Manuscript Margin Note &amp; Verified STAR Rewrite
                    </div>
                    <MarginNote
                      type="improve"
                      tag="Missing metric"
                      handwrittenNote="Needs your number"
                      lineText="Developed merchant checkout components using React."
                      explanation="Recruiters look for concrete engineering scale. State how many components or latency gains."
                      suggestedFix="Engineered 24 modular checkout components with React, reducing merchant onboarding latency by 28%."
                    />
                    <div className="pt-2 flex items-center justify-between text-xs">
                      <EvidenceChip source="Experience · Line 12" quote="28% latency reduction" confidence={98} />
                      <span className="font-mono text-[10px] text-[#1F8A5B] font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Ready to accept</span>
                      </span>
                    </div>
                  </div>
                )}

                {/* 05. MATCH UI */}
                {activeStageIndex === 4 && (
                  <div className="space-y-3">
                    <div className="p-4 rounded-2xl bg-white border border-[#E5EAF1] shadow-wine-xs space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="font-mono text-[10px] font-semibold text-[#10B981] uppercase">
                            Verified Match · 88%
                          </span>
                          <div className="font-serif text-base font-bold text-[#120D2B]">
                            Frontend Engineer · Core Platform
                          </div>
                          <div className="font-sans text-xs text-[#6B6585]">
                            Razorpay · Bengaluru / Remote
                          </div>
                        </div>
                        <ReadinessRing score={88} size="sm" module="jobs" label="Match" />
                      </div>
                      <div className="pt-2 border-t border-[#E5EAF1] text-xs space-y-1">
                        <div className="text-[#10B981] bg-[#EFF8F7] p-2 rounded-lg font-sans">
                          <strong>Matched Skills: </strong> React, TypeScript, Next.js, Micro-frontends
                        </div>
                        <div className="text-[#6B6585] text-[11px] font-mono">
                          Missing: <span className="text-[#C2272D]">Webpack Module Federation</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 06. PRACTICE UI */}
                {activeStageIndex === 5 && (
                  <div className="space-y-3">
                    <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#CFD7E2] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold text-[#17143F] uppercase">
                          Simulated Technical Drill
                        </span>
                        <span className="font-mono text-[10px] text-[#6B6585]">Round 1 of 4</span>
                      </div>
                      <div className="font-serif text-sm font-bold text-[#120D2B]">
                        &ldquo;You mentioned reducing latency by 28% with React. How did you identify the rendering bottleneck and profile bundle size?&rdquo;
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <div className="w-7 h-7 rounded-lg bg-[#6941F5] text-white flex items-center justify-center">
                          <Mic className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 h-2 rounded-full bg-white border border-[#CFD7E2] overflow-hidden flex items-center px-1">
                          <div className="w-2/3 h-1 rounded-full bg-[#6941F5] animate-pulse" />
                        </div>
                        <span className="font-mono text-[10px] text-[#17143F] font-semibold">01:42</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 07. LEARN UI */}
                {activeStageIndex === 6 && (
                  <div className="space-y-2.5">
                    <div className="font-mono text-[11px] text-[#6B6585] uppercase font-bold">
                      Personalized Roadmap to 95+ ATS Readiness
                    </div>
                    {[
                      { title: "Implement Docker Containerization", bump: "+6 Pts", status: "Next Best Action", time: "3 days" },
                      { title: "Add Redis Cache Layer to Node API", bump: "+4 Pts", status: "Recommended", time: "4 days" },
                      { title: "Write Google STAR metrics for Intern role", bump: "+5 Pts", status: "In Progress", time: "1 hour" },
                    ].map((step, i) => (
                      <div key={i} className="p-3 rounded-xl bg-white border border-[#E5EAF1] flex items-center justify-between gap-2 text-xs">
                        <div>
                          <div className="font-sans font-semibold text-[#120D2B]">{step.title}</div>
                          <div className="font-mono text-[10px] text-[#6B6585]">{step.time} estimate</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[#1F8A5B] font-bold">{step.bump}</span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#FAF8FF] text-[#17143F] border border-[#CFD7E2] font-semibold">
                            {step.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Panel Footer Navigation */}
              <div className="pt-4 mt-4 border-t border-[#E5EAF1] flex items-center justify-between text-xs text-[#6B6585]">
                <span className="font-mono text-[11px]">Stage {activeStage.stepNumber} of 07</span>
                <div className="flex gap-1.5">
                  {STAGES.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveStageIndex(i)}
                      className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                        activeStageIndex === i ? "w-6 bg-[#6941F5]" : "bg-[#E5EAF1] hover:bg-[#6B6585]"
                      }`}
                      aria-label={`Go to stage ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default MasterCareerThreadStory;
