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
          ? "border-[#5F4A8B] bg-[#FFFFFF] shadow-sm"
          : "border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#E6E1EC] hover:bg-[#F7F5F2] shadow-2xs"
      }`}
    >
      {/* Card Header */}
      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Company Logo */}
          <div
            className="w-12 h-12 rounded-[10px] flex items-center justify-center shrink-0 text-[#5F4A8B] font-heading font-bold text-lg border border-[#E6E1EC]"
            style={{ background: job.companyLogo || "#E8DFF0" }}
          >
            {job.company[0]}
          </div>

          {/* Title block */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-heading text-[15px] font-bold text-[#28252D] leading-snug">{job.title}</h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-[#575163] font-medium">{job.company}</span>
                  <span className="text-[#E6E1EC]">·</span>
                  <div className="flex items-center gap-1 text-[11px] text-[#7E778B]">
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
              <div className="flex items-center gap-1 text-xs text-[#287A55] font-semibold">
                <DollarSign size={11} />
                {job.salary}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-[#575163] font-medium">
                <Clock size={11} />
                {job.posted}
              </div>
              <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-[#575163] tracking-wider">
                {job.type}
              </span>
              <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border tracking-wider ${DIFFICULTY_COLOR[job.difficulty]}`}>
                {job.difficulty}
              </span>
            </div>
          </div>
        </div>

        {/* AI Scores strip */}
        <div className="mt-4 pt-4 border-t border-[#E6E1EC] flex items-center gap-4 overflow-x-auto scrollbar-none">
          <ScorePill label="Match"    value={job.matchPct}          color="#5F4A8B" />
          <ScorePill label="ATS"      value={job.atsPct}            color="#287A55" />
          <ScorePill label="Growth"   value={job.growthScore}       color="#526C96" />
          <ScorePill label="Remote"   value={job.remoteScore}       color="#287A55" />
          <ScorePill label="Success"  value={job.successProbability} color="#5F4A8B" />
          <ScorePill label="AI Conf"  value={job.aiConfidence}      color="#B77928" />

          <div className="ml-auto flex items-center gap-2 shrink-0">
            <BookmarkButton
              isSaved={saved}
              onToggle={() => setSaved(v => !v)}
              size="sm"
            />

            <button
              onClick={() => setExpanded(v => !v)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#F7F5F2] border border-[#E6E1EC] text-xs text-[#28252D] hover:border-[#5F4A8B] transition-all cursor-pointer font-medium"
            >
              {expanded ? "Collapse" : "AI Details"}
              {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>

            <button
              onClick={() => setApplied(v => !v)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-[8px] text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer border ${
                applied
                  ? "bg-[#ECF5F0] border-[#CBE3D6] text-[#287A55]"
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
            <div className="border-t border-[#E6E1EC]">
              {/* Detail tabs */}
              <div className="flex items-center gap-1 px-5 pt-4 pb-0 bg-[#F7F5F2]">
                {(["overview", "skills", "interview", "resume"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveDetail(tab)}
                    className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold capitalize transition-all cursor-pointer border-none outline-none ${
                      activeDetail === tab
                        ? "bg-[#5F4A8B] text-white"
                        : "text-[#575163] hover:text-[#28252D] bg-transparent"
                    }`}
                  >
                    {tab === "overview" && "Company Intel"}
                    {tab === "skills" && "Skills Gap"}
                    {tab === "interview" && "Interview Prep"}
                    {tab === "resume" && "Resume Tips"}
                  </button>
                ))}
              </div>

              <div className="p-5 pt-4 bg-[#F7F5F2]">
                {activeDetail === "overview" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Building2 size={13} className="text-[#5F4A8B]" />
                        <span className="text-[11px] font-mono font-bold text-[#28252D] uppercase tracking-wider">Overview</span>
                      </div>
                      <p className="text-xs text-[#575163] leading-relaxed">{job.description}</p>
                    </div>
                    <div className="rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Target size={13} className="text-[#B77928]" />
                        <span className="text-[11px] font-mono font-bold text-[#28252D] uppercase tracking-wider">Recruiter Expects</span>
                      </div>
                      <p className="text-xs text-[#575163] leading-relaxed">{job.recruiterExpectations}</p>
                    </div>
                    <div className="col-span-1 sm:col-span-2 rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Code2 size={13} className="text-[#287A55]" />
                        <span className="text-[11px] font-mono font-bold text-[#28252D] uppercase tracking-wider">Tech Stack</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {job.techStack.map(t => (
                          <span key={t} className="text-[11px] font-medium px-2.5 py-0.5 rounded-[6px] bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeDetail === "skills" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 size={13} className="text-[#287A55]" />
                        <span className="text-[11px] font-mono font-bold text-[#287A55] uppercase tracking-wider">Verified Skills Match</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {job.requiredSkills.map(s => (
                          <span key={s} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55]">
                            ✓ {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle size={13} className="text-[#B74747]" />
                        <span className="text-[11px] font-mono font-bold text-[#B74747] uppercase tracking-wider">Skill Gap Delta</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {job.missingSkills.map(s => (
                          <span key={s} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#FDF2F2] border border-[#E7C6C6] text-[#B74747]">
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
                      <Sparkles size={13} className="text-[#5F4A8B]" />
                      <span className="text-[11px] font-mono font-bold text-[#28252D] uppercase tracking-wider">
                        ✦ Expected Questions · {job.interviewDifficulty} Difficulty
                      </span>
                    </div>
                    {job.interviewQuestions.map((q, i) => (
                      <div key={i} className="rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] p-3 flex items-start gap-3">
                        <span className="text-[10px] font-mono font-bold text-[#5F4A8B] bg-[#E8DFF0] border border-[#E6E1EC] rounded-[6px] w-6 h-6 flex items-center justify-center shrink-0">
                          Q{i + 1}
                        </span>
                        <p className="text-xs text-[#575163] leading-relaxed">{q}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeDetail === "resume" && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-[#5F4A8B]">✦</span>
                      <span className="text-[11px] font-mono font-bold text-[#28252D] uppercase tracking-wider">Hirevix AI Resume Suggestions</span>
                    </div>
                    {job.resumeTips.map((tip, i) => (
                      <div key={i} className="rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] p-3 flex items-start gap-3">
                        <ArrowRight size={12} className="text-[#5F4A8B] mt-0.5 shrink-0" />
                        <p className="text-xs text-[#575163] leading-relaxed">{tip}</p>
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
