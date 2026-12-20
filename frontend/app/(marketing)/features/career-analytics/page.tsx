"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import {
  BarChart3,
  TrendingUp,
  Calendar,
  Target,
  Award,
  ArrowUpRight,
  Zap,
  CheckCircle2,
  ChevronRight,
  ScanLine,
} from "lucide-react";
import Link from "next/link";
import CareerPathVisual from "@/src/components/visuals/CareerPathVisual";

// Mock activity data
const activityLog = [
  { date: "Oct 24", event: "Resume Optimized", detail: "ATS Score improved to 87% with quantified metrics" },
  { date: "Oct 21", event: "System Design Practice", detail: "Completed 2 simulated sessions in Interview Arena" },
  { date: "Oct 18", event: "Skill Gap closed", detail: "Added certificate for GCP Professional Data Engineer" },
  { date: "Oct 14", event: "Resume Uploaded", detail: "First parse generated structural candidate JSON" },
];

const weeklyGoals = [
  { task: "Complete Week 2 Python for AI course", done: true },
  { task: "Pass AWS ML mock exam", done: false },
  { task: "Simulate a System Design interview", done: false },
];

// Heatmap data: 7 days x 4 weeks
const heatmapData = [
  [3, 0, 1, 2, 4, 0, 1],
  [0, 2, 5, 1, 0, 3, 2],
  [1, 4, 2, 0, 2, 1, 4],
  [2, 3, 0, 4, 5, 2, 1],
];

