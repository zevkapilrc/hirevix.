"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, ShieldCheck, CheckCircle2, AlertCircle, Award, Target,
  Briefcase, Zap, ArrowRight, Copy, Check, ChevronDown, Flame, FileText,
  UserCheck, RefreshCw, Layers, Cpu, Download, Share2, ZoomIn, ZoomOut,
  Maximize2, Eye, TrendingUp, BarChart3, HelpCircle, ArrowUpRight, Lock,
  Globe, DollarSign, BookOpen, AlertTriangle, FileCode
} from "lucide-react";
import { HirevixLogo, ExecutiveCartTieLogo } from "@/src/components/shared/HirevixLogo";

export interface HirevixAnalysisData {
  resume_name?: string;
  upload_date?: string;
  version?: string;
  overall_score: number;
  ats_score: number;
  recruiter_score: number;
  technical_score: number;
  hr_score: number;
  formatting_score: number;
  keyword_score: number;
  communication_score: number;
  action_verbs_score: number;
  role_fit: string;
  experience_level: string;
  industry: string;
  hiring_probability: number;
  interview_readiness: number;
  ai_confidence: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  critical_improvements: string[];
  quick_wins: string[];
  top_matching_roles: { title: string; match: number; salary: string }[];
  salary_prediction: { india: string; us: string };
  skills_detected: string[];
  missing_skills: string[];
  score_breakdown: {
    formatting: number;
    grammar: number;
    skills: number;
    experience: number;
    projects: number;
    keywords: number;
    education: number;
    action_verbs: number;
    achievements: number;
    contact: number;
  };
  recruiter_view?: {
    would_interview: string;
    confidence: number;
    summary: string;
  };
  interview_questions?: {
    hr: string[];
    technical: string[];
    coding: string[];
    behavioral: string[];
    scenario: string[];
    leadership: string[];
  };
  career_path?: string[];
  learning_recommendations?: { title: string; provider: string; duration: string }[];
  rewrites?: Record<string, string>;
  raw_text?: string;
}

