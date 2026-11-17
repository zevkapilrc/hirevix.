"use client";

import React, { useState } from "react";
import {
  Check,
  AlertTriangle,
  Eye,
  HelpCircle,
  Users,
  ExternalLink,
  Clock,
  Sparkles,
  Play,
  RotateCcw,
  Layers,
  Activity,
  Flame,
  MousePointer2,
} from "lucide-react";
import { RECRUITER_DATA } from "../../data/mockReportData";

interface GazeFixation {
  id: number;
  time: string;
  label: string;
  section: string;
  duration: string;
  topPct: number;
  leftPct: number;
  radius: number;
  intensity: "high" | "medium" | "low";
  takeaway: string;
}

const GAZE_FIXATIONS: GazeFixation[] = [
  {
    id: 1,
    time: "0.0s - 1.2s",
    label: "Identity & Headline",
    section: "Header",
    duration: "1.2s",
    topPct: 14,
    leftPct: 35,
    radius: 48,
    intensity: "high",
    takeaway: "Verified senior engineering scope & location within 800ms.",
  },
  {
    id: 2,
    time: "1.2s - 2.8s",
    label: "Recent Role & Company",
    section: "Experience 1",
    duration: "1.6s",
    topPct: 34,
    leftPct: 42,
    radius: 56,
    intensity: "high",
    takeaway: "Anchored on Lead ML role at Tier-1 enterprise platform.",
  },
  {
    id: 3,
    time: "2.8s - 4.4s",
    label: "Quantified Metrics Bullet",
    section: "Experience 1 · Bullet 1",
    duration: "1.6s",
    topPct: 48,
    leftPct: 52,
    radius: 52,
    intensity: "high",
    takeaway: "Noticed 4.2M queries & sub-45ms latency reduction.",
  },
  {
    id: 4,
    time: "4.4s - 5.3s",
    label: "Core Technical Stack",
    section: "Skills Cluster",
    duration: "0.9s",
    topPct: 76,
    leftPct: 32,
    radius: 42,
    intensity: "medium",
    takeaway: "Scanned for PyTorch, Kubernetes, and distributed systems keywords.",
  },
  {
    id: 5,
    time: "5.3s - 6.0s",
    label: "Decision Verdict: Advance",
    section: "Executive Action",
    duration: "0.7s",
    topPct: 88,
    leftPct: 70,
    radius: 36,
    intensity: "low",
    takeaway: "Recruiter moved resume into 'Phone Screen Candidate' bucket.",
  },
];

