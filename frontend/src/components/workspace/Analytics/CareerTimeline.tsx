"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, CheckCircle2, Circle, Clock, ArrowRight,
  TrendingUp, Sparkles, Award, Zap, Play, Briefcase
} from "lucide-react";

interface Milestone {
  id: string;
  stage: string;
  title: string;
  timeframe: string;
  status: "Completed" | "Current" | "Upcoming";
  description: string;
  xp: number;
}

const MILESTONES: Milestone[] = [
  {
    id: "m1",
    stage: "Today",
    title: "Resume Analyzed",
    timeframe: "Completed",
    status: "Completed",
    description: "Initial profile scans completed, baseline ATS score verified at 78%.",
    xp: 100
  },
  {
    id: "m2",
    stage: "Skill Upgrade",
    title: "TypeScript & Next.js Basics",
    timeframe: "Completed",
    status: "Completed",
    description: "Successfully mastered advanced TypeScript patterns and Next.js App Router.",
    xp: 250
  },
  {
    id: "m3",
    stage: "Certification",
    title: "AWS Certified Developer",
    timeframe: "Current",
    status: "Current",
    description: "Presently going through cloud developer fundamentals preparation (65% done).",
    xp: 800
  },
  {
    id: "m4",
    stage: "Project",
    title: "Build Dockerized Microservice",
    timeframe: "Next Week",
    status: "Upcoming",
    description: "Assemble a multi-tier modular container infrastructure featuring Redis cache layer.",
    xp: 450
  },
  {
    id: "m5",
    stage: "Interview",
    title: "Stripe Technical Screen",
    timeframe: "In 2 Weeks",
    status: "Upcoming",
    description: "Practice behavioral scenarios and system design rate limiting structures.",
    xp: 600
  },
  {
    id: "m6",
    stage: "Offer",
    title: "Backend Engineer Offer",
    timeframe: "Target: 1 Month",
    status: "Upcoming",
    description: "Secure targeted role position offering ₹18-24L base salary package.",
    xp: 1000
  },
  {
    id: "m7",
    stage: "Promotion",
    title: "Senior Backend Developer",
    timeframe: "Target: 1 Year",
    status: "Upcoming",
    description: "Continuous deployment growth to lead architect and technical design ownership.",
    xp: 2000
  }
];

export function CareerTimeline() {
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(MILESTONES[2]);

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#0A0A12] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[12px] font-bold text-white/70 uppercase tracking-wider">Career Timeline</h3>
          <p className="text-[10px] text-white/35 mt-0.5">Your interactive path to success</p>
        </div>
        <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          On Track
        </span>
      </div>

      {/* Timeline nodes */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-4 pt-2">
        {MILESTONES.map((stone, idx, arr) => {
          const isSelected = selectedMilestone?.id === stone.id;
          const isCompleted = stone.status === "Completed";
          const isCurrent = stone.status === "Current";

          return (
            <React.Fragment key={stone.id}>
              {/* Node */}
              <div className="flex flex-col items-center gap-1.5 shrink-0">
                <motion.button
                  onClick={() => setSelectedMilestone(stone)}
                  whileHover={{ scale: 1.1 }}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#7C3AED] bg-[#7C3AED]/20 shadow-[0_0_12px_rgba(124,58,237,0.4)]"
                      : isCompleted
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      : isCurrent
                      ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                      : "bg-white/[0.02] border-white/[0.08] text-white/30"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 size={15} />
                  ) : (
                    <span className="text-[10px] font-black">{idx + 1}</span>
                  )}
                </motion.button>
                <div className="text-center">
                  <span className={`text-[9px] font-bold block leading-none ${
                    isSelected ? "text-white" : "text-white/40"
                  }`}>
                    {stone.stage}
                  </span>
                  <span className="text-[8px] text-white/20 mt-0.5 block">{stone.timeframe}</span>
                </div>
              </div>

              {/* Line connector */}
              {idx < arr.length - 1 && (
                <div className={`flex-1 h-0.5 rounded-full min-w-[24px] shrink-0 ${
                  isCompleted ? "bg-emerald-500/30" : "bg-white/[0.05]"
                }`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Detailed Milestone Panel */}
      <AnimatePresence mode="wait">
        {selectedMilestone && (
          <motion.div
            key={selectedMilestone.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-xl bg-white/[0.02] border border-white/[0.05] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[9px] font-mono uppercase tracking-wider text-white/30">
                  {selectedMilestone.stage}
                </span>
                <span className="text-[9px] font-mono text-[#C9A96E]">+{selectedMilestone.xp} XP</span>
              </div>
              <h4 className="text-[13px] font-bold text-white leading-snug">{selectedMilestone.title}</h4>
              <p className="text-[11.5px] text-white/45 mt-1 leading-relaxed max-w-xl">{selectedMilestone.description}</p>
            </div>

            <div className="shrink-0 flex items-center gap-2">
              {selectedMilestone.status === "Current" && (
                <Link
                  href={selectedMilestone.stage === "Interview" ? "/interview" : "/learning-roadmap"}
                  className="no-underline"
                >
                  <button
                    type="button"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] active:bg-[#3A2692] text-white text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer border-none shadow-xs"
                  >
                    <Play size={11} /> Continue prep
                  </button>
                </Link>
              )}
              {selectedMilestone.status === "Upcoming" && (
                <span className="text-[10px] font-bold text-white/35 bg-white/[0.04] border border-white/[0.07] px-3 py-1.5 rounded-xl">
                  Locked
                </span>
              )}
              {selectedMilestone.status === "Completed" && (
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl">
                  Verified
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
