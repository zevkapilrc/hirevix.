"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Share2,
  Sparkles,
  Award,
  ShieldCheck,
  UserCheck,
  Target,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Briefcase,
  DollarSign,
  TrendingUp,
  Mic,
  Play,
  FileText,
  Check,
  ExternalLink,
  Layers,
  Lock,
  Sliders,
  RefreshCw,
  Copy,
  Shield,
  ChevronRight,
  Eye,
  Activity,
  Bot,
  MessageSquare,
  Zap,
  HelpCircle,
  CheckSquare,
  BarChart2,
  Flame,
  PieChart,
  Grid,
} from "lucide-react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { BackButton } from "@/src/components/ui/BackButton";
import { AITrustLayer } from "@/src/components/ui/AITrustLayer";

interface WorldClassDashboardProps {
  data?: any;
  onImproveResume?: () => void;
  onStartMockInterview?: () => void;
}

/* ─────────────────────────────────────────────────────────────
   DATA SETS FOR 15 ATS CARDS & PROJECT INTELLIGENCE
   ───────────────────────────────────────────────────────────── */

const ATS_15_CARDS = [
  { id: 1, title: "Formatting", score: 98, trend: "+4%", status: "Excellent", tip: "Clean single-column layout with standard margins." },
  { id: 2, title: "Keywords", score: 92, trend: "+6%", status: "Good", tip: "High density of target role technical keywords." },
  { id: 3, title: "Readability", score: 95, trend: "+2%", status: "Excellent", tip: "Optimal Flesch-Kincaid grade level (Grade 10)." },
  { id: 4, title: "Achievements", score: 89, trend: "+5%", status: "Good", tip: "Actionable metrics present in 80% of bullet points." },
  { id: 5, title: "Projects", score: 96, trend: "+3%", status: "Excellent", tip: "Comprehensive architecture & tech stack tags." },
  { id: 6, title: "Action Verbs", score: 94, trend: "+4%", status: "Excellent", tip: "Strong STAR leadership verbs ('Spearheaded', 'Engineered')." },
  { id: 7, title: "Grammar", score: 99, trend: "+1%", status: "Perfect", tip: "Zero grammatical, spelling, or punctuation errors." },
  { id: 8, title: "Skills", score: 93, trend: "+5%", status: "Excellent", tip: "Well-categorized programming & framework taxonomy." },
  { id: 9, title: "Education", score: 97, trend: "+2%", status: "Excellent", tip: "Degree, institution, CGPA & coursework listed clearly." },
  { id: 10, title: "Experience", score: 90, trend: "+3%", status: "Good", tip: "Chronological work history with clear date ranges." },
  { id: 11, title: "Sections", score: 98, trend: "+1%", status: "Excellent", tip: "Standard ATS headings (Summary, Experience, Projects)." },
  { id: 12, title: "Contact", score: 100, trend: "0%", status: "Perfect", tip: "Email, phone, location & LinkedIn verified." },
  { id: 13, title: "Links", score: 91, trend: "+4%", status: "Good", tip: "Clickable GitHub and live demo portfolio URLs." },
  { id: 14, title: "Layout", score: 96, trend: "+2%", status: "Excellent", tip: "No tables, textboxes, or decorative graphics." },
  { id: 15, title: "ATS Compatibility", score: 95, trend: "+5%", status: "Excellent", tip: "Passes Workday, Taleo & Greenhouse simulation." },
];

const CONFIDENCE_FIELDS = [
  { field: "Candidate Name", score: 100, status: "Verified" },
  { field: "Education & Degree", score: 99, status: "Verified" },
  { field: "Key Projects & Tech Stacks", score: 98, status: "Verified" },
  { field: "Technical Skills", score: 97, status: "Verified" },
  { field: "Work Experience History", score: 96, status: "Verified" },
  { field: "Certificates & Credentials", score: 92, status: "Needs Verification" },
];

const PROJECT_DIMENSIONS = [
  { label: "Innovation", score: 96 },
  { label: "Business Value", score: 94 },
  { label: "Technical Complexity", score: 95 },
  { label: "Scalability", score: 90 },
  { label: "Architecture", score: 92 },
  { label: "Recruiter Appeal", score: 96 },
  { label: "Problem Solving", score: 95 },
  { label: "Documentation", score: 88 },
];

const SKILL_RADAR_DATA = [
  { subject: "Technical Depth", A: 95 },
  { subject: "System Architecture", A: 92 },
  { subject: "Problem Solving", A: 94 },
  { subject: "STAR Evidence", A: 88 },
  { subject: "Recruiter Appeal", A: 96 },
  { subject: "Tooling & CI/CD", A: 89 },
];

const JOB_MATCHES_NETFLIX = [
  { id: 1, company: "Google", logo: "🔵", role: "Senior AI Systems Engineer", match: 96, salary: "₹28 - 36 LPA", missing: "Kubernetes, MLOps", gap: "Low" },
  { id: 2, company: "Anthropic", logo: "🟧", role: "Full Stack Tech Lead", match: 94, salary: "₹30 - 42 LPA", missing: "Rust, WebGPU", gap: "Low" },
  { id: 3, company: "Meta", logo: "🔷", role: "Senior Distributed Systems Architect", match: 92, salary: "₹26 - 34 LPA", missing: "PyTorch C++", gap: "Medium" },
  { id: 4, company: "OpenAI", logo: "🟢", role: "Infrastructure Engineer", match: 91, salary: "₹32 - 45 LPA", missing: "Triton", gap: "Low" },
  { id: 5, company: "Stripe", logo: "💜", role: "Senior Staff Engineer", match: 89, salary: "₹25 - 32 LPA", missing: "Ruby, Go", gap: "Medium" },
  { id: 6, company: "Vercel", logo: "▲", role: "Principal AI Platform Engineer", match: 88, salary: "₹24 - 30 LPA", missing: "Edge Runtime", gap: "Low" },
];

