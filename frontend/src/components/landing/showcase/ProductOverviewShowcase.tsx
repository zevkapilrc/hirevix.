"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Compass,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  ScanText,
  SlidersHorizontal,
  Route,
  BrainCircuit,
  Search,
  Kanban,
  Video,
  Check,
} from "lucide-react";

export function ProductOverviewShowcase() {
  const [activeResumeTab, setActiveResumeTab] = useState<"create" | "analyze" | "tailor">("create");

  return (
    <section id="features" className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E6E1EC] select-none text-left scroll-mt-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] text-xs font-semibold uppercase tracking-wider shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
            <span>Three Intelligent Pillars</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#28252D] tracking-tight leading-[1.12] font-sans m-0">
            Everything your career needs. <br />
            <span className="text-[#5F4A8B]">In one place.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#575163] leading-relaxed max-w-2xl mx-auto m-0">
            From building your resume to preparing for your next opportunity, manage every step of your career journey with Hirevix.
          </p>
        </div>

        {/* 3 Pillars: Distinctive Visual Compositions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ── PILLAR 1: Resume Intelligence ── */}
          <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-5">
              {/* Pillar Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#575163] block">
                      Pillar 01
                    </span>
                    <h3 className="text-lg font-bold text-[#28252D] leading-tight m-0">
                      Resume Intelligence
                    </h3>
                  </div>
                </div>
              </div>

              {/* Sub-capabilities Pills */}
              <div className="flex flex-wrap gap-1.5">
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                  Resume Creation
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                  Deterministic Audit
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                  Job Tailoring
                </span>
              </div>

              {/* Distinctive Visual: Interactive Line Transformation Inspector */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#575163]">
                    STAR Bullet Transformation
                  </span>
                  <span className="text-[10px] font-mono font-bold text-[#10B981] bg-[#E6F7F0] px-2 py-0.5 rounded">
                    +34% Impact
                  </span>
                </div>

                {/* Passive line */}
                <div className="text-[11px] p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]">
                  <span className="font-bold text-[#EF4444] block mb-0.5">Passive wording:</span>
                  &quot;Worked on backend microservices and database queries.&quot;
                </div>

                {/* Enhanced STAR line */}
                <div className="text-[11px] p-2.5 rounded-lg bg-[#E8DFF0]/60 border border-[#E6E1EC] text-[#28252D]">
                  <span className="font-bold text-[#10B981] flex items-center gap-1 mb-0.5">
                    <Check className="w-3 h-3 stroke-[3]" /> STAR Enhanced:
                  </span>
                  &quot;Architected asynchronous ingestion engine in Go, reducing p95 query latency by 34% across 12M events.&quot;
                </div>

                <div className="flex items-center justify-between pt-1 text-[10px] text-[#575163]">
                  <span>28-Point Deterministic Screening</span>
                  <span className="font-mono font-semibold text-[#5F4A8B]">100% ATS Ready</span>
                </div>
              </div>
            </div>

            {/* Pillar Action Link */}
            <div className="pt-6 mt-4 border-t border-[#E6E1EC]">
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] no-underline"
              >
                <span>Explore Resume Suite</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* ── PILLAR 2: Career Intelligence ── */}
          <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-5">
              {/* Pillar Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#575163] block">
                      Pillar 02
                    </span>
                    <h3 className="text-lg font-bold text-[#28252D] leading-tight m-0">
                      Career Intelligence
                    </h3>
                  </div>
                </div>
              </div>

              {/* Sub-capabilities Pills */}
              <div className="flex flex-wrap gap-1.5">
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                  Career Explorer
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                  Growth Roadmaps
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                  Skill Passport
                </span>
              </div>

              {/* Distinctive Visual: Career Milestone Trajectory Node Map */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#575163]">
                    Milestone Progression Map
                  </span>
                  <span className="text-[10px] font-mono font-bold text-[#5F4A8B]">
                    Target: Staff Engineer
                  </span>
                </div>

                <div className="space-y-2.5 pt-1">
                  {/* Step 1 */}
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#E6F7F0] text-[#10B981] flex items-center justify-center text-xs font-bold shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-[#28252D]">Software Engineer (L4)</div>
                      <div className="text-[10px] text-[#575163]">Current level · Verified baseline</div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                      2
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-[#5F4A8B]">Distributed Systems &amp; Kafka</div>
                      <div className="text-[10px] text-[#575163]">Active milestone · 78% completed</div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#FFFFFF] border-2 border-[#E6E1EC] text-[#575163] flex items-center justify-center text-[10px] font-bold shrink-0">
                      3
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-[#575163]">Staff Systems Architect (L6)</div>
                      <div className="text-[10px] text-[#575163]">Target milestone · 6–9 months runway</div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between text-[10px] text-[#575163]">
                  <span>Verifiable Proof of Skill</span>
                  <span className="font-mono text-[#10B981] font-semibold">GitHub Linked</span>
                </div>
              </div>
            </div>

            {/* Pillar Action Link */}
            <div className="pt-6 mt-4 border-t border-[#E6E1EC]">
              <Link
                href="/career/explorer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] no-underline"
              >
                <span>Launch Career Tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* ── PILLAR 3: Opportunity Intelligence ── */}
          <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-5">
              {/* Pillar Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#575163] block">
                      Pillar 03
                    </span>
                    <h3 className="text-lg font-bold text-[#28252D] leading-tight m-0">
                      Opportunity Intelligence
                    </h3>
                  </div>
                </div>
              </div>

              {/* Sub-capabilities Pills */}
              <div className="flex flex-wrap gap-1.5">
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                  Job Discovery
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                  STAR Interview Prep
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                  Kanban Tracker
                </span>
              </div>

              {/* Distinctive Visual: Application Kanban Pipeline Preview */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#575163]">
                    Active Application Pipeline
                  </span>
                  <span className="text-[10px] font-mono font-bold text-[#10B981]">
                    1 Offer Extended
                  </span>
                </div>

                {/* 4 Pipeline Stages */}
                <div className="grid grid-cols-4 gap-1.5 text-center">
                  <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                    <div className="text-[10px] font-mono font-bold text-[#575163]">Saved</div>
                    <div className="text-sm font-bold text-[#28252D]">4</div>
                  </div>
                  <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                    <div className="text-[10px] font-mono font-bold text-[#575163]">Applied</div>
                    <div className="text-sm font-bold text-[#28252D]">6</div>
                  </div>
                  <div className="p-2 rounded-lg bg-[#E8DFF0] border border-[#E6E1EC]">
                    <div className="text-[10px] font-mono font-bold text-[#5F4A8B]">Interview</div>
                    <div className="text-sm font-bold text-[#5F4A8B]">2</div>
                  </div>
                  <div className="p-2 rounded-lg bg-[#E6F7F0] border border-[#ECFDF5]">
                    <div className="text-[10px] font-mono font-bold text-[#10B981]">Offer</div>
                    <div className="text-sm font-bold text-[#10B981]">1</div>
                  </div>
                </div>

                {/* Active Interview Notice */}
                <div className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between text-[11px]">
                  <div>
                    <span className="font-semibold text-[#28252D] block">Stripe · Staff Systems Eng</span>
                    <span className="text-[10px] text-[#575163]">Technical Round · Behavioral STAR</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E8DFF0] text-[#5F4A8B] font-semibold">
                    In 3 days
                  </span>
                </div>
              </div>
            </div>

            {/* Pillar Action Link */}
            <div className="pt-6 mt-4 border-t border-[#E6E1EC]">
              <Link
                href="/jobs/tracker"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] no-underline"
              >
                <span>Manage Applications</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default ProductOverviewShowcase;
