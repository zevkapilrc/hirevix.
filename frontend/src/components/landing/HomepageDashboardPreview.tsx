"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  TrendingUp,
  Briefcase,
  Target,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Bell,
  Search,
  FileText,
  Mic,
  Compass,
  Zap,
  ExternalLink,
  ChevronRight,
  Check,
} from "lucide-react";

export default function HomepageDashboardPreview() {
  const [activeDashboardTab, setActiveDashboardTab] = useState<"overview" | "tracker" | "interviews">("overview");

  return (
    <section className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E6E1EC] select-none">
      <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── Section Header (Clean, Light, Solid Typography) ── */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-50 border border-[#E6E1EC] text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider mb-3.5 shadow-xs">
            <Sparkles size={13} className="text-[#28252D]" />
            <span>Unified Command Center</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-navy-900 tracking-tight leading-[1.12] mb-4">
            Your entire career,{" "}
            <span className="text-[#28252D]">
              one unified screen.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#7E778B] leading-relaxed font-normal max-w-2xl mx-auto">
            Say goodbye to 6 disconnected tools and messy spreadsheets. Monitor verified ATS scores, complete actionable high-ROI tasks, and track interviews seamlessly.
          </p>

          {/* Clean Interactive Tab Switcher */}
          <div className="mt-8 inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex-wrap justify-center">
            <button
              onClick={() => setActiveDashboardTab("overview")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer border-none ${
                activeDashboardTab === "overview"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "bg-transparent text-[#7E778B] hover:text-[#28252D]"
              }`}
            >
              ATS Health & Next Actions
            </button>
            <button
              onClick={() => setActiveDashboardTab("tracker")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer border-none ${
                activeDashboardTab === "tracker"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "bg-transparent text-[#7E778B] hover:text-[#28252D]"
              }`}
            >
              Job Pipeline & Matches
            </button>
            <button
              onClick={() => setActiveDashboardTab("interviews")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer border-none ${
                activeDashboardTab === "interviews"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "bg-transparent text-[#7E778B] hover:text-[#28252D]"
              }`}
            >
              Interview Readiness
            </button>
          </div>
        </div>

        {/* ── Master Command Center Window (Clean Light SaaS Chrome) ── */}
        <div className="max-w-5xl mx-auto bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] shadow-md overflow-hidden text-left">
          
          {/* Top Browser Window Bar */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#E6E1EC] bg-slate-50/80 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
            </div>

            <div className="px-3.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#7E778B] font-mono text-[11px] shadow-2xs flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>hirevix.com/app/command-center</span>
            </div>

            <div className="flex items-center gap-2.5 text-[#7E778B]">
              <Bell size={14} className="hover:text-[#575163] transition-colors cursor-pointer" />
              <div className="w-5 h-5 rounded-full bg-rose-900 text-white text-[10px] font-bold flex items-center justify-center">
                P
              </div>
            </div>
          </div>

          {/* Dashboard Inner Body */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* 1. Top 4 KPI Metric Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-left">
                <div className="text-[11px] font-mono text-[#7E778B] uppercase">ATS Score</div>
                <div className="text-2xl font-black text-[#287A55] font-mono mt-1">94/100</div>
                <div className="text-[11px] text-[#7E778B] mt-0.5">Top 3% percentile</div>
              </div>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-left">
                <div className="text-[11px] font-mono text-[#7E778B] uppercase">Active Applications</div>
                <div className="text-2xl font-black text-[#28252D] font-mono mt-1">8 Pipeline</div>
                <div className="text-[11px] text-[#287A55] font-semibold mt-0.5">3 recruiter screens</div>
              </div>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-left">
                <div className="text-[11px] font-mono text-[#7E778B] uppercase">Role Match</div>
                <div className="text-2xl font-black text-[#5F4A8B] font-mono mt-1">91% Avg</div>
                <div className="text-[11px] text-[#7E778B] mt-0.5">Target: Staff Engineer</div>
              </div>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-left">
                <div className="text-[11px] font-mono text-[#7E778B] uppercase">Interview Readiness</div>
                <div className="text-2xl font-black text-forest-700 font-mono mt-1">88 / 100</div>
                <div className="text-[11px] text-[#7E778B] mt-0.5">4 loops practiced</div>
              </div>
            </div>

            {/* 2. Main Tab Body */}
            {activeDashboardTab === "overview" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                
                {/* Left (7 Cols): High-ROI Next Best Actions */}
                <div className="md:col-span-7 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-2.5">
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                      High-ROI Next Best Actions
                    </div>
                    <span className="text-[10px] font-mono text-[#287A55] font-bold bg-[#ECF5F0] px-2 py-0.5 rounded">
                      +12 PTS POTENTIAL
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="p-3 rounded-xl bg-[#FFFFFF] border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3 hover:border-[#E6E1EC] transition-colors">
                      <div>
                        <div className="text-xs font-bold text-[#28252D]">
                          Inject Redis P99 benchmark in Razorpay experience bullet
                        </div>
                        <div className="text-[11px] text-[#7E778B] mt-0.5">
                          Replaces passive phrasing with Google XYZ metric formula
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6] text-[10px] font-mono font-bold shrink-0">
                        +6 pts
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FFFFFF] border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3 hover:border-[#E6E1EC] transition-colors">
                      <div>
                        <div className="text-xs font-bold text-[#28252D]">
                          Add &apos;Distributed Tracing&apos; and &apos;eBPF&apos; keywords
                        </div>
                        <div className="text-[11px] text-[#7E778B] mt-0.5">
                          Matches live enterprise requisition for Stripe Infrastructure pod
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6] text-[10px] font-mono font-bold shrink-0">
                        +4 pts
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FFFFFF] border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3 hover:border-sage-300 transition-colors">
                      <div>
                        <div className="text-xs font-bold text-[#28252D]">
                          Practice Mock Loop: Rate Limiting & Sliding Windows
                        </div>
                        <div className="text-[11px] text-[#7E778B] mt-0.5">
                          Scheduled mock loop for upcoming technical screen
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded bg-[#E8DFF0] text-[#5F4A8B] border border-sage-200 text-[10px] font-mono font-bold shrink-0">
                        Mock Arena
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right (5 Cols): Live High-Match Jobs */}
                <div className="md:col-span-5 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-2.5">
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
                      Live High-Match Jobs
                    </div>
                    <span className="text-[10px] font-mono text-[#7E778B]">
                      90%+ MATCH ONLY
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="p-3 rounded-xl bg-[#FFFFFF] border border-slate-200/90 shadow-2xs hover:border-[#E6E1EC] transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#28252D]">Razorpay</span>
                        <span className="text-[10px] font-mono text-[#287A55] bg-[#ECF5F0] px-1.5 py-0.5 rounded font-bold border border-[#CBE3D6]">
                          94% MATCH
                        </span>
                      </div>
                      <div className="text-[11px] text-[#575163] font-medium mt-0.5">Senior Platform Engineer</div>
                      <div className="text-[10px] text-[#7E778B] mt-0.5">₹28L - ₹42L · Bengaluru / Remote</div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FFFFFF] border border-slate-200/90 shadow-2xs hover:border-[#E6E1EC] transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#28252D]">Swiggy</span>
                        <span className="text-[10px] font-mono text-[#287A55] bg-[#ECF5F0] px-1.5 py-0.5 rounded font-bold border border-[#CBE3D6]">
                          91% MATCH
                        </span>
                      </div>
                      <div className="text-[11px] text-[#575163] font-medium mt-0.5">Distributed Systems SDE-2</div>
                      <div className="text-[10px] text-[#7E778B] mt-0.5">₹26L - ₹38L · Bengaluru</div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {activeDashboardTab === "tracker" && (
              <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
                  Application Tracking Kanban Pipeline
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                    <div className="text-xs font-bold text-[#28252D]">Applied & Tailored (4)</div>
                    <div className="text-[11px] text-[#7E778B] mt-2 space-y-1.5">
                      <div className="flex justify-between">
                        <span>• Stripe (Infra)</span>
                        <span className="text-[#287A55] font-bold font-mono">94%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>• Zepto (Backend)</span>
                        <span className="text-[#287A55] font-bold font-mono">91%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                    <div className="text-xs font-bold text-[#5F4A8B]">Recruiter Screen (3)</div>
                    <div className="text-[11px] text-[#7E778B] mt-2 space-y-1.5">
                      <div className="flex justify-between">
                        <span>• Razorpay</span>
                        <span className="text-[#287A55] font-semibold font-mono">Screen Cleared ✓</span>
                      </div>
                      <div className="flex justify-between">
                        <span>• Freshworks</span>
                        <span className="text-[#5F4A8B] font-semibold font-mono">Scheduled Thu</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                    <div className="text-xs font-bold text-[#287A55]">Offer Stage (1)</div>
                    <div className="text-[11px] text-[#7E778B] mt-2 space-y-1.5">
                      <div className="font-semibold text-[#28252D]">Top Growth Fintech</div>
                      <div className="text-[#287A55] font-mono font-bold">₹32L Base Offer</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeDashboardTab === "interviews" && (
              <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                  AI Mock Interview Performance Rubric
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                    <div className="text-[11px] text-[#7E778B]">Technical Architecture</div>
                    <div className="text-xl font-bold text-[#287A55] font-mono mt-0.5">92/100</div>
                    <div className="text-[10px] text-[#7E778B] mt-0.5">Accurate tradeoffs cited</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                    <div className="text-[11px] text-[#7E778B]">STAR Structure</div>
                    <div className="text-xl font-bold text-[#287A55] font-mono mt-0.5">88/100</div>
                    <div className="text-[10px] text-[#7E778B] mt-0.5">Quantified metric outcomes</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                    <div className="text-[11px] text-[#7E778B]">Technical Architecture</div>
                    <div className="text-xl font-bold text-[#287A55] font-mono mt-0.5">92/100</div>
                    <div className="text-[10px] text-[#7E778B] mt-0.5">Accurate tradeoffs cited</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                    <div className="text-[11px] text-[#7E778B]">STAR Structure</div>
                    <div className="text-xl font-bold text-[#287A55] font-mono mt-0.5">88/100</div>
                    <div className="text-[10px] text-[#7E778B] mt-0.5">Quantified metric outcomes</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                    <div className="text-[11px] text-[#7E778B]">Pacing & Fillers</div>
                    <div className="text-xl font-bold text-[#5F4A8B] font-mono mt-0.5">84/100</div>
                    <div className="text-[10px] text-[#7E778B] mt-0.5">Optimal 138 WPM cadence</div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Bottom Action Footer Strip */}
          <div className="px-6 py-4 bg-[#FFFFFF] border-t border-slate-200/90 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#7E778B]">
            <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[#287A55]" />
                <span>Single Unified Profile</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[#287A55]" />
                <span>Real-Time Job Requisition Sync</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[#287A55]" />
                <span>Zero Spreadsheets Needed</span>
              </span>
            </div>

            <Link
              href="/resume/builder"
              className="text-[#28252D] hover:text-[#28252D] font-bold transition-colors no-underline flex items-center gap-1"
            >
              <span>Open Career Dashboard</span>
              <ChevronRight size={14} />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
