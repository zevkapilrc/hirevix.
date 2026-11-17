"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  ArrowRight,
  ExternalLink,
  PlusCircle,
  Sparkles,
  Layers,
  MapPin,
  Briefcase,
  GraduationCap,
  FolderGit2,
} from "lucide-react";
import type { NormalizedJob } from "@/src/lib/services/universalJobService";
import type { MatchBreakdownDetail } from "@/src/modules/jobs/services/jobIntelligenceEngine";
import toast from "react-hot-toast";

interface JobMatchExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: NormalizedJob | null;
  matchDetail: MatchBreakdownDetail | null;
  onAddToCareerPath?: (skill: string) => void;
}

export function JobMatchExplanationModal({
  isOpen,
  onClose,
  job,
  matchDetail,
  onAddToCareerPath,
}: JobMatchExplanationModalProps) {
  if (!isOpen || !job || !matchDetail) return null;

  const handleAddSkill = (skill: string) => {
    if (onAddToCareerPath) {
      onAddToCareerPath(skill);
    } else {
      toast.success(`"${skill}" added to your Career Path!`);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1B1535]/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] shadow-2xl overflow-hidden text-[#1B1535] my-auto"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#E7E3F5] bg-[#EEE9E0]/40 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#120D2B] bg-[#120D2B]/10 px-2.5 py-0.5 rounded-full border border-[#120D2B]/20">
                  Explainable Match Diagnostics
                </span>
                <span className="text-[11px] text-[#6B6585] font-mono">CALIBRATED AGAINST VERIFIED PROFILE</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#1B1535] leading-snug">
                Why You Match: {job.title}
              </h2>
              <p className="text-xs text-[#6B6585] mt-0.5">
                {job.company} · {job.location} · {job.workMode}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-[#6B6585] block">Profile Alignment</span>
                <span className="text-xl font-black text-[#16A34A]">{matchDetail.overallAlignment}%</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-[#6B6585] hover:text-[#1B1535] hover:bg-[#EEE9E0] transition"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
            {/* 6-Dimension Breakdown */}
            <div>
              <span className="text-xs font-bold text-[#1B1535] block mb-2.5 uppercase tracking-wider">
                Alignment Factor Breakdown
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-[#EEE9E0]/30 border border-[#E7E3F5]">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#6B6585] font-medium flex items-center gap-1.5">
                      <Layers size={13} className="text-[#120D2B]" /> Skills Overlap
                    </span>
                    <span className="font-bold text-[#1B1535]">{matchDetail.skillsScore}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EEE9E0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#16A34A] rounded-full" style={{ width: `${matchDetail.skillsScore}%` }} />
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#EEE9E0]/30 border border-[#E7E3F5]">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#6B6585] font-medium flex items-center gap-1.5">
                      <Briefcase size={13} className="text-[#120D2B]" /> Experience Fit
                    </span>
                    <span className="font-bold text-[#1B1535]">{matchDetail.experienceScore}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EEE9E0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#16A34A] rounded-full" style={{ width: `${matchDetail.experienceScore}%` }} />
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#EEE9E0]/30 border border-[#E7E3F5]">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#6B6585] font-medium flex items-center gap-1.5">
                      <FolderGit2 size={13} className="text-[#120D2B]" /> Project Relevance
                    </span>
                    <span className="font-bold text-[#1B1535]">{matchDetail.projectScore}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EEE9E0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#16A34A] rounded-full" style={{ width: `${matchDetail.projectScore}%` }} />
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#EEE9E0]/30 border border-[#E7E3F5]">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#6B6585] font-medium flex items-center gap-1.5">
                      <GraduationCap size={13} className="text-[#120D2B]" /> Education Fit
                    </span>
                    <span className="font-bold text-[#1B1535]">{matchDetail.educationScore}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EEE9E0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#16A34A] rounded-full" style={{ width: `${matchDetail.educationScore}%` }} />
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#EEE9E0]/30 border border-[#E7E3F5]">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#6B6585] font-medium flex items-center gap-1.5">
                      <ShieldCheck size={13} className="text-[#120D2B]" /> Target Role Goal
                    </span>
                    <span className="font-bold text-[#1B1535]">{matchDetail.roleScore}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EEE9E0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#16A34A] rounded-full" style={{ width: `${matchDetail.roleScore}%` }} />
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#EEE9E0]/30 border border-[#E7E3F5]">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#6B6585] font-medium flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#120D2B]" /> Location Fit
                    </span>
                    <span className="font-bold text-[#1B1535]">{matchDetail.locationScore}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EEE9E0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#16A34A] rounded-full" style={{ width: `${matchDetail.locationScore}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Why You Match Bulleted Highlights */}
            {matchDetail.whyYouMatch.length > 0 && (
              <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#16A34A]/20 text-xs space-y-2">
                <span className="font-bold text-[#16A34A] flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#16A34A]" /> Key Evidence Factors
                </span>
                <ul className="space-y-1.5 text-[#1B1535] leading-relaxed pl-5 list-disc">
                  {matchDetail.whyYouMatch.map((reason, idx) => (
                    <li key={idx}>{reason}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* 2-Column Job Requirement vs Your Profile Matrix */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#1B1535] uppercase tracking-wider">
                  Job Requirement vs Your Profile
                </span>
                <span className="text-[11px] text-[#6B6585]">
                  {matchDetail.jobReadiness.skillsDetectedRatio} Required Skills Detected
                </span>
              </div>

              <div className="rounded-2xl border border-[#E7E3F5] overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#EEE9E0]/40 border-b border-[#E7E3F5] text-[11px] font-bold text-[#6B6585] uppercase tracking-wider">
                      <th className="py-2.5 px-4">Role Requirement</th>
                      <th className="py-2.5 px-4">Importance</th>
                      <th className="py-2.5 px-4">Your Profile Status</th>
                      <th className="py-2.5 px-4 text-right">Alignment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E3F5]">
                    {matchDetail.requirementsMatrix.map((row, idx) => (
                      <tr key={idx} className={row.isMatch ? "bg-[#FFFCF7]" : "bg-[#FAF8FF]/30"}>
                        <td className="py-2.5 px-4 font-semibold text-[#1B1535]">{row.skill}</td>
                        <td className="py-2.5 px-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              row.requirementType === "Required"
                                ? "bg-[#EEE9E0] text-[#1B1535]"
                                : "bg-[#120D2B]/8 text-[#120D2B]"
                            }`}
                          >
                            {row.requirementType}
                          </span>
                        </td>
                        <td className="py-2.5 px-4">
                          <span
                            className={`inline-flex items-center gap-1 font-medium ${
                              row.isMatch ? "text-[#16A34A]" : "text-[#D97706]"
                            }`}
                          >
                            {row.isMatch ? (
                              <CheckCircle2 size={13} className="text-[#16A34A]" />
                            ) : (
                              <AlertTriangle size={13} className="text-[#D97706]" />
                            )}
                            {row.userStatus}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              row.isMatch
                                ? "bg-[#FAF8FF] text-[#16A34A] border border-[#16A34A]/20"
                                : "bg-[#FAF8FF] text-[#D97706] border border-[#D97706]/25"
                            }`}
                          >
                            {row.isMatch ? "Satisfied" : "Skill Gap"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* How to Close the Gap Section */}
            {matchDetail.gapPlans.length > 0 && (
              <div className="space-y-3">
                <span className="text-xs font-bold text-[#1B1535] block uppercase tracking-wider">
                  How to Close Priority Skill Gaps
                </span>

                <div className="space-y-3">
                  {matchDetail.gapPlans.map((gap, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#FFFCF7] border border-[#E7E3F5] space-y-3 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                          <h4 className="text-xs font-bold text-[#1B1535]">{gap.skill} Gap</h4>
                          <span className="text-[10px] font-bold uppercase text-[#6B6585]">
                            {gap.isRequired ? "Required Skill" : "Preferred Skill"}
                          </span>
                        </div>
                        <button
                          onClick={() => handleAddSkill(gap.skill)}
                          className="text-xs font-bold text-[#120D2B] hover:text-[#0A1F5C] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <PlusCircle size={13} />
                          Add to Career Path
                        </button>
                      </div>

                      {gap.learningResource && (
                        <div className="p-3 rounded-xl bg-[#EEE9E0]/30 border border-[#E7E3F5] flex items-center justify-between text-xs">
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-bold text-[#120D2B] block uppercase">
                              Recommended Free Course
                            </span>
                            <span className="font-bold text-[#1B1535] block">{gap.learningResource.title}</span>
                            <span className="text-[11px] text-[#6B6585]">
                              {gap.learningResource.provider} · {gap.learningResource.duration} ·{" "}
                              <span className="text-[#16A34A] font-semibold">{gap.learningResource.freeStatus}</span>
                            </span>
                          </div>
                          <a
                            href={gap.learningResource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-xl bg-[#FFFCF7] border border-[#E7E3F5] hover:bg-[#EEE9E0] text-[#1B1535] text-xs font-bold flex items-center gap-1 shrink-0"
                          >
                            <span>Learn</span>
                            <ExternalLink size={12} />
                          </a>
                        </div>
                      )}

                      <div className="text-[11px] text-[#6B6585] space-y-1">
                        <p>
                          <strong className="text-[#1B1535]">Practice Goal: </strong>
                          {gap.practicePrompt}
                        </p>
                        <p>
                          <strong className="text-[#1B1535]">Recommended Project: </strong>
                          {gap.recommendedProject}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[#E7E3F5] bg-[#EEE9E0]/40 flex items-center justify-between">
            <span className="text-xs text-[#6B6585] font-medium">
              Profile Alignment reflects verified data. Hirevix does not predict hiring probability.
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] text-xs font-bold transition shadow-xs cursor-pointer"
            >
              Close Diagnostics
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
