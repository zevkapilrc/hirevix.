"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText,
  BarChart3,
  Mic,
  TrendingUp,
  Briefcase,
  BrainCircuit,
  ArrowRight,
  Layers,
  Sparkles,
  ShieldCheck,
  Zap,
  Server,
  Code2,
  Lock,
  DollarSign
} from "lucide-react";

export default function BentoFeaturesSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] text-[#171717] border-t border-[#E4E2DE]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E4E2DE] text-[#28252D] text-[11px] font-bold uppercase tracking-wider shadow-2xs">
            <Sparkles size={13} />
            <span>Architectural Depth</span>
          </div>

          <h2 className="text-[28px] sm:text-[38px] font-black tracking-tight text-[#171717] leading-tight">
            Built for Engineers Who Value <br className="hidden sm:inline" />
            <span className="text-[#28252D]">Precision Over Generic Advice.</span>
          </h2>

          <p className="text-[15px] text-[#5F5F5F] leading-relaxed">
            Every module in Hirevix. is grounded in real recruiter rubrics, deterministic parsers, and multi-pass evaluation models.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Card 1: Live Adaptive AI Interviewer (Large, 8 cols) */}
          <div className="lg:col-span-8 p-7 sm:p-8 bg-[#FFFFFF] rounded-2xl border border-[#E4E2DE] shadow-xs flex flex-col justify-between group hover:border-[#5F4A8B]/40 transition-all">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shadow-xs">
                  <Mic size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFFFFF] text-[#28252D] border border-[#E4E2DE] px-2.5 py-1 rounded-full">
                  15 Specialized Arenas
                </span>
              </div>

              <h3 className="text-[20px] font-black text-[#171717] mt-2">
                Multi-Turn Conversational Interviewer
              </h3>
              <p className="text-[14px] text-[#5F5F5F] leading-relaxed max-w-xl">
                Not a static question generator. The AI interviewer actively challenges your architectural trade-offs, drills into unstated assumptions, and evaluates your answers using explainable rubric Evidence Maps.
              </p>

              {/* Mini Interactive Preview Snippet */}
              <div className="p-4 bg-[#FFFFFF] rounded-xl border border-[#E4E2DE] flex flex-col gap-2 mt-2">
                <div className="flex items-center gap-2 text-[11px] font-bold text-[#28252D]">
                  <span className="w-2 h-2 rounded-full bg-[#5F4A8B] animate-ping" />
                  <span>AI Follow-Up Challenge</span>
                </div>
                <p className="text-[13px] text-[#171717] italic">
                  “You recommended Redis caching with LRU eviction. What mitigation would you implement to prevent cache stampedes under high write-throughput spikes?”
                </p>
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/interview"
                className="inline-flex items-center gap-2 text-[13px] font-bold text-[#28252D] hover:text-[#575163] transition-colors"
              >
                <span>Launch Interview Arena</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Card 2: ATS Parser Sandbox (4 cols) */}
          <div className="lg:col-span-4 p-7 sm:p-8 bg-[#FFFFFF] rounded-2xl border border-[#E4E2DE] shadow-xs flex flex-col justify-between group hover:border-[#16805C]/40 transition-all">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#16805C] text-white flex items-center justify-center shadow-xs">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFFFFF] text-[#16805C] border border-[#E4E2DE] px-2.5 py-1 rounded-full">
                  Workday · Taleo
                </span>
              </div>

              <h3 className="text-[18px] font-black text-[#171717] mt-2">
                28-Point ATS Parser Sandbox
              </h3>
              <p className="text-[13px] text-[#5F5F5F] leading-relaxed">
                Test your PDF layout against real applicant tracking engine OCR limits, UTF-8 ligatures, and column unparsed traps before applying.
              </p>

              <div className="p-3 bg-[#FFFFFF] rounded-xl border border-[#E4E2DE] flex items-center justify-between text-[12px] font-bold">
                <span className="text-[#5F5F5F]">Taleo Index Safety</span>
                <span className="text-[#16805C]">100% Parsed</span>
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/resume-ai"
                className="inline-flex items-center gap-2 text-[13px] font-bold text-[#16805C] hover:text-[#116347] transition-colors"
              >
                <span>Run Parser Audit</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Card 3: Resume Claim Provenance Registry (4 cols) */}
          <div className="lg:col-span-4 p-7 sm:p-8 bg-[#FFFFFF] rounded-2xl border border-[#E4E2DE] shadow-xs flex flex-col justify-between group hover:border-[#356AE6]/40 transition-all">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#356AE6] text-white flex items-center justify-center shadow-xs">
                  <FileText size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFFFFF] text-[#356AE6] border border-[#E4E2DE] px-2.5 py-1 rounded-full">
                  Grounded
                </span>
              </div>

              <h3 className="text-[18px] font-black text-[#171717] mt-2">
                Resume Claim Provenance
              </h3>
              <p className="text-[13px] text-[#5F5F5F] leading-relaxed">
                Every interview question in Resume Mode links directly to verified bullet points and projects with <em>“Why was I asked this?”</em> source transparency.
              </p>
            </div>

            <div className="pt-6">
              <Link
                href="/interview/resume"
                className="inline-flex items-center gap-2 text-[13px] font-bold text-[#356AE6] hover:text-[#2855BA] transition-colors"
              >
                <span>Audit Resume Claims</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Card 4: 5-Phase Career Radar (4 cols) */}
          <div className="lg:col-span-4 p-7 sm:p-8 bg-[#FFFFFF] rounded-2xl border border-[#E4E2DE] shadow-xs flex flex-col justify-between group hover:border-[#6352B8]/40 transition-all">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#6352B8] text-white flex items-center justify-center shadow-xs">
                  <TrendingUp size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFFFFF] text-[#6352B8] border border-[#E4E2DE] px-2.5 py-1 rounded-full">
                  Trajectory
                </span>
              </div>

              <h3 className="text-[18px] font-black text-[#171717] mt-2">
                5-Phase Career Roadmaps
              </h3>
              <p className="text-[13px] text-[#5F5F5F] leading-relaxed">
                Bridge missing technical proficiencies and add identified gaps directly into your personalized 5-phase career growth path.
              </p>
            </div>

            <div className="pt-6">
              <Link
                href="/career-path"
                className="inline-flex items-center gap-2 text-[13px] font-bold text-[#6352B8] hover:text-[#4B3E8C] transition-colors"
              >
                <span>View Career Radar</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Card 5: Deterministic Coding & Visual Architecture (4 cols) */}
          <div className="lg:col-span-4 p-7 sm:p-8 bg-[#FFFFFF] rounded-2xl border border-[#E4E2DE] shadow-xs flex flex-col justify-between group hover:border-[#B7791F]/40 transition-all">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#B7791F] text-white flex items-center justify-center shadow-xs">
                  <Server size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFFFFF] text-[#B7791F] border border-[#E4E2DE] px-2.5 py-1 rounded-full">
                  Interactive
                </span>
              </div>

              <h3 className="text-[18px] font-black text-[#171717] mt-2">
                Coding & System Design
              </h3>
              <p className="text-[13px] text-[#5F5F5F] leading-relaxed">
                Sandbox code execution with unit test verification and an interactive visual architecture canvas for distributed systems interviews.
              </p>
            </div>

            <div className="pt-6">
              <Link
                href="/interview/system-design"
                className="inline-flex items-center gap-2 text-[13px] font-bold text-[#B7791F] hover:text-[#8C5D17] transition-colors"
              >
                <span>Explore Architecture Canvas</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
