"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Upload, Sparkles, FileText, AlertCircle, Brain, Target, Zap,
  Briefcase, GraduationCap, Mic, BarChart3, Map, TrendingUp, Dna,
  ArrowRight
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import { analyzeResume } from "@/src/lib/services/geminiService";
import { AIThinkingLoader } from "./AIThinkingLoader";

// ── Text extractor (client-side, plain text only) ──────────────────
async function extractText(file: File): Promise<string> {
  if (file.name.endsWith(".txt") || file.type === "text/plain") {
    return file.text();
  }
  try {
    return await file.text();
  } catch {
    return `[Resume file: ${file.name}]`;
  }
}

// ── Per-module copy ─────────────────────────────────────────────────
export type WorkspaceModule =
  | "dashboard"
  | "career-path"
  | "job-match"
  | "job-center"
  | "learning-hub"
  | "learning-roadmap"
  | "interview"
  | "analytics"
  | "skill-dna"
  | "default";

interface ModuleCopy {
  icon: React.ElementType;
  headline: string;
  sub: string;
  badges: { icon: React.ElementType; label: string }[];
}

const MODULE_COPY: Record<WorkspaceModule, ModuleCopy> = {
  dashboard: {
    icon: Sparkles,
    headline: "Initialize Your Career Brain",
    sub: "Upload your resume. Helix AI will perform deep analysis and power every module - jobs, learning path, career suggestions - from a single intelligent profile.",
    badges: [
      { icon: Brain, label: "5-Dimension Score" },
      { icon: Target, label: "Career Path AI" },
      { icon: Zap, label: "Job Matching" },
    ],
  },
  "career-path": {
    icon: Map,
    headline: "Map Your Career Trajectory",
    sub: "Upload your resume to unlock a personalized 5-year career roadmap. Helix AI charts your next roles, required skills, and promotion pathways.",
    badges: [
      { icon: TrendingUp, label: "5-Year Projection" },
      { icon: Target, label: "Role Mapping" },
      { icon: Sparkles, label: "AI Forecasts" },
    ],
  },
  "job-match": {
    icon: Briefcase,
    headline: "Unlock Your Job Match Score",
    sub: "Upload your resume to see real-time compatibility scores against top companies. Helix AI ranks your readiness across corporate, scale-up, and boutique tiers in your industry.",
    badges: [
      { icon: Target, label: "Company Readiness" },
      { icon: Zap, label: "Live Matching" },
      { icon: Brain, label: "Gap Analysis" },
    ],
  },
  "job-center": {
    icon: Briefcase,
    headline: "Find Your Perfect Role",
    sub: "Upload your resume to surface AI-ranked job listings matched to your exact skill profile. See compatibility scores, salary ranges, and application actions.",
    badges: [
      { icon: Zap, label: "Semantic Matching" },
      { icon: TrendingUp, label: "Salary Insights" },
      { icon: Target, label: "Apply Faster" },
    ],
  },
  "learning-hub": {
    icon: GraduationCap,
    headline: "Build Your Skill Roadmap",
    sub: "Upload your resume to receive a personalized learning curriculum targeting your exact skill gaps. Curated courses, projects, and milestones - all matched to your profile.",
    badges: [
      { icon: Brain, label: "Gap Detection" },
      { icon: GraduationCap, label: "Curated Courses" },
      { icon: Zap, label: "Weekly Milestones" },
    ],
  },
  "learning-roadmap": {
    icon: Map,
    headline: "Generate Your Learning Roadmap",
    sub: "Upload your resume and Helix AI will build a step-by-step learning roadmap - from your current skill level to your target role.",
    badges: [
      { icon: Map, label: "Step-by-Step Path" },
      { icon: Brain, label: "AI Curated" },
      { icon: Target, label: "Goal Tracking" },
    ],
  },
  interview: {
    icon: Mic,
    headline: "Prepare for Your Interview",
    sub: "Upload your resume to generate tailored mock interview questions based on your target roles and skill gaps. Practice with Helix AI and get real-time feedback.",
    badges: [
      { icon: Mic, label: "AI Mock Interviews" },
      { icon: Brain, label: "Role-Specific Qs" },
      { icon: Target, label: "Instant Feedback" },
    ],
  },
  analytics: {
    icon: BarChart3,
    headline: "Track Your Career Progress",
    sub: "Upload your resume to unlock your personal analytics dashboard - ATS score history, skill growth, application outcomes, and weekly career velocity reports.",
    badges: [
      { icon: BarChart3, label: "Score History" },
      { icon: TrendingUp, label: "Skill Growth" },
      { icon: Zap, label: "Weekly Reports" },
    ],
  },
  "skill-dna": {
    icon: Dna,
    headline: "Decode Your Skill DNA",
    sub: "Upload your resume to get a deep visual breakdown of your skills - strengths, hidden gaps, market demand, and how you compare to your target role benchmark.",
    badges: [
      { icon: Dna, label: "Skill Fingerprint" },
      { icon: Target, label: "Gap Heatmap" },
      { icon: TrendingUp, label: "Market Demand" },
    ],
  },
  default: {
    icon: FileText,
    headline: "Initialize Your Workspace",
    sub: "Upload your resume to unlock this module. Helix AI will analyze your profile and provide personalized insights powered by your career data.",
    badges: [
      { icon: Brain, label: "AI Analysis" },
      { icon: Target, label: "Personalized" },
      { icon: Zap, label: "Instant Results" },
    ],
  },
};

