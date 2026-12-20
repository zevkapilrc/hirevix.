"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Award,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Plus,
  Target,
  Zap,
  BookOpen,
  ChevronRight
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";

interface Props {
  targetRole?: string;
  onLaunchPractice?: (mode: string) => void;
}

export function AICoachDrawer({
  targetRole = "Software Engineer",
  onLaunchPractice,
}: Props) {
  const { profile, addMissingSkill } = useCareerProfileStore();
  const [addedSkills, setAddedSkills] = useState<string[]>([]);

  const COACH_RECOMMENDATIONS = [
    {
      id: "rec-1",
      title: "Deepen Technical Depth in Distributed Caching",
      category: "Technical Architecture",
      priority: "High",
      why: "Recent answers in Redis and microservices showed solid conceptual knowledge, but omitted cache stampede and TTL jitter strategies.",
      suggestedAction: "Practice Redis caching drills & thundering herd questions in Technical Arena.",
      mode: "technical",
      skillToBridge: "Distributed Caching (Redis/Memcached)"
    },
    {
      id: "rec-2",
      title: "Quantify Impact in STAR Behavioral Scenarios",
      category: "Behavioral Leadership",
      priority: "Medium",
      why: "In behavioral rounds, your actions are well structured but results lack specific business metrics (e.g. % latency drop, $ cloud cost saved).",
      suggestedAction: "Practice STAR Incident Response using the structured helper form.",
      mode: "behavioral",
      skillToBridge: "Quantified Behavioral Storytelling"
    },
    {
      id: "rec-3",
      title: "Bridge Cloud Deployment Skill Gap (AWS ECS)",
      category: "Job & Career Alignment",
      priority: "Critical",
      why: "Required in 88% of target job matches. Adding production ECS deployment to your growth plan will boost hiring probability.",
      suggestedAction: "Add AWS Cloud Deployment to Growth Path.",
      mode: "job",
      skillToBridge: "AWS Cloud Deployment (ECS / Fargate)"
    }
  ];

  const handleAddSkillToGrowth = (skillName: string) => {
    addMissingSkill(skillName, targetRole);
    setAddedSkills([...addedSkills, skillName]);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6 text-[#28252D]">
      {/* Top Coach Header */}
      <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#6352B8] text-white flex items-center justify-center shadow-sm">
            <Sparkles size={22} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-[18px] font-black text-[#28252D]">Hirevix. AI Interview Coach</h2>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#6352B8]/10 text-[#6352B8] px-2 py-0.5 rounded-full border border-[#6352B8]/20">
                Personalized
              </span>
            </div>
            <p className="text-[12px] text-[#536174]">
              Real-time diagnosis of recent answers, weak categories, and target role requirements.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[12px] font-bold text-[#6352B8] bg-[#6352B8]/8 px-3 py-1.5 rounded-xl border border-[#6352B8]/20">
          <span>Target: {targetRole}</span>
        </div>
      </div>

      {/* Recommendations Cards List */}
      <div className="flex flex-col gap-4">
        {COACH_RECOMMENDATIONS.map((rec) => {
          const isAdded = addedSkills.includes(rec.skillToBridge);

          return (
            <div
              key={rec.id}
              className="p-6 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E6E1EC]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6352B8] bg-[#6352B8]/10 px-2 py-0.5 rounded-md">
                      {rec.category}
                    </span>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                      rec.priority === "Critical"
                        ? "bg-[#B42318]/10 text-[#B42318]"
                        : rec.priority === "High"
                        ? "bg-[#B7791F]/10 text-[#B7791F]"
                        : "bg-[#147D7E]/10 text-[#147D7E]"
                    }`}>
                      {rec.priority} Priority
                    </span>
                  </div>
                  <h3 className="text-[15px] font-extrabold text-[#28252D] mt-1.5">
                    {rec.title}
                  </h3>
                </div>
              </div>

              <div className="p-3.5 bg-[#F7F5F2] rounded-xl border border-[#E6E1EC] text-[13px] text-[#28252D] leading-relaxed">
                <strong className="text-[#6352B8]">Coach Diagnosis:</strong> {rec.why}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <span className="text-[12px] text-[#536174] font-medium">
                  {rec.suggestedAction}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleAddSkillToGrowth(rec.skillToBridge)}
                    disabled={isAdded}
                    className={`px-3.5 py-2 rounded-xl text-[12px] font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      isAdded
                        ? "bg-[#18794E]/15 text-[#18794E] border border-[#18794E]/30"
                        : "bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]"
                    }`}
                  >
                    {isAdded ? <CheckCircle2 size={13} /> : <Plus size={13} />}
                    <span>{isAdded ? "Added to Growth Path" : "Add to Growth Path"}</span>
                  </button>

                  {onLaunchPractice && (
                    <button
                      onClick={() => onLaunchPractice(rec.mode)}
                      className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-[12px] font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                    >
                      <span>Practice Now</span>
                      <ArrowRight size={13} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
