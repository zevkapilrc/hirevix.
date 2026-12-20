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
    <div className="p-6 sm:p-8 max-w-[1720px] mx-auto flex flex-col gap-8 text-[#E8DFF0]">
      {/* Overview Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#261A20]">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC] mb-2 inline-block">
            ✦ Career Growth Milestones
          </span>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-[#28252D] mb-1">
            Learning &amp; Upskilling Roadmap
          </h1>
          <p className="text-xs text-[#575163]">
            Gamified milestone checklist, target assessments, and verified proof-of-work validations.
          </p>
        </div>

        {/* XP Point indicator */}
        <div className="px-4 py-2.5 rounded-[12px] bg-[#FFFFFF] border border-[#E6E1EC] flex items-center gap-3.5 shadow-xs">
          <Trophy size={16} className="text-[#B77928]" />
          <div>
            <span className="text-[9px] text-[#7E778B] uppercase font-mono tracking-wider block">Candidate Experience</span>
            <span className="text-xs font-heading font-bold text-[#5F4A8B]">{xp} XP Earned</span>
          </div>
        </div>
      </div>

      {/* Vertical Stepper Roadmap */}
      <div className="max-w-4xl mx-auto w-full flex flex-col gap-6 relative pl-6 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E6E1EC]">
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
                isLocked ? "opacity-55" : "opacity-100"
              }`}
            >
              {/* Stepper Node Icon */}
              <div
                className={`absolute -left-[27px] top-1 w-7 h-7 rounded-full border flex items-center justify-center text-xs transition-all z-10 ${
                  isCompleted
                    ? "bg-[#ECF5F0] border-[#CBE3D6] text-[#287A55]"
                    : isActive
                    ? "bg-[#5F4A8B] border-[#5F4A8B] text-white shadow-sm"
                    : "bg-[#F7F5F2] border-[#E6E1EC] text-[#7E778B]"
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
                    ? "border-[#5F4A8B] bg-[#F7F5F2] shadow-sm ring-1 ring-[#E6E1EC]"
                    : "border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#E6E1EC]"
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full ${
                      isActive ? "bg-[#5F4A8B] text-white" : "bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]"
                    }`}>
                      Week {step.week}
                    </span>
                    <span className="text-[10px] text-[#575163] font-mono">{step.duration}</span>
                    <span className="text-[10px] text-[#5F4A8B] font-mono font-bold">+{step.xp} XP</span>
                  </div>

                  <h3 className="font-heading font-bold text-sm text-[#28252D] mb-1.5 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#575163] leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>

                {/* Right side interaction buttons */}
                <div className="shrink-0">
                  {isCompleted ? (
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#287A55] bg-[#ECF5F0] border border-[#CBE3D6] px-2.5 py-1 rounded-full">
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
                    <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#7E778B] uppercase tracking-wider bg-[#F7F5F2] px-2.5 py-1 rounded-full border border-[#E6E1EC]">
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
