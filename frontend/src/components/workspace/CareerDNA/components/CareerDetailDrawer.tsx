"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Target,
  Award,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Briefcase,
  Mic,
  FileText,
  LayoutTemplate,
  ChevronRight,
  Sparkles,
  DollarSign,
  Activity,
  ShieldCheck,
  Flame,
} from "lucide-react";
import { PersonalizedCareerPath } from "@/src/store/useCareerProfileStore";

interface CareerDetailDrawerProps {
  career: PersonalizedCareerPath | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectAsTargetRole?: (role: string) => void;
}

export function CareerDetailDrawer({
  career,
  isOpen,
  onClose,
  onSelectAsTargetRole,
}: CareerDetailDrawerProps) {
  if (!isOpen || !career) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white rounded-3xl border border-[#E5E7EB] shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex items-start justify-between gap-4 sticky top-0 bg-white/95 backdrop-blur-xs z-10">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-bold uppercase tracking-wider">
                  Career Intelligence Profile
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs font-semibold text-slate-500">{career.domain}</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 m-0 leading-tight">
                {career.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition border-none bg-transparent cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Fit Score Spotlight Banner */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-[#FAF8FF] to-purple-50/40 border border-[#6941F5]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[#17143F] flex items-center gap-1.5">
                  <Award size={14} />
                  <span>Profile Synergy Score</span>
                </div>
                <div className="text-sm text-slate-700">
                  Calibrated against your verified skills, education, and achievements.
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-3xl font-black text-[#17143F]">
                  {career.matchScore}%
                </div>
                <div className="text-[10px] font-bold text-emerald-700 uppercase">
                  {career.matchTier}
                </div>
              </div>
            </div>

            {/* Overview / What this career involves */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 m-0">
                Career Overview &amp; Role Scope
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed m-0 bg-[#F4F6F9] p-4 rounded-2xl border border-slate-200/80">
                A <strong>{career.title}</strong> specializes in driving strategic execution within <strong>{career.domain}</strong>. Typical entry positions include {career.typicalEntryRoles.join(", ")}.
              </p>
            </div>

            {/* Why You Fit Checklist */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 m-0 flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-600" />
                <span>Why Your Profile Fits This Direction</span>
              </h4>
              <div className="space-y-2">
                {career.whyItMatches.map((reason, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/70 text-xs text-slate-800 flex items-start gap-2"
                  >
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills You Have vs Skills to Develop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <div className="text-xs font-bold text-emerald-800 uppercase flex items-center justify-between">
                  <span>Verified Skills You Have</span>
                  <span className="text-[10px] font-bold text-emerald-600">✓ In Resume</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {career.skillsYouHave.map((sk, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-xs font-semibold"
                    >
                      ✓ {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <div className="text-xs font-bold text-amber-800 uppercase flex items-center justify-between">
                  <span>Skill Gaps to Develop</span>
                  <span className="text-[10px] font-bold text-amber-600">⚡ High ROI</span>
                </div>
                <div className="space-y-1.5">
                  {career.skillsToDevelop.map((sk, idx) => (
                    <div key={idx} className="text-xs text-slate-800">
                      <div className="font-semibold text-slate-900">• {sk.name}</div>
                      <div className="text-[10px] text-slate-500 pl-2.5">{sk.why}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Market Position & Entry Difficulty */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
              <div className="p-3.5 rounded-2xl bg-[#F4F6F9] border border-slate-200 space-y-1">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Hiring Demand</div>
                <div className="text-base font-black text-emerald-700 flex items-center justify-center gap-1">
                  <Flame size={14} /> High Demand
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F4F6F9] border border-slate-200 space-y-1">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Competition</div>
                <div className="text-base font-black text-navy-950">Moderate</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F4F6F9] border border-slate-200 space-y-1 col-span-2 sm:col-span-1">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Entry Difficulty</div>
                <div className="text-base font-black text-purple-700">Accessible</div>
              </div>
            </div>

            {/* Career Growth Timeline */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 m-0">
                Typical Career Growth Progression
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                {career.growthPath5Year.map((stage, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#F4F6F9] border border-slate-200/80 space-y-1 text-xs">
                    <div className="text-[10px] font-bold text-[#17143F] uppercase">{stage.year}</div>
                    <div className="font-black text-slate-900 truncate">{stage.role}</div>
                    <div className="text-[11px] font-bold text-emerald-700">{stage.salary}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Connected Hyrevix Cross-Page Action Hub */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#FAF5F7] to-white border-2 border-[#6941F5]/20 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#17143F]">
                <Sparkles size={14} />
                <span>Connected Hyrevix Ecosystem Actions</span>
              </div>
              <p className="text-xs text-slate-600 m-0">
                Take direct action for <strong>{career.title}</strong> across specialized Hyrevix modules:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
                <Link
                  href={`/jobs?q=${encodeURIComponent(career.title)}`}
                  className="p-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition flex items-center justify-between no-underline shadow-2xs"
                >
                  <div className="flex items-center gap-1.5">
                    <Briefcase size={14} className="text-[#17143F]" />
                    <span>Explore Jobs</span>
                  </div>
                  <ChevronRight size={13} className="text-slate-400" />
                </Link>

                <Link
                  href={`/interview?role=${encodeURIComponent(career.title)}`}
                  className="p-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition flex items-center justify-between no-underline shadow-2xs"
                >
                  <div className="flex items-center gap-1.5">
                    <Mic size={14} className="text-purple-600" />
                    <span>Prep Interview</span>
                  </div>
                  <ChevronRight size={13} className="text-slate-400" />
                </Link>

                <Link
                  href="/resume-ai"
                  className="p-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition flex items-center justify-between no-underline shadow-2xs"
                >
                  <div className="flex items-center gap-1.5">
                    <FileText size={14} className="text-navy-900" />
                    <span>Tailor Resume</span>
                  </div>
                  <ChevronRight size={13} className="text-slate-400" />
                </Link>

                <Link
                  href="/templates"
                  className="p-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition flex items-center justify-between no-underline shadow-2xs"
                >
                  <div className="flex items-center gap-1.5">
                    <LayoutTemplate size={14} className="text-amber-600" />
                    <span>View Templates</span>
                  </div>
                  <ChevronRight size={13} className="text-slate-400" />
                </Link>
              </div>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-100 bg-slate-50/50 rounded-b-3xl flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Close Intelligence
            </button>

            {onSelectAsTargetRole && (
              <button
                type="button"
                onClick={() => {
                  onSelectAsTargetRole(career.title);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-bold transition shadow-xs border-none cursor-pointer flex items-center gap-1.5"
              >
                <Target size={13} />
                <span>Set as Active Radar Direction</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
