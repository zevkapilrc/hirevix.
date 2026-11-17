"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Compass,
  Sliders,
  Mic,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { ReadinessRing } from "@/src/components/ui/ReadinessRing";
import { NextBestActionBar } from "@/src/components/ui/NextBestActionBar";
import { EvidenceChip } from "@/src/components/ui/EvidenceChip";

const QUESTIONS = [
  { id: "stand", label: "Where do I stand?", subtitle: "Deterministic ATS Diagnostic Score" },
  { id: "go", label: "Where should I go?", subtitle: "Role Radar & Market Alignment" },
  { id: "missing", label: "What am I missing?", subtitle: "Skill Gap & Missing Competencies" },
  { id: "improve", label: "How do I improve?", subtitle: "Evidence-Backed STAR Rewrites" },
  { id: "next", label: "What next?", subtitle: "Single Prioritized Next Best Action" },
];

/**
 * Section 3: Five Questions Section
 * Horizontal tabs for the 5 critical career questions, each displaying a real product panel.
 */
export function MasterFiveQuestions() {
  const [activeQuestion, setActiveQuestion] = useState("stand");
  const [addedGaps, setAddedGaps] = useState<Record<number, boolean>>({});

  const handleAddGap = (index: number) => {
    setAddedGaps((prev) => ({ ...prev, [index]: true }));
  };

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#E5EAF1]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        
        {/* Section Header — Left-Aligned Editorial Style */}
        <div className="max-w-2xl mb-12 text-left">
          <span className="font-mono text-xs font-bold text-[#17143F] uppercase tracking-wider block mb-2">
            02 / Five Questions Every Candidate Asks
          </span>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#120D2B] tracking-tight leading-[1.12] m-0"
            style={{ fontWeight: 800, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
          >
            Five questions every candidate asks. <br />
            Answered with <span className="text-[#17143F]">receipts.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#6B6585] mt-2.5 leading-relaxed m-0">
            No vague AI platitudes or generic 1-to-10 ratings. Every answer links back to a line in your resume or a parser check.
          </p>
        </div>

        {/* Horizontal Navigation Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-8">
          {QUESTIONS.map((q) => {
            const isActive = activeQuestion === q.id;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setActiveQuestion(q.id)}
                className={`px-4 py-2.5 rounded-full font-sans text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  isActive
                    ? "bg-[#6941F5] text-white shadow-wine-sm"
                    : "bg-white text-[#6B6585] hover:text-[#120D2B] hover:bg-[#FAF8FF] border border-[#E5EAF1]"
                }`}
              >
                {q.label}
              </button>
            );
          })}
        </div>

        {/* Product Panels corresponding to the 5 questions */}
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-[24px] bg-white border border-[#E5EAF1] shadow-wine-sm text-left">
          
          {/* Panel 1: Where do I stand? */}
          {activeQuestion === "stand" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#E5EAF1]">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#120D2B]">
                    ATS Diagnostic Audit: 88 / 100
                  </h3>
                  <p className="font-sans text-xs text-[#6B6585] mt-0.5">
                    Tested against 28 deterministic heuristics: active verbs, single-column parsing, and XYZ metrics.
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[#E8F6EF] text-[#1F8A5B] border border-[#A3DFC0]">
                  Strong Match &bull; Top 12%
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-4 flex justify-center">
                  <ReadinessRing score={88} size="lg" label="Overall Readiness" module="resume" showDelta delta={6} />
                </div>

                <div className="sm:col-span-8 grid grid-cols-2 gap-3">
                  {[
                    { name: "Content Impact", score: 92, status: "Excellent" },
                    { name: "Structure & ATS", score: 96, status: "Verified" },
                    { name: "Skills Alignment", score: 82, status: "Good" },
                    { name: "Readability (6s)", score: 85, status: "Passed" },
                  ].map((cat, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-white border border-[#E5EAF1]">
                      <div className="flex justify-between text-xs font-semibold text-[#120D2B]">
                        <span>{cat.name}</span>
                        <span className="font-mono text-[#17143F]">{cat.score}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#E5EAF1] mt-2 overflow-hidden">
                        <div className="h-full bg-[#6941F5] rounded-full" style={{ width: `${cat.score}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Panel 2: Where should I go? */}
          {activeQuestion === "go" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#E5EAF1]">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#120D2B]">
                    Career Radar: Target Role Compatibility
                  </h3>
                  <p className="font-sans text-xs text-[#6B6585] mt-0.5">
                    Evaluates current engineering experience against 1,200+ industry job requisitions.
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[#F2F4FD] text-[#6941F5]">
                  Primary: Full Stack Engineer
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { role: "Full Stack Engineer", match: 92, demand: "Very High", missing: "Docker, Redis" },
                  { role: "Frontend Developer", match: 88, demand: "High", missing: "Next.js SSR" },
                  { role: "DevOps Engineer", match: 64, demand: "Moderate", missing: "Kubernetes, CI/CD" },
                ].map((r, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white border border-[#E5EAF1] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-xs font-bold text-[#120D2B]">{r.role}</span>
                      <span className="font-mono text-xs font-bold text-[#6941F5]">{r.match}%</span>
                    </div>
                    <div className="text-[11px] text-[#6B6585]">
                      Missing: <strong className="text-[#C2272D] font-medium">{r.missing}</strong>
                    </div>
                    <div className="text-[10px] font-mono text-[#1F8A5B]">Market Demand: {r.demand}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Panel 3: What am I missing? */}
          {activeQuestion === "missing" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#E5EAF1]">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#120D2B]">
                    Skill Gap Decomposition
                  </h3>
                  <p className="font-sans text-xs text-[#6B6585] mt-0.5">
                    Specific high-frequency keywords missing from your experience bullets.
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[#FDF5F2] text-[#E0603F]">
                  2 High Priority Gaps
                </span>
              </div>

              <div className="space-y-3">
                {[
                  { skill: "Docker Containerization", importance: "Critical", reason: "Found in 78% of Full Stack requisitions in Bengaluru", action: "Add to learning plan" },
                  { skill: "Redis In-Memory Cache", importance: "Important", reason: "Found in 64% of scalable backend requisitions", action: "Add to learning plan" },
                ].map((gap, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-white border border-[#E5EAF1] flex items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-sans text-xs font-bold text-[#120D2B]">{gap.skill}</span>
                        <span className="text-[10px] font-mono px-2 py-0.2 rounded-full bg-[#FCEAEB] text-[#C2272D] font-semibold">{gap.importance}</span>
                      </div>
                      <p className="text-[11px] text-[#6B6585] mt-1">{gap.reason}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddGap(i)}
                      className={`shrink-0 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                        addedGaps[i]
                          ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                          : "bg-[#F4F6F9] hover:bg-[#FAF8FF] text-[#17143F] border-[#CFD7E2]"
                      }`}
                    >
                      {addedGaps[i] ? "Added to plan ✓" : gap.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Panel 4: How do I improve? */}
          {activeQuestion === "improve" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#E5EAF1]">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#120D2B]">
                    Evidence-Backed Bullet Improvement
                  </h3>
                  <p className="font-sans text-xs text-[#6B6585] mt-0.5">
                    We never invent numbers. We format your verified accomplishments using the Google XYZ structure.
                  </p>
                </div>
                <EvidenceChip source="Experience · Line 14" quote="Built microservice for user requests" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white border border-[#E5EAF1]">
                  <span className="text-[11px] font-mono font-bold uppercase text-[#C2272D] block mb-2">Original Bullet</span>
                  <p className="text-xs text-[#6B6585] leading-relaxed font-sans">
                    &ldquo;Built microservice for recommendation system handling user requests in Node.js.&rdquo;
                  </p>
                  <span className="text-[10px] text-[#6B6585] mt-2 block">&times; Lacks scale metrics and latency outcome</span>
                </div>

                <div className="p-4 rounded-xl bg-[#F4F6F9] border border-[#CFD7E2]">
                  <span className="text-[11px] font-mono font-bold uppercase text-[#1F8A5B] block mb-2">&check; Verified STAR Fix</span>
                  <p className="text-xs text-[#120D2B] font-semibold leading-relaxed font-sans">
                    &ldquo;Architected recommendation microservice handling 50,000+ daily queries, reducing turnaround latency by 35%.&rdquo;
                  </p>
                  <span className="text-[10px] text-[#1F8A5B] mt-2 block font-medium">&bull; Quantified throughput & latency</span>
                </div>
              </div>
            </div>
          )}

          {/* Panel 5: What next? */}
          {activeQuestion === "next" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#E5EAF1]">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#120D2B]">
                    Next Best Action Engine
                  </h3>
                  <p className="font-sans text-xs text-[#6B6585] mt-0.5">
                    Always one clear, high-leverage step. No overwhelming 20-item to-do lists.
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[#E8F6EF] text-[#1F8A5B]">
                  Estimated Gain: +6 Pts
                </span>
              </div>

              <NextBestActionBar
                actionText="Apply the verified metrics fix to your Zoho Software Engineer bullet to cross the 90-point ATS threshold."
                impactLabel="+6 ATS Points"
                ctaText="Apply fix now"
                ctaHref="/resume/analyze"
              />
            </div>
          )}

        </div>

      </div>
    </section>
  );
}

export default MasterFiveQuestions;
