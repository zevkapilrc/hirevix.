"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, DollarSign, Clock, ChevronDown, ChevronUp,
  Target, Sparkles, Building2, CheckCircle2, AlertCircle,
  ArrowRight, Code2, Send
} from "lucide-react";
import { BookmarkButton } from "@/src/components/ui/BookmarkButton";

export interface Job {
  id: number;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  salary: string;
  type: string;
  posted: string;
  // AI Scores
  matchPct: number;
  atsPct: number;
  growthScore: number;
  remoteScore: number;
  skillGapPct: number;
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
  interviewDifficulty: "Low" | "Medium" | "High" | "Very High";
  successProbability: number;
  aiConfidence: number;
  // Details
  techStack: string[];
  requiredSkills: string[];
  missingSkills: string[];
  description: string;
  recruiterExpectations: string;
  interviewQuestions: string[];
  resumeTips: string[];
}

const DIFFICULTY_COLOR: Record<string, string> = {
  Easy:    "text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20",
  Medium:  "text-[#E0C58A] bg-[#C9A86A]/10 border-[#C9A86A]/30",
  Hard:    "text-[#A91F42] bg-[#160D12] border-[#542033]",
  Expert:  "text-[#EF4444] bg-[#4A0D1C]/50 border-[#EF4444]/30",
  Low:     "text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20",
  High:    "text-[#A91F42] bg-[#160D12] border-[#542033]",
  "Very High": "text-[#EF4444] bg-[#4A0D1C]/50 border-[#EF4444]/30",
};