interface WorkspaceOnboardingProps {
  module?: WorkspaceModule;
}

export function WorkspaceOnboarding({ module = "default" }: WorkspaceOnboardingProps) {
  const { setResumeData, setResumeAnalysis, addVersion, setIsAnalyzing } = useResume();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const copy = MODULE_COPY[module] ?? MODULE_COPY.default;
  const HeaderIcon = copy.icon;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const processFile = (selectedFile: File) => {
    if (!selectedFile.name.match(/\.(pdf|docx|doc|txt)$/i)) {
      setErrorMsg("Please upload a PDF, DOCX, DOC, or TXT file.");
      return;
    }
    setErrorMsg("");
    setFile(selectedFile);
    setStatus("loading");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) processFile(e.target.files[0]);
  };

  const handleLoaderComplete = async () => {
    if (!file) return;
    setIsAnalyzing(true);

    try {
      const resumeText = await extractText(file);
      const analysis = await analyzeResume(resumeText, file.name);
      setResumeAnalysis(analysis);
      addVersion(file.name, {
        fileName: file.name,
        fileType: file.type,
        parsedAt: new Date().toISOString(),
        raw: resumeText.slice(0, 500),
        scores: {
          ats: analysis.subScores.ats,
          resume: analysis.overallScore,
        },
      });
    } catch (err) {
      console.error("[WorkspaceOnboarding] Analysis error:", err);
      setErrorMsg("Analysis failed. Please try again.");
      setStatus("idle");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-[80vh] w-full p-6">
        <AIThinkingLoader onComplete={handleLoaderComplete} duration={6000} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] w-full max-w-2xl mx-auto p-8">
      {/* Header */}
      <div className="text-center mb-10 flex flex-col items-center gap-3">
        <motion.div
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{
            background: "var(--burgundy-muted)",
            border: "1px solid var(--burgundy-light)",
            color: "var(--burgundy-light)",
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeaderIcon size={22} />
        </motion.div>
        <motion.h1
          className="font-display font-black text-3xl tracking-tight leading-none"
          style={{ color: "var(--text)" }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          {copy.headline}
        </motion.h1>
        <motion.p
          className="text-sm max-w-md"
          style={{ color: "var(--text-muted)" }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.4 }}
        >
          {copy.sub}
        </motion.p>
      </div>

      {/* Differentiators row */}
      <motion.div
        className="flex items-center gap-4 mb-8 flex-wrap justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.4 }}
      >
        {copy.badges.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-semibold"
            style={{
              background: "var(--burgundy-muted)",
              border: "1px solid rgba(196,72,110,0.25)",
              color: "var(--burgundy-light)",
            }}
          >
            <Icon size={11} />
            {label}
          </div>
        ))}
      </motion.div>

      {/* Drag & Drop Zone */}
      <motion.div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`w-full relative border-2 border-dashed rounded-3xl p-12 transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer select-none backdrop-blur-xl ${
          dragActive
            ? "border-burgundy-light scale-[1.01]"
            : "hover:border-burgundy-light/40"
        }`}
        style={{
          background: dragActive ? "var(--burgundy-muted)" : "rgba(14,14,19,0.35)",
          borderColor: dragActive ? "var(--burgundy-light)" : "var(--border)",
        }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <input
          id="resume-upload-input"
          type="file"
          accept=".pdf,.docx,.doc,.txt"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          aria-label="Upload resume file"
        />

        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors"
          style={{ background: "var(--border)", color: "var(--text-muted)" }}
        >
          <Upload size={28} />
        </div>

        <h3 className="font-heading font-bold text-sm mb-1.5 leading-none" style={{ color: "var(--text)" }}>
          {dragActive ? "Drop your resume here" : "Drag and drop your resume"}
        </h3>
        <p className="text-[11px] mb-6 uppercase tracking-wider font-mono" style={{ color: "var(--text-muted)" }}>
          supports pdf, docx, doc, txt - up to 10MB
        </p>

        <div className="flex gap-2">
          {["PDF", "DOCX", "TXT"].map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg text-[9.5px] font-bold uppercase tracking-wider"
              style={{ background: "var(--border)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Error state */}
      {errorMsg && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center gap-2 text-red-400 text-sm"
        >
          <AlertCircle size={14} />
          {errorMsg}
        </motion.div>
      )}

      {/* What happens next */}
      <div className="mt-8 grid grid-cols-3 gap-3 w-full text-center text-[10px]" style={{ color: "var(--text-muted)" }}>
        {[
          { step: "1", label: "Upload Resume" },
          { step: "2", label: "AI Analyzes" },
          { step: "3", label: "Module Unlocks" },
        ].map(({ step, label }) => (
          <div key={step} className="flex flex-col items-center gap-1.5">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black text-white"
              style={{ background: "var(--burgundy)" }}
            >
              {step}
            </div>
            <span className="font-semibold">{label}</span>
          </div>
        ))}
      </div>

      {/* Skip escape hatch */}
      <div className="mt-8 pt-4 border-t border-[var(--border)]/40 w-full flex items-center justify-center">
        <Link
          href="/dashboard"
          className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--burgundy-light)] transition-colors inline-flex items-center gap-1.5 no-underline"
        >
          <span>Skip to Career Dashboard</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
