"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  Sliders,
  Briefcase,
  Mic,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Clock,
} from "lucide-react";
import { ReadinessRing } from "@/src/components/ui/ReadinessRing";

/**
 * Section 12-14: Career Intelligence & Jobs Bento
 * 5 distinctly-sized tiles covering:
 * 1. Career Radar (7 cols)
 * 2. Skill Gap Priorities (5 cols)
 * 3. Verified Job Match (4 cols)
 * 4. Technical Interview Arena (4 cols)
 * 5. Growth Path Trajectory (4 cols)
 */
export function MasterCareerJobsBento() {
  return (
    <section id="career-intelligence-bento" className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E5E9F0] text-left select-none">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto mb-14 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-mono text-[11px] font-bold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
            <span>Career Intelligence &amp; Role Calibration</span>
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#28252D] tracking-tight leading-[1.1] m-0 text-balance"
          >
            Target roles calibrated with <span className="text-[#5F4A8B]">competency fit.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#575163] leading-relaxed max-w-2xl mx-auto m-0 text-balance">
            Real software engineering requisitions benchmarked against your genuine project evidence and verifiable accomplishments.
          </p>
        </div>

        {/* Bento Grid: 2 Uneven Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* ── ROW 1: TILE 1 — Career Radar Visual (7 cols) ── */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-[20px] bg-[#FFFFFF] border border-[#E5E9F0] shadow-[0_4px_20px_-2px_rgba(16,46,39,0.05)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.12)] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E9F0]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#28252D] m-0">
                      Career Radar: Distributed Systems Engineer
                    </h3>
                    <p className="text-[11px] font-mono text-[#575163] m-0 mt-0.5">
                      Benchmarked against 1,200+ technology requirements
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#ECF5F0] text-[#065F46] border border-[#ECFDF5]">
                  92% Alignment
                </span>
              </div>

              {/* Radar Metric Bars */}
              <div className="space-y-3.5 my-6">
                {[
                  { axis: "Frontend Architecture (React, Next.js, TS)", score: 94, color: "#5F4A8B" },
                  { axis: "Backend Microservices (Go, FastAPI, gRPC)", score: 90, color: "#5F4A8B" },
                  { axis: "Database Optimization (PostgreSQL, Indexes)", score: 86, color: "#5F4A8B" },
                  { axis: "Cloud Infrastructure (Docker, Kubernetes)", score: 72, color: "#F59E0B" },
                  { axis: "System Scalability & Caching (Redis)", score: 68, color: "#F59E0B" },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-[#28252D]">
                      <span>{item.axis}</span>
                      <span className="font-mono font-bold" style={{ color: item.color }}>{item.score}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${item.score}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/career/explorer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] no-underline pt-2"
            >
              <span>Explore full Career Radar analysis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* ── ROW 1: TILE 2 — Skill Gap Priorities (5 cols) ── */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-[20px] bg-[#FFFFFF] border border-[#E5E9F0] shadow-[0_4px_20px_-2px_rgba(16,46,39,0.05)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.12)] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E9F0]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#28252D] m-0">
                      Priority Skill Gaps
                    </h3>
                    <p className="text-[11px] font-mono text-[#575163] m-0 mt-0.5">
                      Closing these yields +12 ATS alignment points
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 my-6">
                {[
                  { skill: "Docker Containerization", priority: "High", bump: "+6 Pts", desc: "Required in 78% of local requisitions" },
                  { skill: "Redis Cache Layer", priority: "High", bump: "+4 Pts", desc: "Found in scalable microservice specs" },
                  { skill: "Next.js SSR Hydration", priority: "Medium", bump: "+2 Pts", desc: "Modern frontend standard" },
                ].map((gap, i) => (
                  <div key={i} className="p-3.5 rounded-[14px] bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-sans text-xs font-bold text-[#28252D]">{gap.skill}</span>
                        <span className="font-mono text-[10px] text-[#10B981] font-bold">{gap.bump}</span>
                      </div>
                      <p className="text-[11px] text-[#575163] mt-0.5 m-0">{gap.desc}</p>
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#FFFFFF] text-[#5F4A8B] border border-[#E6E1EC]/35 font-bold shrink-0">
                      {gap.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/career/roadmap"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] no-underline pt-2"
            >
              <span>Add gaps to personalized roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* ── ROW 2: TILE 3 — Verified Job Match (4 cols) ── */}
          <div className="lg:col-span-4 p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E5E9F0] shadow-[0_4px_20px_-2px_rgba(16,46,39,0.05)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.12)] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E5E9F0]">
                <div>
                  <span className="font-mono text-[10px] text-[#10B981] font-bold uppercase tracking-wider block mb-0.5">
                    Verified Opening
                  </span>
                  <h4 className="font-display text-base font-bold text-[#28252D] m-0">
                    Full Stack Engineer
                  </h4>
                  <div className="font-sans text-xs text-[#575163] mt-0.5">
                    TechCorp · Bengaluru (Hybrid)
                  </div>
                </div>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-[#ECF5F0] text-[#065F46] border border-[#ECFDF5]">
                  94% Match
                </span>
              </div>

              <div className="my-4 space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-[#ECF5F0] border border-[#ECFDF5] text-[#065F46]">
                  <strong>Why this matches: </strong>
                  Verified overlap on React, TypeScript, and SQL index optimization.
                </div>
                <div className="text-[#575163] text-[11px]">
                  Missing: <span className="text-[#EF4444] font-medium">Redis, AWS S3</span> (Can acquire on job)
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E9F0] flex items-center justify-between text-xs">
              <span className="font-mono text-[10px] text-[#575163]">Posted 2 days ago</span>
              <Link href="/jobs" className="text-[#5F4A8B] font-bold hover:underline inline-flex items-center gap-1">
                <span>View job</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* ── ROW 2: TILE 4 — Technical Interview Arena (4 cols) ── */}
          <div className="lg:col-span-4 p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E5E9F0] shadow-[0_4px_20px_-2px_rgba(16,46,39,0.05)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.12)] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E9F0]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <Mic className="w-3.5 h-3.5" />
                  </div>
                  <h4 className="font-display text-base font-bold text-[#28252D] m-0">
                    STAR Interview Arena
                  </h4>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#5F4A8B] border border-[#E6E1EC]/35 font-bold">
                  Practice Mode
                </span>
              </div>

              <div className="my-4 space-y-2">
                <span className="font-mono text-[10px] uppercase font-bold text-[#575163] block">
                  Question of the Day
                </span>
                <p className="font-sans text-xs text-[#28252D] font-medium leading-relaxed m-0 bg-[#F7F5F2] p-3 rounded-xl border border-[#E6E1EC]">
                  &ldquo;Describe how you diagnosed and resolved a high-latency database bottleneck in production.&rdquo;
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-[#10B981] font-mono font-bold pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Includes structured STAR worksheet</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E9F0] flex items-center justify-between text-xs">
              <span className="font-mono text-[10px] text-[#575163]">Behavioral &bull; 15 mins</span>
              <Link href="/interview/prep" className="text-[#5F4A8B] font-bold hover:underline inline-flex items-center gap-1">
                <span>Start practice</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* ── ROW 2: TILE 5 — Career Trajectory (4 cols) ── */}
          <div className="lg:col-span-4 p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E5E9F0] shadow-[0_4px_20px_-2px_rgba(16,46,39,0.05)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.12)] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E9F0]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                  <h4 className="font-display text-base font-bold text-[#28252D] m-0">
                    Career Trajectory
                  </h4>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#065F46] border border-[#ECFDF5] font-bold">
                  Next Step
                </span>
              </div>

              <div className="my-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#575163]">Current Role:</span>
                  <span className="font-bold text-[#28252D]">Senior Software Engineer</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#575163]">Target Goal:</span>
                  <span className="font-bold text-[#5F4A8B]">Staff Distributed Engineer</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#575163]">Estimated Runway:</span>
                  <span className="font-mono font-bold text-[#28252D]">8 &ndash; 12 Months</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E9F0] flex items-center justify-between text-xs">
              <span className="font-mono text-[10px] text-[#575163]">3 Milestones Remaining</span>
              <Link href="/career/roadmap" className="text-[#5F4A8B] font-bold hover:underline inline-flex items-center gap-1">
                <span>View roadmap</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default MasterCareerJobsBento;