export default function CareerAnalyticsPage() {
  const { isAnalyzed } = useResume();
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  if (!isAnalyzed) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center mb-6 text-[#28252D] shadow-xs">
          <BarChart3 className="w-8 h-8 text-[#28252D]" />
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
          <span>CAREER ANALYTICS INSTRUMENT</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight m-0 mb-3">
          Upload your resume first
        </h2>
        <p className="font-sans text-sm text-[#536174] leading-relaxed mb-6 m-0">
          Career analytics, skill velocity indices, and salary projections are calculated directly from your parsed resume profiles.
        </p>
        <Link
          href="/resume/analyze"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white no-underline shadow-xs transition-colors"
        >
          <ScanLine className="w-4 h-4" />
          <span>Start Free Resume Analysis</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left">
      {/* Page Title & Visual Pill */}
      <div className="grid lg:grid-cols-2 gap-8 items-center pb-6 border-b border-[#E6E1EC]">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
            <BarChart3 className="w-3.5 h-3.5 text-[#28252D]" />
            <span>CAREER ANALYTICS & TELEMETRY</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#28252D] tracking-tight leading-tight m-0 mb-2">
            Predictive <span className="text-[#28252D] italic font-serif">Career Intelligence</span>
          </h1>
          <p className="font-sans text-sm text-[#536174] leading-relaxed m-0">
            Track your skill velocity, market readiness, and simulated performance indices over time.
          </p>
        </div>
        <div className="flex justify-center">
          <CareerPathVisual compact className="w-full max-w-[360px]" />
        </div>
      </div>

      {/* Floating Top Metric Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Resume Score Gain", value: "+18%", desc: "vs baseline upload", sub: "Optimized format & quantified verbs" },
          { title: "ATS Match Strength", value: "87%", desc: "Target: AI Systems Engineer", sub: "Top 13% of cohort benchmark" },
          { title: "Interview Readiness", value: "79%", desc: "System Design focus", sub: "Simulated architectural defense" },
        ].map((stat, i) => (
          <div key={i} className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs hover:shadow-xs transition-all relative">
            <div className="absolute right-4 top-4 w-2 h-2 rounded-full bg-[#18794E] animate-pulse" />
            <span className="text-[11px] font-mono uppercase font-bold text-[#758196] tracking-wider block">
              {stat.title}
            </span>
            <div className="flex items-baseline gap-2.5 mt-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-numbers text-[#28252D]">{stat.value}</span>
              <span className="text-xs font-semibold text-[#18794E]">{stat.desc}</span>
            </div>
            <p className="text-xs text-[#536174] mt-2 m-0">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Main Grid: Charts & Timelines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Growth Graphs & Forecasts */}
        <div className="lg:col-span-2 space-y-8">
          {/* Trend Graph Container */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E6E1EC]">
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-[#28252D]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
                  Growth Curve & Projections
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold text-[#18794E] bg-[#FFFFFF] px-2.5 py-0.5 rounded-full border border-[#E6E1EC]">
                Deterministic Engine Active
              </span>
            </div>

            {/* SVG Trend Graph */}
            <div className="relative w-full h-48 bg-[#F7F5F2] rounded-xl p-4 border border-[#E6E1EC]">
              <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="curveGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#000000" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="50" x2="600" y2="50" stroke="#E6E1EC" strokeWidth="1" />
                <line x1="0" y1="100" x2="600" y2="100" stroke="#E6E1EC" strokeWidth="1" />
                <line x1="0" y1="150" x2="600" y2="150" stroke="#E6E1EC" strokeWidth="1" />

                <path d="M 0 160 Q 150 140, 300 90 T 600 40 L 600 200 L 0 200 Z" fill="url(#curveGrad)" />
                <path d="M 0 160 Q 150 140, 300 90 T 600 40" fill="none" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
                <path d="M 600 40 Q 650 30, 700 20" fill="none" stroke="#245FA8" strokeWidth="2" strokeDasharray="4 4" />

                <circle cx="300" cy="90" r="5" fill="#000000" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="600" cy="40" r="5" fill="#18794E" stroke="#FFFFFF" strokeWidth="2" />
              </svg>

              <div className="absolute left-[50%] top-[40%] -translate-x-1/2 text-[10px] font-mono font-bold text-[#28252D] bg-[#FFFFFF] px-2 py-0.5 rounded shadow-2xs border border-[#E6E1EC]">
                Current Level: 79%
              </div>
              <div className="absolute right-6 top-[15%] text-[10px] font-mono font-bold text-[#18794E] bg-[#FFFFFF] px-2 py-0.5 rounded shadow-2xs border border-[#E6E1EC]">
                Target 2027: 94%
              </div>
            </div>

            <div className="flex justify-between mt-3 text-[10px] font-mono font-semibold text-[#758196]">
              <span>Baseline</span>
              <span>Month 1</span>
              <span>Current</span>
              <span>Target Role</span>
            </div>
          </div>

          {/* Activity Heatmap Grid */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#E6E1EC]">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
                Skill Velocity Heatmap
              </span>
              <span className="text-[10px] text-[#758196] font-mono">Daily engineering commit mapping</span>
            </div>
            <div className="flex gap-2.5 justify-center items-center py-3 bg-[#F7F5F2] rounded-xl border border-[#E6E1EC]">
              {heatmapData.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-2">
                  {week.map((val, di) => {
                    const op = val === 0 ? 0.08 : val === 1 ? 0.25 : val === 2 ? 0.5 : val === 3 ? 0.75 : 1.0;
                    const bg = val === 0 ? "#F7F5F2" : `rgba(16, 40, 68, ${op})`;
                    return (
                      <div
                        key={di}
                        className="w-6 h-6 rounded-md transition-all duration-150 cursor-pointer hover:scale-110"
                        style={{
                          background: bg,
                          border: val > 0 ? "1px solid rgba(16, 40, 68, 0.3)" : "1px solid #E6E1EC",
                        }}
                        onMouseEnter={() => setHoveredDay(`Value: ${val} modules completed`)}
                        onMouseLeave={() => setHoveredDay(null)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono font-semibold text-[#758196] mt-3">
              <span>Less Commit</span>
              <span className="text-[#28252D] font-medium">{hoveredDay || "Hover cells to inspect commit volume"}</span>
              <span>More Commit</span>
            </div>
          </div>
        </div>

        {/* Right Column: Timeline & Goals */}
        <div className="space-y-8">
          {/* Weekly Goals Container */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#E6E1EC]">
              <Target size={16} className="text-[#28252D]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
                Weekly Goals
              </span>
            </div>
            <div className="space-y-3">
              {weeklyGoals.map((g, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                      g.done
                        ? "bg-[#18794E]/10 border-[#18794E] text-[#18794E]"
                        : "border-[#E6E1EC] bg-[#F7F5F2]"
                    }`}
                  >
                    {g.done && <CheckCircle2 size={11} />}
                  </div>
                  <span
                    className={`text-xs ${
                      g.done ? "text-[#758196] line-through font-normal" : "text-[#28252D] font-medium"
                    }`}
                  >
                    {g.task}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Log Container */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
            <div className="flex items-center gap-2 mb-6 pb-2 border-b border-[#E6E1EC]">
              <Calendar size={16} className="text-[#28252D]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
                Activity Log
              </span>
            </div>
            <div className="space-y-5 relative pl-3">
              <div className="absolute left-[3px] top-2 bottom-2 w-px bg-[#E8DFF0]" />
              {activityLog.map((log, i) => (
                <div key={i} className="relative flex flex-col gap-0.5">
                  <div className="absolute left-[-13px] top-1.5 w-2 h-2 rounded-full bg-[#5F4A8B]" />
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-bold text-[#28252D]">{log.event}</span>
                    <span className="text-[10px] text-[#758196] font-mono">{log.date}</span>
                  </div>
                  <span className="text-[11px] text-[#536174] leading-relaxed">{log.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
