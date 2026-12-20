"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Building,
  MapPin,
  DollarSign,
  TrendingUp,
} from "lucide-react";

export default function JobIntelligenceSection() {
  return (
    <section className="py-24 sm:py-32 bg-[#FFFFFF] text-[#28252D] relative overflow-hidden border-b border-[#E6E1EC]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/3 w-[600px] h-[350px] bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider">
            <Globe size={13} className="text-[#28252D]" />
            <span>CORE MODULE 03 • JOB INTELLIGENCE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#28252D] font-display leading-[1.12]">
            Don&apos;t just find jobs.{" "}
            <span className="bg-gradient-to-r from-[#5F4A8B] via-[#000000] to-[#F59E0B] bg-clip-text text-transparent">
              Understand your fit.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#7E778B] font-normal leading-relaxed">
            Applying to 500 random jobs with one generic resume is an exhausting lottery. Hirevix. performs deep semantic fit analysis on live openings to show exactly why you match, what you&apos;re missing, and how to tailor your profile.
          </p>
        </div>

        {/* INTELLIGENT MATCH CARD VISUALIZATION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT: JOB MATCH BREAKDOWN CARD */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xl space-y-6">
              
              {/* Job Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[#E6E1EC] gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-bold text-[#28252D] uppercase tracking-widest">
                    Live Opportunity Match
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#28252D]">
                    Senior AI & Distributed Systems Engineer
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#7E778B] font-mono">
                    <span className="flex items-center gap-1">
                      <Building size={13} className="text-[#7E778B]" />
                      <span>Stripe / Anthropic Tier</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={13} className="text-[#7E778B]" />
                      <span>Remote / Bengaluru / SF</span>
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between">
                  <div className="text-2xl font-black font-mono text-[#287A55]">89%</div>
                  <span className="text-[10px] font-mono text-[#287A55] uppercase tracking-wider font-bold">
                    High Fit Probability
                  </span>
                </div>
              </div>

              {/* 4 Match Signals */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Why You Match */}
                <div className="p-4 rounded-2xl bg-[#ECF5F0] border border-[#CBE3D6] space-y-2">
                  <div className="text-xs font-mono font-bold text-[#287A55] uppercase flex items-center gap-1.5">
                    <CheckCircle2 size={13} />
                    <span>Why You Match</span>
                  </div>
                  <ul className="space-y-1 text-xs text-[#575163] list-none p-0 m-0">
                    <li>✓ 4+ years production Go & Python</li>
                    <li>✓ High-throughput Kafka pipelines</li>
                    <li>✓ Microservices architecture design</li>
                  </ul>
                </div>

                {/* What You're Missing */}
                <div className="p-4 rounded-2xl bg-[#FDF0F0] border border-[#F2D2D2]/50 space-y-2">
                  <div className="text-xs font-mono font-bold text-[#28252D] uppercase flex items-center gap-1.5">
                    <AlertCircle size={13} />
                    <span>What You&apos;re Missing</span>
                  </div>
                  <ul className="space-y-1 text-xs text-[#575163] list-none p-0 m-0">
                    <li>• Ray / Distributed ML infra experience</li>
                    <li>• Vector DB (pgvector / Qdrant) scale</li>
                  </ul>
                </div>

              </div>

              {/* Actionable Tailoring Recommendations */}
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-2">
                <div className="text-xs font-mono font-bold text-[#28252D] uppercase flex items-center gap-1.5">
                  <Sparkles size={13} className="text-[#28252D]" />
                  <span>Actionable Tailoring Step</span>
                </div>
                <p className="text-xs text-[#7E778B] font-normal leading-relaxed">
                  Highlight your telemetry p99 latency optimization in Bullet 2 to address the job description&apos;s emphasis on sub-second data streaming.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono">
                <Link
                  href="/global-jobs"
                  className="no-underline text-[#28252D] hover:text-[#28252D] flex items-center gap-1 font-bold"
                >
                  <span>Explore Live Job Intelligence</span>
                  <ArrowRight size={14} />
                </Link>
                <span className="text-[#7E778B]">Live 1000+ Aggregated Jobs</span>
              </div>

            </div>
          </div>

          {/* RIGHT: COMPARISON SUMMARY */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-[#28252D] tracking-tight">
                Stop applying blind.
              </h3>
              <p className="text-sm text-[#7E778B] leading-relaxed font-normal">
                Instead of submitting identical applications, Hirevix. gives you the exact competitive intelligence recruiters look for before you hit submit.
              </p>
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
                <span>Multi-Source Job Aggregator (Adzuna + Curated)</span>
              </div>
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span>Automated Keyword & Experience Gap Detection</span>
              </div>
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-navy-900" />
                <span>1-Click Mock Interview Generation for Matched Role</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
