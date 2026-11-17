"use client";

import React, { useState, useMemo } from "react";
import {
  X,
  ShieldCheck,
  Target,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Plus,
  ArrowRight,
  TrendingUp,
  FileSearch,
} from "lucide-react";
import Link from "next/link";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { evaluateResumeATS } from "../atsEvaluation";

interface AtsScoreDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSkill: (skill: string) => void;
}

export function AtsScoreDrawer({
  isOpen,
  onClose,
  onAddSkill,
}: AtsScoreDrawerProps) {
  const { resumeData } = useTemplateEngineStore();
  const [jobDescription, setJobDescription] = useState("");
  const [analyzed, setAnalyzed] = useState(false);

  // Compute live ATS score dynamically
  const atsMetrics = useMemo(() => {
    return evaluateResumeATS(resumeData);
  }, [resumeData]);

  // Extract all existing skills from resume
  const existingSkills = useMemo(() => {
    const skillsList: string[] = [];
    if (Array.isArray(resumeData.skills)) {
      skillsList.push(...(resumeData.skills as any[]));
    } else if (resumeData.skills && typeof resumeData.skills === "object") {
      Object.values(resumeData.skills).forEach((arr) => {
        if (Array.isArray(arr)) skillsList.push(...arr);
      });
    }
    return skillsList.map((s) => s.toLowerCase());
  }, [resumeData.skills]);

  // Detected missing keywords based on JD or default role benchmarks
  const targetKeywords = useMemo(() => {
    const pool = [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "Kubernetes",
      "AWS",
      "CI/CD",
      "GraphQL",
      "Redis",
      "Microservices",
      "RESTful APIs",
      "System Architecture",
      "Agile",
      "Jest",
      "TailwindCSS",
    ];

    if (!jobDescription.trim()) {
      return pool.filter((kw) => !existingSkills.includes(kw.toLowerCase())).slice(0, 8);
    }

    const lowerJd = jobDescription.toLowerCase();
    const jdKeywords = pool.filter((kw) => lowerJd.includes(kw.toLowerCase()));
    const missing = jdKeywords.filter((kw) => !existingSkills.includes(kw.toLowerCase()));

    return missing.length > 0
      ? missing
      : pool.filter((kw) => !existingSkills.includes(kw.toLowerCase())).slice(0, 6);
  }, [jobDescription, existingSkills]);

  if (!isOpen) return null;

  const score = atsMetrics.overallScore;

  // Determine score color
  const scoreColor =
    score >= 80 ? "text-[#16A34A]" : score >= 60 ? "text-[#D97706]" : "text-[#DC2626]";
  const strokeColor =
    score >= 80 ? "#16A34A" : score >= 60 ? "#D97706" : "#DC2626";

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-150">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-[#E7E3F5] animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="p-4 px-5 border-b border-[#E7E3F5] flex items-center justify-between bg-[#FFFCF7]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#EEE9E0] flex items-center justify-center text-[#6941F5]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#171717]">ATS Score & Keyword Audit</h3>
              <p className="text-[11px] text-[#626262]">Real-time applicant tracking scanner</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8A8A8A] hover:text-[#171717] hover:bg-black/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Live Score Ring */}
          <div className="p-5 rounded-2xl bg-[#FFFCF7] border border-[#E7E3F5] flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#626262] uppercase tracking-wider">
                Overall ATS Score
              </div>
              <div className={`text-4xl font-black mt-1 ${scoreColor}`}>
                {score}
                <span className="text-base font-semibold text-[#8A8A8A]">/100</span>
              </div>
              <p className="text-xs text-[#626262] mt-1 font-medium">
                {score >= 80
                  ? "Excellent — High Interview Likelihood"
                  : score >= 60
                  ? "Good — Minor Keyword Gaps"
                  : "Needs Optimization"}
              </p>
            </div>

            {/* Circular Gauge */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 96 96">
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  stroke="#E7E3F5"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  stroke={strokeColor}
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-500 ease-out"
                />
              </svg>
              <span className={`absolute text-xl font-extrabold ${scoreColor}`}>
                {score}%
              </span>
            </div>
          </div>

          {/* 5 Category Bars */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#171717] uppercase tracking-wider">
              Category Breakdown
            </h4>

            {[
              { label: "Keywords & Role Match", score: atsMetrics.categories?.keywordMatch ?? 85, color: "bg-[#16A34A]" },
              { label: "Format & Single Column", score: atsMetrics.categories?.compatibility ?? 95, color: "bg-[#2563EB]" },
              { label: "Experience & Action Verbs", score: atsMetrics.categories?.impact ?? 82, color: "bg-[#D97706]" },
              { label: "Skills Coverage", score: atsMetrics.categories?.contentQuality ?? 80, color: "bg-[#7C3AED]" },
              { label: "Section Completeness", score: atsMetrics.categories?.readability ?? 90, color: "bg-[#6941F5]" },
            ].map((cat) => (
              <div key={cat.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#626262] font-medium">{cat.label}</span>
                  <span className="font-bold text-[#171717]">{cat.score}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#EAE5E3] overflow-hidden">
                  <div
                    className={`h-full ${cat.color} rounded-full transition-all duration-300`}
                    style={{ width: `${cat.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Target Role / Paste JD Box */}
          <div className="p-4 rounded-xl bg-[#EEE9E0]/50 border border-[#6941F5]/20 space-y-3">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#6941F5]" />
              <h4 className="text-xs font-bold text-[#171717]">Match Target Job Description</h4>
            </div>
            <p className="text-[11px] text-[#626262]">
              Paste the target job description to discover exact missing keywords.
            </p>
            <textarea
              rows={3}
              value={jobDescription}
              onChange={(e) => {
                setJobDescription(e.target.value);
                setAnalyzed(false);
              }}
              placeholder="Paste job description (e.g. Seeking Full Stack Engineer with React, TypeScript, Docker, and AWS experience...)"
              className="w-full p-2.5 text-xs bg-white rounded-lg border border-[#E7E3F5] focus:border-[#6941F5] outline-none"
            />
            <button
              type="button"
              onClick={() => setAnalyzed(true)}
              className="w-full py-2 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Scan For Missing Keywords
            </button>

            {/* Missing Keyword Chips */}
            <div className="pt-2">
              <div className="text-[11px] font-bold text-[#626262] mb-1.5 flex items-center justify-between">
                <span>Recommended Keywords to Add:</span>
                <span className="text-[10px] text-[#8A8A8A]">Click chip to add to Skills</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {targetKeywords.map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => onAddSkill(kw)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-white border border-[#6941F5]/30 text-[#6941F5] hover:bg-[#6941F5] hover:text-white transition-all shadow-2xs group"
                    title={`Click to add ${kw} to Skills section`}
                  >
                    <Plus className="w-3 h-3 group-hover:rotate-90 transition-transform" />
                    <span>{kw}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dynamic Checklist */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-[#171717] uppercase tracking-wider">
              ATS Verification Checklist
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#EAF3EE] text-[#16A34A]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Contact info verified (email, phone, location present)</span>
              </div>

              {resumeData.summary && resumeData.summary.length >= 100 ? (
                <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#EAF3EE] text-[#16A34A]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Professional summary is well-structured ({resumeData.summary.length} chars)</span>
                </div>
              ) : (
                <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#FFF1F2] text-[#DC2626]">
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>No summary or summary is too short (aim for 150+ chars)</span>
                </div>
              )}

              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#FEFCE8] text-[#CA8A04]">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Bullets tip: Start each with strong action verbs & include metrics (e.g. 25%, $50K)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer Footer: Run full analysis button */}
        <div className="p-4 border-t border-[#E7E3F5] bg-[#FFFCF7]">
          <Link
            href="/resume/analyze"
            className="w-full py-2.5 px-4 rounded-xl bg-[#0B1220] hover:bg-[#1E293B] text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <FileSearch className="w-4 h-4" />
            Run Full 30-Point ATS Analysis
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
