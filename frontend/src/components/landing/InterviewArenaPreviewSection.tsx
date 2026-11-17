"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Mic,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  Award,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

interface InterviewTrack {
  id: string;
  name: string;
  company: string;
  difficulty: "Hard" | "Bar Raiser" | "Staff+";
  interviewer: {
    name: string;
    role: string;
    avatar: string;
  };
  question: string;
  followUp: string;
  candidateResponse: {
    situation: string;
    action: string;
    result: string;
  };
  metrics: {
    overall: number;
    depth: number;
    starPurity: number;
    pacingWpm: number;
    verdict: string;
    tradeoffsNote: string;
  };
}

const INTERVIEW_TRACKS: InterviewTrack[] = [
  {
    id: "systems",
    name: "Distributed Systems & Scalability",
    company: "Google L5 / Stripe",
    difficulty: "Staff+",
    interviewer: {
      name: "Alex Thorne",
      role: "Staff Infrastructure Director · Ex-Stripe",
      avatar: "AT",
    },
    question:
      "Your resume highlights migrating 28 PostgreSQL nodes to CockroachDB with zero downtime during peak Black Friday trading. How did you resolve vector clock data drift and dual-write latency spikes without violating P99 thresholds?",
    followUp:
      "What was your fallback strategy if the Kafka CDC pipeline fell more than 500ms behind during the peak traffic spike?",
    candidateResponse: {
      situation:
        "We faced a strict zero-downtime SLA during an 8x Black Friday surge, meaning synchronous dual-writes would immediately double our P99 API response times from 35ms to 92ms.",
      action:
        "Instead of synchronous dual-writes, I implemented an asynchronous change-data-capture pipeline using Debezium and Kafka. Writes routed solely to the primary cluster while stream consumers idempotently applied updates to CockroachDB using Lamport timestamps.",
      result:
        "Reconciliation lag remained under 42ms across 14 days of dual-run. P99 tail latency held steady at 38ms, saving an estimated ₹2.4Cr in checkout drop-offs.",
    },
    metrics: {
      overall: 96,
      depth: 98,
      starPurity: 94,
      pacingWpm: 138,
      verdict: "Strong Hire · Executive Level System Thinker",
      tradeoffsNote: "Accurately defended async CDC vs sync 2-phase commit latency tradeoffs.",
    },
  },
  {
    id: "amazon-bar",
    name: "Amazon Bar Raiser (Customer Obsession)",
    company: "Amazon AWS",
    difficulty: "Bar Raiser",
    interviewer: {
      name: "Deepa Narayanan",
      role: "Principal Bar Raiser & Org Leader",
      avatar: "DN",
    },
    question:
      "Tell me about a time you made a high-stakes technical decision that directly compromised a delivery deadline set by executive leadership because it violated customer data reliability.",
    followUp:
      "How did you regain stakeholder trust after the initial 3-week delay became public to enterprise clients?",
    candidateResponse: {
      situation:
        "Two weeks before our Q4 enterprise launch, our staging load-tests revealed a silent race-condition where 0.04% of multi-tenant billing events were dropped under network partitions.",
      action:
        "I immediately halted the release, presented empirical blast-radius data to our VP of Engineering, and proposed a 10-day delay to implement transactional outbox workers with DLQ reconciliation.",
      result:
        "Zero billing discrepancies occurred post-launch across 4,200 enterprise tenants. The VP later instituted our outbox pattern as the departmental reliability baseline.",
    },
    metrics: {
      overall: 94,
      depth: 92,
      starPurity: 96,
      pacingWpm: 132,
      verdict: "Strong Hire · Exceptional Ownership & Backbone",
      tradeoffsNote: "Concrete quantification of risk (0.04%) and definitive bias for customer trust.",
    },
  },
  {
    id: "mlops",
    name: "AI / MLOps Production Serving",
    company: "Swiggy / Uber AI",
    difficulty: "Hard",
    interviewer: {
      name: "Marcus Vance",
      role: "Head of AI Infrastructure · Ex-Meta",
      avatar: "MV",
    },
    question:
      "You mentioned cutting LLM inference costs by 44% with continuous batching and AWQ quantization. How did you ensure accuracy degradation on complex reasoning prompts remained within acceptable bounds?",
    followUp:
      "At what concurrency threshold did KV cache memory pressure begin degrading your Time-To-First-Token (TTFT)?",
    candidateResponse: {
      situation:
        "Our customer support copilot was consuming $38K/month on FP16 GPU clusters, and spike concurrency was triggering GPU OOM crashes during afternoon peak ordering hours.",
      action:
        "I benchmarked 4-bit AWQ against GPT-4-as-judge across 12,000 internal domain evaluation prompts. We deployed vLLM with PagedAttention and dynamic chunked prefill across 8x A10G instances.",
      result:
        "TTFT compressed from 180ms to 68ms while accuracy loss was capped at <0.8% across reasoning benchmarks, saving $16,800 monthly in compute bills.",
    },
    metrics: {
      overall: 95,
      depth: 96,
      starPurity: 93,
      pacingWpm: 142,
      verdict: "Strong Hire · Production-Proven AI Engineer",
      tradeoffsNote: "Demonstrated deep familiarity with vLLM PagedAttention and eval harness metrics.",
    },
  },
];

