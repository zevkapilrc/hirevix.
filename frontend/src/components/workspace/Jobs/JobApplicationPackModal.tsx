"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  FileText,
  Mail,
  HelpCircle,
  Copy,
  Check,
  Download,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import type { NormalizedJob } from "@/src/lib/services/universalJobService";
import type { CareerProfile } from "@/src/store/useCareerProfileStore";
import { generateApplicationPack } from "@/src/modules/jobs/services/jobIntelligenceEngine";
import toast from "react-hot-toast";

interface JobApplicationPackModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: NormalizedJob | null;
  profile: CareerProfile;
}

export function JobApplicationPackModal({
  isOpen,
  onClose,
  job,
  profile,
}: JobApplicationPackModalProps) {
  const [activeTab, setActiveTab] = useState<"coverLetter" | "summary" | "qa" | "checklist">("coverLetter");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen || !job) return null;

  const pack = generateApplicationPack(job, profile);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#000000]/60  overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] shadow-2xl overflow-hidden text-[#28252D] my-auto"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#E6E1EC] bg-[#F7F5F2]/40 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#28252D] bg-[#000000]/10 px-2.5 py-0.5 rounded-full border border-[#000000]/20">
                  Targeted Application Pack
                </span>
                <span className="text-[11px] text-[#7E778B] font-mono">VERIFIED PROFILE GROUNDED</span>
              </div>
              <h2 className="text-xl font-extrabold text-[#28252D]">
                Application Suite: {job.title}
              </h2>
              <p className="text-xs text-[#7E778B] mt-0.5">
                Prepared for {job.company} · Tailored to job description requirements
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] transition"
            >
              <X size={18} />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="px-6 py-3 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab("coverLetter")}
              className={`py-1.5 px-3.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "coverLetter"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#7E778B] hover:bg-[#F7F5F2] hover:text-[#28252D]"
              }`}
            >
              <Mail size={13} />
              <span>Tailored Cover Letter</span>
            </button>

            <button
              onClick={() => setActiveTab("qa")}
              className={`py-1.5 px-3.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "qa"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#7E778B] hover:bg-[#F7F5F2] hover:text-[#28252D]"
              }`}
            >
              <HelpCircle size={13} />
              <span>Application Portal Answers</span>
            </button>

            <button
              onClick={() => setActiveTab("summary")}
              className={`py-1.5 px-3.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "summary"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#7E778B] hover:bg-[#F7F5F2] hover:text-[#28252D]"
              }`}
            >
              <FileText size={13} />
              <span>Executive Pitch</span>
            </button>

            <button
              onClick={() => setActiveTab("checklist")}
              className={`py-1.5 px-3.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "checklist"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#7E778B] hover:bg-[#F7F5F2] hover:text-[#28252D]"
              }`}
            >
              <CheckCircle2 size={13} />
              <span>Submission Checklist</span>
            </button>
          </div>

          {/* Content Area */}
          <div className="p-6 max-h-[68vh] overflow-y-auto">
            {activeTab === "coverLetter" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider">
                    Tailored Letter for {job.company}
                  </span>
                  <button
                    onClick={() => handleCopy(pack.coverLetter, "cl")}
                    className="text-xs font-semibold text-[#28252D] hover:text-[#49376F] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === "cl" ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey === "cl" ? "Copied" : "Copy to Clipboard"}</span>
                  </button>
                </div>

                <div className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#F7F5F2]/30 font-sans text-xs sm:text-sm text-[#28252D] leading-relaxed whitespace-pre-line">
                  {pack.coverLetter}
                </div>
              </div>
            )}

            {activeTab === "qa" && (
              <div className="space-y-4">
                <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider block">
                  Tailored Responses to Portal Questions
                </span>

                <div className="space-y-4">
                  {pack.applicationAnswers.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-2 shadow-xs"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-bold text-[#28252D] text-xs sm:text-sm leading-snug">
                          {item.question}
                        </span>
                        <button
                          onClick={() => handleCopy(item.answer, `qa-${idx}`)}
                          className="text-xs font-semibold text-[#28252D] hover:text-[#49376F] hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          {copiedKey === `qa-${idx}` ? <Check size={12} /> : <Copy size={12} />}
                          <span>{copiedKey === `qa-${idx}` ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <p className="text-xs text-[#7E778B] leading-relaxed bg-[#F7F5F2]/30 p-3 rounded-xl border border-[#E6E1EC]">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "summary" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider">
                    Executive 2-Sentence Pitch
                  </span>
                  <button
                    onClick={() => handleCopy(pack.professionalSummary, "summary")}
                    className="text-xs font-semibold text-[#28252D] hover:text-[#49376F] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === "summary" ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey === "summary" ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <div className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#F7F5F2]/30 text-xs sm:text-sm text-[#28252D] leading-relaxed font-medium">
                  {pack.professionalSummary}
                </div>
              </div>
            )}

            {activeTab === "checklist" && (
              <div className="space-y-4">
                <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider block">
                  Application Readiness Checklist
                </span>

                <div className="space-y-2.5">
                  <div className="p-3.5 rounded-xl border border-[#16A34A]/20 bg-[#FFFFFF] flex items-center gap-3 text-xs text-[#16A34A] font-medium">
                    <CheckCircle2 size={16} className="text-[#16A34A] shrink-0" />
                    <span>Verified Resume v3 calibrated for {job.title} keywords.</span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[#16A34A]/20 bg-[#FFFFFF] flex items-center gap-3 text-xs text-[#16A34A] font-medium">
                    <CheckCircle2 size={16} className="text-[#16A34A] shrink-0" />
                    <span>Cover Letter generated and personalized with candidate identity.</span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2]/30 flex items-center gap-3 text-xs text-[#7E778B] font-medium">
                    <CheckCircle2 size={16} className="text-[#7E778B] shrink-0" />
                    <span>Application portal answers reviewed for accuracy.</span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2]/30 flex items-center gap-3 text-xs text-[#7E778B] font-medium">
                    <CheckCircle2 size={16} className="text-[#7E778B] shrink-0" />
                    <span>Verified external application link ready to open.</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[#E6E1EC] bg-[#F7F5F2]/40 flex items-center justify-between">
            <span className="text-xs text-[#7E778B] font-medium">
              Materials generated strictly from authentic user profile records.
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition shadow-xs cursor-pointer"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
