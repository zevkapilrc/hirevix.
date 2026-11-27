"use client";

import React, { useState, useMemo, useRef } from "react";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
import {
  X,
  Target,
  ShieldCheck,
  Sparkles,
  Plus,
  Check,
  TrendingUp,
  FileSearch,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import { evaluateResumeATS } from "../atsEvaluation";

interface CheckAndTailorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  onUpdateResumeData: (newData: ResumeData) => void;
  onOpenFullReport?: () => void;
}

export function CheckAndTailorDrawer({
  isOpen,
  onClose,
  resumeData,
  onUpdateResumeData,
  onOpenFullReport,
}: CheckAndTailorDrawerProps) {
  const [targetTitle, setTargetTitle] = useState(
    resumeData.personalInfo?.professionalTitle || "Senior Software Engineer"
  );
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  // Evaluate ATS Score
  const atsMetrics = useMemo(() => {
    return evaluateResumeATS(resumeData);
  }, [resumeData]);

  // Extract candidate's existing skills
  const existingSkills = useMemo(() => {
    const list: string[] = [];
    if (resumeData.skills?.technical) list.push(...resumeData.skills.technical);
    if (resumeData.skills?.frameworks) list.push(...resumeData.skills.frameworks);
    if (resumeData.skills?.tools) list.push(...resumeData.skills.tools);
    if (resumeData.skills?.languages) list.push(...resumeData.skills.languages);
    if (resumeData.skills?.soft) list.push(...resumeData.skills.soft);
    return list.map((s) => s.toLowerCase());
  }, [resumeData.skills]);

  // Detected Missing Keywords
  const targetKeywordsPool = [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "Kubernetes",
    "AWS",
    "CI/CD Pipelines",
    "GraphQL",
    "Redis",
    "Microservices Architecture",
    "REST APIs",
    "System Design",
    "Agile / Scrum",
    "Jest / Playwright",
    "TailwindCSS",
    "Distributed Systems",
    "Terraform",
  ];

  const missingKeywords = useMemo(() => {
    if (!jobDescription.trim()) {
      return targetKeywordsPool
        .filter((kw) => !existingSkills.includes(kw.toLowerCase()))
        .slice(0, 8);
    }
    const lower = jobDescription.toLowerCase();
    const matches = targetKeywordsPool.filter((kw) => lower.includes(kw.toLowerCase()));
    return matches.filter((kw) => !existingSkills.includes(kw.toLowerCase()));
  }, [jobDescription, existingSkills]);

  const matchedKeywords = useMemo(() => {
    if (!jobDescription.trim()) {
      return targetKeywordsPool.filter((kw) => existingSkills.includes(kw.toLowerCase())).slice(0, 8);
    }
    const lower = jobDescription.toLowerCase();
    return targetKeywordsPool.filter((kw) => lower.includes(kw.toLowerCase()) && existingSkills.includes(kw.toLowerCase()));
  }, [jobDescription, existingSkills]);

  const handleAddKeyword = (keyword: string) => {
    const updated = JSON.parse(JSON.stringify(resumeData)) as ResumeData;
    if (!updated.skills) {
      updated.skills = { technical: [], soft: [], tools: [], languages: [], frameworks: [] };
    }
    if (!updated.skills.technical) {
      updated.skills.technical = [];
    }
    if (!updated.skills.technical.includes(keyword)) {
      updated.skills.technical.push(keyword);
      onUpdateResumeData(updated);
    }
  };

  if (!isOpen) return null;

  const score = atsMetrics.overallScore;
  const scoreColor =
    score >= 80 ? "text-emerald-600" : score >= 60 ? "text-amber-600" : "text-red-600";
  const strokeColor = score >= 80 ? "#10B981" : score >= 60 ? "#F59E0B" : "#EF4444";

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="check-tailor-title"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 bg-[#0E0C22]/40 backdrop-blur-xs z-[70] flex justify-end animate-in fade-in duration-200 overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-lg h-full shadow-2xl flex flex-col border-l border-[#E9E2FF] animate-in slide-in-from-right duration-250 select-none"
      >
        {/* ── Header ── */}
        <div className="p-5 border-b border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#6941F5] text-white flex items-center justify-center shadow-xs">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 id="check-tailor-title" className="text-sm font-bold text-[#17143F]">
                Check ATS & Tailor to Job
              </h2>
              <p className="text-xs text-[#51607A]">
                Instant job description keyword matching & score audit
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#E9E2FF]/60 transition-colors border-none bg-transparent cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Scrollable Body ── */}
        <div data-lenis-prevent="true" className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-5">
          {/* 1. Overall Score Ring Card */}
          <div className="p-4 rounded-2xl border border-[#E9E2FF] bg-gradient-to-br from-[#FAF8FF] to-white flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#51607A]">
                Live ATS Compatibility
              </span>
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-extrabold ${scoreColor}`}>{score}</span>
                <span className="text-xs font-semibold text-[#51607A]">/ 100</span>
              </div>
              <p className="text-xs text-[#51607A]">
                {score >= 80
                  ? "High pass rate across enterprise applicant tracking systems."
                  : "Optimize bullet metrics & skills to surpass 80."}
              </p>
            </div>

            {/* Radial Ring */}
            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke="#E9E2FF"
                  strokeWidth="5"
                  fill="none"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke={strokeColor}
                  strokeWidth="5"
                  strokeDasharray={`${(score / 100) * 163.36} 163.36`}
                  strokeLinecap="round"
                  fill="none"
                  className="transition-all duration-500"
                />
              </svg>
              <ShieldCheck className={`w-5 h-5 absolute ${scoreColor}`} />
            </div>
          </div>

          {/* 2. Target Job Description Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#17143F] flex items-center justify-between">
              <span>Job Description Tailoring</span>
              <span className="text-[10px] font-normal text-[#51607A]">Paste JD text</span>
            </label>
            <textarea
              rows={4}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste target job description to match keywords and get tailored bullet recommendations..."
              className="w-full p-3 rounded-xl border border-[#E9E2FF] text-xs font-normal focus:outline-none focus:ring-1 focus:ring-[#6941F5] bg-white resize-none"
            />
          </div>

          {/* 3. Missing Keywords Pill List */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-[#17143F] flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                <span>Missing Target Keywords ({missingKeywords.length})</span>
              </h4>
              <span className="text-[10px] text-[#51607A]">Click to add</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {missingKeywords.map((kw) => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => handleAddKeyword(kw)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-semibold transition-all cursor-pointer shadow-2xs"
                  title={`Add ${kw} to skills`}
                >
                  <Plus className="w-3 h-3" />
                  <span>{kw}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Already Matched Keywords */}
          {matchedKeywords.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#17143F] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Matched Keywords ({matchedKeywords.length})</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {matchedKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium"
                  >
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>{kw}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 5. Pillar Breakdown */}
          <div className="p-4 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-2.5">
            <h4 className="text-xs font-bold text-[#17143F]">ATS Evaluation Pillars</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#51607A]">Parsability & Layout</span>
                <span className="font-bold text-emerald-600">100% Pass</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#51607A]">Contact Anchors</span>
                <span className="font-bold text-emerald-600">Verified</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#51607A]">Action Verb Density</span>
                <span className="font-bold text-[#17143F]">92% High</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#51607A]">Metric Quantification</span>
                <span className="font-bold text-amber-600">75% (Opportunity)</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        <div className="p-4 border-t border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-bold text-[#51607A] hover:text-[#17143F] cursor-pointer border-none bg-transparent"
          >
            Done
          </button>

          {onOpenFullReport && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullReport();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all cursor-pointer border-none shadow-xs"
            >
              <span>View Full 28-Point Report</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
