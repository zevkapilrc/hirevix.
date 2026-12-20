"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Mic,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  HelpCircle,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";
import type { NormalizedJob } from "@/src/lib/services/universalJobService";
import type { CareerProfile } from "@/src/store/useCareerProfileStore";
import { generateJobInterviewQuestions } from "@/src/modules/jobs/services/jobIntelligenceEngine";

interface JobInterviewPrepModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: NormalizedJob | null;
  profile: CareerProfile;
}

export function JobInterviewPrepModal({
  isOpen,
  onClose,
  job,
  profile,
}: JobInterviewPrepModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  if (!isOpen || !job) return null;

  const questions = generateJobInterviewQuestions(job, profile);
  const categories = ["All", "Technical Architecture", "Project Deep-Dive", "Role Scenario", "Behavioral & Integrity"];

  const filteredQuestions = selectedCategory === "All"
    ? questions
    : questions.filter((q) => q.category === selectedCategory);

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
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#000000]/10 border border-[#000000]/20 text-[#28252D] flex items-center justify-center shrink-0">
                <Mic size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#28252D] bg-[#000000]/10 px-2.5 py-0.5 rounded-full border border-[#000000]/20">
                    Job-Specific Interview Intelligence
                  </span>
                  <span className="text-[11px] text-[#7E778B] font-mono">EVIDENCE-GROUNDED</span>
                </div>
                <h2 className="text-xl font-extrabold text-[#28252D]">
                  Interview Preparation: {job.title}
                </h2>
                <p className="text-xs text-[#7E778B] mt-0.5">
                  Anticipated questions calibrated to {job.company}&apos;s required tech stack and your verified resume.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] transition"
            >
              <X size={18} />
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="px-6 py-3 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-1.5 px-3 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#5F4A8B] text-white shadow-xs"
                    : "text-[#7E778B] hover:bg-[#F7F5F2] hover:text-[#28252D]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Question List */}
          <div className="p-6 space-y-4 max-h-[68vh] overflow-y-auto">
            {filteredQuestions.map((q, idx) => (
              <div
                key={q.id}
                className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-3 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#F7F5F2] text-[#28252D]">
                    {q.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#7E778B]">Q0{idx + 1}</span>
                </div>

                <h3 className="text-sm font-bold text-[#28252D] leading-snug">
                  {q.question}
                </h3>

                <p className="text-xs text-[#7E778B] bg-[#F7F5F2]/30 p-2.5 rounded-xl border border-[#E6E1EC] leading-relaxed">
                  <strong className="text-[#28252D]">Interviewer Intent: </strong>
                  {q.context}
                </p>

                <div className="text-xs text-[#16A34A] bg-[#FFFFFF] p-2.5 rounded-xl border border-[#16A34A]/20 flex items-start gap-2">
                  <Lightbulb size={14} className="text-[#16A34A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#16A34A] block text-[11px] uppercase tracking-wider">
                      Recommended Focus Angle:
                    </strong>
                    <span className="leading-snug text-[11.5px] text-[#28252D]">{q.targetFocus}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Controls */}
          <div className="px-6 py-4 border-t border-[#E6E1EC] bg-[#F7F5F2]/40 flex items-center justify-between">
            <span className="text-xs text-[#7E778B]">
              Practice speaking your answers with live AI feedback.
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] hover:bg-[#F7F5F2] text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
              <Link
                href={`/interview?role=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}`}
                className="px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition flex items-center gap-2 shadow-xs no-underline"
              >
                <Mic size={14} />
                <span>Start Mock Interview</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