export default function InterviewArenaPreviewSection() {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(true);
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [waveHeights, setWaveHeights] = useState<number[]>([
    45, 80, 60, 95, 70, 35, 90, 100, 65, 40, 85, 75, 90, 55, 80, 45, 70, 95, 60, 40, 85,
    100, 70, 50,
  ]);

  const activeTrack = INTERVIEW_TRACKS[activeTrackIndex];

  // Animate waveform bars when audio is playing
  useEffect(() => {
    if (!isPlayingAudio) return;
    const interval = setInterval(() => {
      setWaveHeights((prev) =>
        prev.map(() => Math.floor(Math.random() * 75) + 25)
      );
    }, 180);
    return () => clearInterval(interval);
  }, [isPlayingAudio]);

  return (
    <section className="py-20 lg:py-24 bg-[#F5F1E9] border-b border-[#E7E3F5] select-none">
      <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── TOP SECTION HEADER ── */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8FF] border border-[#E7E3F5]/30 text-[#6B6585] text-xs font-mono font-bold uppercase tracking-wider mb-3.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#6B6585] animate-pulse" />
            <span>AI Mock Interview Simulator</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold tracking-tight text-[#1B1535] leading-[1.12] mb-4">
            Practice under real hiring pressure.{" "}
            <span className="text-[#17143F]">
              Instant AI grading.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#6B6585] leading-relaxed font-normal max-w-2xl mx-auto">
            No cookie-cutter question lists. Adaptive AI interviewers probe your exact resume claims, test architecture trade-offs, and score your spoken delivery in real time.
          </p>

          {/* Track Switcher Chips */}
          <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
            {INTERVIEW_TRACKS.map((track, idx) => {
              const isSelected = idx === activeTrackIndex;

              return (
                <button
                  key={track.id}
                  onClick={() => {
                    setActiveTrackIndex(idx);
                    setShowFollowUp(false);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-[#6941F5] text-[#FFFCF7] border-[#6941F5] shadow-sm"
                      : "bg-[#FFFCF7] text-[#6B6585] border-[#E7E3F5] hover:border-[#6941F5]/40 hover:text-[#1B1535]"
                  }`}
                >
                  <span className={`font-mono text-[11px] mr-1.5 ${isSelected ? "text-[#FAF8FF]" : "text-[#6B6585]"}`}>
                    {track.company}:
                  </span>
                  <span>{track.name.split(" ")[0]} {track.name.split(" ")[1]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── MASTER SIMULATION SUITE CARD (Clean & Premium) ── */}
        <div className="max-w-5xl mx-auto bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] shadow-sm overflow-hidden text-left">
          
          {/* Top Telemetry Bar */}
          <div className="flex flex-wrap items-center justify-between px-6 py-3.5 border-b border-[#E7E3F5] bg-[#EEE9E0] text-xs font-mono">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[#17143F] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#6B6585] animate-pulse" />
                <span>INTERVIEW IN PROGRESS</span>
              </span>
              <span className="text-[#E7E3F5] hidden sm:inline">•</span>
              <span className="text-[#6B6585] hidden sm:inline">Track: {activeTrack.company}</span>
              <span className="px-2 py-0.5 rounded bg-[#FAF8FF] text-[#6B6585] text-[10px] font-bold border border-[#E7E3F5]/30">
                {activeTrack.difficulty}
              </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 mt-2 sm:mt-0">
              <span className="flex items-center gap-1.5 text-[#D97706] font-bold">
                <Clock size={13} />
                <span>08:42 / 20:00</span>
              </span>
              <span className="text-[#E7E3F5]">|</span>
              <span className="text-[#6B6585] font-semibold">
                Round 3 of 5
              </span>
            </div>
          </div>

          {/* Simulation Stage Body */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* 1. Interviewer Question Station */}
            <div className="p-5 rounded-2xl bg-[#EEE9E0] border border-[#E7E3F5] space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] text-[#17143F] font-black text-xs font-mono flex items-center justify-center">
                    {activeTrack.interviewer.avatar}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1B1535] flex items-center gap-1.5">
                      <span>{activeTrack.interviewer.name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#FAF8FF] text-[#6B6585] font-semibold border border-[#E7E3F5]/30">
                        Bar Raiser
                      </span>
                    </div>
                    <div className="text-[11px] text-[#6B6585] font-mono">
                      {activeTrack.interviewer.role}
                    </div>
                  </div>
                </div>

                {/* Audio Waveform & Control */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                    className="px-2.5 py-1 rounded-lg bg-[#FFFCF7] border border-[#E7E3F5] hover:border-[#6941F5]/30 text-[#1B1535] transition-colors cursor-pointer flex items-center gap-1.5 text-[11px] font-mono shadow-xs"
                    title={isPlayingAudio ? "Mute Audio" : "Play Audio"}
                  >
                    {isPlayingAudio ? <Volume2 size={13} className="text-[#17143F]" /> : <VolumeX size={13} />}
                    <span className="font-semibold">{isPlayingAudio ? "Speaking" : "Muted"}</span>
                  </button>

                  <div className="flex items-center gap-1 h-5 w-24 sm:w-28">
                    {waveHeights.map((h, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-full transition-all duration-150 ${
                          i % 3 === 0
                            ? "bg-[#6941F5]"
                            : i % 3 === 1
                            ? "bg-[#6B6585]"
                            : "bg-[#E7E3F5]"
                        }`}
                        style={{ height: isPlayingAudio ? `${h}%` : "15%" }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Question Text */}
              <div className="pt-1">
                <p className="text-sm sm:text-base font-semibold text-[#1B1535] leading-relaxed m-0 italic">
                  &ldquo;{showFollowUp ? activeTrack.followUp : activeTrack.question}&rdquo;
                </p>
              </div>

              {/* Action Buttons Inside Question Card */}
              <div className="flex items-center justify-between pt-2 border-t border-[#E7E3F5] text-xs">
                <button
                  onClick={() => setShowFollowUp(!showFollowUp)}
                  className="text-xs font-mono font-bold text-[#17143F] hover:text-[#1B1535] flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
                >
                  <RotateCcw size={12} />
                  <span>{showFollowUp ? "Show Initial Question" : "Trigger Hard Follow-up Probe"}</span>
                </button>

                <span className="text-[11px] font-mono text-[#6B6585]">
                  Target Competency: Architecture Tradeoffs
                </span>
              </div>
            </div>

            {/* 2. Candidate Response Transcript & Real-Time Rubric Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column (7 Cols): Candidate Spoken Response Transcript */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-mono uppercase tracking-wider font-bold text-[#6B6585] flex items-center gap-1.5">
                    <Mic size={13} className="text-[#16A34A]" />
                    <span>Candidate Live Speech Stream (STAR Rubric):</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#16A34A] font-bold bg-[#FAF8FF] px-2 py-0.5 rounded border border-[#E7E3F5]/30">
                    {activeTrack.metrics.pacingWpm} WPM · Optimal Pacing
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-[#EEE9E0] border border-[#E7E3F5] text-xs sm:text-[13px] leading-relaxed space-y-3 font-mono">
                  <p className="m-0">
                    <span className="px-1.5 py-0.5 rounded bg-[#E7E3F5] text-[#D97706] font-bold text-[10px] mr-1 border border-[#B39A72]/30">
                      Situation &amp; Constraint
                    </span>
                    <span className="text-[#1B1535]">{activeTrack.candidateResponse.situation}</span>
                  </p>
                  <p className="m-0">
                    <span className="px-1.5 py-0.5 rounded bg-[#E5DED3] text-[#17143F] font-bold text-[10px] mr-1 border border-[#E7E3F5]">
                      Architecture Action
                    </span>
                    <span className="text-[#1B1535]">{activeTrack.candidateResponse.action}</span>
                  </p>
                  <p className="m-0">
                    <span className="px-1.5 py-0.5 rounded bg-[#FAF8FF] text-[#16A34A] font-bold text-[10px] mr-1 border border-[#E7E3F5]/30">
                      Quantified Result
                    </span>
                    <span className="text-[#1B1535] font-semibold">{activeTrack.candidateResponse.result}</span>
                  </p>
                </div>
              </div>

              {/* Right Column (5 Cols): Live AI STAR Evaluation Telemetry (Surface Inverse Deluxe) */}
              <div
                className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#1B1535] border border-[#6941F5] shadow-[0_12px_32px_rgba(37,35,38,0.25)] space-y-4 text-[#FFFCF7] relative overflow-hidden"
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/10 relative z-10">
                  <div className="flex items-center gap-2">
                    <Award size={16} className="text-[#B39A72]" />
                    <span className="text-xs font-bold uppercase font-mono tracking-wider text-[#FFFCF7]">
                      Instant Evaluation
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-black font-mono text-[#E7E3F5]">
                      {activeTrack.metrics.overall}/100
                    </div>
                    <div className="text-[10px] font-mono text-[#E7E3F5]">Top 2% Percentile</div>
                  </div>
                </div>

                {/* Metric Bars */}
                <div className="space-y-3 text-xs relative z-10">
                  <div>
                    <div className="flex justify-between text-[#E7E3F5] mb-1">
                      <span>Technical Rigor &amp; Tradeoffs</span>
                      <span className="font-mono font-bold text-[#E7E3F5]">{activeTrack.metrics.depth}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#E7E3F5] rounded-full"
                        style={{ width: `${activeTrack.metrics.depth}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[#E7E3F5] mb-1">
                      <span>STAR Framework Density</span>
                      <span className="font-mono font-bold text-[#FFFCF7]">{activeTrack.metrics.starPurity}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#B39A72] rounded-full"
                        style={{ width: `${activeTrack.metrics.starPurity}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[#E7E3F5] mb-1">
                      <span>Filler Words &amp; Hesitation</span>
                      <span className="font-mono font-bold text-[#E7E3F5]">0 Flags</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-[#E7E3F5] rounded-full w-full" />
                    </div>
                  </div>
                </div>

                {/* Recommendation Note */}
                <div className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-[11px] text-[#FFFCF7] space-y-1 backdrop-blur-sm relative z-10">
                  <div className="font-bold text-[#FFFCF7] flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-[#E7E3F5]" />
                    <span>Bar Raiser Recommendation:</span>
                  </div>
                  <p className="m-0 leading-relaxed text-[#E5DED3]">
                    {activeTrack.metrics.tradeoffsNote}
                  </p>
                </div>

                {/* Primary CTA (High-Contrast White Button) */}
                <div className="pt-2 relative z-10">
                  <Link
                    href="/interview"
                    className="w-full py-3.5 rounded-xl bg-[#FFFCF7] text-[#17143F] hover:bg-[#EEE9E0] text-xs font-bold inline-flex items-center justify-center gap-2 transition-all no-underline shadow-[0_4px_16px_rgba(37,35,38,0.2)] cursor-pointer"
                  >
                    <Play size={13} fill="currentColor" />
                    <span>Start Mock Interview (Free)</span>
                    <ArrowRight size={13} className="text-[#17143F]" />
                  </Link>
                </div>
              </div>

            </div>

          </div>

          {/* Bottom Telemetry Footer Strip */}
          <div className="px-6 py-4 bg-[#EEE9E0] border-t border-[#E7E3F5] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#6B6585]">
            <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[#16A34A]" />
                <span>30+ Target Company Tracks</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[#16A34A]" />
                <span>Tailored to Your Uploaded Resume</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[#16A34A]" />
                <span>Full Audio &amp; Transcript Dossier</span>
              </span>
            </div>

            <Link
              href="/interview"
              className="text-[#17143F] hover:text-[#1B1535] font-bold transition-colors no-underline flex items-center gap-1"
            >
              <span>Explore all mock tracks</span>
              <ChevronRight size={14} />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
