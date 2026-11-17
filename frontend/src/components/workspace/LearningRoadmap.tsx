"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, CheckCircle2, Lock, Play } from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";

const DEFAULT_ROADMAP = [
  {
    week: 1,
    title: "System Design Foundations",
    description: "Study horizontal vs vertical scaling, load balancers, client routing structures, and caching layers.",
    type: "learn",
    locked: false,
    duration: "6 hours",
    xp: 150
  },
  {
    week: 2,
    title: "Mono-repo & Package Governance",
    description: "Build a multi-package code system workspace using Turborepo or yarn workspaces.",
    type: "project",
    locked: false,
    duration: "10 hours",
    xp: 250
  },
  {
    week: 3,
    title: "Deployment & CI/CD Pipeline Mock",
    description: "Demonstrate pipeline actions, Docker containerization structures, and GitHub actions test matrices.",
    type: "assessment",
    locked: true,
    duration: "4 hours",
    xp: 200
  },
  {
    week: 4,
    title: "AWS Cloud Practitioner Cert prep",
    description: "AWS cloud storage tiers, security bounds, serverless functions (lambda) architectures.",
    type: "cert",
    locked: true,
    duration: "12 hours",
    xp: 500
  },
  {
    week: 5,
    title: "Fullstack Portfolio Assembly",
    description: "Launch your living portfolio site integrating parsing OCR loops and custom database adapters.",
    type: "portfolio",
    locked: true,
    duration: "15 hours",
    xp: 600
  },
  {
    week: 6,
    title: "Technical Mock Interview Arena",
    description: "Complete 3 speech interview simulation cycles testing distributed system design capabilities.",
    type: "ready",
    locked: true,
    duration: "8 hours",
    xp: 400
  }
];

export function LearningRoadmap() {
  const { resumeData } = useResume();
  const [xp, setXp] = useState<number>(350);

  const roadmap = resumeData?.learningRoadmap || DEFAULT_ROADMAP;

  return (
    <div className="p-6 sm:p-8 max-w-[1720px] mx-auto flex flex-col gap-8 text-[#F5F1F2]">
      {/* Overview Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#261A20]">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#160D12] text-[#A91F42] border border-[#542033] mb-2 inline-block">
            ✦ Career Growth Milestones
          </span>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-[#F5F1F2] mb-1">
            Learning &amp; Upskilling Roadmap
          </h1>
          <p className="text-xs text-[#A7A0A3]">
            Gamified milestone checklist, target assessments, and verified proof-of-work validations.
          </p>
        </div>

        {/* XP Point indicator with Champagne Accent */}
        <div className="px-4 py-2.5 rounded-[12px] bg-[#141114] border border-[#261A20] flex items-center gap-3.5 shadow-sm">
          <Trophy size={16} className="text-[#E0C58A]" />
          <div>
            <span className="text-[9px] text-[#706A6D] uppercase font-mono tracking-wider block">Candidate Experience</span>
            <span className="text-xs font-heading font-bold text-[#E0C58A]">{xp} XP Earned</span>
          </div>
        </div>
      </div>

      {/* Vertical Stepper Roadmap */}
      <div className="max-w-4xl mx-auto w-full flex flex-col gap-6 relative pl-6 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-0.5 before:bg-[#261A20]">
        {roadmap.map((step: any, idx: number) => {
          const isCompleted = idx === 0 || idx === 1;
          const isActive = idx === 2;
          const isLocked = idx > 2;

          return (
            <motion.div
              key={step.week}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`relative pl-8 transition-all duration-200 ${
                isLocked ? "opacity-45" : "opacity-100"
              }`}
            >
              {/* Stepper Node Icon */}
              <div
                className={`absolute -left-[27px] top-1 w-7 h-7 rounded-full border flex items-center justify-center text-xs transition-all z-10 ${
                  isCompleted
                    ? "bg-[#22C55E]/15 border-[#22C55E]/40 text-[#22C55E]"
                    : isActive
                    ? "bg-[#4A0D1C] border-[#7A1830] text-white shadow-[0_0_12px_rgba(169,29,66,0.5)] animate-pulse"
                    : "bg-[#0D0B0D] border-[#261A20] text-[#706A6D]"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 size={13} strokeWidth={2.5} />
                ) : isLocked ? (
                  <Lock size={10} />
                ) : (
                  <span className="font-mono text-[10px] font-bold">{step.week}</span>
                )}
              </div>

              {/* Main week block card */}
              <div
                className={`rounded-[14px] p-5 border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 transition-all duration-200 ${
                  isActive
                    ? "border-[#542033] bg-[#160D12] shadow-[0_0_24px_rgba(169,29,66,0.18)] ring-1 ring-[#7A1830]"
                    : "border-[#261A20] bg-[#141114] hover:border-[#7A1830]"
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full ${
                      isActive ? "bg-[#4A0D1C] text-[#F5F1F2] border border-[#7A1830]" : "bg-[#0D0B0D] text-[#A7A0A3] border border-[#261A20]"
                    }`}>
                      Week {step.week}
                    </span>
                    <span className="text-[10px] text-[#706A6D] font-mono">{step.duration}</span>
                    <span className="text-[10px] text-[#E0C58A] font-mono font-bold">+{step.xp} XP</span>
                  </div>

                  <h3 className="font-heading font-bold text-sm text-[#F5F1F2] mb-1.5 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#A7A0A3] leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>

                {/* Right side interaction buttons */}
                <div className="shrink-0">
                  {isCompleted ? (
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#22C55E] bg-[#22C55E]/10 border border-[#22C55E]/20 px-2.5 py-1 rounded-full">
                      ✓ Completed
                    </span>
                  ) : isActive ? (
                    <button
                      onClick={() => setXp(prev => prev + 50)}
                      className="hirevix-btn-primary h-[36px] px-4 text-xs font-semibold"
                    >
                      <Play size={10} className="fill-current" />
                      <span>Start Lesson</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#706A6D] uppercase tracking-wider bg-[#0D0B0D] px-2.5 py-1 rounded-full border border-[#261A20]">
                      <Lock size={10} />
                      <span>Locked</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