export function RecruiterIntelligenceSection() {
  const [visualMode, setVisualMode] = useState<"heatmap" | "scanpath" | "density">("heatmap");
  const [activeStep, setActiveStep] = useState<number>(3); // 1 to 5
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Play animation through 6-second gaze steps
  const handlePlaySimulation = () => {
    setIsPlaying(true);
    let current = 1;
    setActiveStep(1);

    const interval = setInterval(() => {
      current += 1;
      if (current <= 5) {
        setActiveStep(current);
      } else {
        clearInterval(interval);
        setIsPlaying(false);
      }
    }, 1100);
  };

  return (
    <section id="recruiter" className="scroll-mt-28 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-slate-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5]">
            Section 04
          </span>
          <h2 className="text-xl font-serif font-bold tracking-tight text-navy-900">
            Recruiter 6-Second Eye-Tracking Intelligence
          </h2>
          <p className="text-xs text-[#6B6585] font-medium">
            Deterministic eye-tracking gaze heatmap & saccade scanpath simulation calibrated across senior tech recruiters
          </p>
        </div>
        <div className="text-sm font-bold text-navy-900 sm:text-right">
          {RECRUITER_DATA.credibilityScore} <span className="text-xs text-[#6B6585] font-medium">/ 100 Credibility</span>
        </div>
      </div>

      {/* ── INTERACTIVE EYE-TRACKING HEATMAP CANVAS ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
        
        {/* Visual Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-[#6941F5]" />
              Gaze Heatmap & Scanpath Visualizer
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FAF8FF] text-[#16A34A] border border-[#10B981]/30">
              6.0s Total Screen Time
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Mode Switcher */}
            <div className="flex items-center gap-1 bg-[#FAF8FF] p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setVisualMode("heatmap")}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  visualMode === "heatmap"
                    ? "bg-[#6941F5] text-white shadow-xs"
                    : "text-[#6B6585] hover:text-navy-900"
                }`}
              >
                <Flame className="w-3 h-3" />
                <span>Thermal Heatmap</span>
              </button>
              <button
                onClick={() => setVisualMode("scanpath")}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  visualMode === "scanpath"
                    ? "bg-[#6941F5] text-white shadow-xs"
                    : "text-[#6B6585] hover:text-navy-900"
                }`}
              >
                <Activity className="w-3 h-3" />
                <span>Scanpath (1→5)</span>
              </button>
              <button
                onClick={() => setVisualMode("density")}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  visualMode === "density"
                    ? "bg-[#6941F5] text-white shadow-xs"
                    : "text-[#6B6585] hover:text-navy-900"
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>Attention Density</span>
              </button>
            </div>

            <button
              onClick={handlePlaySimulation}
              disabled={isPlaying}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all cursor-pointer disabled:opacity-50"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>{isPlaying ? "Simulating..." : "Play Gaze"}</span>
            </button>
          </div>
        </div>

        {/* Eye Tracking Simulation Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left Canvas: Miniature Resume Document with Gaze Overlays */}
          <div className="lg:col-span-7 bg-slate-50/80 rounded-2xl border border-slate-200 p-4 sm:p-6 flex justify-center relative overflow-hidden">
            
            {/* The Resume Paper Wireframe */}
            <div className="w-full max-w-[420px] aspect-[1/1.38] bg-white rounded-xl shadow-lg border border-slate-200/80 p-5 relative select-none font-sans overflow-hidden">
              
              {/* Wireframe Resume Skeleton */}
              <div className="space-y-4 text-left">
                {/* Header */}
                <div className="space-y-1.5 border-b border-slate-100 pb-3">
                  <div className="h-4 w-40 bg-slate-900 rounded font-black text-[11px] text-white px-2 flex items-center">
                    KAPIL SHARMA
                  </div>
                  <div className="h-2.5 w-52 bg-slate-400 rounded text-[8px] text-white px-1 font-mono">
                    Lead AI & Machine Learning Engineer
                  </div>
                  <div className="flex gap-2 pt-1">
                    <div className="h-1.5 w-20 bg-slate-200 rounded" />
                    <div className="h-1.5 w-24 bg-slate-200 rounded" />
                  </div>
                </div>

                {/* Summary */}
                <div className="space-y-1">
                  <div className="h-2 w-16 bg-slate-800 rounded text-[7px] text-white px-1">
                    SUMMARY
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded" />
                  <div className="h-2 w-5/6 bg-slate-100 rounded" />
                </div>

                {/* Experience 1 */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between">
                    <div className="h-2.5 w-44 bg-slate-800 rounded text-[7px] text-white px-1">
                      Lead ML Engineer · Tech Platform
                    </div>
                    <div className="h-2 w-14 bg-slate-200 rounded" />
                  </div>
                  <div className="h-2 w-full bg-emerald-100 rounded border border-emerald-200" title="High impact metric" />
                  <div className="h-2 w-11/12 bg-slate-100 rounded" />
                  <div className="h-2 w-4/5 bg-slate-100 rounded" />
                </div>

                {/* Experience 2 */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between">
                    <div className="h-2.5 w-40 bg-slate-700 rounded" />
                    <div className="h-2 w-14 bg-slate-200 rounded" />
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded" />
                  <div className="h-2 w-9/12 bg-slate-100 rounded" />
                </div>

                {/* Skills */}
                <div className="space-y-1.5 pt-1">
                  <div className="h-2 w-16 bg-slate-800 rounded text-[7px] text-white px-1">
                    TECH SKILLS
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <div className="h-3 w-14 bg-slate-200 rounded" />
                    <div className="h-3 w-16 bg-slate-200 rounded" />
                    <div className="h-3 w-12 bg-slate-200 rounded" />
                    <div className="h-3 w-14 bg-slate-200 rounded" />
                  </div>
                </div>

                {/* Education */}
                <div className="space-y-1 pt-1">
                  <div className="h-2 w-16 bg-slate-700 rounded" />
                  <div className="h-2 w-32 bg-slate-100 rounded" />
                </div>
              </div>

              {/* ── OVERLAY LAYER 1: THERMAL HEATMAP ── */}
              {visualMode === "heatmap" && (
                <div className="absolute inset-0 pointer-events-none transition-opacity duration-300">
                  {/* Hotspot 1: Header */}
                  <div
                    className="absolute rounded-full bg-gradient-to-r from-rose-500/40 via-amber-400/30 to-transparent blur-md"
                    style={{ top: "12%", left: "15%", width: "160px", height: "55px" }}
                  />
                  {/* Hotspot 2: Top Experience Title (Peak Heat) */}
                  <div
                    className="absolute rounded-full bg-gradient-to-r from-red-600/50 via-rose-500/40 to-amber-300/20 blur-lg"
                    style={{ top: "30%", left: "20%", width: "200px", height: "65px" }}
                  />
                  {/* Hotspot 3: Metrics Bullet (High Heat) */}
                  <div
                    className="absolute rounded-full bg-gradient-to-r from-amber-500/45 via-rose-400/35 to-transparent blur-md"
                    style={{ top: "45%", left: "25%", width: "190px", height: "50px" }}
                  />
                  {/* Hotspot 4: Skills Cluster */}
                  <div
                    className="absolute rounded-full bg-gradient-to-r from-teal-400/35 via-emerald-300/25 to-transparent blur-sm"
                    style={{ top: "72%", left: "18%", width: "140px", height: "45px" }}
                  />
                </div>
              )}

              {/* ── OVERLAY LAYER 2: SCANPATH (1→2→3→4→5) ── */}
              {visualMode === "scanpath" && (
                <div className="absolute inset-0 pointer-events-none">
                  {/* SVG Connecting Saccade Vectors */}
                  <svg className="w-full h-full absolute inset-0">
                    <defs>
                      <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                        <polygon points="0 0, 6 3, 0 6" fill="#6941F5" />
                      </marker>
                    </defs>
                    <path
                      d="M 140 50 L 170 120 L 210 170 L 130 270 L 280 320"
                      fill="none"
                      stroke="#6941F5"
                      strokeWidth="2"
                      strokeDasharray="4,3"
                      markerEnd="url(#arrowhead)"
                      className="opacity-80"
                    />
                  </svg>

                  {/* Fixation Markers */}
                  {GAZE_FIXATIONS.map((fix) => {
                    const isActive = activeStep === fix.id;
                    return (
                      <div
                        key={fix.id}
                        className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300"
                        style={{ top: `${fix.topPct}%`, left: `${fix.leftPct}%` }}
                      >
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-md transition-all ${
                            isActive
                              ? "bg-[#6941F5] scale-125 ring-4 ring-[#DBEAFE]"
                              : "bg-navy-900"
                          }`}
                        >
                          {fix.id}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ── OVERLAY LAYER 3: ATTENTION DENSITY ── */}
              {visualMode === "density" && (
                <div className="absolute inset-0 bg-navy-900/10 p-4 flex flex-col justify-between text-[10px] font-bold font-mono">
                  <div className="p-1.5 rounded bg-[#FAF8FF] text-[#6941F5] border border-[#DBEAFE]">
                    22% Gaze Share · Identity & Role Scope
                  </div>
                  <div className="p-2 rounded bg-[#FAF8FF] text-[#DC2626] border border-[#DC2626]/30 my-2">
                    44% Gaze Share · Recent Role & Quantified Results (Primary Saccade)
                  </div>
                  <div className="p-1.5 rounded bg-[#FAF8FF] text-[#D97706] border border-[#F59E0B]/30">
                    21% Gaze Share · Tech Stack & Keywords
                  </div>
                  <div className="p-1 rounded bg-[#FAF8FF] text-[#6B6585] border border-slate-200">
                    13% Gaze Share · Credentials & Education
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Right Column: Step-by-Step Gaze Telemetry & Verdict */}
          <div className="lg:col-span-5 space-y-4 text-xs">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B6585]">
                Saccadic Scanpath Breakdown
              </span>
              <h4 className="text-sm font-serif font-bold text-navy-900">
                Second-by-Second Hiring Manager Gaze
              </h4>
            </div>

            <div className="space-y-2">
              {GAZE_FIXATIONS.map((fix) => {
                const isActive = activeStep === fix.id;
                return (
                  <button
                    key={fix.id}
                    onClick={() => setActiveStep(fix.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? "bg-[#FAF8FF] border-[#6941F5] shadow-xs"
                        : "bg-white border-slate-200 hover:bg-[#FAF8FF]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                          isActive
                            ? "bg-[#6941F5] text-white"
                            : "bg-[#FAF8FF] text-[#6B6585]"
                        }`}
                      >
                        {fix.id}
                      </span>
                      <div>
                        <div className="font-bold text-navy-900">{fix.label}</div>
                        <div className="text-[10.5px] text-[#6B6585] mt-0.5">{fix.takeaway}</div>
                      </div>
                    </div>

                    <span className="font-mono text-[10px] font-bold text-[#6B6585] shrink-0">
                      {fix.duration}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Simulated Hiring Manager Verdict */}
            <div className="p-4 rounded-xl bg-[#FAF8FF]/60 border border-[#10B981]/30 space-y-1.5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#16A34A] flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  6-Second Scan Verdict
                </span>
                <span className="font-mono text-[10px] font-bold text-[#16A34A] bg-white px-2 py-0.5 rounded border border-[#10B981]/30">
                  ADVANCE TO SCREEN
                </span>
              </div>
              <p className="text-slate-800 text-[11px] leading-relaxed font-semibold">
                &ldquo;Instant eye fixation on 4.2M queries and sub-45ms latency reduction within 2.1s triggers high candidate interest. Well-structured.&rdquo;
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* ── RECRUITER 6-SECOND FIRST IMPRESSION ANALYSIS ── */}
      <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200 shadow-sm overflow-hidden">
        
        {/* Recruiter 6-Second First Impression */}
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#6941F5]" />
              <h3 className="text-xs font-bold text-navy-900">First-Gaze Attention Anchors</h3>
            </div>
            <span className="font-mono text-xs font-bold text-navy-900 bg-[#FAF8FF] px-2 py-0.5 rounded-md border border-slate-200">
              {RECRUITER_DATA.recruiterFirstImpression.score}% Clarity Index
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* What stands out */}
            <div className="p-4 bg-[#FAF8FF]/40 rounded-xl border border-[#10B981]/30 space-y-2">
              <span className="text-[10.5px] font-bold text-[#16A34A] uppercase tracking-wider">
                Immediate Positive Anchors
              </span>
              <ul className="space-y-1.5 text-xs text-navy-900">
                {RECRUITER_DATA.recruiterFirstImpression.standout.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What may be unclear */}
            <div className="p-4 bg-[#FAF8FF]/50 rounded-xl border border-[#F59E0B]/30 space-y-2">
              <span className="text-[10.5px] font-bold text-[#D97706] uppercase tracking-wider">
                Points of Hesitation
              </span>
              <ul className="space-y-1.5 text-xs text-navy-900">
                {RECRUITER_DATA.recruiterFirstImpression.unclear.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* One-Sentence Recruiter Takeaway */}
          <div className="p-4 rounded-xl bg-[#FAF8FF] border border-slate-200 space-y-1">
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#6B6585]">
              Deterministic 6-Second Executive Takeaway
            </span>
            <blockquote className="text-xs text-navy-900 italic leading-relaxed font-semibold">
              &ldquo;{RECRUITER_DATA.recruiterFirstImpression.takeaway}&rdquo;
            </blockquote>
          </div>
        </div>

        {/* Interview Risks (Potential Discussion Points) */}
        <div className="p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="text-xs font-bold text-navy-900">Anticipated Technical Interview Probes</h3>
              <p className="text-[11px] text-[#6B6585] font-medium">
                High-probability line items hiring managers will challenge during screen
              </p>
            </div>
            <span className="text-xs font-bold text-[#D97706] bg-[#FAF8FF] px-2.5 py-0.5 rounded-full border border-[#F59E0B]/30">
              {RECRUITER_DATA.interviewRisks.length} topics flagged
            </span>
          </div>

          <div className="space-y-2.5">
            {RECRUITER_DATA.interviewRisks.map((risk, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#FAF8FF] border border-slate-200 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-900">{risk.skill}</span>
                  <span className="text-[10px] font-bold text-[#6B6585] bg-white px-2 py-0.5 rounded-md border border-slate-200">
                    Discussion topic 0{idx + 1}
                  </span>
                </div>
                <p className="text-[#6B6585] leading-relaxed font-medium">{risk.note}</p>
                <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-[11px] text-navy-900 flex items-start gap-2 shadow-xs">
                  <HelpCircle className="w-3.5 h-3.5 text-[#6941F5] shrink-0 mt-0.5" />
                  <span><strong>Probable Question:</strong> &ldquo;{risk.likelyQuestion}&rdquo;</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peer Benchmarking */}
        <div className="p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-navy-900">Cohort Benchmarking</h3>
              <p className="text-[11px] text-[#6B6585] font-medium">
                Benchmarked against: {RECRUITER_DATA.peerBenchmarking.group}
              </p>
            </div>
            <span className="text-xs font-bold text-[#16A34A] bg-[#FAF8FF] px-2.5 py-0.5 rounded-full border border-[#10B981]/30">
              500K+ Data Points
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#FAF8FF] border border-slate-200">
              <span className="text-[10px] text-[#6B6585] font-semibold block">Content Depth</span>
              <div className="font-bold text-[#16A34A] mt-0.5">{RECRUITER_DATA.peerBenchmarking.content}</div>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF8FF] border border-slate-200">
              <span className="text-[10px] text-[#6B6585] font-semibold block">ATS Formatting</span>
              <div className="font-bold text-[#16A34A] mt-0.5">{RECRUITER_DATA.peerBenchmarking.ats}</div>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF8FF] border border-slate-200">
              <span className="text-[10px] text-[#6B6585] font-semibold block">Outcome Impact</span>
              <div className="font-bold text-[#D97706] mt-0.5">{RECRUITER_DATA.peerBenchmarking.impact}</div>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF8FF] border border-slate-200">
              <span className="text-[10px] text-[#6B6585] font-semibold block">Keyword Alignment</span>
              <div className="font-bold text-[#16A34A] mt-0.5">{RECRUITER_DATA.peerBenchmarking.keywords}</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
