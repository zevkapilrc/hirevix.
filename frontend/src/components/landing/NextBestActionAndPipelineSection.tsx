"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Compass,
  FileCheck2,
  Mic,
  Briefcase,
  Sliders,
  GraduationCap,
  TrendingUp,
  Layers,
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card, IconChip } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { HotspotPin, DataFlowBeam } from "@/src/components/signals";

const PIPELINE_STAGES = [
  {
    stage: 1,
    name: "Resume Intake",
    tag: "OCR Scan",
    accent: "resume",
    tint: "bg-[#FAF8FF]",
    border: "border-[#D4D8FC]",
    ink: "text-[#5B3FD9]",
    icon: FileCheck2,
    desc: "Single-column glyph & layout extraction without text loss.",
  },
  {
    stage: 2,
    name: "28-Point Audit",
    tag: "ATS Engine",
    accent: "resume",
    tint: "bg-[#FAF8FF]",
    border: "border-[#D4D8FC]",
    ink: "text-[#5B3FD9]",
    icon: Layers,
    desc: "Deterministic mathematical rubric scoring (0-100 scale).",
  },
  {
    stage: 3,
    name: "Market Radar",
    tag: "Alignment",
    accent: "radar",
    tint: "bg-[#FAF8FF]",
    border: "border-[#B2E7E4]",
    ink: "text-[#0D9488]",
    icon: Compass,
    desc: "Multi-axis vector radar benchmarking against market tier-1s.",
  },
  {
    stage: 4,
    name: "Skill Gap Matrix",
    tag: "Gaps",
    accent: "skills",
    tint: "bg-[#F0ECFF]",
    border: "border-[#DAC7FA]",
    ink: "text-[#5B3FD9]",
    icon: Sliders,
    desc: "Prioritized missing hard skills weighted by recruiter demand.",
  },
  {
    stage: 5,
    name: "Targeted Roadmap",
    tag: "Learning",
    accent: "skills",
    tint: "bg-[#F0ECFF]",
    border: "border-[#DAC7FA]",
    ink: "text-[#5B3FD9]",
    icon: GraduationCap,
    desc: "Month-by-month verified technical sprints to close gaps.",
  },
  {
    stage: 6,
    name: "Job Fit Matching",
    tag: "Requisitions",
    accent: "jobs",
    tint: "bg-[#FAF8FF]",
    border: "border-[#B6ECCF]",
    ink: "text-[#16A34A]",
    icon: Briefcase,
    desc: "Evidence-backed job matching with automated tailoring.",
  },
  {
    stage: 7,
    name: "Interview Arena",
    tag: "Simulations",
    accent: "interview",
    tint: "bg-[#FAF8FF]",
    border: "border-[#FDE4A4]",
    ink: "text-[#D97706]",
    icon: Mic,
    desc: "Voice & technical loops scored on STAR and latency.",
  },
  {
    stage: 8,
    name: "Comp & Offer",
    tag: "Negotiation",
    accent: "tools",
    tint: "bg-[#FAF8FF]",
    border: "border-[#FCCDC0]",
    ink: "text-[#DC2626]",
    icon: TrendingUp,
    desc: "Salary percentile predictor and offer leverage advisory.",
  },
];

