"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { VisualizationCard } from "@/src/components/visualizations";

export function AIExecutiveBrief() {
  const profile = useCareerProfileStore((s) => s.profile);
  const analysisResult = useResumeAIStore((s) => s.analysisResult);

  const roleName =
    profile?.currentRole ||
    (profile?.targetRoles && profile.targetRoles[0]) ||
    "your target role";

  const missingSkills = Array.isArray(profile?.missingSkills) ? profile.missingSkills : [];
  const primaryGap = missingSkills.length > 0 ? missingSkills[0] : null;

  const atsScore =
    typeof analysisResult?.atsScore === "number"
      ? analysisResult.atsScore
      : typeof analysisResult?.overallScore === "number"
      ? analysisResult.overallScore
      : null;

  const recommendations = [
    primaryGap
      ? {
          text: `Address missing skill gap: ${primaryGap} to strengthen target role alignment.`,
          action: "Open Skill Gap",
          link: "/career/skill-gap",
        }
      : {
          text: `Compare your verified skill inventory against target requirements for ${roleName}.`,
          action: "Open Skill Gap",
          link: "/career/skill-gap",
        },
    {
      text: `Audit keyword and section formatting alignment against your target role description.`,
      action: "Tailor Resume",
      link: "/resume/tailor",
    },
    {
      text: `Practice technical and behavioral interview rubrics calibrated for ${roleName}.`,
      action: "Practice Interview",
      link: "/interview/mock",
    },
  ];

  return (
    <VisualizationCard ariaLabel="AI Executive Brief" className="h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={14} className="text-[#5F4A8B]" />
          <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.12em] text-[#5F4A8B]">
            Executive Brief
          </span>
        </div>

        <h3 className="type-section-heading font-heading font-semibold text-base text-[#28252D] mb-2 leading-snug m-0">
          ATS Quality &amp; Career Match Summary
        </h3>

        <p className="type-body text-xs text-[#575163] leading-relaxed mb-4 m-0">
          {atsScore !== null ? (
            <>
              Based on your latest analyzed resume, your deterministic ATS readiness stands at{" "}
              <strong className="type-dashboard-number font-semibold text-[#5F4A8B] tabular-nums">
                {atsScore}%
              </strong>{" "}
              for <strong className="font-medium text-[#28252D]">{roleName}</strong>.
            </>
          ) : (
            <>
              Upload and analyze a resume for{" "}
              <strong className="font-medium text-[#28252D]">{roleName}</strong> to compute a deterministic ATS readiness brief.
            </>
          )}
        </p>
      </div>

      <div className="space-y-2">
        <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#7E778B] block">
          Next Actions
        </span>
        {recommendations.map((rec, i) => (
          <div
            key={i}
            className="flex items-start gap-2.5 text-xs text-[#575163] p-2.5 rounded-xl bg-[#F7FAF9] border border-[#E5EEEC]"
          >
            <div className="w-5 h-5 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center shrink-0 mt-0.5 type-dashboard-number text-[10px] font-semibold">
              {i + 1}
            </div>
            <div className="flex-1 leading-relaxed">
              {rec.text}{" "}
              <Link
                href={rec.link}
                className="text-[#5F4A8B] font-semibold hover:underline inline-flex items-center gap-0.5 ml-1 no-underline"
              >
                {rec.action} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </VisualizationCard>
  );
}
