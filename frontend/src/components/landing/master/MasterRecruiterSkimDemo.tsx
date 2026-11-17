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
    <section id="recruiter-skim-demo" className="py-20 sm:py-28 bg-[#FAF8FF] border-b border-[#E9E2FF] text-left">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto mb-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] font-mono text-[11px] font-bold uppercase tracking-wider">
            <span>Recruiter Readability</span>
            <span>&bull;</span>
            <span>6-Second Skim Simulation</span>
          </div>

          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-black text-[#17143F] tracking-tight leading-[1.1] m-0 text-balance"
            style={{ fontWeight: 900, fontFamily: 'var(--font-jakarta), var(--font-heading), "Plus Jakarta Sans", sans-serif' }}
          >
            See your resume through recruiter eyes. In <span className="text-[#6941F5] underline decoration-[#6941F5]/30 underline-offset-8">six seconds.</span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#51607A] leading-relaxed max-w-2xl mx-auto m-0 text-balance">
            Recruiters scan in an F-shaped visual attention pattern. Toggle between deterministic ATS extraction and human visual attention heatmaps.
          </p>
        </div>

        {/* View Mode Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-[#E9E2FF]">
          {/* View Mode Pill Toggle */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-white border border-[#E9E2FF] shadow-2xs">
            <button
              type="button"
              onClick={() => setViewMode("recruiter")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer border-none ${
                viewMode === "recruiter"
                  ? "bg-[#6941F5] text-white shadow-soft-sm"
                  : "bg-transparent text-[#51607A] hover:text-[#17143F]"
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
                  ? "bg-[#6941F5] text-white shadow-soft-sm"
                  : "bg-transparent text-[#51607A] hover:text-[#17143F]"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ATS Vector Parser View</span>
            </button>
          </div>

          {/* 6-Second Playback Controls */}
          {viewMode === "recruiter" && (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-[#E9E2FF] text-xs font-mono">
                <Clock className="w-3.5 h-3.5 text-[#6941F5]" />
                <span className="font-bold text-[#17143F]">
                  0{Math.floor(seconds)}.0s / 06.0s
                </span>
              </div>

              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-sans font-bold transition-all cursor-pointer border-none shadow-soft-sm"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? "Pause" : seconds >= 6 ? "Replay Scan" : "Play"}</span>
              </button>

              <button
                type="button"
                onClick={restartSimulation}
                className="p-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F] transition-colors cursor-pointer"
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
            <div className="relative p-6 sm:p-8 rounded-[20px] bg-white border border-[#E9E2FF] shadow-soft-sm select-none overflow-hidden">
              
              {/* Header Bar */}
              <div className="relative border-b border-[#E9E2FF] pb-3 mb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-lg font-black text-[#17143F] m-0">
                      Arjun Sharma
                    </h3>
                    <p className="font-mono text-xs text-[#51607A] m-0 mt-0.5">
                      B.Tech CSE, Anna University · Chennai · arjun.sharma@example.com
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase font-bold text-[#10B981] bg-[#10B981]/10 px-2.5 py-0.5 rounded-full border border-[#10B981]/20">
                    Verified Single-Column
                  </span>
                </div>

                {/* Heatmap Hotspot 1: Header (0s - 1.5s) */}
                {viewMode === "recruiter" && seconds >= 1 && (
                  <div className="absolute inset-0 bg-[#FF8A3D]/15 rounded-xl pointer-events-none border border-[#FF8A3D]/40 animate-in fade-in duration-300 flex items-center justify-end pr-2">
                    <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#6941F5] text-white">
                      0.8s: Name &amp; Contact Fixation
                    </span>
                  </div>
                )}
              </div>

              {/* Body Section: Experience */}
              <div className="space-y-3.5 text-xs text-[#17143F]">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase text-[#51607A] tracking-wider block mb-1">
                    Work Experience
                  </span>

                  {/* Bullet 1 (High attention) */}
                  <div className="relative p-2.5 rounded-xl transition-all">
                    <div className="font-sans font-semibold text-[#17143F] flex justify-between">
                      <span>Software Engineering Intern · Razorpay</span>
                      <span className="font-mono text-[10px] text-[#51607A]">Jan 2024 – Jun 2024</span>
                    </div>
                    <p className="font-sans text-xs text-[#51607A] mt-1 leading-relaxed m-0">
                      • Engineered 24 reusable checkout components using React 18 and TypeScript, reducing bundle footprint by 28% and onboarding turnaround.
                    </p>

                    {/* Heatmap Hotspot 2: Role & Metrics (1.5s - 3.5s) */}
                    {viewMode === "recruiter" && seconds >= 2.5 && (
                      <div className="absolute inset-0 bg-[#6941F5]/15 rounded-xl pointer-events-none border-2 border-[#6941F5] animate-in fade-in duration-300 flex items-start justify-end p-2">
                        <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#6941F5] text-white">
                          2.4s: High Attention (&ldquo;28% reduction&rdquo;)
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Bullet 2 (Skipped / quick glance) */}
                  <div className="relative p-2.5 rounded-xl mt-1">
                    <p className="font-sans text-xs text-[#51607A] leading-relaxed m-0">
                      • Collaborated with core payment engineering teams to conduct sprint grooming and documentation reviews.
                    </p>
                    {viewMode === "recruiter" && seconds >= 3.5 && (
                      <div className="absolute inset-0 bg-[#E9E2FF]/40 rounded-xl pointer-events-none border border-dashed border-[#51607A]/40 flex items-center justify-end pr-2">
                        <span className="font-mono text-[9px] text-[#51607A] bg-white px-1.5 py-0.5 rounded border border-[#E9E2FF]">
                          Skipped: unquantified claim
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Body Section: Technical Skills */}
                <div className="relative p-2.5 rounded-xl">
                  <span className="font-mono text-[11px] font-bold uppercase text-[#51607A] tracking-wider block mb-1">
                    Technical Skills &amp; Stack
                  </span>
                  <p className="font-sans text-xs text-[#17143F] leading-relaxed m-0">
                    Languages &amp; Frameworks: React, Next.js, TypeScript, Node.js, Python, PostgreSQL, Redis, Docker, Git.
                  </p>

                  {/* Heatmap Hotspot 3: Skills (3.5s - 6s) */}
                  {viewMode === "recruiter" && seconds >= 4.5 && (
                    <div className="absolute inset-0 bg-[#10B981]/15 rounded-xl pointer-events-none border border-[#10B981]/50 animate-in fade-in duration-300 flex items-end justify-end p-2">
                      <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#10B981] text-white">
                        4.8s: Hard Tech Competency Scan
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Status footer pill */}
              <div className="mt-5 pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-[11px] font-mono text-[#51607A]">
                <span>Sample Document: Engineering Candidate</span>
                <span className="text-[#6941F5] font-semibold">Total Duration: 6.0 Seconds</span>
              </div>
            </div>
            )}
          </div>

          {/* Right Column: Recruiter Verdict & Score Metrics Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 sm:p-7 rounded-[20px] bg-white border border-[#E9E2FF] shadow-soft-sm space-y-5">
              <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-4">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase text-[#51607A] block">
                    Diagnostic Telemetry
                  </span>
                  <h4 className="text-base font-bold text-[#17143F] m-0 mt-0.5">
                    Recruiter Verdict: Advancing to Screen
                  </h4>
                </div>
                <ReadinessRing score={88} size={64} strokeWidth={6} module="resume" />
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-[#F0ECFF] border border-[#E9E2FF] flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-[#17143F]">Hero Metric Placement Verified:</span>
                    <p className="text-[#51607A] m-0 mt-0.5">Top-third bullet carries 28% reduction claim; successfully triggers hiring manager recall.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#F59E0B]/25 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-[#17143F]">1 Bullet Point Skipped:</span>
                    <p className="text-[#51607A] m-0 mt-0.5">Bullet 2 (&ldquo;Collaborated with teams&rdquo;) lacked concrete scale; recruiter gaze skimmed past in 0.3s.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/resume/analyzer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold transition-all shadow-md shadow-[#6941F5]/25 no-underline cursor-pointer"
                >
                  <span>Run Skim Simulation on My Resume</span>
                  <ArrowRight className="w-4 h-4" />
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
