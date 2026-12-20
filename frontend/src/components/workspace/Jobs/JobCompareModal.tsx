"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck } from "lucide-react";
import type { NormalizedJob } from "@/src/lib/services/universalJobService";
import type { CareerProfile } from "@/src/store/useCareerProfileStore";
import { calibrateJobMatch } from "@/src/modules/jobs/services/jobIntelligenceEngine";

interface JobCompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobs: NormalizedJob[];
  profile: CareerProfile;
  onSelectJob: (job: NormalizedJob) => void;
  onRemoveJob: (jobId: string) => void;
}

export function JobCompareModal({
  isOpen,
  onClose,
  jobs,
  profile,
  onSelectJob,
  onRemoveJob,
}: JobCompareModalProps) {
  if (!isOpen || jobs.length === 0) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#000000]/60  overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-5xl bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] shadow-2xl overflow-hidden text-[#28252D] my-auto"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#E6E1EC] bg-[#F7F5F2]/40 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#28252D] bg-[#000000]/10 px-2.5 py-0.5 rounded-full border border-[#000000]/20">
                Objective Opportunity Comparison
              </span>
              <h2 className="text-xl font-extrabold text-[#28252D] mt-1">
                Comparing {jobs.length} Selected Roles
              </h2>
              <p className="text-xs text-[#7E778B]">
                Objective evaluation against your verified competencies. Hirevix. does not designate an arbitrary &quot;best&quot;.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] transition"
            >
              <X size={18} />
            </button>
          </div>

          {/* Comparison Table */}
          <div className="p-6 overflow-x-auto max-h-[75vh]">
            <table className="w-full text-left text-xs border-collapse min-w-[650px]">
              <thead>
                <tr className="border-b border-[#E6E1EC]">
                  <th className="py-3 px-4 w-44 font-bold text-[#7E778B] uppercase tracking-wider text-[11px]">
                    Attribute
                  </th>
                  {jobs.map((job) => {
                    const match = calibrateJobMatch(job, profile);
                    return (
                      <th key={job.id} className="py-3 px-4 min-w-[220px]">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold text-[#28252D] leading-snug">{job.title}</h3>
                            <p className="text-xs text-[#7E778B] font-semibold">{job.company}</p>
                          </div>
                          <button
                            onClick={() => onRemoveJob(job.id)}
                            className="text-[#7E778B] hover:text-[#DC2626] transition p-1"
                            title="Remove from comparison"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#16A34A]/20 text-[#16A34A] font-bold text-xs">
                          <ShieldCheck size={13} className="text-[#16A34A]" />
                          <span>{match.overallAlignment}% Profile Alignment</span>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1EC]">
                {/* Location */}
                <tr>
                  <td className="py-3 px-4 font-bold text-[#7E778B] uppercase tracking-wider text-[10px]">Location</td>
                  {jobs.map((job) => (
                    <td key={job.id} className="py-3 px-4 font-semibold text-[#28252D]">
                      {job.location}
                    </td>
                  ))}
                </tr>

                {/* Work Mode */}
                <tr>
                  <td className="py-3 px-4 font-bold text-[#7E778B] uppercase tracking-wider text-[10px]">Work Mode</td>
                  {jobs.map((job) => (
                    <td key={job.id} className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#F7F5F2] text-[#28252D]">
                        {job.workMode || "Hybrid"}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Experience */}
                <tr>
                  <td className="py-3 px-4 font-bold text-[#7E778B] uppercase tracking-wider text-[10px]">Experience Level</td>
                  {jobs.map((job) => (
                    <td key={job.id} className="py-3 px-4 text-[#7E778B]">
                      {job.experienceLevel || "0-2 years"}
                    </td>
                  ))}
                </tr>

                {/* Salary */}
                <tr>
                  <td className="py-3 px-4 font-bold text-[#7E778B] uppercase tracking-wider text-[10px]">Disclosed Salary</td>
                  {jobs.map((job) => (
                    <td key={job.id} className="py-3 px-4 font-bold text-[#28252D]">
                      {job.salaryDisplay || "Salary not disclosed"}
                    </td>
                  ))}
                </tr>

                {/* Top Required Skills */}
                <tr>
                  <td className="py-3 px-4 font-bold text-[#7E778B] uppercase tracking-wider text-[10px]">Required Skills</td>
                  {jobs.map((job) => (
                    <td key={job.id} className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {(job.requiredSkills || []).map((sk, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#F7F5F2] text-[#28252D] border border-[#E6E1EC]">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Your Matching Skills */}
                <tr>
                  <td className="py-3 px-4 font-bold text-[#7E778B] uppercase tracking-wider text-[10px]">Your Matching Evidence</td>
                  {jobs.map((job) => {
                    const match = calibrateJobMatch(job, profile);
                    return (
                      <td key={job.id} className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {match.matchedEvidence.slice(0, 4).map((ev, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FFFFFF] text-[#16A34A] border border-[#16A34A]/20">
                              ✓ {ev.skill}
                            </span>
                          ))}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                {/* Skill Gaps */}
                <tr>
                  <td className="py-3 px-4 font-bold text-[#7E778B] uppercase tracking-wider text-[10px]">Identified Gaps</td>
                  {jobs.map((job) => {
                    const match = calibrateJobMatch(job, profile);
                    return (
                      <td key={job.id} className="py-3 px-4">
                        {match.missingSkills.length === 0 ? (
                          <span className="text-[11px] font-bold text-[#16A34A]">Zero Core Gaps Detected</span>
                        ) : (
                          <div className="flex flex-wrap gap-1">
                            {match.missingSkills.slice(0, 3).map((sk, idx) => (
                              <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#FFFFFF] text-[#5F4A8B] border border-[#D97706]/25">
                                ○ {sk}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>

                {/* Career Path Impact */}
                <tr>
                  <td className="py-3 px-4 font-bold text-[#7E778B] uppercase tracking-wider text-[10px]">Career Path Fit</td>
                  {jobs.map((job) => {
                    const match = calibrateJobMatch(job, profile);
                    return (
                      <td key={job.id} className="py-3 px-4 text-xs text-[#7E778B] leading-snug">
                        {match.careerPathImpact.trajectoryDelta}
                      </td>
                    );
                  })}
                </tr>

                {/* Action Row */}
                <tr>
                  <td className="py-4 px-4 font-bold text-[#7E778B] uppercase tracking-wider text-[10px]">Actions</td>
                  {jobs.map((job) => (
                    <td key={job.id} className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            onSelectJob(job);
                            onClose();
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition cursor-pointer"
                        >
                          View Job
                        </button>
                        <a
                          href={job.applyUrl || job.applicationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-xl border border-[#E6E1EC] hover:bg-[#F7F5F2] text-[#28252D] text-xs font-semibold inline-flex items-center gap-1"
                        >
                          <ExternalLink size={13} />
                        </a>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[#E6E1EC] bg-[#F7F5F2]/40 flex items-center justify-between">
            <span className="text-xs text-[#7E778B]">
              Comparing {jobs.length} of 3 maximum allowable roles.
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] hover:bg-[#F7F5F2] text-xs font-bold transition"
            >
              Done Comparing
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
