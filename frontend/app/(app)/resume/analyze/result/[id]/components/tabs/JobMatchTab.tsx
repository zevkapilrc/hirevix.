"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  GraduationCap,
  ArrowRight,
  Target,
} from "lucide-react";
import {
  VisualizationCard,
  ChartHeader,
  ScoreIndicator,
  InsightBreakdown,
  type InsightRequirementItem,
} from "@/src/components/visualizations";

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

  const breakdownItems: InsightRequirementItem[] = filteredRequirements.map((req) => ({
    label: req.skill,
    status: req.found ? "matched" : req.required ? "missing" : "partial",
    tag: req.required ? "Must Have" : "Nice to Have",
    evidence: req.found && req.where ? `Found in: ${req.where}` : undefined,
    detail: !req.found
      ? req.suggestion || "Add verified evidence of this capability to strengthen alignment."
      : undefined,
  }));

  return (
    <div className="space-y-6">
      {!jdProvided && (
        <VisualizationCard ariaLabel="Target Job Description Input">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#5F4A8B]" />
              <h3 className="type-section-heading font-heading text-base font-semibold text-[#28252D] m-0">
                Provide Target Job Description for Precise Matching
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#7E778B] m-0">
              Currently comparing against role criteria on record. Paste the target job description to highlight missing must-have requirements.
            </p>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <textarea
              rows={3}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste job description requirements or responsibilities here..."
              className="w-full text-sm rounded-xl p-3 bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] placeholder-[#7E778B]/60 focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
            />
            <div className="flex justify-end">
              <button
                onClick={() => {
                  if (jdText.trim()) setJdProvided(true);
                }}
                disabled={!jdText.trim()}
                className="type-button px-4 py-2 rounded-xl text-xs font-semibold bg-[#5F4A8B] text-white hover:bg-[#113A2E] disabled:opacity-50 transition-colors flex items-center gap-2 cursor-pointer border-none"
              >
                <Target className="w-4 h-4" />
                Analyze Against Job Description
              </button>
            </div>
          </div>
        </VisualizationCard>
      )}

      {/* Match Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <VisualizationCard ariaLabel="Role Fit Alignment" className="flex items-center gap-5">
          <ScoreIndicator
            score={overallMatch}
            maxScore={100}
            size={84}
            variant="ring"
            showPercentage
          />
          <div className="min-w-0">
            <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.1em] text-[#7E778B]">
              Role Fit Alignment
            </span>
            <h4 className="font-heading text-base font-semibold text-[#28252D] mt-0.5 m-0">
              {overallMatch >= 80
                ? "Strong Candidate Fit"
                : overallMatch >= 60
                ? "Competitive Alignment"
                : "Developing Alignment"}
            </h4>
            <p className="text-xs text-[#7E778B] mt-1 m-0">
              Matched{" "}
              <strong className="type-dashboard-number font-semibold text-[#28252D] tabular-nums">
                {matchedCount}
              </strong>{" "}
              of{" "}
              <strong className="type-dashboard-number font-semibold text-[#28252D] tabular-nums">
                {totalCount}
              </strong>{" "}
              tracked criteria
            </p>
          </div>
        </VisualizationCard>

        <VisualizationCard ariaLabel="Experience Fit">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#5F4A8B]" />
              <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.1em] text-[#7E778B]">
                Experience Fit
              </span>
            </div>
            <span
              className={`text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${
                experienceFit.match === "full"
                  ? "bg-[#ECF4F1] text-[#5F4A8B] border-[#C5DBD2]"
                  : experienceFit.match === "partial"
                  ? "bg-[#FEF7EC] text-[#B45309] border-[#F3D9B1]"
                  : "bg-[#FEF2F2] text-[#B42318] border-[#FECACA]"
              }`}
            >
              {experienceFit.match === "full"
                ? "Meets Requirement"
                : experienceFit.match === "partial"
                ? "Partial Match"
                : "Gap Detected"}
            </span>
          </div>
          <div className="space-y-1 text-xs">
            <div className="text-[#7E778B]">
              Required: <span className="text-[#28252D] font-medium">{experienceFit.required}</span>
            </div>
            <div className="text-[#7E778B]">
              Detected: <span className="text-[#28252D] font-medium">{experienceFit.actual}</span>
            </div>
            <p className="text-xs text-[#7E778B] mt-2 pt-2 border-t border-[#E5EEEC] leading-relaxed m-0">
              {experienceFit.note}
            </p>
          </div>
        </VisualizationCard>

        <VisualizationCard ariaLabel="Education Fit">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#5F4A8B]" />
              <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.1em] text-[#7E778B]">
                Education Fit
              </span>
            </div>
            <span
              className={`text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${
                educationFit.match === "full"
                  ? "bg-[#ECF4F1] text-[#5F4A8B] border-[#C5DBD2]"
                  : "bg-[#FEF7EC] text-[#B45309] border-[#F3D9B1]"
              }`}
            >
              {educationFit.match === "full" ? "Direct Match" : "Alternative Path"}
            </span>
          </div>
          <div className="space-y-1 text-xs">
            <div className="text-[#7E778B]">
              Required: <span className="text-[#28252D] font-medium">{educationFit.required}</span>
            </div>
            <div className="text-[#7E778B]">
              Detected: <span className="text-[#28252D] font-medium">{educationFit.actual}</span>
            </div>
            <p className="text-xs text-[#7E778B] mt-2 pt-2 border-t border-[#E5EEEC] leading-relaxed m-0">
              {educationFit.note}
            </p>
          </div>
        </VisualizationCard>
      </div>

      {/* Requirements Checklist */}
      <VisualizationCard ariaLabel="Skill and Competency Requirements Breakdown">
        <ChartHeader
          eyebrow="JD REQUIREMENT TRACEABILITY"
          title="Skill & Competency Requirements Breakdown"
          subtitle="Verified against keywords detected across Experience, Skills, and Projects."
          provenance="Verified Evidence"
          actions={
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC]">
              <button
                onClick={() => setFilter("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  filter === "all"
                    ? "bg-[#FFFFFF] text-[#28252D] shadow-2xs"
                    : "text-[#7E778B] hover:text-[#28252D]"
                }`}
              >
                All ({requirements.length})
              </button>
              <button
                onClick={() => setFilter("missing")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  filter === "missing"
                    ? "bg-[#FFFFFF] text-[#B42318] shadow-2xs"
                    : "text-[#7E778B] hover:text-[#28252D]"
                }`}
              >
                Missing ({requirements.filter((r) => !r.found).length})
              </button>
              <button
                onClick={() => setFilter("required")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  filter === "required"
                    ? "bg-[#FFFFFF] text-[#5F4A8B] shadow-2xs"
                    : "text-[#7E778B] hover:text-[#28252D]"
                }`}
              >
                Must-Have ({requirements.filter((r) => r.required).length})
              </button>
            </div>
          }
        />

        <InsightBreakdown items={breakdownItems} />

        {filteredRequirements.some((r) => !r.found) && (
          <div className="mt-4 pt-3 border-t border-[#E5EEEC] flex justify-end">
            <Link
              href="/resume/builder"
              className="type-button inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#ECF4F1] text-[#5F4A8B] hover:bg-[#5F4A8B] hover:text-white transition-colors no-underline"
            >
              Address Missing Skills in Resume Builder
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </VisualizationCard>
    </div>
  );
}
