"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp,
  ShieldCheck,
  Briefcase,
  Target,
  Sparkles,
  ArrowRight,
  Compass,
  CheckCircle2,
  Calendar,
  BarChart2,
  Activity,
  Award,
} from "lucide-react";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

export default function CareerInsightsPage() {
  const candidateProfile = useCareerProfileStore((s) => s.candidateProfile);
  const { analysisResult } = useResumeAIStore();

  const profileName =
    candidateProfile?.identity?.name ||
    analysisResult?.candidateName ||
    "Professional Candidate";

  return (
    <div className="bg-[#FFFFFF] text-[#171717] min-h-screen pb-20 selection:bg-[#E8DFF0] selection:text-[#5F4A8B] flex flex-col">
      <GlobalNavbar />

      <main className="flex-1 w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-8 pb-12">
        {/* Header */}
        <section className="bg-[#FFFFFF] rounded-2xl border border-[#E5E2DC] p-6 sm:p-7 shadow-xs">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#E8DFF0] px-2.5 py-0.5 rounded-full border border-blue-100">
              Career Intelligence
            </span>
            <span className="text-xs text-[#7E778B]">·</span>
            <span className="text-xs text-[#7E778B] font-mono">MARKET TELEMETRY</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight mb-2">
            Career Intelligence Insights
          </h1>
          <p className="text-xs sm:text-sm text-[#7E778B] leading-relaxed max-w-2xl">
            Objective metrics on profile strength, verified skill growth velocity, and active market demand.
          </p>
        </section>

        {/* 5 Core Intelligence Sections (12-Col Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* 1. Profile Strength (6 Cols) */}
          <section className="lg:col-span-6 bg-[#FFFFFF] rounded-2xl border border-[#E5E2DC] p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-[#28252D]">Profile Strength</h2>
                  <p className="text-xs text-[#7E778B]">Comprehensive multi-factor readiness</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-[#28252D] font-mono">84</span>
                  <span className="text-xs text-[#7E778B]">/100</span>
                </div>
              </div>

              <div className="space-y-3.5 pt-2">
                {[
                  { label: "ATS Machine Parsability", score: 88, status: "Excellent" },
                  { label: "Technical Competency Depth", score: 84, status: "Strong" },
                  { label: "Experience & Evidence Quality", score: 86, status: "Strong" },
                  { label: "Education & Credential Rigor", score: 94, status: "Verified" },
                ].map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#575163]">
                      <span>{item.label}</span>
                      <span className="font-mono text-[#28252D]">{item.score}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#FFFFFF] rounded-full overflow-hidden">
                      <div className="h-full bg-forest-900 rounded-full" style={{ width: `${item.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#E6E1EC] flex items-center justify-between text-xs text-[#7E778B]">
              <span>Calibration benchmark: Top 15% of engineering candidates</span>
              <Link href="/resume-ai" className="font-semibold text-[#5F4A8B] hover:text-[#5F4A8B] no-underline">
                View Full Analysis →
              </Link>
            </div>
          </section>

          {/* 2. Skill Growth (6 Cols) */}
          <section className="lg:col-span-6 bg-[#FFFFFF] rounded-2xl border border-[#E5E2DC] p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-[#28252D]">Skill Growth Velocity</h2>
                  <p className="text-xs text-[#7E778B]">Month-over-month competency acquisition</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]">
                  +14% This Quarter
                </span>
              </div>

              {/* Minimal Professional Sparkline Chart */}
              <div className="h-32 w-full flex items-end gap-2 pt-6 pb-2 border-b border-[#E6E1EC]">
                {[
                  { month: "Apr", val: 52 },
                  { month: "May", val: 58 },
                  { month: "Jun", val: 64 },
                  { month: "Jul", val: 71 },
                  { month: "Aug", val: 76 },
                  { month: "Sep", val: 84 },
                ].map((pt) => (
                  <div key={pt.month} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10px] font-mono text-[#7E778B]">{pt.val}%</span>
                    <div
                      className="w-full rounded-t-md bg-forest-900/80 hover:bg-forest-900 transition-colors"
                      style={{ height: `${pt.val}%` }}
                    />
                    <span className="text-[10px] font-semibold text-[#7E778B]">{pt.month}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 text-xs text-[#7E778B] leading-relaxed">
                <span className="font-semibold text-[#28252D]">Recent Milestones:</span> Mastered FastAPI and REST API orchestration. Currently bridging Docker and PyTorch foundations.
              </div>
            </div>

            <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between text-xs">
              <span className="text-[#7E778B]">Next milestone: Containerized ML Ingestion</span>
              <Link href="/skill-gap" className="font-semibold text-[#5F4A8B] hover:text-[#5F4A8B] no-underline">
                Explore Skill Gap →
              </Link>
            </div>
          </section>

          {/* 3. Market Demand (4 Cols) */}
          <section className="lg:col-span-4 bg-[#FFFFFF] rounded-2xl border border-[#E5E2DC] p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-base font-bold text-[#28252D]">Market Demand Index</h2>
              <p className="text-xs text-[#7E778B]">Live hiring velocity across roles</p>
            </div>

            <div className="space-y-3">
              {[
                { role: "AI Engineer", growth: "+32% YoY", demand: "Very High", color: "text-[#287A55] bg-[#ECF5F0] border-[#CBE3D6]" },
                { role: "ML Engineer", growth: "+28% YoY", demand: "High", color: "text-[#5F4A8B] bg-[#E8DFF0] border-[#E6E1EC]" },
                { role: "Data Scientist", growth: "+19% YoY", demand: "Moderate", color: "text-[#575163] bg-[#FFFFFF] border-[#E6E1EC]" },
              ].map((item) => (
                <div key={item.role} className="p-3 rounded-xl border border-[#E6E1EC] bg-slate-50/50 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#28252D] block">{item.role}</span>
                    <span className="text-[11px] text-[#7E778B]">{item.growth}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${item.color}`}>
                    {item.demand}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Resume Performance (4 Cols) */}
          <section className="lg:col-span-4 bg-[#FFFFFF] rounded-2xl border border-[#E5E2DC] p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-base font-bold text-[#28252D]">Resume Performance</h2>
              <p className="text-xs text-[#7E778B]">Screening & eye-scan simulation</p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl border border-[#E6E1EC] bg-slate-50/50 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#28252D] block">Shortlist Probability</span>
                  <span className="text-[11px] text-[#7E778B]">Based on keyword coverage</span>
                </div>
                <span className="text-base font-black text-[#5F4A8B] font-mono">78%</span>
              </div>

              <div className="p-3 rounded-xl border border-[#E6E1EC] bg-slate-50/50 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#28252D] block">6-Sec Eye Scan Score</span>
                  <span className="text-[11px] text-[#7E778B]">Visual hierarchy clarity</span>
                </div>
                <span className="text-base font-black text-emerald-600 font-mono">89%</span>
              </div>

              <div className="p-3 rounded-xl border border-[#E6E1EC] bg-slate-50/50 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#28252D] block">ATS Parse Fidelity</span>
                  <span className="text-[11px] text-[#7E778B]">Machine extraction rate</span>
                </div>
                <span className="text-base font-black text-[#28252D] font-mono">98%</span>
              </div>
            </div>
          </section>

          {/* 5. Job Match Trends (4 Cols) */}
          <section className="lg:col-span-4 bg-[#FFFFFF] rounded-2xl border border-[#E5E2DC] p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-base font-bold text-[#28252D]">Job Match Trends</h2>
              <p className="text-xs text-[#7E778B]">Geographic & remote calibration</p>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { location: "Bengaluru", matchCount: "340+ Jobs", score: "86% Alignment" },
                { location: "Hyderabad", matchCount: "210+ Jobs", score: "82% Alignment" },
                { location: "Remote Global", matchCount: "480+ Jobs", score: "88% Alignment" },
              ].map((loc) => (
                <div key={loc.location} className="p-3 rounded-xl border border-[#E6E1EC] bg-slate-50/50 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#28252D] block">{loc.location}</span>
                    <span className="text-[11px] text-[#7E778B]">{loc.matchCount}</span>
                  </div>
                  <span className="text-xs font-semibold text-[#5F4A8B] font-mono">{loc.score}</span>
                </div>
              ))}
            </div>

            <Link
              href="/jobs"
              className="w-full py-2 rounded-xl bg-forest-900 hover:bg-blue-700 text-white text-xs font-bold text-center block no-underline transition-colors mt-2"
            >
              Explore Matching Jobs →
            </Link>
          </section>

        </div>
      </main>

      <GlobalFooter />
    </div>
  );
}
