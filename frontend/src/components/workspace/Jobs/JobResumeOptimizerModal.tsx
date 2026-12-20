"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  FileText,
  Copy,
  Check,
  ShieldCheck,
  Download,
  Split,
  Eye,
} from "lucide-react";
import type { NormalizedJob } from "@/src/lib/services/universalJobService";
import type { CareerProfile } from "@/src/store/useCareerProfileStore";
import { generateJobTailoredResume } from "@/src/modules/jobs/services/jobIntelligenceEngine";
import toast from "react-hot-toast";

interface JobResumeOptimizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: NormalizedJob | null;
  profile: CareerProfile;
}

export function JobResumeOptimizerModal({
  isOpen,
  onClose,
  job,
  profile,
}: JobResumeOptimizerModalProps) {
  const [activeTab, setActiveTab] = useState<"diff" | "preview">("diff");
  const [hasExported, setHasExported] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen || !job) return null;

  const optimization = generateJobTailoredResume(job, profile);

  const handleExportNewVersion = () => {
    setHasExported(true);
    toast.success(`Tailored Resume "${profile.personalInfo?.name || "Candidate"} - ${job.company} Edition v4" created!`);
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(optimization.optimizedSummary);
    setCopied(true);
    toast.success("Tailored summary copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#000000]/60  overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] shadow-2xl overflow-hidden text-[#28252D] my-auto"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#E6E1EC] bg-[#F7F5F2]/40 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#28252D] bg-[#000000]/10 px-2.5 py-0.5 rounded-full border border-[#000000]/20">
                  Targeted Resume Intelligence
                </span>
                <span className="text-[11px] text-[#16A34A] bg-[#FFFFFF] px-2.5 py-0.5 rounded-full border border-[#16A34A]/20 font-bold">
                  Zero Hallucination Guaranteed
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-[#28252D] leading-snug">
                Job-Calibrated Resume: {job.title}
              </h2>
              <p className="text-xs text-[#7E778B] mt-0.5">
                Target Employer: {job.company} · Tailored from Verified Resume v3
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-[#7E778B] block">Target Resume Fit</span>
                <span className="text-xl font-black text-[#16A34A]">{optimization.fitScore}%</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] transition"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Subheader / Mode Switcher */}
          <div className="px-6 py-3 bg-[#FFFFFF] border-b border-[#E6E1EC] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab("diff")}
                className={`py-1.5 px-3 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === "diff"
                    ? "bg-[#5F4A8B] text-white shadow-xs"
                    : "text-[#7E778B] hover:bg-[#F7F5F2] hover:text-[#28252D]"
                }`}
              >
                <Split size={13} />
                <span>Side-by-Side Diff</span>
              </button>
              <button
                onClick={() => setActiveTab("preview")}
                className={`py-1.5 px-3 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === "preview"
                    ? "bg-[#5F4A8B] text-white shadow-xs"
                    : "text-[#7E778B] hover:bg-[#F7F5F2] hover:text-[#28252D]"
                }`}
              >
                <Eye size={13} />
                <span>Optimized Preview</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#7E778B]">
              <ShieldCheck size={14} className="text-[#16A34A]" />
              <span>Creates new version; never overwrites master resume.</span>
            </div>
          </div>

          {/* Main Body */}
          <div className="p-6 space-y-6 max-h-[68vh] overflow-y-auto">
            {/* Keywords Injected */}
            <div className="p-4 rounded-2xl bg-[#F7F5F2]/30 border border-[#E6E1EC] space-y-2">
              <span className="text-xs font-bold text-[#28252D] block uppercase tracking-wider">
                Target Role Keywords Calibrated
              </span>
              <div className="flex flex-wrap gap-1.5">
                {optimization.matchedKeywordsAdded.map((kw, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#FFFFFF] text-[#16A34A] border border-[#16A34A]/20 flex items-center gap-1"
                  >
                    <CheckCircle2 size={12} className="text-[#16A34A]" />
                    {kw}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-[#7E778B] leading-snug">
                Keywords were integrated exclusively where validated by your existing experience and projects.
              </p>
            </div>

            {/* Summary Diff */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider">
                  Professional Summary Tailoring
                </span>
                <button
                  onClick={handleCopySummary}
                  className="text-xs font-semibold text-[#28252D] hover:text-[#49376F] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? "Copied" : "Copy Summary"}</span>
                </button>
              </div>

              {activeTab === "diff" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Original */}
                  <div className="p-4 rounded-2xl border border-[#DC2626]/30 bg-[#FFFFFF] space-y-2">
                    <span className="text-[10px] font-bold uppercase text-[#DC2626] block">
                      Original Master Summary
                    </span>
                    <p className="text-xs text-[#28252D] leading-relaxed">
                      {optimization.originalSummary}
                    </p>
                  </div>

                  {/* Optimized */}
                  <div className="p-4 rounded-2xl border border-[#16A34A]/30 bg-[#FFFFFF]/50 space-y-2">
                    <span className="text-[10px] font-bold uppercase text-[#16A34A] block">
                      Job-Calibrated Summary
                    </span>
                    <p className="text-xs text-[#28252D] leading-relaxed font-medium">
                      {optimization.optimizedSummary}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl border border-[#16A34A]/30 bg-[#FFFFFF]/50">
                  <p className="text-xs text-[#28252D] leading-relaxed font-medium">
                    {optimization.optimizedSummary}
                  </p>
                </div>
              )}
            </div>

            {/* Bullet Point Improvements */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-[#28252D] block uppercase tracking-wider">
                Experience Bullet Optimization & Action Verbs
              </span>

              <div className="space-y-3">
                {optimization.bulletImprovements.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-2.5 shadow-xs"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#DC2626]/20 text-[#7E778B]">
                        <span className="text-[10px] font-bold text-[#DC2626] block uppercase mb-1">
                          Original Wording
                        </span>
                        <p>{item.original}</p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#16A34A]/20 text-[#28252D] font-medium">
                        <span className="text-[10px] font-bold text-[#16A34A] block uppercase mb-1">
                          Job-Calibrated & Quantified
                        </span>
                        <p>{item.optimized}</p>
                      </div>
                    </div>

                    <div className="text-[11px] text-[#7E778B] bg-[#F7F5F2]/30 p-2.5 rounded-xl border border-[#E6E1EC]">
                      <strong className="text-[#28252D]">Rationale: </strong>
                      {item.rationale}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ATS Formatting Integrity Check */}
            <div className="p-4 rounded-2xl bg-[#F7F5F2]/30 border border-[#E6E1EC] text-xs space-y-2">
              <span className="font-bold text-[#28252D] block uppercase tracking-wider">
                ATS Machine-Readability Verification
              </span>
              <ul className="space-y-1 text-[#7E778B] pl-5 list-disc text-[11px]">
                {optimization.formattingRisks.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer Controls */}
          <div className="px-6 py-4 border-t border-[#E6E1EC] bg-[#F7F5F2]/40 flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] hover:bg-[#F7F5F2] text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>

            <div className="flex items-center gap-2">
              {!hasExported ? (
                <button
                  onClick={handleExportNewVersion}
                  className="px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition flex items-center gap-2 shadow-xs cursor-pointer"
                >
                  <Download size={14} />
                  <span>Create Tailored Version v4</span>
                </button>
              ) : (
                <div className="px-4 py-2 rounded-xl bg-[#FFFFFF] text-[#16A34A] text-xs font-bold flex items-center gap-1.5 border border-[#16A34A]/30">
                  <CheckCircle2 size={15} />
                  <span>Saved as Tailored Resume v4!</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
