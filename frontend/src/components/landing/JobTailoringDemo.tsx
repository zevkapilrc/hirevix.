"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Target, ArrowRight, CheckCircle2, AlertCircle, FileText, RefreshCw } from "lucide-react";

export default function JobTailoringDemo() {
  const [tailored, setTailored] = useState(false);

  return (
    <section className="py-28 sm:py-36 bg-[#090909] text-[#F7F4F4] font-sans border-t border-white/[0.08] relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300">
            <Target size={13} className="text-rose-400" />
            <span>Job Description Tailoring</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            One resume is not right for every role.
          </h2>

          <p className="text-sm sm:text-base text-[#B9B2B4] font-normal leading-relaxed">
            Compare target job postings against your resume to identify missing keywords, preferred qualifications, and tailoring recommendations.
          </p>
        </div>

        {/* Tailoring Demo Workbench Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#101010] border border-white/[0.12] shadow-2xl space-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <div className="text-xs font-mono text-rose-400 font-bold uppercase">Target Job Description Matching</div>
              <div className="text-sm font-bold text-white font-sans">Role: Data Analyst · FinTech Domain</div>
            </div>

            {/* Tailoring Toggle */}
            <div className="flex items-center gap-2 bg-white/[0.04] p-1 rounded-xl border border-white/[0.08]">
              <button
                onClick={() => setTailored(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  !tailored ? "bg-[#5F4A8B] text-white" : "text-[#7E778B] hover:text-white"
                }`}
              >
                Before Tailoring
              </button>
              <button
                onClick={() => setTailored(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  tailored ? "bg-emerald-600 text-white" : "text-[#7E778B] hover:text-white"
                }`}
              >
                After Tailoring
              </button>
            </div>
          </div>

          {/* 2 Column Comparison Workbench */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center font-mono text-xs">
            
            {/* Left Column: Job Description Requirements (6 Cols) */}
            <div className="lg:col-span-6 bg-[#161313] border border-white/[0.08] rounded-2xl p-6 space-y-4">
              <div className="text-xs font-bold text-white font-sans border-b border-white/[0.08] pb-2">Target Job Description Requirements</div>
              
              <div className="space-y-2 font-sans text-xs text-[#575163]">
                <div className="flex items-center justify-between p-2 rounded bg-white/[0.03]">
                  <span>Required: PostgreSQL & SQL Optimization</span>
                  <span className="text-emerald-400 font-mono font-bold">Matched</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-white/[0.03]">
                  <span>Required: Python Data Analysis (Pandas)</span>
                  <span className="text-emerald-400 font-mono font-bold">Matched</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-white/[0.03]">
                  <span>Required: Cloud Deployment (AWS / GCP)</span>
                  <span className={tailored ? "text-emerald-400 font-mono font-bold" : "text-rose-400 font-mono font-bold"}>
                    {tailored ? "Matched" : "Missing"}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Tailoring Output Panel (6 Cols) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#7E778B] uppercase">Match Result</span>
                  <span className={`px-2.5 py-1 rounded font-bold font-mono text-xs ${tailored ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" : "bg-amber-500/10 text-amber-400 border border-amber-500/30"}`}>
                    {tailored ? "Strong Match (92%)" : "Moderate Match (68%)"}
                  </span>
                </div>

                <p className="text-xs font-sans text-[#575163] leading-relaxed">
                  {tailored
                    ? "Resume updated with AWS cloud deployment evidence, optimized SQL keyword frequency, and quantified sales pipeline latency metrics."
                    : "Resume matches core Python and SQL requirements, but lacks explicit cloud deployment keywords required for senior screening."}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <Link
                  href="/resume-ai"
                  className="py-3 px-6 rounded-full text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#961D3B] no-underline inline-flex items-center gap-2"
                >
                  <span>Tailor my resume</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
