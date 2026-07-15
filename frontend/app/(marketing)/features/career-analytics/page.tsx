"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { BarChart3, TrendingUp, Calendar, Target, Award, ArrowUpRight, Zap, CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";
import CareerPathVisual from "@/src/components/visuals/CareerPathVisual";

// Mock data for analytics
const activityLog = [
  { date: "Jul 12", event: "Resume Optimized", detail: "ATS Score improved to 87%" },
  { date: "Jul 10", event: "System Design Practice", detail: "Completed 2 simulated sessions in Interview Arena" },
  { date: "Jul 08", event: "Skill Gap closed", detail: "Added certificate for GCP Professional Data Engineer" },
  { date: "Jul 05", event: "Resume Uploaded", detail: "First parse generated structural JSON" },
];

const weeklyGoals = [
  { task: "Complete Week 2 Python for AI course", done: true },
  { task: "Pass AWS ML mock exam", done: false },
  { task: "Simulate a System Design interview", done: false },
];

// Heatmap data: 7 days x 4 weeks
const heatmapData = [
  [3, 0, 1, 2, 4, 0, 1], // W1
  [0, 2, 5, 1, 0, 3, 2], // W2
  [1, 4, 2, 0, 2, 1, 4], // W3
  [2, 3, 0, 4, 5, 2, 1], // W4
];

