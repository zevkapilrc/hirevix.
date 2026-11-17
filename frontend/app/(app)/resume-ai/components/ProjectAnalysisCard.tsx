"use client";

import React, { useState } from "react";
import { FolderGit2, CheckCircle2, AlertTriangle, Sparkles, ExternalLink, Wand2 } from "lucide-react";
import type { ProjectAnalysis } from "@/src/modules/resume-ai/types";

interface ProjectAnalysisCardProps {
  projects: ProjectAnalysis[];
  onFixWithAI?: (sectionType: string, content: string) => void;
}

export const ProjectAnalysisCard: React.FC<ProjectAnalysisCardProps> = ({ projects, onFixWithAI }) => {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  if (!projects || projects.length === 0) {
    return (
      <div className="p-8 rounded-3xl bg-[#0C0C10] border border-white/10 text-center space-y-3">
        <FolderGit2 className="w-8 h-8 text-rose-400 mx-auto" />
        <h3 className="text-base font-bold text-white">No Projects Section Detected</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Adding 2-3 technical projects with repository links, tech stack details, and outcomes significantly boosts your score.
        </p>
      </div>
    );
  }

  const currentProject = projects[activeProjectIdx] || projects[0];

  return (
    <div className="space-y-6">
      {/* Top Project Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/5">
        {projects.map((proj, idx) => (
          <button
            key={idx}
            onClick={() => setActiveProjectIdx(idx)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeProjectIdx === idx
                ? "bg-[#1B1535] text-white shadow-md shadow-[#1B1535]/40"
                : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>{proj.projectName || `Project ${idx + 1}`}</span>
            <span className="px-1.5 py-0.5 rounded bg-black/40 text-[10px] font-mono">
              {proj.score}/100
            </span>
          </button>
        ))}
      </div>

      {/* Selected Project Card Detail */}
      <div className="p-6 rounded-3xl bg-[#0C0C10] border border-white/10 space-y-6">
        {/* Title & Score Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/5">
          <div>
            <h3 className="text-lg font-bold text-white">{currentProject.projectName}</h3>
            <span className="text-xs text-slate-400 font-mono">
              Technical Audit Score: {currentProject.score}/100
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border ${
                currentProject.score >= 80
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : currentProject.score >= 60
                  ? "bg-[#6941F5]/10 border-[#6941F5]/30 text-[#245FA8]"
                  : "bg-amber-500/10 border-amber-500/30 text-amber-400"
              }`}
            >
              {currentProject.score >= 80 ? "High Impact" : currentProject.score >= 60 ? "Good Depth" : "Needs Detail"}
            </span>
          </div>
        </div>

        {/* Strengths & Missing Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strengths */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Verified Strengths
            </span>
            {currentProject.strengths.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-slate-300">
                {currentProject.strengths.map((str, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500 italic">No specific strengths detected.</p>
            )}
          </div>

          {/* Missing Details */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> Missing Technical Details
            </span>
            {currentProject.missingDetails.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-slate-300">
                {currentProject.missingDetails.map((dt, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{dt}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-emerald-400 italic">All key details present.</p>
            )}
          </div>
        </div>

        {/* Original Description */}
        {currentProject.originalDescription && (
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Original Description
            </span>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-xs text-slate-300 font-mono leading-relaxed">
              {currentProject.originalDescription}
            </div>
          </div>
        )}

        {/* Improved Description & Fix With AI */}
        {currentProject.improvedDescription && (
          <div className="p-5 rounded-2xl bg-[#1B1535]/15 border border-[#1B1535]/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-rose-400" /> STAR-Optimized Project Description
              </span>

              {onFixWithAI && (
                <button
                  onClick={() =>
                    onFixWithAI("project", currentProject.originalDescription || currentProject.projectName)
                  }
                  className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <Wand2 className="w-3.5 h-3.5" /> Fix with AI
                </button>
              )}
            </div>

            <p className="text-xs text-slate-200 font-medium leading-relaxed">
              {currentProject.improvedDescription}
            </p>
            <p className="text-[10px] text-slate-400 italic">
              Note: This rewrite tightens wording using only information present in your resume.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
