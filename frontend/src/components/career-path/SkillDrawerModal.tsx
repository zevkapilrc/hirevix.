"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Sparkles, BookOpen, PlayCircle, Code2, HelpCircle,
  CheckCircle2, ExternalLink, ArrowRight, ShieldCheck, Zap
} from "lucide-react";

export interface SkillDetail {
  name: string;
  category: string;
  currentMatch: number;
  importance: "Critical" | "High" | "Medium";
  targetRole: string;
  whyMatters: string;
  estimatedHours: string;
  impactScore: string;
  freeResources: Array<{
    title: string;
    platform: string;
    url: string;
    youtubeUrl: string;
    badge: "100% Free" | "Official Docs" | "Interactive Lab";
  }>;
  projectIdea: {
    title: string;
    description: string;
    techStack: string[];
    portfolioImpact: string;
  };
  interviewQuestions: Array<{
    question: string;
    sampleAnswerFramework: string;
  }>;
}

interface SkillDrawerModalProps {
  skill: SkillDetail | null;
  isOpen: boolean;
  onClose: () => void;
  onMarkLearned?: (skillName: string) => void;
}

export function SkillDrawerModal({
  skill,
  isOpen,
  onClose,
  onMarkLearned,
}: SkillDrawerModalProps) {
  if (!isOpen || !skill) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 ">
        
        {/* Backdrop click */}
        <div className="absolute inset-0" onClick={onClose} />

        {/* Slide-in Drawer */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="relative z-10 w-full max-w-2xl h-full bg-[#FFFFFF] border-l border-[#E6E1EC] text-[#28252D] shadow-2xl p-6 sm:p-8 overflow-y-auto space-y-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-[#E6E1EC] pb-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#FDF0F0] text-[#28252D] border border-[#F2D2D2]/50">
                  {skill.importance} Priority Gap
                </span>
                <span className="text-xs font-mono text-[#7E778B]">{skill.category}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#28252D] flex items-center gap-2">
                <span>{skill.name}</span>
                <span className="text-[#287A55] text-sm font-mono font-bold">
                  {skill.impactScore}
                </span>
              </h2>
              <p className="text-xs text-[#7E778B] font-mono">
                Target Role: <strong className="text-[#28252D]">{skill.targetRole}</strong> · Est. Time: {skill.estimatedHours}
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#FFFFFF] hover:bg-[#E6E1EC] text-[#7E778B] hover:text-[#28252D] transition-all cursor-pointer border border-[#E6E1EC]"
            >
              <X size={18} />
            </button>
          </div>

          {/* Current Mastery Bar */}
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#7E778B]">Current Verified Competency</span>
              <span className="text-[#28252D] font-bold">{skill.currentMatch}% / 100%</span>
            </div>
            <div className="w-full h-2.5 bg-[#E6E1EC] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#000000] to-amber-500 transition-all duration-500"
                style={{ width: `${skill.currentMatch}%` }}
              />
            </div>
          </div>

          {/* Why It Matters */}
          <div className="p-4 rounded-2xl bg-rose-50/70 border border-[#F2D2D2]/50 space-y-2 font-mono text-xs">
            <div className="flex items-center gap-2 text-[#28252D] font-bold uppercase text-[11px]">
              <Sparkles size={14} className="text-[#28252D]" />
              <span>Why Hirevix. Recommends This</span>
            </div>
            <p className="text-[#575163] leading-relaxed font-sans text-xs">
              {skill.whyMatters}
            </p>
          </div>

          {/* 100% Free Learning Resources */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#28252D] flex items-center gap-2">
                <BookOpen size={16} className="text-[#28252D]" /> Curated Free Learning Blueprints
              </h3>
              <span className="text-[10px] font-mono text-[#287A55] font-bold">Zero Cost</span>
            </div>

            <div className="space-y-2.5">
              {skill.freeResources.map((res, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#E6E1EC] hover:bg-[#FFFFFF] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="font-bold text-[#28252D] text-sm">{res.title}</div>
                    <div className="text-[10px] text-[#7E778B] font-mono">{res.platform} · {res.badge}</div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {res.youtubeUrl && (
                      <a
                        href={res.youtubeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-white bg-red-600 hover:bg-red-700 flex items-center gap-1.5 no-underline transition-all shadow-xs"
                      >
                        <PlayCircle size={13} />
                        <span>Watch Video</span>
                      </a>
                    )}
                    {res.url && (
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-[#575163] bg-[#FFFFFF] hover:bg-[#FFFFFF] flex items-center gap-1.5 no-underline transition-all border border-[#E6E1EC]"
                      >
                        <span>Docs</span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Hands-on Project */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#28252D] flex items-center gap-2">
              <Code2 size={16} className="text-[#287A55]" /> Evidence-Generating Project Idea
            </h3>

            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-[#CBE3D6] space-y-2.5 text-xs">
              <div className="font-extrabold text-[#28252D] text-sm">
                {skill.projectIdea.title}
              </div>
              <p className="text-[#575163] leading-relaxed font-sans">
                {skill.projectIdea.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1 font-mono">
                {skill.projectIdea.techStack.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#CBE3D6] text-[#287A55] text-[10px] font-bold shadow-2xs">
                    {t}
                  </span>
                ))}
              </div>
              <div className="text-[11px] font-mono text-[#287A55] font-semibold pt-1">
                Recruiter Impact: {skill.projectIdea.portfolioImpact}
              </div>
            </div>
          </div>

          {/* Interview Question Screening Preview */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#28252D] flex items-center gap-2">
              <HelpCircle size={16} className="text-[#5F4A8B]" /> Top Interview Screening Question
            </h3>

            <div className="space-y-2">
              {skill.interviewQuestions.map((q, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2 text-xs font-mono">
                  <div className="font-bold text-[#28252D]">
                    “{q.question}”
                  </div>
                  <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] text-[11px]">
                    <strong className="text-[#5F4A8B]">STAR Answer Framework:</strong> {q.sampleAnswerFramework}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Button Footer */}
          <div className="pt-4 border-t border-[#E6E1EC] flex items-center justify-between gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-mono text-[#7E778B] hover:text-[#28252D] transition-colors"
            >
              Close
            </button>

            <button
              onClick={() => {
                if (onMarkLearned) onMarkLearned(skill.name);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl text-xs font-mono font-bold text-white bg-gradient-to-r from-[#000000] to-[#DC2626] hover:from-[#B42318] hover:to-[#F43F5E] shadow-md shadow-rose-900/20 flex items-center gap-2 cursor-pointer transition-all"
            >
              <CheckCircle2 size={14} />
              <span>Mark Skill in Progress (+8% Boost)</span>
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
