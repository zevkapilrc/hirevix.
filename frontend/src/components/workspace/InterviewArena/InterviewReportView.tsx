"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Trophy, Award, CheckCircle2, AlertTriangle, ArrowRight,
  Sparkles, Compass, FileText, Briefcase, RotateCcw,
  Check, ShieldCheck, Zap, BookOpen, Star, Brain
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useCareerEvents } from "@/src/hooks/useCareerEvents";

interface InterviewReportViewProps {
  reportData: {
    role: string;
    type: string;
    difficulty: string;
    overallScore?: number;
    technicalScore?: number;
    behavioralScore?: number;
    communicationScore?: number;
    roleReadiness?: number;
    durationSeconds?: number;
    completedAnswers?: Record<number, any>;
  };
  onRetakeInterview: () => void;
  onBackToDashboard: () => void;
}

export function InterviewReportView({
  reportData,
  onRetakeInterview,
  onBackToDashboard,
}: InterviewReportViewProps) {
  const { addMissingSkill } = useCareerProfileStore();
  const { onSkillGapDetected } = useCareerEvents();

  const [addedSkills, setAddedSkills] = useState<Set<string>>(new Set());

  const overallScore = reportData.overallScore || 84;
  const technicalScore = reportData.technicalScore || 88;
  const behavioralScore = reportData.behavioralScore || 78;
  const communicationScore = reportData.communicationScore || 81;
  const roleReadiness = reportData.roleReadiness || 86;

  const detectedGap = "Distributed System Optimization & Indexing Trade-offs";

  const handleAddGapToCareerPath = (skill: string) => {
    addMissingSkill(skill);
    onSkillGapDetected(skill, "Interview Arena Mock Screen");
    setAddedSkills((prev) => new Set([...prev, skill]));
  };

  const formatDuration = (secs: number = 720) => {
    const mins = Math.floor(secs / 60);
    return `${mins} minutes`;
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-8 flex flex-col gap-8 font-sans text-[#28252D]">
      
      {/* ── 1. REPORT HERO BANNER ── */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        
        <div className="flex flex-col gap-3 max-w-2xl text-left">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EFEBFA] text-[#6352B8] border border-[#DCD6F7] flex items-center gap-1.5 w-fit">
              <Sparkles size={13} className="text-[#6352B8]" />
              Executive Interview Report
            </span>
            <span className="text-xs text-[#737373] font-mono">
              Role: <strong className="text-[#28252D]">{reportData.role}</strong>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#28252D] tracking-tight">
            Your Interview Performance
          </h1>
          <p className="text-sm sm:text-base text-[#536174] leading-relaxed">
            Practice completed across {reportData.type} ({reportData.difficulty} difficulty) in {formatDuration(reportData.durationSeconds)}. Your answers were evaluated against verified engineering rubrics.
          </p>
        </div>

        {/* Big Overall Score Card */}
        <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#F4F6F9] to-[#F1EFEC] border border-[#ECEAE6] flex items-center gap-5 shrink-0 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-[#5F4A8B] text-white flex items-center justify-center shrink-0 shadow-md">
            <Trophy size={30} />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-mono uppercase text-[#28252D] font-bold tracking-wider">
              Overall Score
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold text-[#28252D] font-mono">{overallScore}</span>
              <span className="text-sm font-mono text-[#737373]">/ 100</span>
            </div>
            <span className="text-[11px] text-[#18794E] font-semibold mt-0.5">
              Strong Candidate Match
            </span>
          </div>
        </div>

      </div>

      {/* ── 2. 4 CORE PILLARS & RADAR METRICS ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Technical Accuracy */}
        <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-xs flex flex-col gap-2">
          <span className="text-xs font-mono uppercase text-[#28252D] font-bold">Technical Depth</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#28252D] font-mono">{technicalScore}%</span>
            <span className="text-xs text-[#18794E] font-semibold">Top Tier</span>
          </div>
          <div className="w-full h-1.5 bg-[#ECEAE6] rounded-full overflow-hidden">
            <div className="h-full bg-[#5F4A8B] rounded-full" style={{ width: `${technicalScore}%` }} />
          </div>
        </div>

        {/* Behavioral STAR */}
        <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-xs flex flex-col gap-2">
          <span className="text-xs font-mono uppercase text-[#245FA8] font-bold">Behavioral (STAR)</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#28252D] font-mono">{behavioralScore}%</span>
            <span className="text-xs text-[#245FA8] font-semibold">Solid</span>
          </div>
          <div className="w-full h-1.5 bg-[#ECEAE6] rounded-full overflow-hidden">
            <div className="h-full bg-[#245FA8] rounded-full" style={{ width: `${behavioralScore}%` }} />
          </div>
        </div>

        {/* Communication */}
        <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-xs flex flex-col gap-2">
          <span className="text-xs font-mono uppercase text-[#6352B8] font-bold">Communication</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#28252D] font-mono">{communicationScore}%</span>
            <span className="text-xs text-[#6352B8] font-semibold">Articulate</span>
          </div>
          <div className="w-full h-1.5 bg-[#ECEAE6] rounded-full overflow-hidden">
            <div className="h-full bg-[#6352B8] rounded-full" style={{ width: `${communicationScore}%` }} />
          </div>
        </div>

        {/* Role Readiness */}
        <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-xs flex flex-col gap-2">
          <span className="text-xs font-mono uppercase text-[#147D7E] font-bold">Role Readiness</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#28252D] font-mono">{roleReadiness}%</span>
            <span className="text-xs text-[#18794E] font-semibold">Target Align</span>
          </div>
          <div className="w-full h-1.5 bg-[#ECEAE6] rounded-full overflow-hidden">
            <div className="h-full bg-[#147D7E] rounded-full" style={{ width: `${roleReadiness}%` }} />
          </div>
        </div>

      </div>

      {/* ── 3. STRENGTHS & IMPROVEMENT AREAS ── */}
      <div className="grid lg:grid-cols-2 gap-6">
        
        {/* What You Did Well */}
        <div className="p-7 rounded-3xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-xs flex flex-col gap-5 text-left">
          <div className="flex items-center gap-2 text-[#18794E]">
            <CheckCircle2 size={18} />
            <h3 className="text-base font-bold text-[#28252D]">What You Did Well</h3>
          </div>

          <div className="flex flex-col gap-3 text-xs sm:text-sm text-[#536174]">
            {[
              "Strong technical fundamentals in distributed database caching and query execution.",
              "Clear, articulate reasoning when explaining architectural decisions.",
              "Good alignment with senior engineering problem-solving patterns.",
              "Accurate references to production telemetry and p99 latency metrics."
            ].map((st, i) => (
              <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F7F5F2] border border-[#ECEAE6]">
                <Check size={15} className="text-[#18794E] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{st}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Areas for Improvement */}
        <div className="p-7 rounded-3xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-xs flex flex-col gap-5 text-left">
          <div className="flex items-center gap-2 text-[#B7791F]">
            <AlertTriangle size={18} />
            <h3 className="text-base font-bold text-[#28252D]">Focus Next (Improvement Areas)</h3>
          </div>

          <div className="flex flex-col gap-3 text-xs sm:text-sm text-[#536174]">
            {[
              "Deepen explanation of indexing trade-offs and write-amplification under high concurrency.",
              "Structure behavioral stories using explicit numbered STAR milestones.",
              "Explicitly mention rollback strategies and disaster recovery plans in system design answers."
            ].map((imp, i) => (
              <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FEF7EC]/60 border border-[#F6E0B5]">
                <AlertTriangle size={15} className="text-[#B7791F] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-[#28252D]">{imp}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── 4. Hirevix. AI COACH PRESCRIPTION ── */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#F8EBF0] via-[#F4F6F9] to-[#EFEBFA] border border-[#ECEAE6] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-left">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#6352B8] text-white flex items-center justify-center shrink-0 shadow-md">
            <Brain size={22} />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6352B8]">
              Hirevix. AI COACH PRESCRIPTION
            </span>
            <h3 className="text-lg font-extrabold text-[#28252D]">
              &ldquo;Your technical knowledge is strong. Focus on explicitly stating trade-offs.&rdquo;
            </h3>
            <p className="text-xs text-[#536174] max-w-2xl leading-relaxed mt-0.5">
              Before your upcoming live interviews, practice structuring multi-part answers and explicitly explaining why you chose one technology over another.
            </p>
          </div>
        </div>

        {/* Cross-Module Bridge Button */}
        <button
          onClick={() => handleAddGapToCareerPath(detectedGap)}
          disabled={addedSkills.has(detectedGap)}
          className={`px-5 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-xs ${
            addedSkills.has(detectedGap)
              ? "bg-[#E8F5EE] text-[#18794E] border border-[#18794E]/30"
              : "bg-[#5F4A8B] text-white hover:bg-[#49376F]"
          }`}
        >
          {addedSkills.has(detectedGap) ? (
            <>
              <Check size={14} />
              <span>Added to Career Path!</span>
            </>
          ) : (
            <>
              <Compass size={14} />
              <span>+ Add Detected Gap to Career Path</span>
            </>
          )}
        </button>
      </div>

      {/* ── 5. COMPLETE ECOSYSTEM BRIDGES (Section 51) ── */}
      <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-sm flex flex-col gap-5 text-left">
        <h3 className="text-base font-bold text-[#28252D]">Next Steps Across Your Career Ecosystem</h3>
        
        <div className="grid sm:grid-cols-3 gap-4">
          
          <Link
            href="/career-path"
            className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#ECEAE6] hover:border-[#245FA8]/40 transition-all flex flex-col justify-between gap-3 group no-underline"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#28252D]">View Career Path</span>
                <Compass size={16} className="text-[#245FA8] group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] text-[#536174]">See how this score impacts your promotion readiness</p>
            </div>
            <span className="text-xs font-bold text-[#245FA8] flex items-center gap-1">
              Open Roadmap →
            </span>
          </Link>

          <Link
            href="/resume-ai"
            className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#ECEAE6] hover:border-[#5F4A8B]/40 transition-all flex flex-col justify-between gap-3 group no-underline"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#28252D]">Improve Resume</span>
                <FileText size={16} className="text-[#28252D] group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] text-[#536174]">Add verified metrics to your resume experience bullets</p>
            </div>
            <span className="text-xs font-bold text-[#28252D] flex items-center gap-1">
              Open Resume AI →
            </span>
          </Link>

          <Link
            href="/job-matches"
            className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#ECEAE6] hover:border-[#245FA8]/40 transition-all flex flex-col justify-between gap-3 group no-underline"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#28252D]">Explore Matched Jobs</span>
                <Briefcase size={16} className="text-[#245FA8] group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] text-[#536174]">Check matched roles you are now interview-ready for</p>
            </div>
            <span className="text-xs font-bold text-[#245FA8] flex items-center gap-1">
              View Jobs →
            </span>
          </Link>

        </div>

        {/* Retake or Return Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#ECEAE6]">
          <button
            onClick={onBackToDashboard}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#F7F5F2] hover:bg-[#F0EEEB] border border-[#ECEAE6] text-xs font-bold text-[#28252D] transition-all cursor-pointer"
          >
            ← Return to Interview Dashboard
          </button>

          <button
            onClick={onRetakeInterview}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>Practice Another Interview</span>
          </button>
        </div>

      </div>

    </div>
  );
}
