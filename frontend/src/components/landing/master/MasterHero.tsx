"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  FileText,
  SlidersHorizontal,
  Download,
  Check,
  Search,
  Layers,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Code2,
} from "lucide-react";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

export function MasterHero() {
  const [activeTab, setActiveTab] = useState<"experience" | "skills" | "projects">("experience");

  return (
    <section className="relative overflow-hidden bg-[#FFFFFF] text-[#28252D] pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-[#E6E1EC] select-none">
      {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} />

      {/* Subtle ambient soft lavender aura for depth without AI gradient clichés */}
      <div
        className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-b from-[#E8DFF0]/60 via-[#F7F5F2]/40 to-transparent rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-[#FFFFFF] rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ── LEFT SIDE: Core Value Proposition & Actions ── */}
          <div className="lg:col-span-5 space-y-6 text-left">
            {/* Professional category eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
              <span>Career Operating System</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-bold text-[#28252D] tracking-tight leading-[1.08] font-sans m-0">
              Build your career. <br />
              <span className="text-[#5F4A8B]">Not just your resume.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="font-sans text-base sm:text-lg text-[#575163] leading-relaxed max-w-xl m-0">
              Everything you need to build a stronger resume, understand your career potential, prepare for opportunities and move forward with confidence.
            </p>

            {/* Two Clear CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3.5">
              <Link
                href="/resume/builder"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#5F4A8B] hover:bg-[#49376F] active:scale-[0.98] text-white font-semibold text-sm transition-all shadow-md shadow-[#5F4A8B]/25 hover:shadow-lg hover:shadow-[#5F4A8B]/35 cursor-pointer no-underline text-center"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] hover:text-[#5F4A8B] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 font-semibold text-sm transition-all shadow-xs active:scale-[0.98] cursor-pointer no-underline text-center"
              >
                <span>Explore Features</span>
                <ChevronDown className="w-4 h-4 text-[#575163]" />
              </a>
            </div>

            {/* Small Factual Trust / Value Statement (No Fabricated Stats) */}
            <div className="pt-4 border-t border-[#E6E1EC]/80">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#575163]">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#E6F7F0] text-[#12A36B] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span className="font-medium text-[#28252D]">28-Point Deterministic ATS Rubric</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#E6F7F0] text-[#12A36B] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span className="font-medium text-[#28252D]">STAR Framework Bullet Scoring</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#E6F7F0] text-[#12A36B] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span className="font-medium text-[#28252D]">Real Job Description Alignment</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#E6F7F0] text-[#12A36B] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span className="font-medium text-[#28252D]">Zero Hallucinated Metrics</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT SIDE: Authentic Product-Preview Composition ── */}
          <div className="lg:col-span-7 relative">
            {/* Visual backdrop soft glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#E8DFF0] via-[#FFFFFF] to-[#FFFFFF] rounded-[28px] -z-10 blur-xl opacity-70" />

            {/* Main Application Workstation Window */}
            <div className="relative rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_24px_54px_-12px_rgba(23,20,63,0.12),0_6px_20px_-4px_rgba(16,46,39,0.06)] overflow-hidden">
              
              {/* Window Header Bar */}
              <div className="px-4 py-3 bg-[#FFFFFF] border-b border-[#E6E1EC] flex items-center justify-between gap-3 text-xs">
                {/* Window Traffic Lights */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/60" />
                </div>

                {/* Document Name & Save Telemetry */}
                <div className="flex items-center gap-2 truncate">
                  <FileText className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
                  <span className="font-mono text-[11px] font-semibold text-[#28252D] truncate">
                    Alex_Chen_Staff_Systems_Engineer.pdf
                  </span>
                  <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono text-[#10B981] bg-[#E6F7F0] font-medium">
                    Autosaved
                  </span>
                </div>

                {/* Right Window Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline-block text-[11px] font-medium text-[#575163]">
                    Template: Modern A4
                  </span>
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#5F4A8B] text-white text-[11px] font-semibold">
                    <Download className="w-3 h-3" />
                    <span className="hidden xs:inline">Export</span>
                  </div>
                </div>
              </div>

              {/* Workstation Split Canvas */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[380px] bg-[#FFFFFF] text-left">
                
                {/* ── Sub-Panel 1: Live Interactive Section Editor (6 cols) ── */}
                <div className="md:col-span-6 p-4 sm:p-5 border-b md:border-b-0 md:border-r border-[#E6E1EC] flex flex-col justify-between">
                  <div className="space-y-3.5">
                    
                    {/* Section Switcher Tabs */}
                    <div className="flex items-center gap-1 p-1 bg-[#FFFFFF] border border-[#E6E1EC] rounded-lg text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => setActiveTab("experience")}
                        className={`flex-1 py-1 rounded-md text-[11px] transition-all cursor-pointer ${
                          activeTab === "experience"
                            ? "bg-[#FFFFFF] text-[#5F4A8B] shadow-xs font-bold"
                            : "text-[#575163] hover:text-[#28252D]"
                        }`}
                      >
                        Experience
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("skills")}
                        className={`flex-1 py-1 rounded-md text-[11px] transition-all cursor-pointer ${
                          activeTab === "skills"
                            ? "bg-[#FFFFFF] text-[#5F4A8B] shadow-xs font-bold"
                            : "text-[#575163] hover:text-[#28252D]"
                        }`}
                      >
                        Skills
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("projects")}
                        className={`flex-1 py-1 rounded-md text-[11px] transition-all cursor-pointer ${
                          activeTab === "projects"
                            ? "bg-[#FFFFFF] text-[#5F4A8B] shadow-xs font-bold"
                            : "text-[#575163] hover:text-[#28252D]"
                        }`}
                      >
                        Projects
                      </button>
                    </div>

                    {/* Role Header */}
                    <div className="flex items-start justify-between gap-2 pt-1">
                      <div>
                        <h4 className="text-xs font-bold text-[#28252D] leading-tight">
                          Staff Distributed Systems Engineer
                        </h4>
                        <p className="text-[11px] text-[#575163] font-medium mt-0.5">
                          Stripe Infrastructure · 2021 – Present
                        </p>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E8DFF0] text-[#5F4A8B] font-semibold shrink-0">
                        Line 14
                      </span>
                    </div>

                    {/* Active Bullet Editor Field */}
                    <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] focus-within:border-[#5F4A8B] focus-within:ring-2 focus-within:ring-[#5F4A8B]/10 transition-all">
                      <div className="flex items-center justify-between mb-1.5 text-[10px] font-mono font-semibold text-[#575163]">
                        <span>Bullet Point Analysis</span>
                        <span className="text-[#10B981] flex items-center gap-1 font-bold">
                          <Check className="w-3 h-3 stroke-[3]" /> STAR Verified
                        </span>
                      </div>
                      <p className="text-xs text-[#28252D] leading-relaxed font-sans">
                        &quot;Architected high-throughput event streaming engine in Go processing 140k msgs/sec, reducing p99 processing latency from 320ms to 42ms.&quot;
                      </p>
                    </div>

                    {/* Real-time Bullet Telemetry & STAR Verification */}
                    <div className="p-2.5 rounded-xl bg-[#E8DFF0]/60 border border-[#E6E1EC] space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between text-[#28252D] font-semibold">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-[#5F4A8B]">
                          STAR Metrics Detected
                        </span>
                        <span className="text-[10px] font-mono text-[#10B981] font-bold">
                          +87% Latency Reduction
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 pt-1">
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]">
                          Action: <span className="text-[#28252D] font-semibold">Architected</span>
                        </span>
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]">
                          Volume: <span className="text-[#28252D] font-semibold">140k req/s</span>
                        </span>
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]">
                          Stack: <span className="text-[#28252D] font-semibold">Go &amp; Kafka</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Section Completion Progress */}
                  <div className="pt-3 mt-3 border-t border-[#E6E1EC] flex items-center justify-between text-[11px] text-[#575163]">
                    <span>Section Score</span>
                    <span className="font-mono font-bold text-[#10B981]">100% Complete</span>
                  </div>
                </div>

                {/* ── Sub-Panel 2: Real-time A4 Document Surface Preview (6 cols) ── */}
                <div className="md:col-span-6 p-4 sm:p-5 bg-[#FFFFFF]/40 flex flex-col justify-between">
                  <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-3 font-sans">
                    
                    {/* Resume Document Header */}
                    <div className="border-b border-[#E6E1EC] pb-2.5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-[#28252D] tracking-tight">
                          Alex Chen
                        </h3>
                        <span className="text-[10px] font-mono font-bold text-[#5F4A8B] bg-[#E8DFF0] px-2 py-0.5 rounded">
                          Page 1 of 1
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-[#5F4A8B] mt-0.5">
                        Staff Distributed Systems Engineer
                      </p>
                      <p className="text-[10px] text-[#575163] mt-0.5">
                        San Francisco, CA · alex.chen@domain.io · github.com/alexchen
                      </p>
                    </div>

                    {/* Summary Block */}
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-wider font-bold text-[#575163] block mb-1">
                        Executive Summary
                      </span>
                      <p className="text-[10px] text-[#575163] leading-relaxed">
                        Systems architect with 8+ years building resilient distributed streaming pipelines and low-latency cloud infrastructure for high-throughput platforms.
                      </p>
                    </div>

                    {/* Experience Block */}
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-wider font-bold text-[#575163] block mb-1">
                        Selected Experience
                      </span>
                      <div className="text-[10px] text-[#28252D] font-bold">
                        Staff Systems Engineer <span className="font-normal text-[#575163]">· Stripe Cloud</span>
                      </div>
                      <ul className="list-disc pl-3 mt-1 text-[10px] text-[#575163] leading-relaxed space-y-1">
                        <li>
                          Architected high-throughput event streaming engine in Go processing 140k msgs/sec, reducing p99 latency from 320ms to 42ms.
                        </li>
                        <li>
                          Spearheaded multi-region data replication across 4 AWS availability zones with zero operational downtime.
                        </li>
                      </ul>
                    </div>

                    {/* Verified Skills */}
                    <div className="pt-1">
                      <span className="text-[9px] font-mono uppercase tracking-wider font-bold text-[#575163] block mb-1">
                        Core Competencies
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {["Go", "Rust", "Kafka", "Kubernetes", "PostgreSQL", "Distributed Systems"].map((skill) => (
                          <span
                            key={skill}
                            className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Document Footer Status */}
                  <div className="pt-3 flex items-center justify-between text-[11px] text-[#575163]">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                      <span>ATS Single-Column Format</span>
                    </span>
                    <span className="font-mono text-[10px] text-[#575163]">A4 Strict 300 DPI</span>
                  </div>
                </div>

              </div>
            </div>

            {/* ── FLOATING OVERLAPPING CARD 1: 28-Point Deterministic ATS Audit ── */}
            <div className="hidden sm:flex absolute -top-4 -right-2 xl:-right-6 z-20 items-center gap-3.5 p-3.5 rounded-[18px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_16px_36px_-6px_rgba(23,20,63,0.14),0_4px_12px_-2px_rgba(16,46,39,0.06)] text-left">
              <div className="w-10 h-10 rounded-xl bg-[#E6F7F0] text-[#12A36B] flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163]">
                  ATS Audit Engine
                </div>
                <div className="text-sm font-bold text-[#28252D] flex items-center gap-1.5">
                  <span>94 / 100</span>
                  <span className="text-[11px] font-semibold text-[#12A36B]">ATS-Compliant</span>
                </div>
                <div className="text-[10px] text-[#575163] mt-0.5">
                  100% clean single-column parse
                </div>
              </div>
            </div>

            {/* ── FLOATING OVERLAPPING CARD 2: Real Job Description Keyword Alignment ── */}
            <div className="hidden sm:flex absolute -bottom-4 -left-2 xl:-left-6 z-20 items-center gap-3.5 p-3.5 rounded-[18px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_16px_36px_-6px_rgba(23,20,63,0.14),0_4px_12px_-2px_rgba(16,46,39,0.06)] text-left">
              <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                <SlidersHorizontal className="w-5 h-5 stroke-[2]" />
              </div>
              <div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163]">
                  Target Alignment
                </div>
                <div className="text-xs font-bold text-[#28252D]">
                  Staff Systems Engineer
                </div>
                <div className="text-[10px] text-[#10B981] font-semibold flex items-center gap-1 mt-0.5">
                  <span>92% Keyword Match</span>
                  <span className="text-[#575163]">· Natural density</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default MasterHero;
