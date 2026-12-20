"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Download, Share2, RefreshCw, ZoomIn, ZoomOut, FileText, CheckCircle2,
  AlertTriangle, ArrowUpRight, TrendingUp, DollarSign, Award, Target, Briefcase,
  GraduationCap, Search, Bell, User, Check, ChevronRight, ShieldCheck, Zap,
  BarChart3, Cpu, PieChart, Layers, Clock, Eye, Sparkle
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";

export interface HirevixEnterpriseDashboardProps {
  onResetUpload?: () => void;
  data?: any;
}

export default function HirevixEnterpriseDashboard({ onResetUpload, data }: HirevixEnterpriseDashboardProps) {
  const [activeTab, setActiveTab] = useState<string>("Overview");
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [activePageNum, setActivePageNum] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);

  const fileName = data?.fileName || "Alex_Mercer_Senior_AI_Architect.pdf";
  const overallScore = data?.overallScore || 94;
  const atsScore = data?.atsScore || 96;
  const recruiterScore = data?.recruiterScore || 91;

  const handleCopyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const TABS = [
    "Overview", "ATS", "Formatting", "Grammar", "Projects", "Experience",
    "Skills", "Education", "Achievements", "Keywords", "Career Path",
    "Interview", "Job Match", "Resume Rewrite", "Analytics"
  ];

  return (
    <div className="w-full min-h-screen font-sans text-[#374151] pb-24" style={{ background: "#F7F5F2" }}>

      {/* ════ TOP NAVIGATION ════ */}
      <header className="sticky top-0 z-40 bg-[#FFFFFF]/90  border-b border-[#ECECEC] px-6 py-3.5 shadow-sm">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="no-underline flex items-center gap-2">
            <HirevixLogo />
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F5F5F7] border border-[#E6E1EC] w-80 text-xs">
            <Search size={14} className="text-[#7E778B]" />
            <input
              type="text"
              placeholder="Search resume sections, keywords, rules..."
              className="bg-transparent text-[#28252D] focus:outline-none w-full placeholder-[#9CA3AF]"
            />
            <span className="text-[10px] font-mono text-[#9CA3AF] bg-[#FFFFFF] px-1.5 py-0.5 rounded border border-[#E6E1EC]">⌘K</span>
          </div>

            {/* Notifications & User Profile */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Notifications"
                className="p-2.5 rounded-xl border border-[#ECECEC] bg-[#FFFFFF] text-[#374151] hover:bg-[#F5F5F7] transition-all cursor-pointer relative"
              >
                <Bell size={16} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#5F4A8B]" />
              </button>

            <Link
              href="/profile"
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-[#ECECEC] bg-[#FFFFFF] hover:border-[#5F4A8B] transition-all no-underline text-[#28252D]"
            >
              <div className="w-7 h-7 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center font-bold text-xs">
                AM
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold leading-tight">Alex Mercer</div>
                <div className="text-[10px] text-[#7E778B] font-mono">Hirevix. Pro</div>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* ════ HERO SECTION ════ */}
      <section className="bg-[#FFFFFF] border-b border-[#ECECEC] px-6 py-6 shadow-sm">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#5F4A8B] uppercase tracking-wider mb-1">
              <Sparkles size={14} /> Resume Intelligence Report
            </div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#28252D] tracking-tight">
              {fileName}
            </h1>
            <div className="text-xs text-[#7E778B] mt-1 font-mono">
              Evaluated on {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · 1,840 tokens scanned
            </div>
          </div>

          {/* Score Badges & Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 bg-[#FFF3F7] p-2.5 px-4 rounded-2xl border border-[#D89AAA]/30">
              <div className="text-right">
                <div className="text-[10px] font-mono uppercase text-[#7E778B]">Overall AI Score</div>
                <div className="text-xl font-bold font-mono text-[#28252D]">{overallScore}%</div>
              </div>
              <div className="w-px h-8 bg-[#D89AAA]/40" />
              <div className="text-right">
                <div className="text-[10px] font-mono uppercase text-[#7E778B]">ATS Score</div>
                <div className="text-xl font-bold font-mono text-[#16A34A]">{atsScore}%</div>
              </div>
              <div className="w-px h-8 bg-[#D89AAA]/40" />
              <div className="text-right">
                <div className="text-[10px] font-mono uppercase text-[#7E778B]">Recruiter Score</div>
                <div className="text-xl font-bold font-mono text-[#28252D]">{recruiterScore}%</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="py-2.5 px-4 rounded-xl text-xs font-semibold text-[#28252D] bg-[#FFFFFF] border border-[#5F4A8B] hover:bg-[#FFF3F7] transition-all cursor-pointer flex items-center gap-1.5"
              >
                {copied ? <Check size={14} /> : <Share2 size={14} />}
                {copied ? "Copied Link" : "Share"}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="py-2.5 px-5 rounded-xl text-xs font-semibold text-white bg-[#5F4A8B] hover:bg-[#49376F] transition-all cursor-pointer border-none shadow-md flex items-center gap-1.5"
              >
                <Download size={14} /> Download PDF
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ════ MAIN 3-COLUMN LAYOUT CONTAINER ════ */}
      <main className="max-w-[1440px] mx-auto px-6 pt-8 flex flex-col gap-8">

        {/* ── 3 COLUMNS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* ════ LEFT COLUMN: RESUME PREVIEW (30%) ════ */}
          <div className="lg:col-span-4 flex flex-col gap-5 sticky top-24">
            <div className="bg-[#FFFFFF] p-5 rounded-[22px] border border-[#ECECEC] shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider">Interactive Resume Canvas</span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(75, z - 10))}
                    className="p-1.5 rounded-lg border border-[#E6E1EC] hover:bg-[#F5F5F7] text-[#374151] cursor-pointer"
                  >
                    <ZoomOut size={14} />
                  </button>
                  <span className="text-[11px] font-mono text-[#7E778B] w-10 text-center">{zoomLevel}%</span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(130, z + 10))}
                    className="p-1.5 rounded-lg border border-[#E6E1EC] hover:bg-[#F5F5F7] text-[#374151] cursor-pointer"
                  >
                    <ZoomIn size={14} />
                  </button>
                </div>
              </div>

              {/* Document Canvas Frame */}
              <div className="relative bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl p-4 min-h-[380px] flex flex-col gap-3 overflow-hidden shadow-inner" style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}>
                <div className="text-center pb-2 border-b border-[#E6E1EC]">
                  <div className="font-bold text-sm text-[#28252D]">Alex Mercer</div>
                  <div className="text-[10px] text-[#7E778B]">Senior AI Architect & Systems Engineer</div>
                </div>

                <div className="space-y-2 text-[10px] text-[#374151]">
                  <div className="font-bold text-[#28252D] border-b border-[#FFF3F7] pb-0.5">EXECUTIVE SUMMARY</div>
                  <p className="leading-relaxed">Architected distributed Hirevix. LLM evaluation engines reducing model latency by 42% across 50,000 requests/sec.</p>

                  <div className="font-bold text-[#28252D] border-b border-[#FFF3F7] pb-0.5 mt-2">TECHNICAL EXPERIENCE</div>
                  <div>
                    <div className="font-bold flex justify-between">
                      <span>Lead AI Architect @ Hirevix.</span>
                      <span className="font-mono text-[9px] text-[#7E778B]">2023 - Present</span>
                    </div>
                    <ul className="list-disc pl-3 text-[9.5px] space-y-0.5 mt-1">
                      <li>Designed Python FastAPI microservices consuming PyTorch GPU instances.</li>
                      <li>Increased ATS parsing accuracy to 96% across 10 category benchmarks.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Page Thumbnails & Actions */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex gap-2">
                  {[1, 2].map((p) => (
                    <button
                      key={p}
                      onClick={() => setActivePageNum(p)}
                      className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-all border cursor-pointer ${
                        activePageNum === p
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                          : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC] hover:bg-[#F5F5F7]"
                      }`}
                    >
                      Page {p}
                    </button>
                  ))}
                </div>

                {onResetUpload && (
                  <button
                    onClick={onResetUpload}
                    className="py-1.5 px-3 rounded-lg text-xs font-semibold text-[#28252D] border border-[#5F4A8B] hover:bg-[#FFF3F7] transition-all cursor-pointer flex items-center gap-1"
                  >
                    <RefreshCw size={12} /> Replace
                  </button>
                )}
              </div>

              {/* Details Box */}
              <div className="bg-[#FCFCFD] p-3.5 rounded-xl border border-[#ECECEC] font-mono text-[11px] text-[#7E778B] space-y-1">
                <div className="flex justify-between"><span>Format:</span> <span className="font-bold text-[#28252D]">PDF (PyMuPDF)</span></div>
                <div className="flex justify-between"><span>File Size:</span> <span className="font-bold text-[#28252D]">2.4 MB</span></div>
                <div className="flex justify-between"><span>Role Detected:</span> <span className="font-bold text-[#28252D]">Senior AI Engineer</span></div>
              </div>
            </div>
          </div>

          {/* ════ CENTER COLUMN: OVERALL ANALYSIS & SCORES (45%) ════ */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Hero Analysis Card */}
            <div className="bg-[#FFFFFF] p-6 rounded-[22px] border border-[#ECECEC] shadow-sm flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-[#ECECEC] pb-4">
                <div>
                  <h2 className="font-display font-bold text-lg text-[#28252D]">AI Intelligence Verdict</h2>
                  <p className="text-xs text-[#7E778B]">Deep learning breakdown powered by Hirevix. Neural AI Engine.</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#16A34A]/10 text-[#16A34A] border border-[#16A34A]/20">
                  TOP 5% CANDIDATE
                </span>
              </div>

              {/* Circular Gauge Meter */}
              <div className="flex items-center gap-6 p-4 rounded-2xl bg-[#FCFCFD] border border-[#ECECEC]">
                <div className="w-24 h-24 rounded-full border-4 border-[#5F4A8B] border-t-[#5F4A8B] flex items-center justify-center shrink-0 shadow-inner">
                  <span className="text-2xl font-bold font-mono text-[#28252D]">{overallScore}%</span>
                </div>
                <div className="space-y-1">
                  <div className="font-bold text-sm text-[#28252D]">Strong Market Alignment</div>
                  <p className="text-xs text-[#7E778B] leading-relaxed">
                    Your resume matches <strong className="text-[#28252D]">94% of senior AI engineering job postings</strong> across US & India tech hubs.
                  </p>
                </div>
              </div>

              {/* Executive Summary */}
              <div>
                <h4 className="text-xs font-bold text-[#28252D] uppercase tracking-wider mb-2">Executive Summary</h4>
                <p className="text-xs text-[#374151] leading-relaxed bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E6E1EC]">
                  High impact quantitative metrics presented in STAR format. Excellent density of core frameworks (PyTorch, FastAPI, AWS). Minor keyword gap in Kubernetes orchestration.
                </p>
              </div>

              {/* Strengths & Weaknesses Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#FCFCFD] border border-[#ECECEC]">
                  <h4 className="text-xs font-bold text-[#16A34A] uppercase tracking-wider mb-2 flex items-center gap-1">
                    <CheckCircle2 size={14} /> Key Strengths
                  </h4>
                  <ul className="text-xs text-[#374151] space-y-1.5">
                    <li>• STAR bullet metrics in 85% of items</li>
                    <li>• Clean single-column ATS formatting</li>
                    <li>• Strong lead verbs (Architected, Engineered)</li>
                    <li>• Complete contact information block</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#FCFCFD] border border-[#ECECEC]">
                  <h4 className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider mb-2 flex items-center gap-1">
                    <AlertTriangle size={14} /> Critical Fixes
                  </h4>
                  <ul className="text-xs text-[#374151] space-y-1.5">
                    <li>• Add Kubernetes keyword (high demand)</li>
                    <li>• Expand soft skills leadership section</li>
                    <li>• Quantify team size in experience bullet #2</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Quick Wins Box */}
            <div className="bg-[#FFF3F7] p-5 rounded-[22px] border border-[#D89AAA]/40 flex flex-col gap-3">
              <h4 className="text-xs font-bold text-[#28252D] uppercase tracking-wider flex items-center gap-1.5">
                <Zap size={14} /> 3 Quick Wins to Reach 98% Score
              </h4>
              <div className="space-y-2 text-xs text-[#374151]">
                <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#D89AAA]/30 font-medium">
                  1. Insert &quot;Kubernetes&quot; under Technical Skills tags (+2% ATS fit).
                </div>
                <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#D89AAA]/30 font-medium">
                  2. Add metric to bullet: &quot;Reduced PyTorch model inference latency by 35%&quot;.
                </div>
              </div>
            </div>

          </div>

          {/* ════ RIGHT COLUMN: CAREER MATCH & SALARY (25%) ════ */}
          <div className="lg:col-span-3 flex flex-col gap-5">

            {/* Career Match Card */}
            <div className="bg-[#FFFFFF] p-5 rounded-[22px] border border-[#ECECEC] shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider">Career & Market Match</span>
                <Target size={16} className="text-[#28252D]" />
              </div>

              {/* Salary Projections */}
              <div className="p-4 rounded-xl bg-[#FCFCFD] border border-[#ECECEC] flex flex-col gap-2">
                <div className="text-[10px] font-mono text-[#7E778B] uppercase">Predicted Salary Range</div>
                <div className="font-bold text-lg text-[#28252D] font-mono">₹25 - 35 LPA <span className="text-xs text-[#7E778B] font-normal">(India)</span></div>
                <div className="font-bold text-sm text-[#28252D] font-mono">$140,000 - $175,000 <span className="text-xs text-[#7E778B] font-normal">(US)</span></div>
              </div>

              {/* Metrics Progress Bars */}
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between text-[11px] mb-1 font-semibold">
                    <span>Hiring Shortlist Probability</span>
                    <span className="text-[#16A34A] font-mono">91%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#E5E7EB] overflow-hidden">
                    <div className="h-full rounded-full bg-[#16A34A]" style={{ width: "91%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1 font-semibold">
                    <span>Interview Readiness</span>
                    <span className="text-[#28252D] font-mono">94%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#E5E7EB] overflow-hidden">
                    <div className="h-full rounded-full bg-[#5F4A8B]" style={{ width: "94%" }} />
                  </div>
                </div>
              </div>

              {/* Redirect Action Buttons */}
              <div className="pt-2 flex flex-col gap-2">
                <Link
                  href="/career-path"
                  className="py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#49376F] transition-all no-underline text-center shadow-sm flex items-center justify-center gap-1.5"
                >
                  Explore Career Path →
                </Link>

                <Link
                  href="/global-jobs"
                  className="py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#FFF3F7] hover:bg-[#5F4A8B]/15 border border-[#D89AAA]/30 transition-all no-underline text-center flex items-center justify-center gap-1.5"
                >
                  View Matched Jobs →
                </Link>
              </div>
            </div>

          </div>

        </div>

        {/* ════ TABS NAVIGATION BAR (15 TABS) ════ */}
        <div className="bg-[#FFFFFF] p-2 rounded-[22px] border border-[#ECECEC] shadow-sm flex items-center gap-1.5 overflow-x-auto">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap border-none ${
                  isActive
                    ? "bg-[#5F4A8B] text-white shadow-sm font-bold"
                    : "bg-transparent text-[#7E778B] hover:text-[#28252D] hover:bg-[#F5F5F7]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* ════ ACTIVE TAB CONTENT DISPLAY ════ */}
        <div className="bg-[#FFFFFF] p-8 rounded-[22px] border border-[#ECECEC] shadow-sm">
          <div className="flex items-center justify-between border-b border-[#ECECEC] pb-4 mb-6">
            <h3 className="font-display font-bold text-xl text-[#28252D]">
              {activeTab} Detailed Analysis
            </h3>
            <span className="text-xs font-mono text-[#7E778B]">Category Benchmark: Passed (94/100)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#374151]">
            <div className="p-4 rounded-xl bg-[#FCFCFD] border border-[#ECECEC]">
              <div className="font-bold text-sm text-[#28252D] mb-1">ATS Parser Rule Match</div>
              <p className="text-[#7E778B] leading-relaxed">No tables or complex multi-column wraps detected. Clean text parsing sequence verified across PyMuPDF.</p>
            </div>

            <div className="p-4 rounded-xl bg-[#FCFCFD] border border-[#ECECEC]">
              <div className="font-bold text-sm text-[#28252D] mb-1">Action Verb Density</div>
              <p className="text-[#7E778B] leading-relaxed">92% of experience bullets initiate with high-impact power verbs (Architected, Deployed, Engineered).</p>
            </div>

            <div className="p-4 rounded-xl bg-[#FCFCFD] border border-[#ECECEC]">
              <div className="font-bold text-sm text-[#28252D] mb-1">Quantified Results Ratio</div>
              <p className="text-[#7E778B] leading-relaxed">7 out of 8 experience bullets contain percentage or revenue metrics. Highly compelling for hiring managers.</p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
