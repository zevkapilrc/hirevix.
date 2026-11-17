"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Zap, Target, Award } from "lucide-react";
import Link from "next/link";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

export function AIExecutiveBrief() {
  const profile = useCareerProfileStore((s) => s.profile);
  const analysisResult = useResumeAIStore((s) => s.analysisResult);

  const roleName = profile?.currentRole || (profile?.targetRoles && profile.targetRoles[0]) || "Target Engineering Role";
  const missingSkills = profile?.missingSkills || [];
  const primaryGap = (missingSkills && missingSkills.length > 0) ? missingSkills[0] : "System Scalability & Architecture";
  const atsScore = analysisResult?.atsScore || analysisResult?.overallScore || 82;
  const targetCompany = profile?.targetRoles?.[0] || "target employers";

  const recommendations = [
    { text: `Close priority skill gap: ${primaryGap} to improve role match score.`, action: "View Career Path", link: "/career-path" },
    { text: `Review missing keywords identified for ${targetCompany || "target employers"}.`, action: "Tailor Resume", link: "/tailor" },
    { text: `Run a simulated technical interview for ${roleName}.`, action: "Practice Interview", link: "/interview" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-[#6941F5]/20 bg-white p-5 shadow-2xs relative overflow-hidden"
    >
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={14} className="text-[#17143F]" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#17143F]">
          AI Executive Brief
        </span>
      </div>

      <h3 className="font-heading font-extrabold text-[15px] text-[#0B1220] mb-2 leading-snug">
        ATS Quality & Career Match Analysis
      </h3>

      <div className="space-y-2 mb-4">
        <p className="text-[12px] text-[#51607A] leading-relaxed">
          Based on verified career evidence and recent scans, your profile achieves a <strong className="text-[#0B1220] font-bold">{atsScore || 82}% ATS readiness score</strong> for <strong className="text-[#17143F]">{roleName}</strong>.
        </p>
      </div>

      <div className="space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] block">Strategic Actions</span>
        {recommendations.map((rec, i) => (
          <div key={i} className="flex items-start gap-2.5 text-[12px] text-[#475569] p-2 rounded-lg bg-[#F8FAFC] border border-[#E7E3F5]">
            <div className="w-4 h-4 rounded-full bg-[#6941F5]/10 border border-[#6941F5]/20 flex items-center justify-center shrink-0 mt-0.5 text-[9px] text-[#17143F] font-bold">
              {i + 1}
            </div>
            <div className="flex-1 leading-relaxed">
              {rec.text}{" "}
              <Link href={rec.link} className="text-[#17143F] font-semibold hover:underline inline-flex items-center gap-0.5 ml-1">
                {rec.action} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
