"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Cpu,
  ArrowRight,
  Terminal,
  Mic,
  CheckCircle2,
  AlertTriangle,
  Play,
  Sparkles,
  BarChart2,
} from "lucide-react";

export default function InterviewArenaSection() {
  return (
    <section className="py-24 sm:py-32 bg-[#FFFFFF] text-[#28252D] relative overflow-hidden border-b border-[#E6E1EC]">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[350px] bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider">
            <Cpu size={13} className="text-[#28252D]" />
            <span>CORE MODULE 05 • INTERVIEW ARENA</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#28252D] font-display leading-[1.12]">
            Preparation should be{" "}
            <span className="bg-gradient-to-r from-[#5F4A8B] via-[#000000] to-[#F59E0B] bg-clip-text text-transparent">
              measurable.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#7E778B] font-normal leading-relaxed">
            Memorizing generic answers won&apos;t save you in an executive technical round. Interview Arena simulates real-world hiring loops with live contextual questions tailored to your exact resume claims.
          </p>
        </div>

        {/* INTERVIEW SIMULATOR INTERFACE MOCKUP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT: MOCK INTERVIEW SCREEN */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xl space-y-6">
              
              {/* Simulator Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC]">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#5F4A8B] animate-pulse" />
                  <div>
                    <span className="text-xs font-mono font-bold text-[#28252D] uppercase">
                      Technical System Design Screen
                    </span>
                    <div className="text-[10px] font-mono text-[#7E778B]">
                      Evaluator: Staff Distributed Systems Bar Raiser
                    </div>
                  </div>
                </div>

                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55] font-bold">
                  LIVE RUN
                </span>
              </div>

              {/* Question Box */}
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-2">
                <div className="text-[10px] font-mono font-bold text-[#28252D] uppercase">
                  Scenario Question #03 (Resume Grounded)
                </div>
                <p className="text-sm font-semibold text-[#28252D] leading-relaxed">
                  &ldquo;You mentioned handling 50k events/sec in Kafka with sub-10ms p99 latency. How did you handle consumer lag rebalancing during broker failover without dropping telemetry messages?&rdquo;
                </p>
              </div>

              {/* Instant Rubric Evaluation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-1">
                  <div className="text-[10px] font-mono text-[#7E778B] uppercase">STAR Structure</div>
                  <div className="text-sm font-mono font-bold text-[#287A55]">92 / 100</div>
                  <div className="text-[10px] text-[#7E778B]">Action & Result Clear</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-1">
                  <div className="text-[10px] font-mono text-[#7E778B] uppercase">Technical Depth</div>
                  <div className="text-sm font-mono font-bold text-[#287A55]">88 / 100</div>
                  <div className="text-[10px] text-[#7E778B]">ISR & Offset Cited</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-1">
                  <div className="text-[10px] font-mono text-[#7E778B] uppercase">Conciseness</div>
                  <div className="text-sm font-mono font-bold text-[#28252D]">74 / 100</div>
                  <div className="text-[10px] text-[#7E778B]">Trim Initial Context</div>
                </div>
              </div>

              {/* Simulator Action Link */}
              <div className="pt-2 flex items-center justify-between text-xs font-mono">
                <Link
                  href="/features/interview-arena"
                  className="no-underline text-[#28252D] hover:text-[#28252D] flex items-center gap-1 font-bold"
                >
                  <span>Launch Interview Arena Simulator</span>
                  <ArrowRight size={14} />
                </Link>
                <span className="text-[#7E778B]">Technical • Behavioral • System Design</span>
              </div>

            </div>
          </div>

          {/* RIGHT: 3 ARENA CAPABILITIES */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-2">
              <div className="text-xs font-mono font-bold text-[#28252D] uppercase">
                01 • Resume-Specific Prompts
              </div>
              <h4 className="text-base font-bold text-[#28252D]">
                No Generic Flashcards
              </h4>
              <p className="text-xs text-[#7E778B] leading-relaxed font-normal">
                Questions are generated directly from the frameworks, scale claims, and responsibilities written in your uploaded resume.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-2">
              <div className="text-xs font-mono font-bold text-[#28252D] uppercase">
                02 • Real-Time STAR Feedback
              </div>
              <h4 className="text-base font-bold text-[#28252D]">
                Instant Rubric Scoring
              </h4>
              <p className="text-xs text-[#7E778B] leading-relaxed font-normal">
                Breaks down your spoken or typed response into Situation, Task, Action, and Result scores with model rewrite comparisons.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-2">
              <div className="text-xs font-mono font-bold text-[#28252D] uppercase">
                03 • Target JD Alignment
              </div>
              <h4 className="text-base font-bold text-[#28252D]">
                Match Specific Job Descriptions
              </h4>
              <p className="text-xs text-[#7E778B] leading-relaxed font-normal">
                Paste any live job post to calibrate questions around that specific company&apos;s tech stack and behavioral values.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
