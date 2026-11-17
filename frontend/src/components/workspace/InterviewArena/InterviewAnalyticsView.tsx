"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Award,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Target,
  Zap,
  BookOpen
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";

interface Props {
  targetRole?: string;
  onPracticeWeakSkill?: (skill: string) => void;
}

export function InterviewAnalyticsView({
  targetRole = "Software Engineer",
  onPracticeWeakSkill,
}: Props) {
  const { profile } = useCareerProfileStore();

  const readiness = profile.interviewPrep?.readinessScore || 78;
  const techScore = profile.interviewPrep?.technicalScore || 84;
  const commScore = profile.interviewPrep?.communicationScore || 79;
  const confScore = profile.interviewPrep?.confidenceScore || 82;

  // Semantic Skill Heatmap Data
  const SKILL_HEATMAP = [
    { name: "Python Core & Internals", score: 94, status: "Strong", color: "#18794E", bg: "rgba(22, 128, 92, 0.08)" },
    { name: "SQL & Query Optimization", score: 86, status: "Strong", color: "#18794E", bg: "rgba(22, 128, 92, 0.08)" },
    { name: "REST API & HTTP Status Codes", score: 90, status: "Strong", color: "#18794E", bg: "rgba(22, 128, 92, 0.08)" },
    { name: "Behavioral STAR Storytelling", score: 82, status: "Good", color: "#147D7E", bg: "rgba(20, 125, 126, 0.08)" },
    { name: "Machine Learning Evaluation", score: 80, status: "Good", color: "#147D7E", bg: "rgba(20, 125, 126, 0.08)" },
    { name: "Distributed System Design", score: 72, status: "Developing", color: "#B7791F", bg: "rgba(183, 121, 31, 0.08)" },
    { name: "Cloud Deployment (AWS ECS)", score: 58, status: "Weak", color: "#B42318", bg: "rgba(180, 35, 24, 0.08)" },
    { name: "Concurrency & Deadlocks", score: 64, status: "Developing", color: "#B7791F", bg: "rgba(183, 121, 31, 0.08)" }
  ];

  return (
    <div className="w-full flex flex-col gap-6 text-[#172B45]">
      {/* Top Header Card */}
      <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#6941F5] text-white flex items-center justify-center shadow-sm">
            <BarChart3 size={20} />
          </div>
          <div>
            <h2 className="text-[18px] font-black text-[#172B45]">Interview Intelligence Analytics</h2>
            <p className="text-[12px] text-[#536174]">
              Aggregated performance metrics across your practice sessions and simulations.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase text-[#536174]">Calculated For:</span>
          <span className="text-[12px] font-bold text-[#17143F] bg-[#6941F5]/10 px-3 py-1 rounded-md">
            {targetRole}
          </span>
        </div>
      </div>

      {/* 4 Score Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-[#FFFFFF] rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase text-[#536174]">Composite Readiness</span>
            <div className="text-[32px] font-black text-[#17143F] mt-1">{readiness}%</div>
          </div>
          <span className="text-[11px] font-bold text-[#18794E] bg-[#18794E]/10 px-2 py-0.5 rounded-md w-fit mt-2">
            Interview Ready
          </span>
        </div>

        <div className="p-5 bg-[#FFFFFF] rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase text-[#536174]">Technical Accuracy</span>
            <div className="text-[32px] font-black text-[#172B45] mt-1">{techScore}%</div>
          </div>
          <span className="text-[11px] text-[#536174] mt-2">Top 15% in cohort</span>
        </div>

        <div className="p-5 bg-[#FFFFFF] rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase text-[#536174]">Communication Clarity</span>
            <div className="text-[32px] font-black text-[#172B45] mt-1">{commScore}%</div>
          </div>
          <span className="text-[11px] text-[#536174] mt-2">High STAR structure</span>
        </div>

        <div className="p-5 bg-[#FFFFFF] rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase text-[#536174]">Questions Practiced</span>
            <div className="text-[32px] font-black text-[#6352B8] mt-1">28</div>
          </div>
          <span className="text-[11px] text-[#536174] mt-2">Across 6 categories</span>
        </div>
      </div>

      {/* Semantic Skill Heatmap */}
      <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#E5EAF1] gap-3">
          <div>
            <h3 className="text-[16px] font-extrabold text-[#172B45]">Domain Skill Heatmap</h3>
            <p className="text-[12px] text-[#536174]">Evidence-backed assessment of your technical and behavioral topics.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] font-bold">
            <span className="flex items-center gap-1 text-[#18794E]"><span className="w-2.5 h-2.5 rounded-full bg-[#18794E]" /> Strong (85%+)</span>
            <span className="flex items-center gap-1 text-[#147D7E]"><span className="w-2.5 h-2.5 rounded-full bg-[#147D7E]" /> Good (75-84%)</span>
            <span className="flex items-center gap-1 text-[#B7791F]"><span className="w-2.5 h-2.5 rounded-full bg-[#B7791F]" /> Developing (60-74%)</span>
            <span className="flex items-center gap-1 text-[#B42318]"><span className="w-2.5 h-2.5 rounded-full bg-[#B42318]" /> Weak (&lt;60%)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {SKILL_HEATMAP.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-[#E5EAF1] flex items-center justify-between transition-all"
              style={{ backgroundColor: item.bg }}
            >
              <div className="flex flex-col">
                <span className="text-[13px] font-bold text-[#172B45]">{item.name}</span>
                <span className="text-[11px] font-bold uppercase mt-0.5" style={{ color: item.color }}>
                  {item.status} ({item.score}%)
                </span>
              </div>

              {item.score < 75 && onPracticeWeakSkill && (
                <button
                  onClick={() => onPracticeWeakSkill(item.name)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#E5EAF1] text-[11px] font-bold text-[#17143F] hover:bg-[#F4F6F9] shadow-2xs transition-colors cursor-pointer"
                >
                  Practice Drill
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