function ScorePill({
  label, value, color,
}: { label: string; value: number; color: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="relative w-10 h-10">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15" fill="transparent" stroke="rgba(255,255,255,0.06)" strokeWidth="2.5" />
          <motion.circle
            cx="18" cy="18" r="15"
            fill="transparent"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 15}`}
            initial={{ strokeDashoffset: 2 * Math.PI * 15 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 15 * (1 - value / 100) }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[9px] font-mono font-bold" style={{ color }}>{value}</span>
        </div>
      </div>
      <span className="text-[9px] text-[#A7A0A3] text-center leading-none font-medium">{label}</span>
    </div>
  );
}

export function JobCard({ job }: { job: Job }) {
  const [expanded, setExpanded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);
  const [activeDetail, setActiveDetail] = useState<"overview" | "skills" | "interview" | "resume">("overview");

  const matchColor =
    job.matchPct >= 85 ? "#E0C58A" :
    job.matchPct >= 70 ? "#A91F42" : "#7A1830";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`rounded-[14px] border transition-all duration-200 overflow-hidden ${
        expanded
          ? "border-[#7A1830] bg-[#181215] shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
          : "border-[#261A20] bg-[#141114] hover:border-[#7A1830] hover:bg-[#181215] shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
      }`}
    >
      {/* Card Header */}
      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Company Logo */}
          <div
            className="w-12 h-12 rounded-[10px] flex items-center justify-center shrink-0 text-[#F5F1F2] font-heading font-bold text-lg border border-[#261A20]"
            style={{ background: job.companyLogo || "#160D12" }}
          >
            {job.company[0]}
          </div>

          {/* Title block */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-heading text-[15px] font-bold text-[#F5F1F2] leading-snug">{job.title}</h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-[#A7A0A3] font-medium">{job.company}</span>
                  <span className="text-[#302128]">·</span>
                  <div className="flex items-center gap-1 text-[11px] text-[#706A6D]">
                    <MapPin size={10} />
                    {job.location}
                  </div>
                </div>
              </div>

              {/* Match badge */}
              <div
                className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono font-bold border"
                style={{
                  color: matchColor,
                  backgroundColor: `${matchColor}15`,
                  borderColor: `${matchColor}40`,
                }}
              >
                <Target size={12} />
                {job.matchPct}% MATCH
              </div>
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-3 mt-2.5">
              <div className="flex items-center gap-1 text-xs text-[#22C55E] font-semibold">
                <DollarSign size={11} />
                {job.salary}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-[#706A6D] font-medium">
                <Clock size={11} />
                {job.posted}
              </div>
              <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-[#0D0B0D] border border-[#261A20] text-[#A7A0A3] tracking-wider">
                {job.type}
              </span>
              <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border tracking-wider ${DIFFICULTY_COLOR[job.difficulty]}`}>
                {job.difficulty}
              </span>
            </div>
          </div>
        </div>

        {/* AI Scores strip */}
        <div className="mt-4 pt-4 border-t border-[#261A20] flex items-center gap-4 overflow-x-auto scrollbar-none">
          <ScorePill label="Match"    value={job.matchPct}          color="#E0C58A" />
          <ScorePill label="ATS"      value={job.atsPct}            color="#941D3A" />
          <ScorePill label="Growth"   value={job.growthScore}       color="#C52A50" />
          <ScorePill label="Remote"   value={job.remoteScore}       color="#22C55E" />
          <ScorePill label="Success"  value={job.successProbability} color="#A91F42" />
          <ScorePill label="AI Conf"  value={job.aiConfidence}      color="#E0C58A" />

          <div className="ml-auto flex items-center gap-2 shrink-0">
            <BookmarkButton
              isSaved={saved}
              onToggle={() => setSaved(v => !v)}
              size="sm"
            />

            <button
              onClick={() => setExpanded(v => !v)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#0D0B0D] border border-[#261A20] text-xs text-[#A7A0A3] hover:text-[#F5F1F2] hover:border-[#7A1830] transition-all cursor-pointer font-medium"
            >
              {expanded ? "Collapse" : "AI Details"}
              {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>

            <button
              onClick={() => setApplied(v => !v)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-[8px] text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer border ${
                applied
                  ? "bg-[#22C55E]/10 border-[#22C55E]/30 text-[#22C55E]"
                  : "hirevix-btn-primary h-[34px]"
              }`}
            >
              {applied ? <><CheckCircle2 size={12} /> Applied</> : <><Send size={12} /> Apply</>}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded: AI Job Intelligence */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#261A20]">
              {/* Detail tabs */}
              <div className="flex items-center gap-1 px-5 pt-4 pb-0 bg-[#0D0B0D]">
                {(["overview", "skills", "interview", "resume"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveDetail(tab)}
                    className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold capitalize transition-all cursor-pointer border-none outline-none ${
                      activeDetail === tab
                        ? "bg-[#160D12] text-[#A91F42] border border-[#542033]"
                        : "text-[#706A6D] hover:text-[#F5F1F2] bg-transparent"
                    }`}
                  >
                    {tab === "overview" && "Company Intel"}
                    {tab === "skills" && "Skills Gap"}
                    {tab === "interview" && "Interview Prep"}
                    {tab === "resume" && "Resume Tips"}
                  </button>
                ))}
              </div>

              <div className="p-5 pt-4 bg-[#0D0B0D]">
                {activeDetail === "overview" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-[10px] bg-[#141114] border border-[#261A20] p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Building2 size={13} className="text-[#A91F42]" />
                        <span className="text-[11px] font-mono font-bold text-[#F5F1F2] uppercase tracking-wider">Overview</span>
                      </div>
                      <p className="text-xs text-[#A7A0A3] leading-relaxed">{job.description}</p>
                    </div>
                    <div className="rounded-[10px] bg-[#141114] border border-[#261A20] p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Target size={13} className="text-[#E0C58A]" />
                        <span className="text-[11px] font-mono font-bold text-[#F5F1F2] uppercase tracking-wider">Recruiter Expects</span>
                      </div>
                      <p className="text-xs text-[#A7A0A3] leading-relaxed">{job.recruiterExpectations}</p>
                    </div>
                    <div className="col-span-1 sm:col-span-2 rounded-[10px] bg-[#141114] border border-[#261A20] p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Code2 size={13} className="text-[#22C55E]" />
                        <span className="text-[11px] font-mono font-bold text-[#F5F1F2] uppercase tracking-wider">Tech Stack</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {job.techStack.map(t => (
                          <span key={t} className="text-[11px] font-medium px-2.5 py-0.5 rounded-[6px] bg-[#160D12] border border-[#542033] text-[#F5F1F2]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeDetail === "skills" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-[10px] bg-[#141114] border border-[#261A20] p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 size={13} className="text-[#22C55E]" />
                        <span className="text-[11px] font-mono font-bold text-[#22C55E] uppercase tracking-wider">Verified Skills Match</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {job.requiredSkills.map(s => (
                          <span key={s} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E]">
                            ✓ {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[10px] bg-[#141114] border border-[#261A20] p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle size={13} className="text-[#A91F42]" />
                        <span className="text-[11px] font-mono font-bold text-[#A91F42] uppercase tracking-wider">Skill Gap Delta</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {job.missingSkills.map(s => (
                          <span key={s} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#4A0D1C]/50 border border-[#7A1830] text-[#F5F1F2]">
                            ✗ {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeDetail === "interview" && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles size={13} className="text-[#A91F42]" />
                      <span className="text-[11px] font-mono font-bold text-[#F5F1F2] uppercase tracking-wider">
                        ✦ Expected Questions · {job.interviewDifficulty} Difficulty
                      </span>
                    </div>
                    {job.interviewQuestions.map((q, i) => (
                      <div key={i} className="rounded-[10px] bg-[#141114] border border-[#261A20] p-3 flex items-start gap-3">
                        <span className="text-[10px] font-mono font-bold text-[#A91F42] bg-[#160D12] border border-[#542033] rounded-[6px] w-6 h-6 flex items-center justify-center shrink-0">
                          Q{i + 1}
                        </span>
                        <p className="text-xs text-[#A7A0A3] leading-relaxed">{q}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeDetail === "resume" && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-[#A91F42]">✦</span>
                      <span className="text-[11px] font-mono font-bold text-[#F5F1F2] uppercase tracking-wider">Hirevix AI Resume Suggestions</span>
                    </div>
                    {job.resumeTips.map((tip, i) => (
                      <div key={i} className="rounded-[10px] bg-[#141114] border border-[#261A20] p-3 flex items-start gap-3">
                        <ArrowRight size={12} className="text-[#A91F42] mt-0.5 shrink-0" />
                        <p className="text-xs text-[#A7A0A3] leading-relaxed">{tip}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