export default function NextBestActionAndPipelineSection() {
  const [activeStage, setActiveStage] = useState(2);

  return (
    <section className="py-20 sm:py-24 bg-[#F5F1E9] border-b border-[#E7E3F5] select-none">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* ── PART 1: "WHAT SHOULD I DO NEXT?" NEXT BEST ACTION DEMO ── */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1F6FEB] bg-[#EAF2FF] px-3 py-1 rounded-full border border-[#DDE4EE]/40 inline-block mb-3">
              Context-Aware Decision Engine
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#17143F] font-semibold leading-tight">
              &ldquo;What should I do next?&rdquo;
            </h2>
            <p className="font-ui text-base text-[#51607A] mt-2">
              Hirevix calculates your single highest-leverage career move at every step of your trajectory.
            </p>
          </div>

          {/* Next Best Action Card (Deliberate Surface Inverse #102844) */}
          <div
            className="p-6 sm:p-8 rounded-[18px] bg-[#6941F5] border border-[#6941F5] max-w-3xl mx-auto shadow-md text-white relative overflow-hidden"
          >
            {/* Ambient subtle warm glow */}
            <div
              className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none blur-3xl opacity-20"
              style={{ background: "radial-gradient(circle, #FFC857 0%, transparent 70%)" }}
              aria-hidden="true"
            />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-white/15 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6941F5] border border-[#1B1535] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#FFC857]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-ui text-sm font-semibold text-white">
                      Next Best Action Recommendation
                    </span>
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#6941F5] border border-[#FFC857]/40 text-[#FFC857] uppercase">
                      Priority P0
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#AFC0D9]/70">
                    Calculated for: Senior Software Engineer (Backend Systems)
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="font-mono text-xs text-[#EAF2FF] font-bold block">
                  +18% Callbacks Impact
                </span>
                <span className="font-ui text-[11px] text-[#AFC0D9]/70 block">
                  Effort: ~15 mins
                </span>
              </div>
            </div>

            <div className="py-5 relative z-10">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-2 leading-snug">
                Replace passive bullets with Google XYZ impact metrics in &ldquo;Experience&rdquo;
              </h3>
              <p className="font-ui text-sm text-[#AFC0D9] leading-relaxed max-w-2xl mb-5">
                Your ATS scan shows 3 bullets lack quantifiable business impact. Transforming &ldquo;Built microservices in Go&rdquo; into &ldquo;Engineered Go microservice handling 42K req/sec, reducing p99 latency by 34%&rdquo; elevates your ATS ranking from 64 to 88.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link href="/resume/analyze" className="no-underline">
                  <Button
                    size="sm"
                    variant="primary"
                    className="bg-[#FFFFFF] text-[#1B1535] hover:bg-[#FAF8FF] border-none font-bold shadow-xs cursor-pointer"
                    rightIcon={<ArrowRight className="w-3.5 h-3.5 text-[#1B1535]" />}
                  >
                    Fix bullets now
                  </Button>
                </Link>
                <Link href="/career-path" className="no-underline">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 cursor-pointer"
                  >
                    View next 4 queued actions
                  </Button>
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs font-mono text-[#AFC0D9]/70 relative z-10">
              <span>Verified against: Google &amp; Amazon L5/L6 hiring rubrics</span>
              <span className="text-[#EAF2FF] font-semibold">Ready for execution</span>
            </div>
          </div>
        </div>

        {/* ── PART 2: 8-STAGE UNIFIED PIPELINE VISUAL ── */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1F6FEB] bg-[#EAF2FF] px-3 py-1 rounded-full border border-[#DDE4EE]/40 inline-block mb-3">
              Full Lifecycle Intelligence
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#17143F] font-semibold leading-tight">
              The 8-stage career operating pipeline.
            </h2>
            <p className="font-ui text-base text-[#51607A] mt-2">
              Every stage has its own calibrated tool, telemetry, and verified outcome.
            </p>
          </div>

          {/* 8 Pipeline Step Chips */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-8">
            {PIPELINE_STAGES.map((stg, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stg.name}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`p-3 rounded-[12px] border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#FFFFFF] border-[#6941F5] shadow-xs ring-1 ring-[#6941F5]/20"
                      : "bg-[#EEE9E0]/60 border-[#E7E3F5] hover:bg-[#FFFFFF] hover:border-[#E7E3F5]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs text-[#6B6585] font-semibold">
                      0{stg.stage}
                    </span>
                    <div className={`w-6 h-6 rounded-[6px] ${isSelected ? "bg-[#6941F5] text-white" : "bg-[#EAF2FF] text-[#1F6FEB] border border-[#DDE4EE]/30"} flex items-center justify-center shrink-0`}>
                      <stg.icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </div>
                  </div>
                  <span className="font-ui text-xs font-semibold text-[#17143F] block line-clamp-1">
                    {stg.name}
                  </span>
                  <span className="font-mono text-[10px] text-[#51607A] mt-0.5 block">
                    {stg.tag}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Deep Dive */}
          {(() => {
            const current = PIPELINE_STAGES[activeStage];
            return (
              <Card
                className="p-6 bg-[#FFFFFF] border border-[#E7E3F5] rounded-[16px] shadow-xs"
                hoverLift={false}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-[10px] bg-[#EAF2FF] border border-[#DDE4EE]/40 text-[#1F6FEB] flex items-center justify-center shrink-0">
                      <current.icon className="w-6 h-6" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#1F6FEB]">
                          STAGE 0{current.stage}
                        </span>
                        <span className="text-sm font-ui font-semibold text-[#17143F]">
                          {current.name}
                        </span>
                      </div>
                      <p className="font-ui text-xs text-[#51607A] mt-0.5">
                        {current.desc}
                      </p>
                    </div>
                  </div>

                  <Link href="/resume/analyze" className="no-underline shrink-0">
                    <Button size="sm" variant="primary" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                      Explore Stage
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