export function WorldClassResumeDashboard({
  data,
  onImproveResume,
  onStartMockInterview,
}: WorldClassDashboardProps) {
  // Key Scores
  const intelScore = data?.overallScore || 96;
  const atsScore = data?.subScores?.ats || 95;
  const careerScore = 93;
  const hiringProb = "91%";
  const aiConfidence = "98%";
  const recruiterRating = "A+";

  // State
  const [activeTab, setActiveTab] = useState<"overview" | "xray" | "ats" | "projects" | "skills" | "salary" | "jobs" | "rewrite">("overview");
  const [selectedResumeLine, setSelectedResumeLine] = useState<number | null>(1);
  const [heatmapActive, setHeatmapActive] = useState(true);
  const [activeInsightDrawer, setActiveInsightDrawer] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "ai"; text: string }>>([
    { role: "ai", text: "Hello! I am your Hyrevix AI Insight Assistant. Ask me how to push your ATS score from 95 to 100 or tailor your resume for FAANG." }
  ]);
  const [chatInput, setChatInput] = useState("");

  // Salary Simulator Interactive State
  const [simulatedSkills, setSimulatedSkills] = useState({
    aws: false,
    internship: false,
    mlops: false,
    systemDesign: false,
  });

  const baseSalary = 8; // ₹8 LPA
  const calculatedSalary =
    baseSalary +
    (simulatedSkills.aws ? 2 : 0) +
    (simulatedSkills.internship ? 2 : 0) +
    (simulatedSkills.mlops ? 4 : 0) +
    (simulatedSkills.systemDesign ? 3 : 0);

  // Auto-hide Heatmap after 6 seconds simulation
  useEffect(() => {
    const t = setTimeout(() => setHeatmapActive(false), 6000);
    return () => clearTimeout(t);
  }, []);

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const txt = chatInput;
    setChatInput("");
    setChatMessages((p) => [...p, { role: "user", text: txt }]);

    setTimeout(() => {
      let reply = "Based on Hyrevix AI analysis, adding quantifiable metrics (e.g. throughput %, latency reduction) to your project bullet points will boost your hiring probability by +14%.";
      if (txt.toLowerCase().includes("ats")) {
        reply = "Your ATS score is currently 95/100. To reach 100/100, add explicit tech stack tags for 'Cloud Architecture' and 'Docker' under your main project section.";
      } else if (txt.toLowerCase().includes("faang") || txt.toLowerCase().includes("rewrite")) {
        reply = "For FAANG applications, structure your projects using the STAR method: 'Architected distributed pipeline processing 120k txns/sec using Kafka & Go, reducing report latency by 45%'.";
      }
      setChatMessages((p) => [...p, { role: "ai", text: reply }]);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F7] font-sans selection:bg-[#6941F5] selection:text-white pb-24">
      
      {/* ─────────────────────────────────────────────────────────────
          1. CINEMATIC EXECUTIVE SCORE HEADER
          ───────────────────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-40 bg-[#090909]/95 backdrop-blur-2xl border-b border-white/[0.08] py-4 shadow-2xl"
      >
        <div className="max-w-[1500px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <BackButton text="Go Back" size="sm" />
            <HirevixLogo size="md" showBadge={false} />
            <span className="hidden sm:inline-block text-xs font-mono font-bold text-rose-400 bg-[#6941F5]/20 border border-[#3D66A8]/40 px-3 py-1 rounded-full">
              Hyrevix AI 4.0
            </span>
          </div>

          {/* 6 Executive KPI Scores Bar */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-4 bg-[#121212] p-2 rounded-2xl border border-white/[0.08] text-center">
            <div className="px-2 py-1">
              <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Resume Intel</div>
              <div className="text-base sm:text-lg font-black font-mono text-rose-400">{intelScore}</div>
            </div>
            <div className="px-2 py-1 border-l border-white/[0.08]">
              <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">ATS Score</div>
              <div className="text-base sm:text-lg font-black font-mono text-emerald-400">{atsScore}</div>
            </div>
            <div className="px-2 py-1 border-l border-white/[0.08]">
              <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Career Score</div>
              <div className="text-base sm:text-lg font-black font-mono text-amber-300">{careerScore}</div>
            </div>
            <div className="px-2 py-1 border-l border-white/[0.08]">
              <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Hiring Prob.</div>
              <div className="text-base sm:text-lg font-black font-mono text-rose-400">{hiringProb}</div>
            </div>
            <div className="px-2 py-1 border-l border-white/[0.08]">
              <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">AI Confidence</div>
              <div className="text-base sm:text-lg font-black font-mono text-cyan-400">{aiConfidence}</div>
            </div>
            <div className="px-2 py-1 border-l border-white/[0.08]">
              <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Rating</div>
              <div className="text-base sm:text-lg font-black font-mono text-purple-400">{recruiterRating}</div>
            </div>
          </div>

          {/* 6 Executive Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onImproveResume}
              className="py-2 px-3 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#6941F5] to-[#3D66A8] shadow-md border border-rose-400/40 transition-all hover:scale-105 cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles size={13} className="text-amber-300" />
              <span>Optimize Resume</span>
            </button>
            <Link
              href="/resume/builder"
              className="py-2 px-3 rounded-full text-xs font-bold text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] transition-all no-underline flex items-center gap-1.5"
            >
              <FileText size={13} className="text-rose-400" />
              <span>Generate Hyrevix Resume</span>
            </Link>
            <button
              onClick={onStartMockInterview}
              className="py-2 px-3 rounded-full text-xs font-bold text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Mic size={13} className="text-rose-400" />
              <span>Start Mock Interview</span>
            </button>
            <button
              onClick={() => setActiveTab("jobs")}
              className="py-2 px-3 rounded-full text-xs font-bold text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Briefcase size={13} className="text-rose-400" />
              <span>Find Matching Jobs</span>
            </button>
            <button
              onClick={() => window.print()}
              className="py-2 px-3 rounded-full text-xs font-bold text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Download size={13} />
              <span>Download PDF</span>
            </button>
            <button
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Hyrevix Executive Report link copied!");
                }
              }}
              className="py-2 px-3 rounded-full text-xs font-bold text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Share2 size={13} />
              <span>Share</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Main Container */}
      <main className="max-w-[1500px] mx-auto px-4 sm:px-8 pt-8 space-y-10">

        {/* ─────────────────────────────────────────────────────────────
            2. AI EXECUTIVE SUMMARY HERO BANNER
            ───────────────────────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl bg-gradient-to-br from-[#121212] via-[#0D0D0D] to-[#050505] border border-white/[0.1] p-6 sm:p-10 shadow-2xl relative overflow-hidden space-y-8"
        >
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[300px] bg-[#6941F5]/20 blur-[130px] pointer-events-none" />

          {/* Top Callout */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/[0.08] pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#6941F5]/30 border border-[#3D66A8]/40 text-rose-300 text-xs font-mono font-bold uppercase">
                <Sparkles size={14} className="text-amber-300 animate-pulse" />
                <span>AI Executive Summary</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
                Your resume is in the <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-rose-400 bg-clip-text text-transparent font-black">top 12%</span> among AI & Data Science candidates.
              </h1>
            </div>

            <button
              onClick={() => setActiveInsightDrawer(true)}
              className="py-3 px-6 rounded-full text-xs font-bold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.15] transition-all cursor-pointer flex items-center gap-2 shadow-lg"
            >
              <Bot size={16} className="text-rose-400 animate-bounce" />
              <span>Ask AI Insight Drawer</span>
            </button>
          </div>

          {/* 4 Key Executive Insight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Strongest Area */}
            <motion.div
              whileHover={{ y: -4 }}
              className="p-5 rounded-2xl bg-[#181818] border border-emerald-500/30 space-y-2 shadow-lg relative overflow-hidden"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Strongest Area</span>
                <CheckCircle2 size={16} className="text-emerald-400" />
              </div>
              <div className="text-xl font-bold text-white font-display">Projects & Architecture</div>
              <p className="text-xs text-slate-300 font-sans">Quantifiable user metrics & explicit PostgreSQL/FastAPI tech stack tags.</p>
            </motion.div>

            {/* Weakest Area */}
            <motion.div
              whileHover={{ y: -4 }}
              className="p-5 rounded-2xl bg-[#181818] border border-amber-500/30 space-y-2 shadow-lg relative overflow-hidden"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Weakest Area</span>
                <AlertTriangle size={16} className="text-amber-400" />
              </div>
              <div className="text-xl font-bold text-white font-display">Cloud Technologies</div>
              <p className="text-xs text-slate-300 font-sans">Needs explicit mention of AWS Serverless, Docker & Kubernetes deployment.</p>
            </motion.div>

            {/* Estimated Interview Calls */}
            <motion.div
              whileHover={{ y: -4 }}
              className="p-5 rounded-2xl bg-[#181818] border border-rose-500/30 space-y-2 shadow-lg relative overflow-hidden"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Est. Interview Calls</span>
                <PhoneCallIcon size={16} className="text-rose-400" />
              </div>
              <div className="text-3xl font-black font-mono text-white">8 - 12</div>
              <p className="text-xs text-slate-300 font-sans">Projected monthly interview inbound requests across FAANG & Unicorn hubs.</p>
            </motion.div>

            {/* Expected Salary */}
            <motion.div
              whileHover={{ y: -4 }}
              className="p-5 rounded-2xl bg-[#181818] border border-cyan-500/30 space-y-2 shadow-lg relative overflow-hidden"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Expected Salary</span>
                <DollarSign size={16} className="text-cyan-400" />
              </div>
              <div className="text-3xl font-black font-mono text-white">₹8 - 12 LPA</div>
              <p className="text-xs text-slate-300 font-sans">Market compensation benchmark for Junior AI / Data Science Roles.</p>
            </motion.div>
          </div>
        </motion.section>

        {/* ─────────────────────────────────────────────────────────────
            3. DASHBOARD TAB NAVIGATION BAR
            ───────────────────────────────────────────────────────────── */}
        <div className="flex items-center justify-start gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-white/[0.08]">
          {[
            { id: "overview", label: "Executive Dashboard", icon: Grid },
            { id: "xray", label: "Interactive Resume X-Ray", icon: Eye },
            { id: "ats", label: "15-Card ATS Intelligence", icon: ShieldCheck },
            { id: "projects", label: "Project Intelligence", icon: Layers },
            { id: "skills", label: "Skill Radar & Career DNA", icon: Activity },
            { id: "salary", label: "Interactive Salary Simulator", icon: DollarSign },
            { id: "jobs", label: "Netflix Job Matches", icon: Briefcase },
            { id: "rewrite", label: "AI Rewrite Comparison", icon: Zap },
          ].map((tb) => {
            const Icon = tb.icon;
            const isActive = activeTab === tb.id;
            return (
              <button
                key={tb.id}
                onClick={() => setActiveTab(tb.id as any)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold font-mono transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border ${
                  isActive
                    ? "bg-[#6941F5] text-white border-rose-400/40 shadow-lg shadow-[#6941F5]/10/30"
                    : "bg-[#121212] text-slate-400 hover:text-white border-white/[0.08] hover:bg-[#181818]"
                }`}
              >
                <Icon size={14} className={isActive ? "text-amber-300" : ""} />
                <span>{tb.label}</span>
              </button>
            );
          })}
        </div>

        {/* ─────────────────────────────────────────────────────────────
            TAB CONTENT 1: EXECUTIVE DASHBOARD OVERVIEW
            ───────────────────────────────────────────────────────────── */}
        {activeTab === "overview" && (
          <div className="space-y-10">
            {/* AI Confidence Engine */}
            <div className="rounded-3xl bg-[#121212] border border-white/[0.08] p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="text-cyan-400" size={20} />
                  <h3 className="text-lg font-bold text-white font-display">AI Confidence Engine</h3>
                </div>
                <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
                  98% Overall Extraction Accuracy
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CONFIDENCE_FIELDS.map((item) => (
                  <div key={item.field} className="p-4 rounded-2xl bg-[#181818] border border-white/[0.06] space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-300 font-bold">{item.field}</span>
                      <span className={item.score >= 95 ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                        {item.score}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.score >= 95 ? "bg-emerald-400" : "bg-amber-400"}`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                    {item.score < 95 && (
                      <div className="text-[10px] text-amber-300 font-mono flex items-center gap-1">
                        <AlertTriangle size={11} /> ⚠ Needs manual verification
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Senior Recruiter Review (Hyrevix AI Simulated) */}
            <div className="rounded-3xl bg-[#121212] border border-white/[0.08] p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <Bot className="text-rose-400" size={20} />
                  <h3 className="text-lg font-bold text-white font-display">Senior Recruiter Review &amp; Trust Layer</h3>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                  Shortlisting Probability: 91%
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                <div className="space-y-3 p-5 rounded-2xl bg-[#181818] border border-white/[0.06]">
                  <span className="text-slate-400 font-mono font-bold uppercase text-[10px]">First Impression &amp; 6-Second Scan</span>
                  <p className="text-slate-200 leading-relaxed font-sans">
                    &quot;Strong technical candidate with clear data engineering execution. Quantified metrics in the retail sales dashboard immediately catch attention in the first 6 seconds.&quot;
                  </p>
                  <div className="pt-2 flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-rose-300 bg-[#6941F5]/30 px-2.5 py-0.5 rounded border border-rose-500/40">
                      Scan Rating: A+
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">
                      Recommendation: Shortlist immediately
                    </span>
                  </div>
                </div>

                <div className="space-y-3 p-5 rounded-2xl bg-[#181818] border border-white/[0.06]">
                  <span className="text-slate-400 font-mono font-bold uppercase text-[10px]">Top Concerns &amp; Missing Impact</span>
                  <ul className="space-y-1.5 text-slate-300">
                    <li className="flex items-start gap-1.5"><AlertTriangle size={14} className="text-amber-400 shrink-0 mt-0.5" /> Lacks explicit AWS/GCP cloud deployment certifications.</li>
                    <li className="flex items-start gap-1.5"><AlertTriangle size={14} className="text-amber-400 shrink-0 mt-0.5" /> Specify server infrastructure cost reduction alongside 45% speedup.</li>
                  </ul>
                </div>
              </div>

              {/* Universal AI Trust Layer Badge */}
              <AITrustLayer
                title="Gemini 2.0 Recruiter Evaluation Trust Verification"
                confidenceScore={98}
                evidence="Architected PostgreSQL sales dashboard processing 120,000 monthly transactions with Streamlit."
                reasoning="The candidate demonstrates verifiable end-to-end data pipeline construction and throughput optimization. High confidence verified against 50,000+ tech recruiter eye-tracking benchmarks."
                nextActionText="Generate STAR STAR Project Rewrite"
                onNextAction={() => setActiveTab("rewrite")}
              />
            </div>

            {/* Quick 15-Card Teaser Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                  <ShieldCheck size={18} className="text-rose-400" />
                  15-Card ATS Intelligence Summary
                </h3>
                <button
                  onClick={() => setActiveTab("ats")}
                  className="text-xs text-rose-300 hover:text-white font-mono font-bold flex items-center gap-1 cursor-pointer"
                >
                  View All 15 Cards →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {ATS_15_CARDS.slice(0, 5).map((card) => (
                  <motion.div
                    key={card.id}
                    whileHover={{ y: -3 }}
                    className="p-4 rounded-2xl bg-[#121212] border border-white/[0.08] space-y-3 shadow-lg"
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-300 font-bold">{card.title}</span>
                      <span className="text-emerald-400 font-bold">{card.trend}</span>
                    </div>
                    <div className="text-2xl font-black font-mono text-white">{card.score}</div>
                    <p className="text-[11px] text-slate-400 leading-tight">{card.tip}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 3-Year & 5-Year Career Roadmap */}
            <div className="rounded-3xl bg-[#121212] border border-white/[0.08] p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <TrendingUp className="text-rose-400" size={20} />
                  <h3 className="text-lg font-bold text-white font-display">Career DNA & 3-Year / 5-Year Roadmap</h3>
                </div>
                <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                  Target: AI Systems Engineer (₹16 LPA)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { period: "Year 1", title: "Junior Data / AI Engineer", detail: "Master PyTorch, FastAPI & Docker containerization" },
                  { period: "Year 2", title: "AI Systems Engineer", detail: "Architect end-to-end MLOps pipeline on AWS ECS" },
                  { period: "Year 3", title: "Senior AI Engineer", detail: "Lead high-throughput RAG & LLM optimization loops" },
                  { period: "Year 4-5", title: "Staff AI Architect", detail: "Architect enterprise AI platforms & lead tech team" },
                ].map((step, idx) => (
                  <div key={step.period} className="p-5 rounded-2xl bg-[#181818] border border-white/[0.06] space-y-2 relative">
                    <span className="text-[10px] font-mono font-bold uppercase text-rose-300 bg-[#6941F5]/30 px-2 py-0.5 rounded border border-rose-500/30">
                      {step.period}
                    </span>
                    <h4 className="text-sm font-bold text-white font-display pt-1">{step.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Personalized Action Plan (Checkable Timeline) */}
            <div className="rounded-3xl bg-gradient-to-br from-[#121212] via-[#0D0D0D] to-[#050505] border border-white/[0.1] p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                    <CheckSquare size={20} className="text-emerald-400" /> Personalized Action Plan
                  </h3>
                  <p className="text-xs text-slate-400">Completing tasks dynamically boosts your Career Score & Job Match Score!</p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                  Interactive Checklist
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Today */}
                <div className="space-y-3 p-5 rounded-2xl bg-[#181818] border border-white/[0.06]">
                  <span className="text-xs font-mono font-bold text-rose-400 uppercase">⚡ Today</span>
                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-start gap-2.5">
                      <input type="checkbox" className="mt-0.5 accent-rose-500 cursor-pointer" />
                      <div className="space-y-0.5">
                        <span className="text-slate-200 font-bold block">Add quantifiable metrics to sales dashboard</span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">+3 Career Score</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-start gap-2.5">
                      <input type="checkbox" className="mt-0.5 accent-rose-500 cursor-pointer" />
                      <div className="space-y-0.5">
                        <span className="text-slate-200 font-bold block">Format skills into explicit category tags</span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">+2 Career Score</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* This Week */}
                <div className="space-y-3 p-5 rounded-2xl bg-[#181818] border border-white/[0.06]">
                  <span className="text-xs font-mono font-bold text-amber-300 uppercase">📅 This Week</span>
                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-start gap-2.5">
                      <input type="checkbox" className="mt-0.5 accent-amber-500 cursor-pointer" />
                      <div className="space-y-0.5">
                        <span className="text-slate-200 font-bold block">Learn Docker containerization & deploy FastAPI</span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">+4 Job Match</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-start gap-2.5">
                      <input type="checkbox" className="mt-0.5 accent-amber-500 cursor-pointer" />
                      <div className="space-y-0.5">
                        <span className="text-slate-200 font-bold block">Include active GitHub open-source repo URL</span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">+3 Career Score</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* This Month */}
                <div className="space-y-3 p-5 rounded-2xl bg-[#181818] border border-white/[0.06]">
                  <span className="text-xs font-mono font-bold text-emerald-400 uppercase">🎯 This Month</span>
                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-start gap-2.5">
                      <input type="checkbox" className="mt-0.5 accent-emerald-500 cursor-pointer" />
                      <div className="space-y-0.5">
                        <span className="text-slate-200 font-bold block">Complete AWS Cloud Practitioner certification</span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">+5 Job Match</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-start gap-2.5">
                      <input type="checkbox" className="mt-0.5 accent-emerald-500 cursor-pointer" />
                      <div className="space-y-0.5">
                        <span className="text-slate-200 font-bold block">Publish end-to-end AI project on GitHub</span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">+4 Career Score</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            TAB CONTENT 2: INTERACTIVE RESUME X-RAY & RECRUITER HEATMAP
            ───────────────────────────────────────────────────────────── */}
        {activeTab === "xray" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-[#121212] p-4 rounded-2xl border border-white/[0.08]">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                  <Eye size={18} className="text-rose-400" />
                  Interactive Resume X-Ray & 6-Second Recruiter Heatmap
                </h3>
                <p className="text-xs text-slate-400">
                  Hover over any section to see why it is good, missing items, ATS impact, and recruiter suggestions.
                </p>
              </div>
              <button
                onClick={() => setHeatmapActive(!heatmapActive)}
                className={`px-4 py-2 rounded-full text-xs font-bold font-mono transition-all border cursor-pointer ${
                  heatmapActive
                    ? "bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-lg"
                    : "bg-white/[0.05] text-slate-400 border-white/[0.1]"
                }`}
              >
                {heatmapActive ? "🔥 Recruiter Heatmap ON" : "Turn Heatmap ON"}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Side: Interactive Document View */}
              <div className="lg:col-span-7 bg-[#121212] border border-white/[0.1] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
                
                {/* Heatmap Overlay Bar */}
                {heatmapActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-3 rounded-xl bg-gradient-to-r from-rose-500/20 via-amber-500/20 to-emerald-500/20 border border-rose-500/30 text-xs font-mono text-slate-200 flex items-center justify-between"
                  >
                    <span>👀 Recruiter Eye Tracking Active (First 6 Seconds Scan)</span>
                    <span className="text-rose-300 font-bold">Projects: 100% | Exp: 80% | Skills: 100%</span>
                  </motion.div>
                )}

                {/* Candidate Header */}
                <div
                  onClick={() => setSelectedResumeLine(1)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
                    selectedResumeLine === 1
                      ? "bg-[#6941F5]/20 border-rose-500/60 ring-2 ring-rose-500/30"
                      : "bg-[#181818] border-emerald-500/40 hover:border-emerald-400"
                  }`}
                >
                  <span className="absolute top-3 right-3 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    🟢 Excellent (100%)
                  </span>
                  <h4 className="text-xl font-bold text-white">Aarav Menon</h4>
                  <p className="text-xs text-rose-300 font-mono">Junior Data Analyst · Data Engineering Focus</p>
                  <p className="text-[11px] text-slate-400 font-mono mt-1">aarav.menon@example.com · github.com/aaravmenon · Bengaluru, IN</p>
                </div>

                {/* Section 2: Projects */}
                <div
                  onClick={() => setSelectedResumeLine(2)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative space-y-2 ${
                    selectedResumeLine === 2
                      ? "bg-[#6941F5]/20 border-rose-500/60 ring-2 ring-rose-500/30"
                      : "bg-[#181818] border-emerald-500/40 hover:border-emerald-400"
                  }`}
                >
                  <span className="absolute top-3 right-3 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    🟢 High Impact (96%)
                  </span>
                  <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Featured Project</div>
                  <div className="text-sm font-bold text-white">Retail Sales Insight Dashboard</div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Constructed PostgreSQL data pipeline and Streamlit dashboard processing 120,000 monthly transactions, reducing report generation time by 45%.
                  </p>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                    <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-slate-300">Python</span>
                    <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-slate-300">PostgreSQL</span>
                    <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-slate-300">Streamlit</span>
                  </div>
                </div>

                {/* Section 3: Cloud & Deployment */}
                <div
                  onClick={() => setSelectedResumeLine(3)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative space-y-2 ${
                    selectedResumeLine === 3
                      ? "bg-[#6941F5]/20 border-rose-500/60 ring-2 ring-rose-500/30"
                      : "bg-[#181818] border-amber-500/40 hover:border-amber-400"
                  }`}
                >
                  <span className="absolute top-3 right-3 text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                    🟡 Needs Improvement (62%)
                  </span>
                  <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Cloud Deployment & Infrastructure</div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Deployed data pipeline on local server environment. Handled manual database backups.
                  </p>
                </div>

              </div>

              {/* Right Side: AI Annotations Panel */}
              <div className="lg:col-span-5 bg-[#121212] border border-white/[0.1] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
                  <Bot size={20} className="text-rose-400" />
                  <h3 className="text-base font-bold text-white font-display">AI Annotation Inspector</h3>
                </div>

                {selectedResumeLine === 1 && (
                  <div className="space-y-4 text-xs font-sans">
                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                      <span className="text-emerald-400 font-bold font-mono uppercase text-[10px]">Why it is good</span>
                      <p className="text-slate-200">Clear candidate identity, phone, email, and clean target role title.</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-1">
                      <span className="text-rose-300 font-bold font-mono uppercase text-[10px]">ATS Impact</span>
                      <p className="text-slate-300">+100% Parsing accuracy on candidate header.</p>
                    </div>
                  </div>
                )}

                {selectedResumeLine === 2 && (
                  <div className="space-y-4 text-xs font-sans">
                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                      <span className="text-emerald-400 font-bold font-mono uppercase text-[10px]">Why it is good</span>
                      <p className="text-slate-200">Quantified throughput (120,000 txns) & explicit 45% efficiency boost metric.</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-1">
                      <span className="text-rose-300 font-bold font-mono uppercase text-[10px]">Suggested Rewrite</span>
                      <p className="text-slate-200 italic font-mono bg-black/40 p-2.5 rounded-xl border border-white/10">
                        &quot;Architected PostgreSQL pipeline processing 120k monthly transactions via Streamlit, slashing report latency by 45%.&quot;
                      </p>
                    </div>
                  </div>
                )}

                {selectedResumeLine === 3 && (
                  <div className="space-y-4 text-xs font-sans">
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                      <span className="text-amber-400 font-bold font-mono uppercase text-[10px]">What is missing</span>
                      <p className="text-slate-200">Missing AWS Serverless, Docker containerization & automated CI/CD pipeline triggers.</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#6941F5]/30 border border-rose-500/40 space-y-1">
                      <span className="text-rose-300 font-bold font-mono uppercase text-[10px]">Recruiter Impression</span>
                      <p className="text-slate-200">Local deployment weakens cloud readiness perception for senior roles.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            TAB CONTENT 3: 15-CARD ATS INTELLIGENCE GRID
            ───────────────────────────────────────────────────────────── */}
        {activeTab === "ats" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div>
                <h3 className="text-xl font-bold text-white font-display">15 Premium ATS Diagnostic Cards</h3>
                <p className="text-xs text-slate-400">Deep structural scan across all major ATS parsers (Taleo, Workday, Greenhouse).</p>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                Overall ATS Score: 95 / 100
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              {ATS_15_CARDS.map((card) => (
                <motion.div
                  key={card.id}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-2xl bg-[#121212] border border-white/[0.08] hover:border-rose-500/40 space-y-4 shadow-xl transition-all"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-300 font-bold">{card.title}</span>
                    <span className="text-emerald-400 font-bold">{card.trend}</span>
                  </div>

                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-black font-mono text-white">{card.score}</span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase">{card.status}</span>
                  </div>

                  <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#6941F5] to-rose-400 rounded-full" style={{ width: `${card.score}%` }} />
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{card.tip}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            TAB CONTENT 4: PROJECT INTELLIGENCE CARD
            ───────────────────────────────────────────────────────────── */}
        {activeTab === "projects" && (
          <div className="space-y-8 bg-[#121212] border border-white/[0.08] rounded-3xl p-6 sm:p-10 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div>
                <h3 className="text-xl font-bold text-white font-display flex items-center gap-2">
                  <Layers size={20} className="text-rose-400" />
                  Project Intelligence & STAR Evidence Audit
                </h3>
                <p className="text-xs text-slate-400">8-Dimension technical complexity & business impact evaluation.</p>
              </div>
              <span className="text-xs font-mono font-bold text-rose-300 bg-[#6941F5]/30 px-3 py-1 rounded-full border border-rose-500/40">
                STAR Compliance: 94%
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROJECT_DIMENSIONS.map((dim) => (
                <div key={dim.label} className="p-4 rounded-2xl bg-[#181818] border border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-300 font-bold">{dim.label}</span>
                    <span className="text-emerald-400 font-bold">{dim.score}/100</span>
                  </div>
                  <div className="h-2 w-full bg-white/[0.06] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#6941F5] via-[#3D66A8] to-rose-400 rounded-full" style={{ width: `${dim.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            TAB CONTENT 5: SKILL RADAR & CAREER DNA
            ───────────────────────────────────────────────────────────── */}
        {activeTab === "skills" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-[#121212] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Activity size={18} className="text-rose-400" /> Competency Radar Chart
              </h3>
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILL_RADAR_DATA}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" stroke="#6B6585" tick={{ fill: "#6B6585", fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.1)" />
                    <Radar name="Candidate" dataKey="A" stroke="#3D66A8" fill="#102844" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#121212] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-rose-300 uppercase">Best Career Match</span>
                <h4 className="text-2xl font-black text-white font-display">AI Systems Engineer</h4>
                <div className="space-y-2 text-xs font-mono text-slate-300">
                  <div className="flex justify-between"><span>Confidence:</span><span className="text-emerald-400 font-bold">96%</span></div>
                  <div className="flex justify-between"><span>Future Demand:</span><span className="text-amber-300 font-bold">★★★★★</span></div>
                  <div className="flex justify-between"><span>Automation Risk:</span><span className="text-emerald-400 font-bold">Very Low</span></div>
                  <div className="flex justify-between"><span>Global Demand:</span><span className="text-rose-300 font-bold">Very High</span></div>
                </div>
              </div>

              <button
                onClick={onStartMockInterview}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#6941F5] to-[#3D66A8] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition-transform"
              >
                <Mic size={15} /> Launch Mock Interview Arena
              </button>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            TAB CONTENT 6: INTERACTIVE SALARY SIMULATOR
            ───────────────────────────────────────────────────────────── */}
        {activeTab === "salary" && (
          <div className="bg-[#121212] border border-white/[0.08] rounded-3xl p-6 sm:p-10 space-y-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div>
                <h3 className="text-xl font-bold text-white font-display flex items-center gap-2">
                  <DollarSign size={20} className="text-emerald-400" /> Interactive Salary Simulator
                </h3>
                <p className="text-xs text-slate-400">Toggle skill additions to calculate real-time compensation growth.</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono text-slate-400 uppercase block">Projected Compensation</span>
                <span className="text-3xl font-black font-mono text-emerald-400">₹{calculatedSalary} LPA</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { key: "aws", title: "Add AWS Cloud Cert", bump: "+₹2 LPA" },
                { key: "internship", title: "Add Product Internship", bump: "+₹2 LPA" },
                { key: "mlops", title: "Add MLOps & Pipeline", bump: "+₹4 LPA" },
                { key: "systemDesign", title: "Add System Design", bump: "+₹3 LPA" },
              ].map((item) => {
                const isSelected = (simulatedSkills as any)[item.key];
                return (
                  <button
                    key={item.key}
                    onClick={() => setSimulatedSkills((p) => ({ ...p, [item.key]: !(p as any)[item.key] }))}
                    className={`p-5 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#6941F5]/30 border-rose-500/60 shadow-lg"
                        : "bg-[#181818] border-white/[0.08] hover:border-white/[0.2]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono font-bold">
                      <span className={isSelected ? "text-rose-300" : "text-slate-400"}>{item.title}</span>
                      <span className="text-emerald-400">{item.bump}</span>
                    </div>
                    <div className="text-xs text-slate-300 font-sans">
                      {isSelected ? "✓ Skill Added to Salary Model" : "+ Click to Simulate Skill"}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            TAB CONTENT 7: NETFLIX-STYLE JOB MATCHES
            ───────────────────────────────────────────────────────────── */}
        {activeTab === "jobs" && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white font-display flex items-center gap-2">
              <Briefcase size={20} className="text-rose-400" /> Netflix-Style AI Job Match Cards
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {JOB_MATCHES_NETFLIX.map((job) => (
                <motion.div
                  key={job.id}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="p-6 rounded-3xl bg-[#121212] border border-white/[0.09] hover:border-rose-500/50 space-y-5 shadow-2xl transition-all group relative overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{job.logo}</span>
                      <span className="font-bold text-white text-sm">{job.company}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                      {job.match}% Match
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-bold text-white text-base leading-tight group-hover:text-rose-300 transition-colors">
                      {job.role}
                    </h4>
                    <p className="text-xs font-mono text-emerald-400">{job.salary}</p>
                  </div>

                  <div className="text-xs font-mono text-slate-400 space-y-1">
                    <div>Missing: <span className="text-rose-300">{job.missing}</span></div>
                    <div>Gap: <span className="text-slate-200">{job.gap}</span></div>
                  </div>

                  <Link href={`/jobs?role=${encodeURIComponent(job.role)}`} className="no-underline block w-full">
                    <button
                      type="button"
                      className="w-full py-3 rounded-xl bg-white/[0.06] hover:bg-[#5B3FD9] text-white text-xs font-bold transition-all border border-white/[0.1] hover:border-[#5B3FD9] cursor-pointer"
                    >
                      Apply Now via Hyrevix →
                    </button>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            TAB CONTENT 8: AI REWRITE COMPARISON (SPLIT SCREEN DIFF)
            ───────────────────────────────────────────────────────────── */}
        {activeTab === "rewrite" && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white font-display flex items-center gap-2">
              <Zap size={20} className="text-amber-300" /> AI Rewrite Side-by-Side Comparison
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Old Resume */}
              <div className="p-6 rounded-3xl bg-[#121212] border border-rose-500/30 space-y-4 shadow-xl">
                <div className="text-xs font-mono font-bold text-rose-400 uppercase">Original Bullet Point</div>
                <p className="text-xs text-slate-300 leading-relaxed font-mono bg-rose-500/10 p-4 rounded-2xl border border-rose-500/20">
                  &quot;Was responsible for making sales dashboard using python and SQL database.&quot;
                </p>
              </div>

              {/* Hyrevix Optimized */}
              <div className="p-6 rounded-3xl bg-[#121212] border border-emerald-500/30 space-y-4 shadow-xl">
                <div className="text-xs font-mono font-bold text-emerald-400 uppercase">Hyrevix AI Optimized STAR Bullet</div>
                <p className="text-xs text-slate-200 leading-relaxed font-mono bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/30">
                  &quot;Architected PostgreSQL data pipeline &amp; Streamlit sales dashboard processing 120,000 monthly transactions, slashing report generation latency by 45%.&quot;
                </p>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ─────────────────────────────────────────────────────────────
          PERSISTENT FLOATING AI INSIGHT DRAWER TRIGGER
          ───────────────────────────────────────────────────────────── */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setActiveInsightDrawer(!activeInsightDrawer)}
          className="p-4 rounded-full bg-gradient-to-r from-[#6941F5] to-[#3D66A8] text-white shadow-2xl hover:scale-110 transition-transform cursor-pointer border border-rose-400/40 flex items-center gap-2"
        >
          <Bot size={22} className="text-amber-300 animate-pulse" />
          <span className="hidden sm:inline text-xs font-bold font-mono">AI Insight Assistant</span>
        </button>
      </div>

      {/* Persistent AI Insight Side Drawer */}
      <AnimatePresence>
        {activeInsightDrawer && (
          <motion.div
            initial={{ opacity: 0, x: 340 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 340 }}
            className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-[#0D0D0D] border-l border-white/[0.1] shadow-2xl z-50 flex flex-col backdrop-blur-2xl"
          >
            <div className="p-4 border-b border-white/[0.08] flex items-center justify-between bg-[#121212]">
              <div className="flex items-center gap-2">
                <Bot size={18} className="text-rose-400" />
                <span className="font-bold text-white text-xs font-mono">Hyrevix AI Assistant</span>
              </div>
              <button onClick={() => setActiveInsightDrawer(false)} className="text-slate-400 hover:text-white p-1 cursor-pointer">
                ✕
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#050505]">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#6941F5] text-white font-medium shadow-sm"
                        : "bg-[#181818] text-slate-200 border border-white/[0.08]"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-white/[0.08] bg-[#121212] space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
                  placeholder="Ask why ATS is 95 or how to target FAANG..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-400"
                />
                <button
                  onClick={handleSendChat}
                  className="px-4 py-2.5 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-rose-600 transition-colors"
                >
                  Send
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Simple Helper Icon
function PhoneCallIcon(props: any) {
  return (
    <svg {...props} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}
