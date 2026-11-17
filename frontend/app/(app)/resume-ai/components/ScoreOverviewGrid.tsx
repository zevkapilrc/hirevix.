"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ChevronDown,
  Layers,
  Code2,
  FolderGit2,
  ShieldCheck,
  SpellCheck,
} from "lucide-react";
import type { FullAnalysisResult, ScoreExplanation } from "@/src/modules/resume-ai/types";

interface ScoreOverviewGridProps {
  data: FullAnalysisResult;
  onTabChange?: (tab: string) => void;
}

export const ScoreOverviewGrid: React.FC<ScoreOverviewGridProps> = ({ data, onTabChange }) => {
  const scores = data.scores || ({} as any);
  const explanations = data.scoreExplanations || {};
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const cards = [
    {
      id: "atsCompatibility",
      label: "ATS Compatibility",
      score: scores.atsCompatibility || scores.ats || 70,
      weight: "15%",
      icon: ShieldCheck,
      tab: "ats",
      exp: explanations.atsCompatibility,
    },
    {
      id: "contentImpact",
      label: "Content & STAR Impact",
      score: scores.contentImpact || scores.experience || 65,
      weight: "15%",
      icon: FileCheck,
      tab: "experience",
      exp: explanations.contentImpact || explanations.experience,
    },
    {
      id: "technicalSkills",
      label: "Technical Skills",
      score: scores.technicalSkills || 75,
      weight: "12%",
      icon: Code2,
      tab: "skills",
      exp: explanations.technicalSkills,
    },
    {
      id: "projects",
      label: "Projects & Depth",
      score: scores.projects || 70,
      weight: "14%",
      icon: FolderGit2,
      tab: "projects",
      exp: explanations.projects,
    },
    {
      id: "completeness",
      label: "Section Completeness",
      score: scores.completeness || 80,
      weight: "10%",
      icon: Layers,
      tab: "audit",
      exp: explanations.completeness,
    },
    {
      id: "grammarClarity",
      label: "Grammar & Tone",
      score: scores.grammarClarity || 85,
      weight: "5%",
      icon: SpellCheck,
      tab: "audit",
      exp: explanations.grammarClarity,
    },
  ];

  const getStatusBadge = (score: number) => {
    if (score >= 80)
      return {
        label: "Elite (80-100)",
        bg: "bg-[#FAF8FF] border-[#ECFDF5] text-[#16A34A]",
        bar: "bg-[#10B981]",
        icon: CheckCircle2,
      };
    if (score >= 60)
      return {
        label: "Good (60-79)",
        bg: "bg-[#FAF8FF] border-[#ECFDF5] text-[#0D9488]",
        bar: "bg-[#0D9488]",
        icon: CheckCircle2,
      };
    if (score >= 40)
      return {
        label: "Needs Work (40-59)",
        bg: "bg-[#FAF8FF] border-[#FDE68A] text-[#D97706]",
        bar: "bg-[#F59E0B]",
        icon: AlertTriangle,
      };
    return {
      label: "Critical (0-39)",
      bg: "bg-[#FEE4E2] border-[#FEF2F2] text-[#DC2626]",
      bar: "bg-[#DC2626]",
      icon: XCircle,
    };
  };

  const toggleExpand = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-heading text-lg font-bold text-[#181818] tracking-tight">
            Key Score Breakdown
          </h3>
          <p className="text-xs text-[#5F5F5F]">
            Click any card to expand evidence-based reasons and recommendations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          const status = getStatusBadge(card.score);
          const StatusIcon = status.icon;
          const isExpanded = expandedCard === card.id;
          const exp: ScoreExplanation | undefined = card.exp;

          const topPos = exp?.positives?.[0];
          const topNeg = exp?.negatives?.[0];

          return (
            <motion.div
              key={card.id}
              layout
              className={`rounded-2xl border transition-all duration-200 ${
                isExpanded
                  ? "bg-white border-[#6941F5] shadow-md ring-1 ring-[#6941F5]/20"
                  : "bg-white border-[#E6E4E0] hover:border-[#D5D2CC] shadow-xs"
              }`}
            >
              {/* Header Card Body */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-[#F4F7FC] border border-[#E6ECF7] text-[#17143F]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-heading text-xs font-bold text-[#181818]">{card.label}</h4>
                      <span className="text-[10px] text-[#858585] font-mono">
                        Weight: {card.weight}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${status.bg}`}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {status.label}
                  </span>
                </div>

                {/* Score Number & Progress Bar */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-heading text-2xl font-bold text-[#181818] font-mono">
                      {card.score}
                      <span className="text-xs text-[#858585] font-normal">/100</span>
                    </span>
                  </div>
                  <div className="w-full bg-[#F1F1EE] h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${status.bar}`}
                      style={{ width: `${card.score}%` }}
                    />
                  </div>
                </div>

                {/* Quick Snippet */}
                <p className="text-[11px] text-[#5F5F5F] line-clamp-1 pt-1">
                  {topPos || topNeg || "Computed from resume text evidence."}
                </p>

                {/* Card Action Controls */}
                <div className="flex items-center justify-between pt-2 border-t border-[#F1F1EE] text-[11px]">
                  <button
                    onClick={() => toggleExpand(card.id)}
                    className="text-[#17143F] hover:text-[#171E3F] font-semibold flex items-center gap-1 cursor-pointer bg-transparent border-none"
                  >
                    {isExpanded ? "Hide Details" : "View Evidence"}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {onTabChange && (
                    <button
                      onClick={() => onTabChange(card.tab)}
                      className="text-[#858585] hover:text-[#181818] transition-colors cursor-pointer bg-transparent border-none font-medium"
                    >
                      Go to section →
                    </button>
                  )}
                </div>
              </div>

              {/* Expanded Evidence & Recommendations Drawer */}
              <AnimatePresence>
                {isExpanded && exp && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-5 pb-5 pt-2 border-t border-[#F1F1EE] space-y-3 text-xs bg-[#FAFAF8] rounded-b-2xl"
                  >
                    {/* Positives */}
                    {exp.positives.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#16A34A] font-mono">
                          Verified Positives
                        </span>
                        <ul className="space-y-1 text-[#181818]">
                          {exp.positives.map((pos, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-[#16A34A] font-bold">•</span>
                              <span>{pos}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Negatives */}
                    {exp.negatives.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#D97706] font-mono">
                          Areas of Concern
                        </span>
                        <ul className="space-y-1 text-[#181818]">
                          {exp.negatives.map((neg, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-[#D97706] font-bold">•</span>
                              <span>{neg}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Recommendations */}
                    {exp.recommendations.length > 0 && (
                      <div className="p-3 rounded-xl bg-white border border-[#E6E4E0] text-[#181818] space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#17143F] block font-mono">
                          Recommended Fix
                        </span>
                        <p className="text-[11px] leading-relaxed text-[#5F5F5F]">{exp.recommendations[0]}</p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
