"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Eye,
  Clock,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Pause,
} from "lucide-react";
import { ReadinessRing } from "@/src/components/ui/ReadinessRing";
import { ScanDetectOverlay } from "@/src/components/signals";

export function MasterRecruiterSkimDemo() {
  const [viewMode, setViewMode] = useState<"recruiter" | "ats">("recruiter");
  const [seconds, setSeconds] = useState<number>(6);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && seconds < 6) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev >= 6) {
            setIsPlaying(false);
            return 6;
          }
          return Number((prev + 0.2).toFixed(1));
        });
      }, 200);
    } else if (seconds >= 6) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, seconds]);

  const restartSimulation = () => {
    setSeconds(0);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (seconds >= 6) {
      setSeconds(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section id="recruiter-skim-demo" className="py-20 sm:py-28 bg-gradient-to-b from-white via-lavender-50/50 to-white dark:from-ink-950 dark:via-[#130E2E]/60 dark:to-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-35 pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto mb-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Eye className="w-3.5 h-3.5" />
            <span>Recruiter Readability · 6-Second Skim Simulation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            See your resume through recruiter eyes. In{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:to-indigo-300">
              six seconds.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 leading-relaxed max-w-2xl mx-auto m-0 font-medium">
            Recruiters scan in an F-shaped visual attention pattern. Toggle between deterministic ATS extraction and human visual attention heatmaps.
          </p>
        </div>

        {/* View Mode Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-border-light dark:border-border-dark">
          {/* View Mode Pill Toggle */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/90 dark:bg-ink-900/90 backdrop-blur-md border border-border-light dark:border-border-dark shadow-2xs">
            <button
              type="button"
              onClick={() => setViewMode("recruiter")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer border-none ${
                viewMode === "recruiter"
                  ? "btn-glow-primary text-white shadow-xs"
                  : "bg-transparent text-ink-600 dark:text-ink-400 hover:text-ink-950 dark:hover:text-white"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Recruiter Heatmap View</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("ats")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer border-none ${
                viewMode === "ats"
                  ? "btn-glow-primary text-white shadow-xs"
                  : "bg-transparent text-ink-600 dark:text-ink-400 hover:text-ink-950 dark:hover:text-white"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ATS Vector Parser View</span>
            </button>
          </div>

          {/* 6-Second Playback Controls */}
          {viewMode === "recruiter" && (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white/90 dark:bg-ink-900/90 px-3.5 py-1.5 rounded-full border border-border-light dark:border-border-dark text-xs font-mono">
                <Clock className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                <span className="font-bold text-ink-950 dark:text-white">
                  0{Math.floor(seconds)}.0s / 06.0s
                </span>
              </div>

              <button
                type="button"
                onClick={togglePlay}
                className="btn-glow-primary inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-white text-xs font-bold transition-all cursor-pointer border-none shadow-xs"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? "Pause" : seconds >= 6 ? "Replay Scan" : "Play"}</span>
              </button>

              <button
                type="button"
                onClick={restartSimulation}
                className="p-1.5 rounded-full bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark text-ink-600 dark:text-ink-400 hover:text-ink-950 dark:hover:text-white transition-colors cursor-pointer"
                title="Restart simulation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* 2-Column Split: Resume Heatmap Canvas (7 cols) vs Recruiter Verdict Panel (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Simulated Resume Sheet with Dynamic Heatmap Overlays (7 cols) */}
          <div className="lg:col-span-7">
            {viewMode === "ats" ? (
              <ScanDetectOverlay
                findings={[
                  {
                    id: "ats-1",
                    lineText: "Architected distributed transaction microservices handling 14M daily API requests with 99.99% uptime.",
                    tag: "STAR: Verified",
                    status: "success",
                  },
                  {
                    id: "ats-2",
                    lineText: "Assisted senior engineers with frontend ticket resolution in React codebase.",
                    tag: "Impact: Weak",
                    status: "danger",
                    fixSuggestion: "Quantify tickets and user-facing latency reduction.",
                  },
                  {
                    id: "ats-3",
                    lineText: "Collaborated with cross-functional product and backend development teams.",
                    tag: "Metric Missing",
                    status: "warning",
                    fixSuggestion: "Specify engineering squad size and sprint cycle duration.",
                  },
                ]}
                isSample={true}
              />
            ) : (
            <div className="relative p-6 sm:p-8 rounded-3xl bg-white/95 dark:bg-ink-900/95 border border-border-light dark:border-border-dark shadow-xl backdrop-blur-xl select-none overflow-hidden">
              
              {/* Header Bar */}
              <div className="relative border-b border-border-light dark:border-border-dark pb-3 mb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-950 dark:text-white m-0">
                      Arjun Sharma
                    </h3>
                    <p className="font-mono text-xs text-ink-500 dark:text-ink-400 m-0 mt-0.5">
                      B.Tech CSE, Anna University · Chennai · arjun.sharma@example.com
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                    Verified Single-Column
                  </span>
                </div>

                {/* Heatmap Hotspot 1: Header (0s - 1.5s) */}
                {viewMode === "recruiter" && seconds >= 1 && (
                  <div className="absolute inset-0 bg-peach/15 rounded-xl pointer-events-none border border-peach/40 animate-in fade-in duration-300 flex items-center justify-end pr-2">
                    <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-violet-600 text-white">
                      0.8s: Name &amp; Contact Fixation
                    </span>
                  </div>
                )}
              </div>

              {/* Body Section: Experience */}
              <div className="space-y-3.5 text-xs text-ink-950 dark:text-white">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase text-ink-500 dark:text-ink-400 tracking-wider block mb-1">
                    Work Experience
                  </span>

                  {/* Bullet 1 (High attention) */}
                  <div className="relative p-2.5 rounded-xl transition-all">
                    <div className="font-sans font-semibold text-ink-950 dark:text-white flex justify-between">
                      <span>Software Engineering Intern · Razorpay</span>
                      <span className="font-mono text-[10px] text-ink-500 dark:text-ink-400">Jan 2024 – Jun 2024</span>
                    </div>
                    <p className="font-sans text-xs text-ink-600 dark:text-ink-300 mt-1 leading-relaxed m-0 font-medium">
                      • Engineered 24 reusable checkout components using React 18 and TypeScript, reducing bundle footprint by 28% and onboarding turnaround.
                    </p>

                    {/* Heatmap Hotspot 2: Role & Metrics (1.5s - 3.5s) */}
                    {viewMode === "recruiter" && seconds >= 2.5 && (
                      <div className="absolute inset-0 bg-violet-600/15 rounded-xl pointer-events-none border-2 border-violet-500 animate-in fade-in duration-300 flex items-start justify-end p-2">
                        <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-violet-600 text-white">
                          2.4s: High Attention (&ldquo;28% reduction&rdquo;)
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Bullet 2 (Skipped / quick glance) */}
                  <div className="relative p-2.5 rounded-xl mt-1">
                    <p className="font-sans text-xs text-ink-500 dark:text-ink-400 leading-relaxed m-0 font-medium">
                      • Collaborated with core payment engineering teams to conduct sprint grooming and documentation reviews.
                    </p>
                    {viewMode === "recruiter" && seconds >= 3.5 && (
                      <div className="absolute inset-0 bg-lavender-200/40 dark:bg-ink-950/60 rounded-xl pointer-events-none border border-dashed border-ink-400/40 flex items-center justify-end pr-2">
                        <span className="font-mono text-[9px] text-ink-500 bg-white dark:bg-ink-900 px-1.5 py-0.5 rounded border border-border-light dark:border-border-dark">
                          Skipped: unquantified claim
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Body Section: Technical Skills */}
                <div className="relative p-2.5 rounded-xl">
                  <span className="font-mono text-[11px] font-bold uppercase text-ink-500 dark:text-ink-400 tracking-wider block mb-1">
                    Technical Skills &amp; Stack
                  </span>
                  <p className="font-sans text-xs text-ink-950 dark:text-white leading-relaxed m-0 font-medium">
                    Languages &amp; Frameworks: React, Next.js, TypeScript, Node.js, Python, PostgreSQL, Redis, Docker, Git.
                  </p>

                  {/* Heatmap Hotspot 3: Skills (3.5s - 6s) */}
                  {viewMode === "recruiter" && seconds >= 4.5 && (
                    <div className="absolute inset-0 bg-emerald-500/15 rounded-xl pointer-events-none border border-emerald-500/50 animate-in fade-in duration-300 flex items-end justify-end p-2">
                      <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-600 text-white">
                        4.8s: Hard Tech Competency Scan
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Status footer pill */}
              <div className="mt-5 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between text-[11px] font-mono text-ink-500 dark:text-ink-400">
                <span>Sample Document: Engineering Candidate</span>
                <span className="text-violet-600 dark:text-violet-400 font-bold">Total Duration: 6.0 Seconds</span>
              </div>
            </div>
            )}
          </div>

          {/* Right Column: Recruiter Verdict & Score Metrics Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 sm:p-7 rounded-3xl bg-white/95 dark:bg-ink-900/95 border border-border-light dark:border-border-dark shadow-xl backdrop-blur-xl space-y-5">
              <div className="flex items-center justify-between border-b border-border-light dark:border-border-dark pb-4">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase text-ink-500 dark:text-ink-400 block">
                    Diagnostic Telemetry
                  </span>
                  <h4 className="text-base font-bold text-ink-950 dark:text-white m-0 mt-0.5">
                    Recruiter Verdict: Advancing to Screen
                  </h4>
                </div>
                <ReadinessRing score={88} size={64} strokeWidth={6} module="resume" />
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-lavender-50/80 dark:bg-ink-950/80 border border-border-light dark:border-border-dark flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-ink-950 dark:text-white">Hero Metric Placement Verified:</span>
                    <p className="text-ink-600 dark:text-ink-400 m-0 mt-0.5 font-medium">Top-third bullet carries 28% reduction claim; successfully triggers hiring manager recall.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-lavender-50/50 dark:bg-ink-950/50 border border-amber-500/25 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-ink-950 dark:text-white">1 Bullet Point Skipped:</span>
                    <p className="text-ink-600 dark:text-ink-400 m-0 mt-0.5 font-medium">Bullet 2 (&ldquo;Collaborated with teams&rdquo;) lacked concrete scale; recruiter gaze skimmed past in 0.3s.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/resume/analyzer"
                  className="w-full btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white text-xs font-bold transition-all shadow-md no-underline cursor-pointer group"
                >
                  <span>Run Skim Simulation on My Resume</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default MasterRecruiterSkimDemo;
