"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileSearch,
  Target,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Mic,
  Compass,
  Building2
} from "lucide-react";

export default function ProductShowcaseSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const TABS = [
    {
      id: "resume_intel",
      label: "1. 28-Point ATS & Resume AI",
      tagline: "Deterministic Parser Engine",
      icon: FileSearch,
      headline: "Evidence-Grounded Resume & ATS Scanner",
      description: "Detect hidden layout traps, calculate ATS keyword density across Workday and Taleo, and rewrite unquantified bullets into recruiter-endorsed STAR achievements with verifiable metrics.",
      href: "/resume-ai",
      cta: "Launch Resume Forge",
      capabilities: [
        "28-point parser compliance audit (Workday, Taleo, Greenhouse)",
        "Single-click STAR bullet quantification with revenue & latency metrics",
        "Sentence-level evidence mapping with anti-hallucination validation",
        "Export ATS-optimized PDFs with guaranteed OCR readability"
      ]
    },
    {
      id: "interview_arena",
      label: "2. 15 AI Interview Arenas",
      tagline: "Adaptive Multi-Turn Simulations",
      icon: Mic,
      headline: "Conversational AI Hiring Loop Coach",
      description: "Simulate live interviews where the AI challenges weak assumptions, drills into scale trade-offs, evaluates your speech and code, and calculates explainable Rubric Evidence Maps.",
      href: "/interview",
      cta: "Enter Interview Arena",
      capabilities: [
        "15 customized arena tracks: System Design, Behavioral, Coding, & Leadership",
        "Real-time audio waveform input with live AI interlocutor turns",
        "Instant STAR rubric grading with granular evidence citations",
        "Post-interview executive feedback report and question bank replay"
      ]
    },
    {
      id: "career_radar",
      label: "3. Career Radar & Growth Path",
      tagline: "Trajectory Intelligence",
      icon: Compass,
      headline: "Personalized Career Intelligence & Milestones",
      description: "Map your current background directly into high-growth target roles. Discover required skill milestones, track compensation velocity, and bridge gaps with verified modules.",
      href: "/career-path",
      cta: "Explore Career Radar",
      capabilities: [
        "5-phase milestone roadmaps tailored to your target position",
        "Skill DNA gap detector with curated high-impact bridge projects",
        "Market demand heatmaps and compensation probability calculator",
        "Step-by-step verified learning milestones with zero fluff"
      ]
    },
    {
      id: "job_match",
      label: "4. Semantic Job Matches",
      tagline: "Match % vs Interview Readiness",
      icon: Building2,
      headline: "Precision Job Description Alignment",
      description: "Compare target job postings against your verified resume data. Spot exact missing keywords, evaluate your interview readiness score, and automatically generate a tailored application.",
      href: "/job-matches",
      cta: "Explore Job Matches",
      capabilities: [
        "Semantic Match % calculation calibrated to industry standards",
        "Critical vs nice-to-have competency breakdown",
        "1-click job tailoring with ATS keyword optimization",
        "Integrated application tracker with stage updates"
      ]
    }
  ];

  const current = TABS[activeTab];

  return (
    <section className="py-20 sm:py-28 bg-[#F8FAFC] text-[#111827] relative border-t border-[#E7E3F5]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-[11px] font-bold uppercase tracking-wider shadow-xs">
            <Sparkles size={13} className="text-purple-600" />
            <span>Interactive Product Suite</span>
          </div>

          <h2 className="font-heading text-[28px] sm:text-[40px] font-bold tracking-tight text-[#0B1220] leading-tight">
            One Unified Platform for <br className="hidden sm:inline" />
            <span className="text-[#17143F]">Every Stage of Your Career.</span>
          </h2>

          <p className="text-sm text-[#475569] leading-relaxed">
            Eliminate guesswork with deterministic parsing, multi-pass AI interviews, and targeted career roadmaps.
          </p>
        </div>

        {/* Tab Switcher Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 bg-[#FFFFFF] p-1.5 rounded-[12px] border border-[#E7E3F5] shadow-xs max-w-4xl mx-auto">
          {TABS.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = activeTab === idx;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-xs font-semibold transition-all cursor-pointer border-none ${
                  isActive
                    ? "bg-[#E6ECF7] border border-[#C5D3E8] text-[#17143F] shadow-xs"
                    : "text-[#475569] hover:text-[#111827] hover:bg-[#F8FAFC]"
                }`}
              >
                <Icon size={15} strokeWidth={1.5} className={isActive ? "text-[#17143F]" : "text-[#51607A]"} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Showcase Container Box */}
        <div className="bg-[#FFFFFF] rounded-[14px] border border-[#E7E3F5] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          
          {/* Left Feature Column */}
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E7E3F5] bg-[#FFFFFF]">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#17143F] bg-[#E6ECF7] border border-[#C5D3E8] px-2.5 py-1 rounded-full self-start">
                {current.tagline}
              </span>

              <h3 className="font-heading text-[22px] sm:text-[24px] font-bold text-[#0B1220] tracking-tight leading-snug">
                {current.headline}
              </h3>

              <p className="text-xs text-[#475569] leading-relaxed">
                {current.description}
              </p>

              <div className="flex flex-col gap-2.5 pt-2">
                {current.capabilities.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs font-medium text-[#111827]">
                    <CheckCircle2 size={14} className="text-[#15803D] shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8">
              <Link
                href={current.href}
                className="hirevix-btn-primary h-[44px] px-6 text-xs font-semibold no-underline"
              >
                <span>{current.cta}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right Interactive Mock Workspace Column */}
          <div className="lg:col-span-7 p-6 sm:p-10 bg-[#F8FAFC] flex flex-col justify-center">
            {activeTab === 0 && (
              /* Resume Mock */
              <div className="bg-[#FFFFFF] p-6 rounded-[12px] border border-[#E7E3F5] shadow-xs flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E7E3F5]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#15803D]" />
                    <span className="text-xs font-bold text-[#0B1220]">28-Point ATS Compliance Radar</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#15803D]">96 / 100 ELITE</span>
                </div>

                <div className="p-3.5 bg-purple-50/70 border border-purple-200 rounded-[10px] text-xs text-[#111827]">
                  <strong className="text-purple-700 block mb-1">✦ Optimized STAR Impact Bullet:</strong>
                  “Built an automated event-driven ETL pipeline using Apache Spark and AWS S3, reducing daily processing time from 4.5 hours to 32 minutes (-88%) for 45M records.”
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px] font-bold">
                  <div className="p-2.5 bg-[#F8FAFC] rounded-[8px] border border-[#E7E3F5]">
                    <span className="text-[#51607A] text-[10px]">Workday</span>
                    <div className="text-xs text-[#15803D] font-bold mt-0.5">100% Pass</div>
                  </div>
                  <div className="p-2.5 bg-[#F8FAFC] rounded-[8px] border border-[#E7E3F5]">
                    <span className="text-[#51607A] text-[10px]">Taleo Index</span>
                    <div className="text-xs text-[#15803D] font-bold mt-0.5">98% Match</div>
                  </div>
                  <div className="p-2.5 bg-[#F8FAFC] rounded-[8px] border border-[#E7E3F5]">
                    <span className="text-[#51607A] text-[10px]">STAR Impact</span>
                    <div className="text-xs text-purple-700 font-bold mt-0.5">96% Score</div>
                  </div>
                  <div className="p-2.5 bg-[#F8FAFC] rounded-[8px] border border-[#E7E3F5]">
                    <span className="text-[#51607A] text-[10px]">Keywords</span>
                    <div className="text-xs text-[#15803D] font-bold mt-0.5">14/15 Found</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 1 && (
              /* Interview Mock */
              <div className="bg-[#FFFFFF] p-6 rounded-[12px] border border-[#E7E3F5] shadow-xs flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E7E3F5]">
                  <div className="flex items-center gap-2">
                    <Mic size={14} className="text-[#17143F]" />
                    <span className="text-xs font-bold text-[#0B1220]">Adaptive AI Dialogue Turn</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-full">
                    Challenge Question
                  </span>
                </div>

                <div className="p-3 bg-purple-50/50 rounded-[10px] border border-purple-200 text-xs">
                  <strong className="text-purple-700">✦ AI Principal Interviewer:</strong>
                  <p className="text-[#111827] mt-1">“You mentioned using Random Forest. If your dataset had severe 0.1% fraud imbalance, why would accuracy be the wrong evaluation metric?”</p>
                </div>

                <div className="p-3 bg-[#F0FDF4] border border-[#BBF7D0] rounded-[10px] text-xs">
                  <strong className="text-[#15803D]">✓ Candidate Response Verification:</strong>
                  <p className="text-[#111827] mt-1">Correctly identified False Negatives business cost and recommended PR-AUC calibration.</p>
                </div>
              </div>
            )}

            {activeTab === 2 && (
              /* Career Path Mock */
              <div className="bg-[#FFFFFF] p-6 rounded-[12px] border border-[#E7E3F5] shadow-xs flex flex-col gap-3">
                <div className="flex items-center justify-between pb-3 border-b border-[#E7E3F5]">
                  <span className="text-xs font-bold text-[#0B1220]">Senior AI Systems Engineer Trajectory</span>
                  <span className="text-xs font-bold text-[#15803D]">92% Match</span>
                </div>

                <div className="flex flex-col gap-2 text-xs">
                  <div className="p-2.5 bg-[#F8FAFC] rounded-[8px] border border-[#E7E3F5] flex items-center justify-between">
                    <span className="text-[#111827]">Foundation: Python, SQL &amp; Statistics</span>
                    <span className="text-[#15803D] font-bold">Completed</span>
                  </div>
                  <div className="p-2.5 bg-[#F8FAFC] rounded-[8px] border border-[#E7E3F5] flex items-center justify-between">
                    <span className="text-[#111827]">Intermediate: ML Pipelines, APIs &amp; Deployment</span>
                    <span className="text-[#15803D] font-bold">Completed</span>
                  </div>
                  <div className="p-2.5 bg-[#F4F7FC] rounded-[8px] border border-[#E6ECF7] flex items-center justify-between">
                    <span className="font-semibold text-[#0F172A]">Target Role: Distributed Model Serving &amp; LLMOps</span>
                    <span className="text-[#17143F] font-bold">In Progress</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 3 && (
              /* Job Match Mock */
              <div className="bg-[#FFFFFF] p-6 rounded-[12px] border border-[#E7E3F5] shadow-xs flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E7E3F5]">
                  <span className="text-xs font-bold text-[#0B1220]">AI Systems Engineer · Stripe</span>
                  <span className="text-[10px] font-mono font-bold text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] px-2 py-0.5 rounded-full">
                    94% MATCH
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-[#F8FAFC] border border-[#E7E3F5] rounded-[10px]">
                    <strong className="text-[#15803D] block mb-1">Strong Match Areas:</strong>
                    <ul className="list-disc pl-4 text-[#475569] space-y-0.5">
                      <li>Python &amp; PyTorch Core</li>
                      <li>PostgreSQL &amp; Redis</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-[#F8FAFC] border border-[#E7E3F5] rounded-[10px]">
                    <strong className="text-[#17143F] block mb-1">Skill Gap Bridge:</strong>
                    <ul className="list-disc pl-4 text-[#475569] space-y-0.5">
                      <li>Triton Inference Server</li>
                      <li>vLLM Quantization</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
