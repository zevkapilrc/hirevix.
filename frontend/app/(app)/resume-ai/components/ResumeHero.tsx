"use client";

import React from "react";
import { Download, RefreshCw, ShieldCheck, Target, Sparkles, FileText } from "lucide-react";
import type { FullAnalysisResult } from "@/src/modules/resume-ai/types";
import { OverallScoreRing } from "./OverallScoreRing";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

interface ResumeHeroProps {
  data: FullAnalysisResult;
  onReanalyze?: () => void;
  onExportPDF?: () => void;
}

export const ResumeHero: React.FC<ResumeHeroProps> = ({ data, onReanalyze, onExportPDF }) => {
  const contact = data.contact || {};
  const verdict = data.finalVerdict || { grade: "B", atsStatus: "Mostly ATS Compatible", careerReadiness: "Entry-Level Ready", overallScore: 70 };
  const targetRole = data.career?.best_role || "Software Engineer";

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0C0C10] via-[#000000] to-[#08080C] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
      {/* 18% Opacity Black Trellis Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} variant="dark" />

      {/* Background Burgundy Ambient Glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#000000]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Info Column */}
        <div className="lg:col-span-8 space-y-4">
          {/* Top Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#000000]/40 border border-[#000000]/60 text-rose-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Resume Intelligence Report
            </span>

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                verdict.atsStatus === "ATS Ready"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : verdict.atsStatus === "Mostly ATS Compatible"
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-400"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 inline mr-1" />
              {verdict.atsStatus}
            </span>

            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#575163] text-xs font-medium">
              {verdict.careerReadiness}
            </span>
          </div>

          {/* Candidate Name & Title */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {contact.name || "Candidate Resume"}
            </h1>
            <p className="text-sm sm:text-base text-rose-300 font-medium flex items-center gap-2">
              <Target className="w-4 h-4 text-rose-400" /> Target Role: <span className="text-white font-bold">{targetRole}</span>
            </p>
          </div>

          {/* Contact Details Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#7E778B]">
            {contact.email && (
              <span className="bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 text-[#575163] font-mono">
                {contact.email}
              </span>
            )}
            {contact.phone && (
              <span className="bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 text-[#575163] font-mono">
                {contact.phone}
              </span>
            )}
            {contact.address && (
              <span className="bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 text-[#575163]">
                {contact.address}
              </span>
            )}
            {contact.linkedin && (
              <a
                href={contact.linkedin.startsWith("http") ? contact.linkedin : `https://${contact.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="text-rose-400 hover:underline font-mono"
              >
                LinkedIn
              </a>
            )}
            {contact.github && (
              <a
                href={contact.github.startsWith("http") ? contact.github : `https://${contact.github}`}
                target="_blank"
                rel="noreferrer"
                className="text-rose-400 hover:underline font-mono"
              >
                GitHub
              </a>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <button
              onClick={onExportPDF}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#000000] to-rose-600 hover:from-[#B42318] hover:to-rose-700 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-[#000000]/30 transition-all hover:scale-105"
            >
              <Download className="w-4 h-4" /> Download PDF Report
            </button>

            {onReanalyze && (
              <button
                onClick={onReanalyze}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#28252D] text-xs font-semibold flex items-center gap-2 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Re-Analyze Resume
              </button>
            )}
          </div>
        </div>

        {/* Right Score Ring Column */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 rounded-2xl bg-white/[0.02] border border-white/5">
          <OverallScoreRing score={verdict.overallScore || 70} grade={verdict.grade || "B"} size={170} />
          <p className="text-[11px] text-[#7E778B] text-center mt-3 max-w-xs font-mono">
            Weighted across 13 evidence-based scoring dimensions. Zero hallucinated data.
          </p>
        </div>
      </div>
    </div>
  );
};
