"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  Compass,
  Mic,
  Briefcase,
  Sliders,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function HomepageFeaturesGrid() {
  return (
    <section className="py-20 lg:py-28 bg-[#F5F1E9] border-b border-[#E7E3F5] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6B6585] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E7E3F5]/40 inline-block mb-3">
            Connected Career OS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#1B1535] font-semibold tracking-tight leading-[1.12]">
            Six dedicated engines. One unified system.
          </h2>
          <p className="font-ui text-base sm:text-lg text-[#6B6585] mt-3 leading-relaxed">
            Every capability connects directly to your uploaded profile with shared intelligence across all stages.
          </p>
        </div>

        {/* Premium Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          
          {/* ── Engine 1: Resume & ATS Studio (Spans 2 Cols on LG) ── */}
          <div className="lg:col-span-2 group relative p-7 sm:p-9 bg-[#FFFCF7] rounded-[22px] border border-[#E7E3F5] shadow-xs hover:shadow-md hover:border-[#E7E3F5] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5]/40 text-[#6B6585] flex items-center justify-center group-hover:scale-105 transition-all">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#6B6585] font-bold uppercase tracking-wider">
                      Resume &amp; ATS Studio
                    </span>
                    <h3 className="text-xl font-ui font-semibold text-[#1B1535] mt-0.5">
                      Deterministic 28-Point ATS Scanner &amp; Typesetting Studio
                    </h3>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FAF8FF] text-[#16A34A] border border-[#16A34A]/30 shrink-0">
                  100% Glyph Safe
                </span>
              </div>

              <p className="text-sm font-ui text-[#6B6585] leading-relaxed max-w-xl mb-6">
                Evaluates font glyph encoding, single-column optical geometry, keyword density, and Google XYZ formulas against live enterprise parsers including Workday, Greenhouse, and Taleo.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 p-4 rounded-[14px] bg-[#EEE9E0] border border-[#E7E3F5] mb-6">
                <div>
                  <span className="font-mono text-sm text-[#17143F] block font-bold">100% OCR Pass</span>
                  <span className="font-ui text-xs text-[#6B6585]">Zero column overlap</span>
                </div>
                <div>
                  <span className="font-mono text-sm text-[#17143F] block font-bold">28 Vectors</span>
                  <span className="font-ui text-xs text-[#6B6585]">Full rubric breakdown</span>
                </div>
                <div>
                  <span className="font-mono text-sm text-[#17143F] block font-bold">&lt; 3 Seconds</span>
                  <span className="font-ui text-xs text-[#6B6585]">Deterministic speed</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E3F5] flex items-center justify-between">
              <span className="text-xs font-ui text-[#6B6585]">
                Includes 15+ verified single-column templates
              </span>
              <Link
                href="/resume-ai"
                className="text-xs font-ui font-semibold text-[#17143F] hover:text-[#1B1535] inline-flex items-center gap-1.5 no-underline group-hover:translate-x-0.5 transition-transform"
              >
                <span>Launch Scanner</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#17143F]" />
              </Link>
            </div>
          </div>

          {/* ── Engine 2: Career Radar (1 Col) ── */}
          <div className="group relative p-7 sm:p-8 bg-[#FFFCF7] rounded-[22px] border border-[#E7E3F5] shadow-xs hover:shadow-md hover:border-[#E7E3F5] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5]/40 text-[#6B6585] flex items-center justify-center group-hover:scale-105 transition-all">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FAF8FF] text-[#6B6585] border border-[#E7E3F5]/30">
                  Vector Analysis
                </span>
              </div>

              <span className="text-xs font-mono text-[#6B6585] font-bold uppercase tracking-wider">
                Trajectory &amp; Radar
              </span>
              <h3 className="text-lg font-ui font-semibold text-[#1B1535] mt-1 mb-2">
                Multi-Axis Skill Radar &amp; Trajectory
              </h3>
              <p className="text-xs font-ui text-[#6B6585] leading-relaxed mb-5">
                Visualizes your competency vector against target roles. Know exactly what separates your current title from senior engineering roles.
              </p>

              <div className="p-3.5 rounded-[12px] bg-[#EEE9E0] border border-[#E7E3F5] mb-5">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-[#1B1535] font-medium">Senior SWE Role Match</span>
                  <span className="font-bold text-[#16A34A]">84%</span>
                </div>
                <div className="w-full h-2 bg-[#E5DED3] rounded-full overflow-hidden">
                  <div className="h-full bg-[#16A34A] rounded-full transition-all duration-500" style={{ width: "84%" }} />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E3F5] flex items-center justify-between mt-auto">
              <span className="text-xs font-ui text-[#6B6585]">90-day trajectory roadmap</span>
              <Link
                href="/career-path"
                className="text-xs font-ui font-semibold text-[#17143F] hover:text-[#1B1535] inline-flex items-center gap-1.5 no-underline group-hover:translate-x-0.5 transition-transform"
              >
                <span>Inspect Radar</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#17143F]" />
              </Link>
            </div>
          </div>

          {/* ── Engine 3: Interview Arena (1 Col) ── */}
          <div className="group relative p-7 sm:p-8 bg-[#FFFCF7] rounded-[22px] border border-[#E7E3F5] shadow-xs hover:shadow-md hover:border-[#E7E3F5] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5]/40 text-[#6B6585] flex items-center justify-center group-hover:scale-105 transition-all">
                  <Mic className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FAF8FF] text-[#6B6585] border border-[#E7E3F5]/30">
                  STAR Framework
                </span>
              </div>

              <span className="text-xs font-mono text-[#6B6585] font-bold uppercase tracking-wider">
                Simulation Arena
              </span>
              <h3 className="text-lg font-ui font-semibold text-[#1B1535] mt-1 mb-2">
                STAR Framework Interview Arena
              </h3>
              <p className="text-xs font-ui text-[#6B6585] leading-relaxed mb-5">
                Role-specific technical and behavioral simulations. Real-time feedback on response structure, technical depth, conciseness, and tradeoffs.
              </p>

              <div className="p-3.5 rounded-[12px] bg-[#EEE9E0] border border-[#E7E3F5] mb-5 text-xs font-ui space-y-1.5">
                <div className="flex items-center justify-between font-mono font-medium text-[#1B1535]">
                  <span>STAR Clarity</span>
                  <span className="text-[#17143F] font-bold">92 / 100</span>
                </div>
                <div className="flex items-center justify-between font-mono font-medium text-[#1B1535]">
                  <span>Technical Rigor</span>
                  <span className="text-[#17143F] font-bold">88 / 100</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E3F5] flex items-center justify-between mt-auto">
              <span className="text-xs font-ui text-[#6B6585]">Role-calibrated loops</span>
              <Link
                href="/interview"
                className="text-xs font-ui font-semibold text-[#17143F] hover:text-[#1B1535] inline-flex items-center gap-1.5 no-underline group-hover:translate-x-0.5 transition-transform"
              >
                <span>Enter Arena</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#17143F]" />
              </Link>
            </div>
          </div>

          {/* ── Engine 4: Jobs Requisition Matching (1 Col) ── */}
          <div className="group relative p-7 sm:p-8 bg-[#FFFCF7] rounded-[22px] border border-[#E7E3F5] shadow-xs hover:shadow-md hover:border-[#E7E3F5] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5]/40 text-[#6B6585] flex items-center justify-center group-hover:scale-105 transition-all">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FAF8FF] text-[#16A34A] border border-[#16A34A]/30">
                  Auto-Tailor
                </span>
              </div>

              <span className="text-xs font-mono text-[#6B6585] font-bold uppercase tracking-wider">
                Requisition Matching
              </span>
              <h3 className="text-lg font-ui font-semibold text-[#1B1535] mt-1 mb-2">
                Requisition-Level Job Fit Intelligence
              </h3>
              <p className="text-xs font-ui text-[#6B6585] leading-relaxed mb-5">
                Algorithmic match scores with line-by-line evidence explanations and automated resume tailoring per enterprise application.
              </p>

              <div className="p-3.5 rounded-[12px] bg-[#EEE9E0] border border-[#E7E3F5] mb-5 text-xs font-ui flex items-center justify-between">
                <span className="text-[#6B6585]">Evidence Fit Score:</span>
                <span className="font-mono font-bold text-[#16A34A]">94% Match</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E3F5] flex items-center justify-between mt-auto">
              <span className="text-xs font-ui text-[#6B6585]">Evidence-based matching</span>
              <Link
                href="/jobs"
                className="text-xs font-ui font-semibold text-[#17143F] hover:text-[#1B1535] inline-flex items-center gap-1.5 no-underline group-hover:translate-x-0.5 transition-transform"
              >
                <span>Explore Jobs</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#17143F]" />
              </Link>
            </div>
          </div>

          {/* ── Engine 5: Skill Gap & Learning (1 Col) ── */}
          <div className="group relative p-7 sm:p-8 bg-[#FFFCF7] rounded-[22px] border border-[#E7E3F5] shadow-xs hover:shadow-md hover:border-[#E7E3F5] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5]/40 text-[#6B6585] flex items-center justify-center group-hover:scale-105 transition-all">
                  <Sliders className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FAF8FF] text-[#6B6585] border border-[#E7E3F5]/30">
                  Prioritized
                </span>
              </div>

              <span className="text-xs font-mono text-[#6B6585] font-bold uppercase tracking-wider">
                Skill DNA
              </span>
              <h3 className="text-lg font-ui font-semibold text-[#1B1535] mt-1 mb-2">
                Skill Gap &amp; Verified Learning Roadmap
              </h3>
              <p className="text-xs font-ui text-[#6B6585] leading-relaxed mb-5">
                Prioritizes missing competencies by direct recruiter demand. Generates a targeted roadmap to close critical technical blockers.
              </p>

              <div className="space-y-2 p-3.5 rounded-[12px] bg-[#EEE9E0] border border-[#E7E3F5] mb-5 text-xs font-mono text-[#1B1535]">
                <div className="flex justify-between">
                  <span>Distributed Systems</span>
                  <span className="font-semibold text-[#16A34A]">+15% Fit</span>
                </div>
                <div className="flex justify-between">
                  <span>PostgreSQL Indexing</span>
                  <span className="font-semibold text-[#16A34A]">+12% Fit</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E3F5] flex items-center justify-between mt-auto">
              <span className="text-xs font-ui text-[#6B6585]">Targeted technical sprints</span>
              <Link
                href="/skill-gap"
                className="text-xs font-ui font-semibold text-[#17143F] hover:text-[#1B1535] inline-flex items-center gap-1.5 no-underline group-hover:translate-x-0.5 transition-transform"
              >
                <span>View Skill DNA</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#17143F]" />
              </Link>
            </div>
          </div>

          {/* ── Engine 6: Helix AI Copilot Core (Deliberate Surface Inverse #1B1535) ── */}
          <div className="group relative p-7 sm:p-8 bg-[#1B1535] text-white rounded-[22px] border border-[#6941F5] shadow-xs hover:border-[#1B1535] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#6941F5] border border-[#1B1535] text-[#B39A72] flex items-center justify-center group-hover:scale-105 transition-all">
                  <Sparkles className="w-5 h-5 text-[#B39A72]" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#6941F5] text-[#B39A72] border border-[#B39A72]/40">
                  Always Connected
                </span>
              </div>

              <span className="text-xs font-mono text-[#E5DED3]/70 font-semibold uppercase tracking-wider">
                AI Intelligence Core
              </span>
              <h3 className="text-lg font-ui font-semibold text-white mt-1 mb-2">
                Helix AI Copilot Engine
              </h3>
              <p className="text-xs font-ui text-[#E5DED3]/70 leading-relaxed mb-5">
                Context-aware copilot synthesizing your resume, target roles, skill gaps, and interview prep with reviewable inline visual diffs.
              </p>

              <div className="space-y-2 p-3.5 rounded-[12px] bg-white/5 border border-white/10 mb-5 text-xs font-mono text-white/90">
                <div className="flex justify-between">
                  <span>Context Sync</span>
                  <span className="font-bold text-[#B39A72]">Active</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Human-in-the-Loop</span>
                  <span>100% Control</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
              <span className="text-xs font-ui text-[#E5DED3]/60">Zero hallucinations</span>
              <Link
                href="/chat"
                className="text-xs font-ui font-semibold text-[#B39A72] hover:text-white inline-flex items-center gap-1.5 no-underline group-hover:translate-x-0.5 transition-transform"
              >
                <span>Open Helix Copilot</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B39A72]" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
