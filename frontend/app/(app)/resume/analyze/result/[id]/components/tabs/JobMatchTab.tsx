"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Briefcase,
  GraduationCap,
  ArrowRight,
  Search,
  SlidersHorizontal,
  FileText,
  Target,
  Info,
} from "lucide-react";

interface Requirement {
  skill: string;
  required: boolean;
  found: boolean;
  where: string | null;
  suggestion: string | null;
}

interface ExperienceFit {
  required: string;
  actual: string;
  match: "full" | "partial" | "mismatch";
  note: string;
}

interface EducationFit {
  required: string;
  actual: string;
  match: "full" | "partial" | "mismatch";
  note: string;
}

interface JobMatchTabProps {
  overallMatch: number;
  requirements: Requirement[];
  experienceFit: ExperienceFit;
  educationFit: EducationFit;
  jdProvided: boolean;
}

export function JobMatchTab({
  overallMatch,
  requirements,
  experienceFit,
  educationFit,
  jdProvided: initialJdProvided,
}: JobMatchTabProps) {
  const [filter, setFilter] = useState<"all" | "missing" | "required">("all");
  const [jdText, setJdText] = useState("");
  const [jdProvided, setJdProvided] = useState(initialJdProvided);

  const filteredRequirements = requirements.filter((item) => {
    if (filter === "missing") return !item.found;
    if (filter === "required") return item.required;
    return true;
  });

  const matchedCount = requirements.filter((r) => r.found).length;
  const totalCount = requirements.length;
  const matchPercentage = Math.round((matchedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      {/* ── No JD Banner if not provided ── */}
      {!jdProvided && (
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-[var(--hx-primary)]" />
                <h3 className="text-base font-semibold text-[var(--hx-text)]">
                  Provide Target Job Description for Precise Matching
                </h3>
              </div>
              <p className="text-sm text-[var(--hx-text-muted)]">
                Currently comparing against general industry benchmarks for this role. Add the exact job description to see missing must-have keywords and custom qualifications.
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <textarea
              rows={3}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste job description requirements or responsibilities here..."
              className="w-full text-sm rounded-xl p-3 bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--hx-primary)]/20"
            />
            <div className="flex justify-end">
              <button
                onClick={() => {
                  if (jdText.trim()) setJdProvided(true);
                }}
                disabled={!jdText.trim()}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--hx-primary)] text-white hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center gap-2"
              >
                <Target className="w-4 h-4" />
                Analyze Against Job Description
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Match Overview Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Overall Match Gauge Card */}
        <div className="p-6 rounded-2xl bg-[var(--hx-surface)] border border-[var(--hx-border)] flex items-center gap-5">
          <div className="relative w-20 h-20 shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="var(--hx-border)"
                strokeWidth="3.5"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke={overallMatch >= 75 ? "#10b981" : overallMatch >= 50 ? "#f59e0b" : "#ef4444"}
                strokeWidth="3.5"
                strokeDasharray={`${overallMatch}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-[var(--hx-text)]">{overallMatch}%</span>
              <span className="text-[10px] text-[var(--hx-text-muted)] font-medium">Match</span>
            </div>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--hx-text-muted)]">
              Role Fit Alignment
            </span>
            <h4 className="text-base font-bold text-[var(--hx-text)] mt-0.5">
              {overallMatch >= 75 ? "Strong Candidate Fit" : overallMatch >= 50 ? "Moderate Alignment" : "Low Alignment"}
            </h4>
            <p className="text-xs text-[var(--hx-text-muted)] mt-1">
              Matched {matchedCount} of {totalCount} tracked criteria
            </p>
          </div>
        </div>

        {/* Experience Fit */}
        <div className="p-6 rounded-2xl bg-[var(--hx-surface)] border border-[var(--hx-border)]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[var(--hx-primary)]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--hx-text-muted)]">
                Experience Fit
              </span>
            </div>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                experienceFit.match === "full"
                  ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                  : experienceFit.match === "partial"
                  ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                  : "bg-red-500/10 text-red-500 border border-red-500/20"
              }`}
            >
              {experienceFit.match === "full" ? "Meets Requirement" : experienceFit.match === "partial" ? "Partial Match" : "Gap Detected"}
            </span>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-[var(--hx-text-muted)]">
              Required: <span className="text-[var(--hx-text)] font-semibold">{experienceFit.required}</span>
            </div>
            <div className="text-xs text-[var(--hx-text-muted)]">
              Detected: <span className="text-[var(--hx-text)] font-semibold">{experienceFit.actual}</span>
            </div>
            <p className="text-xs text-[var(--hx-text-muted)] mt-2 pt-2 border-t border-[var(--hx-border)] leading-relaxed">
              {experienceFit.note}
            </p>
          </div>
        </div>

        {/* Education Fit */}
        <div className="p-6 rounded-2xl bg-[var(--hx-surface)] border border-[var(--hx-border)]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--hx-text-muted)]">
                Education Fit
              </span>
            </div>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                educationFit.match === "full"
                  ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                  : "bg-amber-500/10 text-amber-500 border border-amber-500/20"
              }`}
            >
              {educationFit.match === "full" ? "Direct Match" : "Alternative Degree"}
            </span>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-[var(--hx-text-muted)]">
              Required: <span className="text-[var(--hx-text)] font-semibold">{educationFit.required}</span>
            </div>
            <div className="text-xs text-[var(--hx-text-muted)]">
              Detected: <span className="text-[var(--hx-text)] font-semibold">{educationFit.actual}</span>
            </div>
            <p className="text-xs text-[var(--hx-text-muted)] mt-2 pt-2 border-t border-[var(--hx-border)] leading-relaxed">
              {educationFit.note}
            </p>
          </div>
        </div>
      </div>

      {/* ── Requirements Checklist ── */}
      <div className="rounded-2xl bg-[var(--hx-surface)] border border-[var(--hx-border)] overflow-hidden">
        {/* Header & Filters */}
        <div className="p-4 sm:p-6 border-b border-[var(--hx-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-[var(--hx-text)]">
              Skill & Competency Requirements Breakdown
            </h3>
            <p className="text-xs text-[var(--hx-text-muted)] mt-0.5">
              Verified against keywords detected across Experience, Skills, and Projects sections
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[var(--hx-bg)] border border-[var(--hx-border)] shrink-0 self-start sm:self-auto">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "all"
                  ? "bg-[var(--hx-surface)] text-[var(--hx-text)] shadow-sm"
                  : "text-[var(--hx-text-muted)] hover:text-[var(--hx-text)]"
              }`}
            >
              All ({requirements.length})
            </button>
            <button
              onClick={() => setFilter("missing")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "missing"
                  ? "bg-[var(--hx-surface)] text-red-500 shadow-sm"
                  : "text-[var(--hx-text-muted)] hover:text-[var(--hx-text)]"
              }`}
            >
              Missing ({requirements.filter((r) => !r.found).length})
            </button>
            <button
              onClick={() => setFilter("required")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "required"
                  ? "bg-[var(--hx-surface)] text-[var(--hx-primary)] shadow-sm"
                  : "text-[var(--hx-text-muted)] hover:text-[var(--hx-text)]"
              }`}
            >
              Must-Have ({requirements.filter((r) => r.required).length})
            </button>
          </div>
        </div>

        {/* Table / List */}
        <div className="divide-y divide-[var(--hx-border)]">
          {filteredRequirements.map((req, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--hx-bg)]/40 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 shrink-0">
                  {req.found ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-400" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-[var(--hx-text)]">
                      {req.skill}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        req.required
                          ? "bg-red-500/10 text-red-500 border border-red-500/20"
                          : "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                      }`}
                    >
                      {req.required ? "Must Have" : "Nice to Have"}
                    </span>
                  </div>

                  {req.found ? (
                    <div className="text-xs text-[var(--hx-text-muted)] mt-1 flex items-center gap-1.5">
                      <span className="text-emerald-500 font-medium">Found in:</span> {req.where}
                    </div>
                  ) : (
                    <div className="text-xs text-amber-600 mt-1 flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>{req.suggestion || "Add this keyword to improve role match score"}</span>
                    </div>
                  )}
                </div>
              </div>

              {!req.found && (
                <div className="shrink-0 self-end sm:self-center">
                  <Link
                    href={`/resume/builder?addSkill=${encodeURIComponent(req.skill)}`}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--hx-primary-soft)] text-[var(--hx-primary)] hover:bg-[var(--hx-primary)] hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    Add to Resume
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
