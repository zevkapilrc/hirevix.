"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mic, GraduationCap, CheckCircle2, ArrowRight, Clock, Check, Volume2, Sparkles, BrainCircuit } from "lucide-react";
import { ReadinessRing } from "@/src/components/ui/ReadinessRing";

export function MasterInterviewLearning() {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E9E2FF]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12 text-left space-y-2">
          <span className="font-mono text-xs font-bold text-[#2F5BFF] uppercase tracking-wider block">
            07 / Live Technical Interview &amp; Project Defense
          </span>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0B1535] tracking-tight leading-[1.12] m-0"
            style={{ fontWeight: 800, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
          >
            Practice defending your projects. <br />
            <span className="text-[#2F5BFF]">Not generic LeetCode trivia.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#4A5578] mt-2.5 leading-relaxed m-0">
            Interview questions generated directly from the claims you made on your resume: idempotency, database locks, and micro-frontends. Real vocal feedback powered by ElevenLabs speech AI.
          </p>
        </div>

        {/* Two Rich Interactive Cards Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
          
          {/* Card A: Live Technical Interview Simulation */}
          <div className="p-7 sm:p-8 rounded-[20px] bg-white border border-[#E9E2FF] shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E9E2FF]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FF8A3D]/10 border border-[#FF8A3D]/20 text-[#FF8A3D] flex items-center justify-center shrink-0">
                    <Mic className="w-5 h-5 text-[#FF8A3D]" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0B1535] m-0">
                      Technical Defense Arena
                    </h3>
                    <p className="font-mono text-[11px] text-[#4A5578] m-0">
                      Calibrated Target: Full Stack &amp; Platform Engineer
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#10B981] bg-[#10B981]/10 px-2.5 py-1 rounded-full border border-[#10B981]/20">
                    91% Readiness
                  </span>
                </div>
              </div>

              {/* Realistic Vocal Audio Waveform Simulator */}
              <div className="mt-5 p-3 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                    className="w-8 h-8 rounded-lg bg-[#120D2B] hover:bg-[#0A1F5C] text-white flex items-center justify-center cursor-pointer transition-colors shadow-2xs"
                    aria-label={isPlayingAudio ? "Pause sample" : "Play vocal sample"}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <div className="text-[11px] font-mono text-[#4A5578]">
                    AI Interviewer: <span className="text-[#0B1535] font-semibold">ElevenLabs Adaptive Voice</span>
                  </div>
                </div>

                {/* Animated Waveform Bars */}
                <div className="flex items-center gap-1">
                  {[12, 24, 18, 30, 16, 28, 22, 14, 26, 18, 10].map((h, i) => (
                    <span
                      key={i}
                      className={`w-1 rounded-full transition-all duration-300 ${
                        isPlayingAudio ? "bg-[#FF8A3D] animate-pulse" : "bg-[#E9E2FF]"
                      }`}
                      style={{ height: `${isPlayingAudio ? h : 8}px` }}
                    />
                  ))}
                </div>
              </div>

              {/* Mock Q&A Transcript */}
              <div className="my-5 space-y-3 font-sans text-xs">
                {/* Question Box */}
                <div className="p-4 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] text-[#0B1535] space-y-1">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#2F5BFF] block">
                    Interviewer Question #3 · Project Claim Defense
                  </span>
                  <p className="font-medium leading-relaxed m-0">
                    &ldquo;You noted a 42% reduction in p99 checkout query latency on Razorpay. Walk me through your database transaction isolation level choices and the specific composite indexes you created.&rdquo;
                  </p>
                </div>

                {/* Candidate Answer Box */}
                <div className="p-4 rounded-xl bg-white border border-[#E9E2FF] text-[#0B1535] space-y-1 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#10B981]">
                      Candidate Vocal Response · Analyzed
                    </span>
                    <span className="font-mono text-[10px] text-[#10B981] bg-[#10B981]/10 px-1.5 py-0.5 rounded font-bold">
                      Strong Technical Clarity
                    </span>
                  </div>
                  <p className="text-[#4A5578] leading-relaxed m-0 text-[11.5px]">
                    &ldquo;We downgraded non-ledger read queries from Repeatable Read to Read Committed while enforcing advisory locks on merchant balance rows. We added a composite index on (merchant_id, status, created_at) which eliminated the sequential table scan...&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-between">
              <span className="font-mono text-xs text-[#4A5578]">
                400+ Role-Calibrated Questions
              </span>

              <Link
                href="/interview"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2F5BFF] text-white hover:bg-[#5B84FF] active:bg-[#0A1F5C] text-xs font-bold no-underline transition-all shadow-soft-sm hover:shadow-soft-md"
              >
                <span>Launch Interview Arena</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </Link>
            </div>
          </div>

          {/* Card B: Adaptive Milestone & Growth Path Timeline */}
          <div className="p-7 sm:p-8 rounded-[20px] bg-white border border-[#E9E2FF] shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E9E2FF]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#7C5CFF]/10 border border-[#7C5CFF]/20 text-[#7C5CFF] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-[#7C5CFF]" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0B1535] m-0">
                      Adaptive Career Missions
                    </h3>
                    <p className="font-mono text-[11px] text-[#4A5578] m-0">
                      Target Role: Staff Platform Engineer
                    </p>
                  </div>
                </div>

                <span className="font-mono text-xs font-bold text-[#7C5CFF] bg-[#7C5CFF]/10 px-2.5 py-1 rounded-full border border-[#7C5CFF]/20">
                  Month 2 of 4
                </span>
              </div>

              {/* Month-by-Month Roadmap Milestones */}
              <div className="my-5 space-y-3 font-sans text-xs">
                {[
                  {
                    month: "Month 1 — Completed",
                    title: "Advanced SQL & Database Locks",
                    desc: "Master advisory locking, WAL buffer tuning, and composite index design.",
                    status: "Verified",
                    active: false,
                  },
                  {
                    month: "Month 2 — In Progress",
                    title: "Distributed Caching & Idempotency",
                    desc: "Implement Redis atomic SETNX keys with distributed lease expiration.",
                    status: "Active Mission",
                    active: true,
                  },
                  {
                    month: "Month 3 — Up Next",
                    title: "Kubernetes Cluster Architecture",
                    desc: "Deploy multi-node ingress controllers, horizontal pod autoscaling & Prometheus metrics.",
                    status: "Locked",
                    active: false,
                  },
                ].map((step, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border transition-all ${
                      step.active
                        ? "bg-[#F5F7FC] border-[#2F5BFF] shadow-soft-sm"
                        : "bg-white border-[#E9E2FF]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-[10px] font-bold uppercase text-[#4A5578]">
                        {step.month}
                      </span>
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          step.active
                            ? "bg-[#2F5BFF] text-white"
                            : step.status === "Verified"
                            ? "bg-[#10B981]/10 text-[#10B981]"
                            : "bg-[#F5F7FC] text-[#4A5578]"
                        }`}
                      >
                        {step.status}
                      </span>
                    </div>
                    <div className="font-bold text-[#0B1535] text-xs mb-0.5">{step.title}</div>
                    <p className="font-sans text-[11.5px] text-[#4A5578] m-0 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-between">
              <span className="font-mono text-xs text-[#4A5578]">
                Syncs with Skill Passport
              </span>

              <Link
                href="/learning-roadmap"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] hover:bg-[#E8EEFF] text-xs font-bold text-[#2F5BFF] no-underline transition-all shadow-soft-sm"
              >
                <span>View Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#2F5BFF]" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default MasterInterviewLearning;