export default function CareerAnalyticsPage() {
  const { isAnalyzed } = useResume();
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  if (!isAnalyzed) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
          <BarChart3 size={28} style={{ color: "var(--burgundy-light)" }} />
        </div>
        <h2 className="font-heading text-2xl font-black text-white mb-3">Upload your resume first</h2>
        <p className="text-sm mb-6" style={{ color: "var(--text-muted)", maxWidth: "400px" }}>Career Analytics and growth forecasting are generated from your parsed resume profiles.</p>
        <Link href="/features/resume-intelligence" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold animate-pulse" style={{ background: "var(--burgundy)", color: "#fff", textDecoration: "none", boxShadow: "0 0 20px rgba(107,18,56,0.4)" }}>
          <Zap size={14} /> Go to Resume Intelligence
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Page Title & Pill */}
      <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
            <BarChart3 size={12} style={{ color: "var(--burgundy-light)" }} />
            <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>Career Analytics</span>
          </div>
          <h1 className="font-heading font-black text-4xl leading-none mb-3">
            Predictive <span className="text-gradient">Career Intelligence</span>
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>
            Track your skill velocity, market readiness, and simulated performance indices over time.
          </p>
        </div>
        <div className="flex justify-center">
          <CareerPathVisual compact className="w-full max-w-[360px]" />
        </div>
      </div>

      {/* Floating Analytics Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Resume Growth", value: "+18%", desc: "vs baseline upload", sub: "Optimized format & terms" },
          { title: "ATS Match Strength", value: "87%", desc: "Target: Senior AI Engineer", sub: "Top 13% of candidates" },
          { title: "Interview Readiness", value: "79%", desc: "System Design focus", sub: "Simulated confidence level" },
        ].map((stat, i) => (
          <div key={i} className="p-6 rounded-2xl relative overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="absolute right-4 top-4 w-2 h-2 rounded-full bg-burgundy-light animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{stat.title}</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-4xl font-black font-numbers text-white">{stat.value}</span>
              <span className="text-xs font-semibold" style={{ color: "#22c55e" }}>{stat.desc}</span>
            </div>
            <p className="text-xs mt-3" style={{ color: "var(--text-faint)" }}>{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Main Grid: Magazine layout for charts & timelines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Growth Graphs & Forecasts */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Trend Graph */}
          <div className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <TrendingUp size={14} style={{ color: "var(--burgundy-light)" }} />
                <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Growth Curve & Forecast</span>
              </div>
              <span className="text-[10px] font-bold text-[#22c55e] bg-[#22c55e]/10 px-2 py-0.5 rounded-full">AI Projections Active</span>
            </div>
            {/* SVG Trend Graph */}
            <div className="relative w-full h-48">
              <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="curveGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A22C5A" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#A22C5A" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Horizontal grid lines */}
                <line x1="0" y1="50" x2="600" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="100" x2="600" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="150" x2="600" y2="150" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                
                {/* Fill Area under Curve */}
                <path d="M 0 160 Q 150 140, 300 90 T 600 40 L 600 200 L 0 200 Z" fill="url(#curveGrad)" />
                
                {/* Curve Line */}
                <path d="M 0 160 Q 150 140, 300 90 T 600 40" fill="none" stroke="#A22C5A" strokeWidth="3" strokeLinecap="round" />
                
                {/* Forecast dashed projection line */}
                <path d="M 600 40 Q 650 30, 700 20" fill="none" stroke="#A22C5A" strokeWidth="2" strokeDasharray="4 4" />

                {/* Nodes with custom tooltips/dots */}
                <circle cx="300" cy="90" r="5" fill="#A22C5A" stroke="#050505" strokeWidth="1.5" />
                <circle cx="600" cy="40" r="5" fill="#22c55e" stroke="#050505" strokeWidth="1.5" />
              </svg>
              {/* Markers */}
              <div className="absolute left-[50%] top-[45%] translate-x-[-50%] text-[10px] font-bold text-white bg-[#111114] px-2 py-1 rounded border border-white/5">
                Current Level: 79%
              </div>
              <div className="absolute right-0 top-[15%] text-[10px] font-bold text-white bg-[#111114] px-2 py-1 rounded border border-white/5">
                Proj 2027: 94%
              </div>
            </div>
            <div className="flex justify-between mt-3 text-[10px] font-bold text-text-muted">
              <span>Baseline</span>
              <span>Week 2</span>
              <span>Current</span>
              <span>Forecast</span>
            </div>
          </div>

          {/* Activity Heatmap Grid */}
          <div className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Skill Velocity Heatmap</span>
              <span className="text-[10px] text-text-faint font-medium">Daily commitment mapping</span>
            </div>
            <div className="flex gap-2 justify-center items-center py-2">
              {heatmapData.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-2">
                  {week.map((val, di) => {
                    const op = val === 0 ? 0.05 : val === 1 ? 0.2 : val === 2 ? 0.4 : val === 3 ? 0.6 : val === 4 ? 0.8 : 1.0;
                    const bg = val === 0 ? "rgba(255,255,255,0.05)" : `rgba(162,44,90, ${op})`;
                    return (
                      <div
                        key={di}
                        className="w-6 h-6 rounded transition-all duration-200 cursor-pointer"
                        style={{ background: bg, border: val > 0 ? "1px solid rgba(162,44,90, 0.3)" : "1px solid transparent" }}
                        onMouseEnter={() => setHoveredDay(`Value: ${val} units`)}
                        onMouseLeave={() => setHoveredDay(null)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-[10px] font-bold text-text-muted mt-3">
              <span>Less Commit</span>
              <span style={{ color: hoveredDay ? "white" : "inherit" }}>{hoveredDay || "Hover modules to inspect daily commit metrics"}</span>
              <span>More Commit</span>
            </div>
          </div>

        </div>

        {/* Right Column: Timeline & Goals */}
        <div className="space-y-8">
          
          {/* Weekly Goals */}
          <div className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Target size={14} style={{ color: "var(--burgundy-light)" }} />
              <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Weekly Goals</span>
            </div>
            <div className="space-y-3">
              {weeklyGoals.map((g, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all duration-200 ${g.done ? "bg-[#22c55e]/10 border-[#22c55e]/30 text-[#22c55e]" : "border-white/10"}`}>
                    {g.done && <CheckCircle2 size={10} />}
                  </div>
                  <span className="text-xs" style={{ color: g.done ? "var(--text-faint)" : "var(--text-secondary)", textDecoration: g.done ? "line-through" : "none" }}>{g.task}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-2 mb-6">
              <Calendar size={14} style={{ color: "var(--burgundy-light)" }} />
              <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Activity Log</span>
            </div>
            <div className="space-y-6 relative pl-3">
              <div className="absolute left-[3px] top-2 bottom-2 w-px bg-white/[0.06]" />
              {activityLog.map((log, i) => (
                <div key={i} className="relative flex flex-col gap-1">
                  <div className="absolute left-[-13px] top-1.5 w-1.5 h-1.5 rounded-full bg-burgundy-light" />
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] font-bold text-white">{log.event}</span>
                    <span className="text-[9px] text-text-faint">{log.date}</span>
                  </div>
                  <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{log.detail}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
