"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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
import { ProgressIndicator, getScoreTier } from "@/src/components/visualizations";

interface ScoreOverviewGridProps {
  data: FullAnalysisResult;
  onTabChange?: (tab: string) => void;
}

export const ScoreOverviewGrid: React.FC<ScoreOverviewGridProps> = ({ data, onTabChange }) => {
  const prefersReducedMotion = useReducedMotion();
  const scores = data.scores || ({} as any);
  const explanations = data.scoreExplanations || {};
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const cards = [
    {
      id: "atsCompatibility",
      label: "ATS Compatibility",
      score:
        typeof scores.atsCompatibility === "number"
          ? scores.atsCompatibility
          : typeof scores.ats === "number"
          ? scores.ats
          : null,
      weight: "15%",
      icon: ShieldCheck,
      tab: "ats",
      exp: explanations.atsCompatibility,
    },
    {
      id: "contentImpact",
      label: "Content & STAR Impact",
      score:
        typeof scores.contentImpact === "number"
          ? scores.contentImpact
          : typeof scores.experience === "number"
          ? scores.experience
          : null,
      weight: "15%",
      icon: FileCheck,
      tab: "experience",
      exp: explanations.contentImpact || explanations.experience,
    },
    {
      id: "technicalSkills",
      label: "Technical Skills",
      score: typeof scores.technicalSkills === "number" ? scores.technicalSkills : null,
      weight: "12%",
      icon: Code2,
      tab: "skills",
      exp: explanations.technicalSkills,
    },
    {
      id: "projects",
      label: "Projects & Depth",
      score: typeof scores.projects === "number" ? scores.projects : null,
      weight: "14%",
      icon: FolderGit2,
      tab: "projects",
      exp: explanations.projects,
    },
    {
      id: "completeness",
      label: "Section Completeness",
      score: typeof scores.completeness === "number" ? scores.completeness : null,
      weight: "10%",
      icon: Layers,
      tab: "audit",
      exp: explanations.completeness,
    },
    {
      id: "grammarClarity",
      label: "Grammar & Tone",
      score: typeof scores.grammarClarity === "number" ? scores.grammarClarity : null,
      weight: "5%",
      icon: SpellCheck,
      tab: "audit",
      exp: explanations.grammarClarity,
    },
  ];

  const getStatusBadge = (score: number | null) => {
    if (score === null) {
      return {
        label: "Not Evaluated",
        bg: "bg-[#F7FAF9] border-[#E6E1EC] text-[#7E778B]",
        icon: AlertTriangle,
      };
    }
    const tier = getScoreTier(score, 100);
    return {
      label: `${tier.shortLabel} (${score}%)`,
      bg: "",
      style: {
        backgroundColor: tier.bg,
        borderColor: tier.border,
        color: tier.textColor,
      },
      icon: score >= 60 ? CheckCircle2 : score >= 40 ? AlertTriangle : XCircle,
    };
  };

  const toggleExpand = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="type-section-heading font-heading text-lg font-semibold text-[#28252D] tracking-tight m-0">
            Key Score Breakdown
          </h3>
          <p className="text-xs text-[#7E778B] mt-0.5 m-0">
            Select any rubric dimension to inspect evidence extracted from your resume.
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
              layout={!prefersReducedMotion}
              className={`rounded-2xl border transition-all duration-200 bg-[#FFFFFF] ${
                isExpanded
                  ? "border-[#5F4A8B] shadow-sm ring-1 ring-[#5F4A8B]/15"
                  : "border-[#E6E1EC] hover:border-[#5F4A8B]/40"
              }`}
            >
              <div className="p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2 rounded-xl bg-[#ECF4F1] border border-[#C5DBD2] text-[#5F4A8B] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-heading text-[13px] font-semibold text-[#28252D] m-0 truncate">
                        {card.label}
                      </h4>
                      <span className="type-tech-label text-[10px] text-[#7E778B] font-mono">
                        Weight: {card.weight}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0 ${status.bg}`}
                    style={status.style}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {status.label}
                  </span>
                </div>

                <ProgressIndicator
                  value={card.score}
                  max={100}
                  valueSuffix="/100"
                  size="md"
                  showValue
                />

                <p className="text-[11px] text-[#7E778B] line-clamp-1 pt-0.5 m-0">
                  {topPos || topNeg || "Evaluated directly from extracted resume text."}
                </p>

                <div className="flex items-center justify-between pt-2.5 border-t border-[#E5EEEC] text-xs">
                  <button
                    onClick={() => toggleExpand(card.id)}
                    className="text-[#5F4A8B] hover:text-[#113A2E] font-medium flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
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
                      className="text-[#7E778B] hover:text-[#28252D] transition-colors cursor-pointer bg-transparent border-none font-medium p-0"
                    >
                      Go to section →
                    </button>
                  )}
                </div>
              </div>

              <AnimatePresence>
                {isExpanded && exp && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                    className="px-5 pb-5 pt-3 border-t border-[#E5EEEC] space-y-3 text-xs bg-[#F7FAF9] rounded-b-2xl"
                  >
                    {exp.positives.length > 0 && (
                      <div className="space-y-1">
                        <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#5F4A8B] font-mono">
                          Verified Positives
                        </span>
                        <ul className="space-y-1 text-[#28252D] m-0 pl-0 list-none">
                          {exp.positives.map((pos, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-[#5F4A8B]">•</span>
                              <span>{pos}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {exp.negatives.length > 0 && (
                      <div className="space-y-1">
                        <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#B45309] font-mono">
                          Areas of Concern
                        </span>
                        <ul className="space-y-1 text-[#28252D] m-0 pl-0 list-none">
                          {exp.negatives.map((neg, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-[#B45309]">•</span>
                              <span>{neg}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {exp.recommendations.length > 0 && (
                      <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] space-y-1">
                        <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#5F4A8B] block font-mono">
                          Recommended Fix
                        </span>
                        <p className="text-[11px] leading-relaxed text-[#575163] m-0">
                          {exp.recommendations[0]}
                        </p>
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
