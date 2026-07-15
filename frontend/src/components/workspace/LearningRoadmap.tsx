"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Trophy, Zap, Shield, Key, Lock, CheckCircle2, ChevronRight, Play } from "lucide-react";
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
  const [xp, setXp] = useState<number>(350); // initial mocked XP points

  const roadmap = resumeData?.learningRoadmap || DEFAULT_ROADMAP;

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Overview Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/[0.04]">
        <div>
          <span className="tag-burgundy text-[9px] font-black uppercase tracking-widest mb-1.5 inline-block">Skill Path</span>
          <h1 className="font-display font-black text-3xl text-white mb-2 leading-none">Learning Roadmap</h1>
          <p className="text-xs text-text-muted">Gamified milestone checklist, target assessments, and portfolio validations.</p>
        </div>

        {/* XP Point indicator */}
        <div className="px-4 py-3 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center gap-3.5 shadow-lg">
          <Trophy size={16} className="text-amber-400" />
          <div>
            <span className="text-[8px] text-text-muted uppercase font-mono tracking-wider block">Your Experience</span>
            <span className="text-sm font-display font-black text-white">{xp} XP Earned</span>
          </div>
        </div>
      </div>

      {/* Vertical Stepper Roadmap */}
      <div className="max-w-4xl mx-auto w-full flex flex-col gap-6 relative pl-6 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-0.5 before:bg-white/[0.03]">
        {roadmap.map((step: any, idx: number) => {
          const isCompleted = idx === 0 || idx === 1; // mocked completed states
          const isActive = idx === 2; // mocked active step
          const isLocked = idx > 2;

          return (
            <motion.div
              key={step.week}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className={`relative pl-8 transition-all duration-300 ${
                isLocked ? "opacity-50" : "opacity-100"
              }`}
            >
              {/* Stepper Node Icon */}
              <div
                className={`absolute -left-[27px] top-1 w-7 h-7 rounded-full border flex items-center justify-center text-xs transition-all z-10 ${
                  isCompleted
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                    : isActive
                    ? "bg-burgundy border-burgundy-light/60 text-white shadow-[0_0_12px_rgba(122,27,62,0.4)] animate-pulse"
                    : "bg-[#09090D] border-white/[0.06] text-text-faint"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 size={13} strokeWidth={2.5} />
                ) : isLocked ? (
                  <Lock size={10} />
                ) : (
                  <span className="font-mono text-[9px] font-bold">{step.week}</span>
                )}
              </div>

              {/* Main week block card */}
              <div
                className={`card-glass rounded-2xl p-5 border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 transition-all ${
                  isActive ? "border-burgundy-light/30 bg-burgundy/5" : "border-white/[0.05]"
                }`}
                style={{ background: "rgba(12,12,17,0.4)" }}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3.5 mb-2">
                    <span className={`text-[9px] uppercase font-mono font-bold px-2 py-0.5 rounded ${
                      isActive ? "bg-burgundy text-white" : "bg-white/[0.03] text-text-muted"
                    }`}>
                      Week {step.week}
                    </span>
                    <span className="text-[10px] text-text-muted font-mono">{step.duration}</span>
                    <span className="text-[10px] text-emerald-400 font-mono">+{step.xp} XP</span>
                  </div>

                  <h3 className="font-heading font-bold text-[14px] text-white mb-2 leading-none">
                    {step.title}
                  </h3>
                  <p className="text-[11.5px] text-text-muted leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>

                {/* Right side interaction buttons */}
                <div className="shrink-0">
                  {isCompleted ? (
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 font-mono">
                      Completed
                    </span>
                  ) : isActive ? (
                    <button
                      onClick={() => setXp(prev => prev + 50)}
                      className="btn-primary flex items-center gap-2 text-[10.5px] !px-4 !py-2 cursor-pointer no-underline"
                    >
                      <Play size={10} className="fill-current" />
                      Start Lesson
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-text-faint font-mono uppercase tracking-wider">
                      <Lock size={9} />
                      Locked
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
