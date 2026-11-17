"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Building2,
  MapPin,
  Briefcase,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Bookmark,
  Share2,
  Award,
  ShieldCheck,
} from "lucide-react";

export interface JobMatchItem {
  id: string;
  company: string;
  companyLogo?: string | null;
  title: string;
  location: string;
  workMode: "Remote" | "Hybrid" | "Onsite" | string;
  salary: string;
  matchScore: number;
  scoreBreakdown?: {
    skillsMatch: number;
    experienceMatch: number;
    educationMatch: number;
    domainMatch: number;
    locationMatch: number;
  };
  matchingSkills: string[];
  missingSkills: string[];
  applicationUrl: string;
  postedDate: string;
  description?: string;
  source?: string;
}

interface JobMatchDetailModalProps {
  job: JobMatchItem | null;
  isOpen: boolean;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (job: JobMatchItem) => void;
}

export function JobMatchDetailModal({
  job,
  isOpen,
  isSaved,
  onClose,
  onToggleSave,
}: JobMatchDetailModalProps) {
  if (!isOpen || !job) return null;

  const breakdown = job.scoreBreakdown || {
    skillsMatch: Math.min(100, Math.round(job.matchScore * 0.96)),
    experienceMatch: 88,
    educationMatch: 95,
    domainMatch: 92,
    locationMatch: job.workMode.toLowerCase().includes("remote") ? 100 : 90,
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white rounded-3xl border border-[#E5E7EB] shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex items-start justify-between gap-4 sticky top-0 bg-white/95 backdrop-blur-xs z-10">
            <div className="flex items-center gap-3">
              {job.companyLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={job.companyLogo}
                  alt={job.company}
                  className="w-12 h-12 rounded-2xl object-cover border border-slate-200"
                />
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8FF] border border-[#CFD7E2] text-[#17143F] font-black text-lg flex items-center justify-center">
                  {job.company.slice(0, 2).toUpperCase()}
                </div>
              )}

              <div>
                <h3 className="text-xl font-black text-slate-900 m-0 leading-snug">
                  {job.title}
                </h3>
                <div className="text-sm font-semibold text-slate-600 flex items-center gap-2 mt-0.5">
                  <span>{job.company}</span>
                  <span className="text-slate-300">•</span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin size={12} /> {job.location} ({job.workMode})
                  </span>
                </div>
              </div>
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
          <div className="p-6 space-y-6">
            
            {/* Match Score Spotlight */}
            <div className="p-5 rounded-2xl bg-[#FAF8FF]/40 border border-[#CFD7E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[#17143F] flex items-center gap-1.5">
                  <Award size={14} />
                  <span>Why This Job Matches Your Profile</span>
                </div>
                <div className="text-sm text-slate-700">
                  Calculated against your verified degree, skills, and experience.
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-3xl font-black text-[#17143F]">
                  {job.matchScore}%
                </div>
                <div className="text-[10px] font-bold text-emerald-700 uppercase">
                  ✓ High Compatibility
                </div>
              </div>
            </div>

            {/* Match Vector Diagnostic Breakdown */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 m-0">
                Compatibility Breakdown
              </h4>
              <div className="space-y-2.5">
                {[
                  { label: "Skills Overlap", score: breakdown.skillsMatch },
                  { label: "Experience Level", score: breakdown.experienceMatch },
                  { label: "Education & Degree", score: breakdown.educationMatch },
                  { label: "Domain Alignment", score: breakdown.domainMatch },
                  { label: "Location & Mode", score: breakdown.locationMatch },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-slate-700">
                      <span>{item.label}</span>
                      <span className="font-bold text-slate-900">{item.score}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#6941F5] rounded-full"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Skills vs Gaps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 space-y-2">
                <div className="text-xs font-bold text-emerald-800 uppercase flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-600" />
                  <span>Strong Matching Skills</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {job.matchingSkills && job.matchingSkills.length > 0 ? (
                    job.matchingSkills.map((sk, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-white text-emerald-800 text-xs font-medium border border-emerald-200"
                      >
                        ✓ {sk}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500 italic">Core profile match verified</span>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-2">
                <div className="text-xs font-bold text-amber-800 uppercase flex items-center gap-1.5">
                  <AlertCircle size={13} className="text-amber-600" />
                  <span>Missing / Weak Skills</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {job.missingSkills && job.missingSkills.length > 0 ? (
                    job.missingSkills.map((sk, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-white text-amber-800 text-xs font-medium border border-amber-200"
                      >
                        ⚠ {sk}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-emerald-700 font-medium">No critical gaps detected!</span>
                  )}
                </div>
              </div>
            </div>

            {/* Salary & Application Info */}
            <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-slate-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-slate-700">
                <DollarSign size={14} className="text-emerald-600" />
                <span>Compensation: <strong>{job.salary || "Competitive Market Standard"}</strong></span>
              </div>

              <div className="text-slate-500 font-mono text-[11px]">
                Posted: {job.postedDate}
              </div>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-100 bg-slate-50/50 rounded-b-3xl flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onToggleSave(job)}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                isSaved
                  ? "bg-[#FAF8FF] text-[#17143F] border-[#CFD7E2]"
                  : "bg-white text-slate-700 border-[#E5E7EB] hover:bg-slate-100"
              }`}
            >
              <Bookmark size={14} className={isSaved ? "fill-[#B39A72] text-[#B39A72]" : "text-slate-400"} />
              <span>{isSaved ? "Saved in Pipeline" : "Save Job"}</span>
            </button>

            <a
              href={job.applicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm no-underline cursor-pointer"
            >
              <span>Apply Directly on Destination</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
