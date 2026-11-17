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
    <div className="bg-[#FAF9F7] text-[#171717] min-h-screen pb-20 selection:bg-blue-100 selection:text-blue-900 flex flex-col">
      <GlobalNavbar />

      <main className="flex-1 w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-8 pb-12">
        {/* Header */}
        <section className="bg-white rounded-2xl border border-[#E5E2DC] p-6 sm:p-7 shadow-xs">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
              Career Intelligence
            </span>
            <span className="text-xs text-slate-400">·</span>
            <span className="text-xs text-slate-500 font-mono">MARKET TELEMETRY</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight mb-2">
            Career Intelligence Insights
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
            Objective metrics on profile strength, verified skill growth velocity, and active market demand.
          </p>
        </section>

        {/* 5 Core Intelligence Sections (12-Col Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* 1. Profile Strength (6 Cols) */}
          <section className="lg:col-span-6 bg-white rounded-2xl border border-[#E5E2DC] p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Profile Strength</h2>
                  <p className="text-xs text-slate-400">Comprehensive multi-factor readiness</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-slate-900 font-mono">84</span>
                  <span className="text-xs text-slate-400">/100</span>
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
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <span>{item.label}</span>
                      <span className="font-mono text-slate-900">{item.score}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: `${item.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Calibration benchmark: Top 15% of engineering candidates</span>
              <Link href="/resume-ai" className="font-semibold text-blue-600 hover:text-blue-800 no-underline">
                View Full Analysis →
              </Link>
            </div>
          </section>

          {/* 2. Skill Growth (6 Cols) */}
          <section className="lg:col-span-6 bg-white rounded-2xl border border-[#E5E2DC] p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Skill Growth Velocity</h2>
                  <p className="text-xs text-slate-400">Month-over-month competency acquisition</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
                  +14% This Quarter
                </span>
              </div>

              {/* Minimal Professional Sparkline Chart */}
              <div className="h-32 w-full flex items-end gap-2 pt-6 pb-2 border-b border-slate-100">
                {[
                  { month: "Apr", val: 52 },
                  { month: "May", val: 58 },
                  { month: "Jun", val: 64 },
                  { month: "Jul", val: 71 },
                  { month: "Aug", val: 76 },
                  { month: "Sep", val: 84 },
                ].map((pt) => (
                  <div key={pt.month} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10px] font-mono text-slate-400">{pt.val}%</span>
                    <div
                      className="w-full rounded-t-md bg-blue-600/80 hover:bg-blue-600 transition-colors"
                      style={{ height: `${pt.val}%` }}
                    />
                    <span className="text-[10px] font-semibold text-slate-500">{pt.month}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 text-xs text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-900">Recent Milestones:</span> Mastered FastAPI and REST API orchestration. Currently bridging Docker and PyTorch foundations.
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400">Next milestone: Containerized ML Ingestion</span>
              <Link href="/skill-gap" className="font-semibold text-blue-600 hover:text-blue-800 no-underline">
                Explore Skill Gap →
              </Link>
            </div>
          </section>

          {/* 3. Market Demand (4 Cols) */}
          <section className="lg:col-span-4 bg-white rounded-2xl border border-[#E5E2DC] p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Market Demand Index</h2>
              <p className="text-xs text-slate-400">Live hiring velocity across roles</p>
            </div>

            <div className="space-y-3">
              {[
                { role: "AI Engineer", growth: "+32% YoY", demand: "Very High", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                { role: "ML Engineer", growth: "+28% YoY", demand: "High", color: "text-blue-700 bg-blue-50 border-blue-200" },
                { role: "Data Scientist", growth: "+19% YoY", demand: "Moderate", color: "text-slate-700 bg-slate-100 border-slate-200" },
              ].map((item) => (
                <div key={item.role} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block">{item.role}</span>
                    <span className="text-[11px] text-slate-500">{item.growth}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${item.color}`}>
                    {item.demand}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Resume Performance (4 Cols) */}
          <section className="lg:col-span-4 bg-white rounded-2xl border border-[#E5E2DC] p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Resume Performance</h2>
              <p className="text-xs text-slate-400">Screening & eye-scan simulation</p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">Shortlist Probability</span>
                  <span className="text-[11px] text-slate-500">Based on keyword coverage</span>
                </div>
                <span className="text-base font-black text-blue-600 font-mono">78%</span>
              </div>

              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">6-Sec Eye Scan Score</span>
                  <span className="text-[11px] text-slate-500">Visual hierarchy clarity</span>
                </div>
                <span className="text-base font-black text-emerald-600 font-mono">89%</span>
              </div>

              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">ATS Parse Fidelity</span>
                  <span className="text-[11px] text-slate-500">Machine extraction rate</span>
                </div>
                <span className="text-base font-black text-slate-900 font-mono">98%</span>
              </div>
            </div>
          </section>

          {/* 5. Job Match Trends (4 Cols) */}
          <section className="lg:col-span-4 bg-white rounded-2xl border border-[#E5E2DC] p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Job Match Trends</h2>
              <p className="text-xs text-slate-400">Geographic & remote calibration</p>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { location: "Bengaluru", matchCount: "340+ Jobs", score: "86% Alignment" },
                { location: "Hyderabad", matchCount: "210+ Jobs", score: "82% Alignment" },
                { location: "Remote Global", matchCount: "480+ Jobs", score: "88% Alignment" },
              ].map((loc) => (
                <div key={loc.location} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 block">{loc.location}</span>
                    <span className="text-[11px] text-slate-500">{loc.matchCount}</span>
                  </div>
                  <span className="text-xs font-semibold text-blue-700 font-mono">{loc.score}</span>
                </div>
              ))}
            </div>

            <Link
              href="/jobs"
              className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold text-center block no-underline transition-colors mt-2"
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
