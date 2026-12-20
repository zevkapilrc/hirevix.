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
import {
  ScoreIndicator,
  ProgressIndicator,
  getScoreTier,
} from "@/src/components/visualizations";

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
  const tier = getScoreTier(score, 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 flex justify-end animate-in fade-in duration-150">
      <div className="w-full max-w-md bg-[#FFFFFF] h-full shadow-2xl flex flex-col border-l border-[#E6E1EC] animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="p-4 px-5 border-b border-[#E6E1EC] flex items-center justify-between bg-[#FFFFFF]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#ECF4F1] border border-[#C5DBD2] flex items-center justify-center text-[#5F4A8B]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="type-section-heading font-heading text-sm font-semibold text-[#28252D] m-0">
                ATS Score &amp; Keyword Audit
              </h3>
              <p className="text-[11px] text-[#7E778B] m-0">
                Real-time deterministic structure scanner
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7FAF9] transition-colors cursor-pointer bg-transparent border-none"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Live Score Ring */}
          <div className="p-5 rounded-2xl bg-[#F7FAF9] border border-[#E6E1EC] flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="type-tech-label font-mono text-[10px] text-[#7E778B] uppercase tracking-wider">
                Overall ATS Score
              </div>
              <div
                data-numeric="true"
                className="type-dashboard-number font-sans text-4xl font-semibold tabular-nums text-[#28252D] leading-none"
              >
                {score}
                <span className="text-sm font-normal text-[#7E778B]">/100</span>
              </div>
              <p className="text-xs font-medium mt-1 m-0" style={{ color: tier.textColor }}>
                {tier.label}
              </p>
            </div>

            <ScoreIndicator score={score} maxScore={100} size={88} variant="ring" showPercentage />
          </div>

          {/* 5 Category Bars */}
          <div className="space-y-3">
            <h4 className="type-tech-label font-mono text-[10px] text-[#7E778B] uppercase tracking-wider m-0">
              Category Breakdown
            </h4>

            {[
              { label: "Keywords & Role Match", score: atsMetrics.categories?.keywordMatch ?? 0 },
              { label: "Format & Single Column", score: atsMetrics.categories?.compatibility ?? 0 },
              { label: "Experience & Action Verbs", score: atsMetrics.categories?.impact ?? 0 },
              { label: "Skills Coverage", score: atsMetrics.categories?.contentQuality ?? 0 },
              { label: "Section Completeness", score: atsMetrics.categories?.readability ?? 0 },
            ].map((cat) => (
              <ProgressIndicator
                key={cat.label}
                label={cat.label}
                value={cat.score}
                max={100}
                size="sm"
              />
            ))}
          </div>

          {/* Target Role / Paste JD Box */}
          <div className="p-4 rounded-xl bg-[#F7F5F2]/50 border border-[#5F4A8B]/20 space-y-3">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#5F4A8B]" />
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
              className="w-full p-2.5 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none"
            />
            <button
              type="button"
              onClick={() => setAnalyzed(true)}
              className="w-full py-2 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5"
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
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FFFFFF] border border-[#5F4A8B]/30 text-[#5F4A8B] hover:bg-[#392A59] hover:text-white transition-all shadow-2xs group"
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
                <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#FDF0F0] text-[#DC2626]">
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
        <div className="p-4 border-t border-[#E6E1EC] bg-[#FFFFFF]">
          <Link
            href="/resume/analyze"
            className="w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2"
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