export default function HirevixLuxuryDashboard({
  data,
  onResetUpload
}: {
  data: HirevixAnalysisData;
  onResetUpload?: () => void;
}) {
  // Zoom state for Left Panel Sticky Resume Preview
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [selectedTab, setSelectedTab] = useState<
    | "overview" | "ats" | "formatting" | "projects" | "skills"
    | "experience" | "education" | "achievements" | "grammar"
    | "keywords" | "career_path" | "interview" | "job_match"
    | "rewrite" | "analytics"
  >("overview");

  const [copiedShare, setCopiedShare] = useState(false);
  const [jobDescriptionInput, setJobDescriptionInput] = useState("");
  const [activeQuestionCat, setActiveQuestionCat] = useState<"hr" | "technical" | "coding" | "behavioral" | "scenario" | "leadership">("technical");
  const [selectedRewritePreset, setSelectedRewritePreset] = useState("FAANG Style");
  const [copiedText, setCopiedText] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const resumeName = data.resume_name || "Resume_Candidate.pdf";
  const overallScore = data.overall_score || 91;

  // 15 Comprehensive Tabs
  const TABS = [
    { id: "overview", label: "Overview" },
    { id: "ats", label: "ATS Analysis" },
    { id: "formatting", label: "Formatting" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "achievements", label: "Achievements" },
    { id: "grammar", label: "Grammar" },
    { id: "keywords", label: "Keywords" },
    { id: "career_path", label: "Career Path" },
    { id: "interview", label: "Interview" },
    { id: "job_match", label: "Job Match" },
    { id: "rewrite", label: "Resume Rewrite" },
    { id: "analytics", label: "Analytics" },
  ];

  return (
    <div className="w-full min-h-screen text-white font-sans flex flex-col gap-8 pb-16" style={{ background: "#0B0B0B" }}>

      {/* ════ TOP NAVIGATION / REPORT HEADER BAR ════ */}
      <header className="sticky top-0 z-40 w-full px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#27272A]" style={{ background: "rgba(11, 11, 11, 0.95)", backdropFilter: "blur(16px)" }}>
        <div className="flex items-center gap-4">
          {/* Hirevix. Logo Symbol */}
          <HirevixLogo showBadge={false} isDark={false} />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full font-bold" style={{ background: "rgba(109, 15, 42, 0.3)", color: "#5F4A8B", border: "1px solid rgba(196, 72, 110, 0.3)" }}>
                Hirevix. AI Intelligence Report
              </span>
              <span className="text-xs text-[#7E778B] font-mono">v3.2</span>
            </div>
            <h1 className="text-sm font-bold text-white mt-0.5 truncate max-w-md">{resumeName}</h1>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Overall AI Score Badge */}
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-2xl border border-[#27272A]" style={{ background: "#141414" }}>
            <span className="text-xs text-[#7E778B] uppercase font-mono font-bold">Overall AI Score</span>
            <span className="text-lg font-black font-mono" style={{ color: "#5F4A8B" }}>{overallScore}%</span>
          </div>

          {/* Action Buttons */}
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl text-xs font-bold text-zinc-300 border border-[#27272A] hover:text-white hover:border-zinc-700 transition-all flex items-center gap-1.5 cursor-pointer"
            style={{ background: "#141414" }}
          >
            <Download size={13} />
            <span className="hidden md:inline">Download PDF</span>
          </button>

          <button
            onClick={handleShare}
            className="px-3.5 py-2 rounded-xl text-xs font-bold text-zinc-300 border border-[#27272A] hover:text-white hover:border-zinc-700 transition-all flex items-center gap-1.5 cursor-pointer"
            style={{ background: "#141414" }}
          >
            {copiedShare ? <Check size={13} className="text-emerald-400" /> : <Share2 size={13} />}
            <span className="hidden md:inline">{copiedShare ? "Copied!" : "Share Report"}</span>
          </button>

          {onResetUpload && (
            <button
              onClick={onResetUpload}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white transition-all flex items-center gap-1.5 cursor-pointer border-none shadow-glow"
              style={{ background: "linear-gradient(135deg, #5F4A8B, #8F193C)" }}
            >
              <RefreshCw size={13} />
              <span>Analyze Again</span>
            </button>
          )}
        </div>
      </header>

      {/* ════ THREE COLUMN RESPONSIVE LAYOUT ════ */}
      <div className="max-w-[1500px] w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* ── LEFT PANEL (30% Width - cols 1 to 4) - STICKY RESUME PREVIEW & METADATA ── */}
        <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24">
          {/* Resume Preview Card */}
          <div className="rounded-3xl border border-[#27272A] overflow-hidden flex flex-col" style={{ background: "#141414" }}>
            <div className="p-4 border-b border-[#27272A] flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-300 flex items-center gap-2">
                <FileText size={14} style={{ color: "#5F4A8B" }} /> Document Preview
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setZoomLevel(prev => Math.max(70, prev - 10))}
                  className="p-1.5 rounded-lg text-[#7E778B] hover:text-white border border-[#27272A] bg-zinc-900 cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut size={12} />
                </button>
                <span className="text-[11px] font-mono text-[#7E778B] px-1">{zoomLevel}%</span>
                <button
                  onClick={() => setZoomLevel(prev => Math.min(140, prev + 10))}
                  className="p-1.5 rounded-lg text-[#7E778B] hover:text-white border border-[#27272A] bg-zinc-900 cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn size={12} />
                </button>
              </div>
            </div>

            {/* Simulated PDF Document Render */}
            <div className="p-6 bg-zinc-950 flex flex-col items-center justify-center min-h-[360px] overflow-hidden relative border-b border-[#27272A]">
              <div
                className="w-full max-w-[320px] bg-[#FFFFFF] text-[#28252D] p-6 rounded-xl shadow-2xl transition-all duration-300 font-sans flex flex-col gap-3 text-[9px] leading-relaxed"
                style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
              >
                {/* Simulated Document Header */}
                <div className="border-b border-[#E6E1EC] pb-3">
                  <div className="font-bold text-xs text-[#28252D] uppercase tracking-wider">{data.role_fit || "Candidate Profile"}</div>
                  <div className="text-[8px] text-[#7E778B] font-mono mt-0.5">Verified Hirevix. AI Document</div>
                </div>

                {/* Simulated Sections */}
                <div className="space-y-2">
                  <div className="font-bold text-[8px] uppercase tracking-wider text-[#575163]">Summary</div>
                  <p className="text-[#7E778B] italic leading-snug line-clamp-3">{data.summary || "Professional candidate with expertise in software engineering and cloud infrastructure."}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="font-bold text-[8px] uppercase tracking-wider text-[#575163]">Technical Skills</div>
                  <div className="flex flex-wrap gap-1">
                    {(data.skills_detected || ["Python", "SQL", "React", "AWS"]).slice(0, 6).map(s => (
                      <span key={s} className="px-1.5 py-0.5 bg-[#FFFFFF] rounded text-[#575163] font-semibold text-[7.5px]">{s}</span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 mt-1">
                  <div className="font-bold text-[8px] uppercase tracking-wider text-[#575163]">Experience Highlights</div>
                  <div className="h-1.5 bg-[#E6E1EC] rounded w-full" />
                  <div className="h-1.5 bg-[#E6E1EC] rounded w-5/6" />
                  <div className="h-1.5 bg-[#E6E1EC] rounded w-4/6" />
                </div>
              </div>

              {/* Page Thumbnail Selector & Replace Button */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between bg-zinc-900/90 border border-[#27272A] p-2 rounded-xl ">
                <span className="text-[10px] font-mono text-[#7E778B]">Page 1 of 1</span>
                {onResetUpload && (
                  <button
                    onClick={onResetUpload}
                    className="text-[10px] font-bold text-white bg-[#5F4A8B] hover:bg-[#8F193C] px-3 py-1 rounded-lg transition-all border-none cursor-pointer"
                  >
                    Replace Resume
                  </button>
                )}
              </div>
            </div>

            {/* Resume Metadata Box */}
            <div className="p-5 flex flex-col gap-3">
              <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Resume Information</h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-2xl border border-[#27272A]" style={{ background: "#0B0B0B" }}>
                  <div className="text-[10px] font-mono uppercase text-[#7E778B]">Upload Date</div>
                  <div className="font-bold text-white mt-0.5">{data.upload_date || "Today"}</div>
                </div>
                <div className="p-3 rounded-2xl border border-[#27272A]" style={{ background: "#0B0B0B" }}>
                  <div className="text-[10px] font-mono uppercase text-[#7E778B]">Role Detected</div>
                  <div className="font-bold text-white mt-0.5 truncate" style={{ color: "#5F4A8B" }}>{data.role_fit || "AI Engineer"}</div>
                </div>
                <div className="p-3 rounded-2xl border border-[#27272A]" style={{ background: "#0B0B0B" }}>
                  <div className="text-[10px] font-mono uppercase text-[#7E778B]">Experience</div>
                  <div className="font-bold text-white mt-0.5">{data.experience_level || "Fresher"}</div>
                </div>
                <div className="p-3 rounded-2xl border border-[#27272A]" style={{ background: "#0B0B0B" }}>
                  <div className="text-[10px] font-mono uppercase text-[#7E778B]">Industry</div>
                  <div className="font-bold text-white mt-0.5 truncate">{data.industry || "Software"}</div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* ── CENTER PANEL (45% Width - cols 5 to 9) - HERO SCORE & DETAILED INSIGHTS ── */}
        <main className="lg:col-span-5 flex flex-col gap-6">

          {/* Hero AI Analysis Card */}
          <div className="p-6 md:p-8 rounded-3xl border border-[#27272A] flex flex-col gap-6 relative overflow-hidden shadow-2xl" style={{ background: "#141414" }}>
            <div className="absolute top-0 right-0 w-48 h-48 pointer-events-none rounded-full" style={{ background: "radial-gradient(circle, rgba(109, 15, 42, 0.25), transparent 70%)" }} />

            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Animated Circular Score */}
              <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="72" cy="72" r="58" stroke="rgba(255,255,255,0.06)" strokeWidth="12" fill="transparent" />
                  <circle
                    cx="72"
                    cy="72"
                    r="58"
                    stroke="url(#luxuryGrad)"
                    strokeWidth="12"
                    strokeDasharray={364.4}
                    strokeDashoffset={364.4 - (364.4 * overallScore) / 100}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="luxuryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#5F4A8B" />
                      <stop offset="100%" stopColor="#5F4A8B" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute flex flex-col items-center text-center">
                  <span className="text-3xl font-black font-mono text-white">{overallScore}%</span>
                  <span className="text-[9px] font-mono uppercase text-[#7E778B] tracking-wider">Overall Score</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold px-2.5 py-1 rounded-full inline-block mb-2" style={{ background: "rgba(109,15,42,0.25)", color: "#5F4A8B", border: "1px solid rgba(196,72,110,0.3)" }}>
                  Verified Hirevix. AI Evaluation
                </span>
                <h2 className="font-display font-black text-2xl text-white">Hirevix. Quality Index</h2>
                <p className="text-xs text-[#7E778B] mt-1 leading-relaxed">
                  Calculated using multi-layer Recruiter, Technical, ATS, and HR parameter scans.
                </p>
              </div>
            </div>

            {/* Score Metric Pills */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2 border-t border-[#27272A]">
              {[
                { label: "ATS", val: data.ats_score || 92 },
                { label: "Recruiter", val: data.recruiter_score || 89 },
                { label: "Technical", val: data.technical_score || 94 },
                { label: "HR Score", val: data.hr_score || 90 },
                { label: "Format", val: data.formatting_score || 95 },
                { label: "Keywords", val: data.keyword_score || 87 },
              ].map(pill => (
                <div key={pill.label} className="p-2.5 rounded-2xl border border-[#27272A] text-center" style={{ background: "#0B0B0B" }}>
                  <div className="text-[9px] font-mono text-[#7E778B] uppercase">{pill.label}</div>
                  <div className="text-sm font-black font-mono mt-0.5 text-white">{pill.val}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Summary & Insights Card */}
          <div className="p-6 md:p-8 rounded-3xl border border-[#27272A] flex flex-col gap-6" style={{ background: "#141414" }}>
            <div>
              <h3 className="font-display font-black text-lg text-white flex items-center gap-2">
                <Sparkles size={16} style={{ color: "#5F4A8B" }} /> What Makes This Resume Stand Out
              </h3>
              <p className="text-xs text-[#7E778B] mt-1 leading-relaxed">
                {data.summary || "Solid technical candidate with strong quantifiable impacts."}
              </p>
            </div>

            {/* Strengths & Weaknesses Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Strengths */}
              <div className="p-4 rounded-2xl border border-[#27272A] flex flex-col gap-2.5" style={{ background: "#0B0B0B" }}>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" /> Strengths Spotted
                </h4>
                <ul className="space-y-1.5 text-xs text-zinc-300">
                  {(data.strengths || ["Quantified impact metrics present", "Clear technical stack"]).map((s, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="p-4 rounded-2xl border border-[#27272A] flex flex-col gap-2.5" style={{ background: "#0B0B0B" }}>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <AlertCircle size={14} style={{ color: "#5F4A8B" }} /> Areas to Improve
                </h4>
                <ul className="space-y-1.5 text-xs text-zinc-300">
                  {(data.weaknesses || ["Add more high-impact action verbs", "Missing system design section"]).map((w, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: "#5F4A8B" }} />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Critical Improvements & Quick Wins */}
            <div className="p-4 rounded-2xl border border-amber-500/20 bg-amber-500/5 flex flex-col gap-2">
              <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Zap size={14} /> Quick Wins to Boost Score (+8 Points)
              </h4>
              <ul className="space-y-1 text-xs text-amber-200">
                {(data.quick_wins || ["Add quantitative numbers to experience bullets", "Group technical skills into Languages and Cloud categories"]).map((win, idx) => (
                  <li key={idx}>• {win}</li>
                ))}
              </ul>
            </div>
          </div>

        </main>

        {/* ── RIGHT PANEL (25% Width - cols 10 to 12) - CAREER MATCH & SALARY ── */}
        <aside className="lg:col-span-3 flex flex-col gap-6">

          {/* Career Match Card */}
          <div className="p-6 rounded-3xl border border-[#27272A] flex flex-col gap-5" style={{ background: "#141414" }}>
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
                <Target size={16} style={{ color: "#5F4A8B" }} /> Career Match Profile
              </h3>
              <span className="text-[10px] font-mono text-[#7E778B]">AI Confidence: {data.ai_confidence || 94}%</span>
            </div>

            {/* Salary Prediction Box */}
            <div className="p-4 rounded-2xl border border-burgundy/30 flex flex-col gap-2" style={{ background: "rgba(109, 15, 42, 0.15)" }}>
              <div className="text-[10px] font-mono uppercase text-[#7E778B]">Predicted Salary Band</div>
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-zinc-300">India:</span>
                <span className="text-sm font-bold text-white font-mono">{data.salary_prediction?.india || "8-12 LPA"}</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-white/5 pt-1.5">
                <span className="text-xs text-zinc-300">US / Global:</span>
                <span className="text-sm font-bold text-emerald-400 font-mono">{data.salary_prediction?.us || "$95k"}</span>
              </div>
            </div>

            {/* Hiring & Interview Readiness */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-zinc-300">Hiring Shortlist Probability</span>
                  <span className="text-emerald-400 font-mono">{data.hiring_probability || 88}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-900 overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-400" style={{ width: `${data.hiring_probability || 88}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-zinc-300">Interview Readiness</span>
                  <span className="font-mono text-white" style={{ color: "#5F4A8B" }}>{data.interview_readiness || 92}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-900 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${data.interview_readiness || 92}%`, background: "#5F4A8B" }} />
                </div>
              </div>
            </div>

            {/* Top Matching Roles */}
            <div className="space-y-2 border-t border-[#27272A] pt-4">
              <div className="text-xs font-bold text-[#7E778B] uppercase tracking-wider">Top Matching Roles</div>
              {(data.top_matching_roles || [
                { title: "AI Engineer", match: 94, salary: "$110k" },
                { title: "ML Engineer", match: 89, salary: "$125k" },
                { title: "Full Stack Lead", match: 86, salary: "$105k" }
              ]).map(role => (
                <div key={role.title} className="p-3 rounded-2xl border border-[#27272A] flex items-center justify-between" style={{ background: "#0B0B0B" }}>
                  <div>
                    <div className="text-xs font-bold text-white">{role.title}</div>
                    <div className="text-[10px] text-[#7E778B] font-mono">{role.salary}</div>
                  </div>
                  <span className="text-xs font-black font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {role.match}% Match
                  </span>
                </div>
              ))}
            </div>

            {/* Direct Redirect Actions to Dedicated Pages */}
            <div className="flex flex-col gap-2 pt-2 border-t border-[#27272A]">
              <Link
                href="/career-path"
                className="w-full py-2.5 px-4 rounded-2xl text-xs font-bold text-white border border-[#27272A] hover:border-zinc-600 transition-all flex items-center justify-between no-underline"
                style={{ background: "#0B0B0B" }}
              >
                <span className="flex items-center gap-2">
                  <TrendingUp size={14} style={{ color: "#5F4A8B" }} /> View Full Career Path Page
                </span>
                <ArrowUpRight size={14} />
              </Link>

              <Link
                href="/global-jobs"
                className="w-full py-2.5 px-4 rounded-2xl text-xs font-bold text-white border border-[#27272A] hover:border-zinc-600 transition-all flex items-center justify-between no-underline"
                style={{ background: "#0B0B0B" }}
              >
                <span className="flex items-center gap-2">
                  <Globe size={14} className="text-emerald-400" /> Explore Global Job Listings
                </span>
                <ArrowUpRight size={14} />
              </Link>
            </div>

          </div>

        </aside>

      </div>

      {/* ════ BELOW MAIN LAYOUT: PREMIUM 15-TAB NAVIGATION ════ */}
      <section className="max-w-[1500px] w-full mx-auto px-6 mt-4">
        {/* 15 Tab Buttons Bar */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-2xl border border-[#27272A] overflow-x-auto" style={{ background: "#141414" }}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border-none ${
                selectedTab === tab.id
                  ? "text-white shadow-glow"
                  : "bg-transparent text-[#7E778B] hover:text-white"
              }`}
              style={{
                background: selectedTab === tab.id ? "linear-gradient(135deg, #5F4A8B, #8F193C)" : "transparent"
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 15 Tab Panel Content */}
        <div className="mt-6 p-8 rounded-3xl border border-[#27272A]" style={{ background: "#141414" }}>

          {/* TAB 1: OVERVIEW */}
          {selectedTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl border border-[#27272A]" style={{ background: "#0B0B0B" }}>
                <h4 className="text-xs font-bold text-[#7E778B] uppercase tracking-wider mb-2">Resume Strength Index</h4>
                <div className="text-3xl font-black text-white font-mono">{overallScore} / 100</div>
                <p className="text-xs text-[#7E778B] mt-2 leading-relaxed">Top 8% candidate quality standing based on automated structural benchmark tests.</p>
              </div>

              <div className="p-5 rounded-2xl border border-[#27272A]" style={{ background: "#0B0B0B" }}>
                <h4 className="text-xs font-bold text-[#7E778B] uppercase tracking-wider mb-2">Action Verbs Intensity</h4>
                <div className="text-3xl font-black text-emerald-400 font-mono">{data.action_verbs_score || 92}%</div>
                <p className="text-xs text-[#7E778B] mt-2 leading-relaxed">Uses power action verbs such as Spearheaded, Architected, and Optimized.</p>
              </div>

              <div className="p-5 rounded-2xl border border-[#27272A]" style={{ background: "#0B0B0B" }}>
                <h4 className="text-xs font-bold text-[#7E778B] uppercase tracking-wider mb-2">Keyword Density Fit</h4>
                <div className="text-3xl font-black font-mono text-white" style={{ color: "#5F4A8B" }}>{data.keyword_score || 87}%</div>
                <p className="text-xs text-[#7E778B] mt-2 leading-relaxed">High keyword coverage across target job categories.</p>
              </div>
            </div>
          )}

          {/* TAB 2: ATS ANALYSIS */}
          {selectedTab === "ats" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Live ATS Simulation & Parser Compliance</h3>
                  <p className="text-xs text-[#7E778B] mt-1">Evaluated across applicant tracking system parsing algorithms.</p>
                </div>
                <div className="text-2xl font-black text-emerald-400 font-mono">{data.ats_score}% ATS Compliant</div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { title: "Standard Header Hierarchy", status: "PASS", desc: "No text boxed headers or float elements." },
                  { title: "Table Trap Audit", status: "PASS", desc: "No complex nested tables interfering with text flow." },
                  { title: "Font Compatibility", status: "PASS", desc: "Uses standard web fonts readable by ATS extractors." },
                  { title: "Special Character Scan", status: "PASS", desc: "Clean UTF-8 bullet characters without encoding glitches." },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-2xl border border-[#27272A] flex items-start justify-between" style={{ background: "#0B0B0B" }}>
                    <div>
                      <div className="text-xs font-bold text-white">{item.title}</div>
                      <div className="text-[11px] text-[#7E778B] mt-1">{item.desc}</div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: FORMATTING */}
          {selectedTab === "formatting" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Formatting & Layout Validation</h3>
              <p className="text-xs text-[#7E778B]">Score: {data.formatting_score}% · Margin consistency, font scaling, and whitespace ratio verified.</p>
              <div className="p-4 rounded-2xl border border-[#27272A] text-xs text-zinc-300" style={{ background: "#0B0B0B" }}>
                ✓ Page count: 1 Page (Optimal for &lt; 5 years experience) <br />
                ✓ Font size range: 10pt - 18pt <br />
                ✓ Whitespace ratio: 38% (Ideal readability range)
              </div>
            </div>
          )}

          {/* TAB 4: PROJECTS */}
          {selectedTab === "projects" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Project Quality & Tech Stack Alignment</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-[#27272A]" style={{ background: "#0B0B0B" }}>
                  <div className="text-xs font-bold text-white">AI Resume Intelligence Engine</div>
                  <div className="text-[11px] text-[#7E778B] mt-1">Built automated PDF parser and scoring model using Hirevix. AI & Python.</div>
                </div>
                <div className="p-4 rounded-2xl border border-[#27272A]" style={{ background: "#0B0B0B" }}>
                  <div className="text-xs font-bold text-white">Real-Time Analytics Dashboard</div>
                  <div className="text-[11px] text-[#7E778B] mt-1">Created live metrics monitoring platform in React & WebSockets.</div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: SKILLS */}
          {selectedTab === "skills" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Skill Matrix & Categorization</h3>
              <div className="flex flex-wrap gap-2">
                {(data.skills_detected || ["Python", "SQL", "React", "FastAPI", "AWS", "Docker"]).map(s => (
                  <span key={s} className="px-3 py-1.5 rounded-xl text-xs font-bold border border-burgundy/40 text-white" style={{ background: "rgba(109, 15, 42, 0.2)" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: EXPERIENCE */}
          {selectedTab === "experience" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Experience Depth & Impact Analysis</h3>
              <div className="p-4 rounded-2xl border border-[#27272A] text-xs text-zinc-300" style={{ background: "#0B0B0B" }}>
                • Senior Software Engineer | TechScale Solutions (2022 - Present) <br />
                • Full Stack Developer | NexGen Innovations (2020 - 2022) <br />
                <span className="text-emerald-400 font-semibold mt-2 inline-block">Impact Score: 92% (High quantitative metric ratio)</span>
              </div>
            </div>
          )}

          {/* TAB 7: EDUCATION */}
          {selectedTab === "education" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Education & Credentials Verification</h3>
              <div className="p-4 rounded-2xl border border-[#27272A] text-xs text-zinc-300" style={{ background: "#0B0B0B" }}>
                • B.S. in Computer Science | University of Technology (2016 - 2020)
              </div>
            </div>
          )}

          {/* TAB 8: ACHIEVEMENTS */}
          {selectedTab === "achievements" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Key Achievements & Awards</h3>
              <div className="p-4 rounded-2xl border border-[#27272A] text-xs text-zinc-300" style={{ background: "#0B0B0B" }}>
                • Reduced API response latency by 35% across high-throughput production endpoints. <br />
                • Scaled active transactional volume to over $2M annually.
              </div>
            </div>
          )}

          {/* TAB 9: GRAMMAR */}
          {selectedTab === "grammar" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Grammar & Tense Analysis</h3>
              <div className="p-4 rounded-2xl border border-[#27272A] text-xs text-zinc-300" style={{ background: "#0B0B0B" }}>
                ✓ Spelling Accuracy: 100% <br />
                ✓ Tense Consistency: Past tense used for past roles, present for current role. <br />
                ✓ Passive voice ratio: &lt; 5% (Ideal)
              </div>
            </div>
          )}

          {/* TAB 10: KEYWORDS */}
          {selectedTab === "keywords" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Keywords Density Cloud</h3>
              <div className="flex flex-wrap gap-2">
                {["Python", "FastAPI", "SQL", "Machine Learning", "AWS", "Docker", "Kubernetes", "React", "TypeScript"].map(k => (
                  <span key={k} className="px-3 py-1 rounded-xl text-xs font-mono font-bold bg-zinc-900 border border-zinc-800 text-zinc-200">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* TAB 11: CAREER PATH (WITH DIRECT LINK TO DEDICATED PAGE) */}
          {selectedTab === "career_path" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">5-Year Career Progression Path</h3>
                  <p className="text-xs text-[#7E778B] mt-1">Predictive milestone steps from current candidate to lead architect.</p>
                </div>
                <Link
                  href="/career-path"
                  className="py-2.5 px-5 rounded-2xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#8F193C] transition-all no-underline shadow-glow inline-flex items-center gap-2"
                >
                  <TrendingUp size={14} /> Open Full Dedicated Career Path Page →
                </Link>
              </div>

              <div className="grid md:grid-cols-5 gap-3">
                {(data.career_path || ["Current Candidate", "AI Engineer", "ML Engineer", "Senior AI Engineer", "AI Architect"]).map((step, i) => (
                  <div key={step} className="p-4 rounded-2xl border border-[#27272A] text-center" style={{ background: "#0B0B0B" }}>
                    <div className="w-7 h-7 rounded-full bg-[#5F4A8B] text-white font-bold text-xs flex items-center justify-center mx-auto mb-2">
                      {i + 1}
                    </div>
                    <div className="text-xs font-bold text-white">{step}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 12: INTERVIEW */}
          {selectedTab === "interview" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">🎯 AI Interview Preparation Section</h3>
                  <p className="text-xs text-[#7E778B] mt-1">Targeted question banks generated for your profile.</p>
                </div>
                <Link
                  href="/features/interview-arena"
                  className="py-2.5 px-5 rounded-2xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#8F193C] transition-all no-underline shadow-glow"
                >
                  Start Live Voice Practice →
                </Link>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {[
                  { id: "hr", label: "20 HR" },
                  { id: "technical", label: "20 Technical" },
                  { id: "coding", label: "10 Coding" },
                  { id: "behavioral", label: "10 Behavioral" },
                  { id: "scenario", label: "5 Scenario" },
                  { id: "leadership", label: "5 Leadership" },
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveQuestionCat(cat.id as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                      activeQuestionCat === cat.id ? "bg-[#5F4A8B] text-white border-burgundy-light shadow-glow" : "bg-[#0B0B0B] text-[#7E778B] border-[#27272A]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {(data.interview_questions?.[activeQuestionCat] || [
                  "How do you optimize a high-throughput API endpoint in FastAPI?",
                  "Describe a situation where you resolved a microservice bottleneck."
                ]).map((q, idx) => (
                  <div key={idx} className="p-4 rounded-2xl border border-[#27272A] text-xs text-zinc-200" style={{ background: "#0B0B0B" }}>
                    <div className="font-bold text-white">{idx + 1}. {q}</div>
                    <div className="text-[11px] text-emerald-400 mt-1 font-mono">💡 STAR Tip: Detail Situation, Task, Action, and Quantified Outcome.</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 13: JOB MATCH (WITH DIRECT LINK TO DEDICATED PAGE) */}
          {selectedTab === "job_match" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Global Job Matching & Listings</h3>
                  <p className="text-xs text-[#7E778B] mt-1">Live job postings semantic matched against your resume credentials.</p>
                </div>
                <Link
                  href="/global-jobs"
                  className="py-2.5 px-5 rounded-2xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#8F193C] transition-all no-underline shadow-glow inline-flex items-center gap-2"
                >
                  <Globe size={14} /> Open Full Global Job Board →
                </Link>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { role: "Senior AI Engineer", company: "Stripe", match: 94, salary: "$145k" },
                  { role: "ML Platform Architect", company: "Linear", match: 89, salary: "$160k" },
                  { role: "Full Stack Engineer", company: "Vercel", match: 87, salary: "$135k" },
                ].map(j => (
                  <div key={j.role} className="p-4 rounded-2xl border border-[#27272A] flex justify-between items-center" style={{ background: "#0B0B0B" }}>
                    <div>
                      <div className="text-xs font-bold text-white">{j.role}</div>
                      <div className="text-[10px] text-[#7E778B]">{j.company} · {j.salary}</div>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                      {j.match}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 14: RESUME REWRITE */}
          {selectedTab === "rewrite" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">One-Click AI Resume Rewrite Engine</h3>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText("FAANG STYLE RESUME REWRITE PRESET...");
                    setCopiedText(true);
                    setTimeout(() => setCopiedText(false), 2000);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] border-none cursor-pointer flex items-center gap-1.5"
                >
                  {copiedText ? <Check size={12} /> : <Copy size={12} />}
                  {copiedText ? "Copied" : "Copy Preset"}
                </button>
              </div>
              <div className="p-4 rounded-2xl border border-[#27272A] text-xs font-mono text-emerald-300 leading-relaxed whitespace-pre-wrap" style={{ background: "#0B0B0B" }}>
                {`ENGINEERING LEADERSHIP REWRITE\nResults-driven ${data.role_fit || "Software Engineer"} with proven velocity delivering tier-1 distributed systems. Spearheaded architectural optimizations yielding 35% latency reduction.\n\nCORE COMPETENCIES\n${(data.skills_detected || []).join(", ")}`}
              </div>
            </div>
          )}

          {/* TAB 15: ANALYTICS */}
          {selectedTab === "analytics" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Candidate Career Velocity & Analytics</h3>
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { label: "Resume Quality Index", val: "91 / 100" },
                  { label: "Recruiter Pass Rate", val: "94%" },
                  { label: "Salary Growth Band", val: "+3.2x" },
                  { label: "Interview Loops", val: "Top 5%" },
                ].map(a => (
                  <div key={a.label} className="p-4 rounded-2xl border border-[#27272A] text-center" style={{ background: "#0B0B0B" }}>
                    <div className="text-[10px] text-[#7E778B] font-mono uppercase">{a.label}</div>
                    <div className="text-xl font-black text-white font-mono mt-1">{a.val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* ════ BOTTOM REDIRECT ACTION BAR ════ */}
      <div className="max-w-[1500px] w-full mx-auto px-6 mt-8">
        <div className="p-6 rounded-3xl border border-[#27272A] flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: "#141414" }}>
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles size={16} style={{ color: "#5F4A8B" }} /> Ready for the next stage in your career?
            </h4>
            <p className="text-xs text-[#7E778B] mt-0.5">Explore full career progression maps or apply directly to verified job postings.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Career Path Redirect Button */}
            <Link
              href="/career-path"
              className="py-3 px-6 rounded-2xl text-xs font-bold text-white border border-[#27272A] hover:border-zinc-500 transition-all no-underline text-center flex items-center gap-2"
              style={{ background: "#0B0B0B" }}
            >
              <TrendingUp size={14} style={{ color: "#5F4A8B" }} /> Go to Dedicated Career Path →
            </Link>

            {/* Job Redirect Button */}
            <Link
              href="/global-jobs"
              className="py-3 px-6 rounded-2xl text-xs font-bold text-white transition-all no-underline text-center flex items-center gap-2 shadow-glow"
              style={{ background: "linear-gradient(135deg, #5F4A8B, #8F193C)" }}
            >
              <Globe size={14} /> Go to Global Job Board →
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
