"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Award,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Target,
  Briefcase,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import { PersonalizedCareerPath } from "@/src/store/useCareerProfileStore";

interface BestCareerMatchCardProps {
  paths: PersonalizedCareerPath[];
  onExploreCareer: (path: PersonalizedCareerPath) => void;
  onSelectTargetRole?: (role: string) => void;
}

export function BestCareerMatchCard({
  paths,
  onExploreCareer,
  onSelectTargetRole,
}: BestCareerMatchCardProps) {
  if (!paths || paths.length === 0) return null;

  return (
    <section className="bg-white rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#17143F] mb-1">
            <Target size={13} />
            <span>AI Career Direction Matching</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
            Your Strongest Career Directions
          </h2>
          <p className="text-xs text-slate-500 mt-1 m-0">
            Ranked by multi-vector profile compatibility, academic foundation, and verified skills.
          </p>
        </div>

        <span className="text-xs font-bold text-slate-500 bg-[#F4F6F9] px-3 py-1.5 rounded-xl border border-slate-200 self-start sm:self-auto">
          Top {paths.slice(0, 4).length} Recommended Trajectories
        </span>
      </div>

      {/* Career Directions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paths.slice(0, 3).map((path, idx) => {
          const isPrimary = idx === 0;

          return (
            <div
              key={path.id || idx}
              className={`rounded-3xl border p-6 transition-all duration-300 flex flex-col justify-between space-y-5 relative ${
                isPrimary
                  ? "bg-gradient-to-b from-[#FFF9FA] to-white border-2 border-[#6941F5]/40 shadow-sm ring-2 ring-[#6941F5]/10"
                  : "bg-[#F4F6F9] border-slate-200/80 hover:border-slate-300 hover:bg-white"
              }`}
            >
              <div className="space-y-4">
                
                {/* Header Tag & Fit Score */}
                <div className="flex items-start justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${
                    isPrimary
                      ? "bg-[#6941F5] text-white"
                      : "bg-purple-100 text-purple-800"
                  }`}>
                    {isPrimary ? "⭐ Primary Best Fit" : `Direction 0${idx + 1}`}
                  </span>

                  <span className="text-sm font-black text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                    {path.matchScore}% Fit
                  </span>
                </div>

                {/* Title & Domain */}
                <div>
                  <h3 className="text-lg font-black text-slate-900 m-0 leading-snug">
                    {path.title}
                  </h3>
                  <div className="text-xs text-slate-500 mt-1 font-medium">
                    Domain: <strong className="text-slate-700">{path.domain}</strong>
                  </div>
                </div>

                {/* Why It Fits */}
                <div className="space-y-1 pt-2 border-t border-slate-200/60">
                  <div className="text-[11px] font-bold text-slate-700">Why it fits your profile:</div>
                  <p className="text-xs text-slate-600 leading-relaxed m-0">
                    {path.whyItMatches[0] || "Strong synergy with your core competencies and coursework."}
                  </p>
                </div>

                {/* Key Strengths vs Main Gap */}
                <div className="space-y-2 pt-1 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-800 uppercase">Key Strengths:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {path.skillsYouHave.slice(0, 3).map((sk, i) => (
                        <span key={i} className="text-[10.5px] font-semibold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200/60">
                          ✓ {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-amber-800 uppercase">Main Skill Gap:</span>
                    <div className="text-xs font-semibold text-slate-800 mt-0.5">
                      ⚠ {path.skillsToDevelop[0]?.name || "Advanced Specialized Tooling"}
                    </div>
                  </div>
                </div>

                {/* Long-Term Potential */}
                <div className="pt-2 border-t border-slate-200/60 text-xs text-slate-600 flex items-center justify-between">
                  <span>5-Yr Senior Scale:</span>
                  <strong className="text-emerald-800 font-bold">
                    {path.growthPath5Year[path.growthPath5Year.length - 1]?.salary || "₹14L - ₹24L LPA"}
                  </strong>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onExploreCareer(path)}
                  className="flex-1 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-[#E5E7EB] text-slate-800 text-xs font-bold transition flex items-center justify-center gap-1 shadow-2xs cursor-pointer"
                >
                  <span>Explore Career</span>
                  <ChevronRight size={13} />
                </button>

                {onSelectTargetRole && (
                  <button
                    type="button"
                    onClick={() => onSelectTargetRole(path.title)}
                    className="p-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white transition shadow-xs cursor-pointer border-none"
                    title="Set as active radar target"
                  >
                    <Target size={14} />
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
