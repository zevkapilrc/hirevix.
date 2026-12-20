"use client";

import React, { useState } from "react";
import {
  X,
  Sparkles,
  Bot,
  Calendar,
} from "lucide-react";
import { generateStudyPlan } from "../services/learningEngine";
import { StudyPlan } from "../types";
import toast from "react-hot-toast";

interface AILearningAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetRole: string;
  userSkills: string[];
  onApplyPlan: (plan: StudyPlan) => void;
}

export const AILearningAssistantModal: React.FC<AILearningAssistantModalProps> = ({
  isOpen,
  onClose,
  targetRole,
  userSkills,
  onApplyPlan,
}) => {
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(10);
  const [targetWeeks, setTargetWeeks] = useState<number>(8);
  const [generatedPlan, setGeneratedPlan] = useState<StudyPlan | null>(null);
  const [activeQuery, setActiveQuery] = useState<string>("");
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGeneratePlan = () => {
    const plan = generateStudyPlan(targetRole, hoursPerWeek, targetWeeks);
    setGeneratedPlan(plan);
    toast.success("Personalized study roadmap generated!");
  };

  const handleQuickQuestion = (q: string) => {
    setActiveQuery(q);
    if (q.includes("next")) {
      setAiAdvice(
        `Based on your profile for ${targetRole}, your highest-impact skill focus is Applied Statistics & Python foundations. Mastering mathematical intuition and practical data pipelines directly accelerates your progress toward advanced machine learning and web services.`
      );
    } else if (q.includes("project")) {
      setAiAdvice(
        `We recommend building the "Domain-Specific Knowledge RAG Assistant" or the "Command-Line Expense Tracker". These demonstrate end-to-end database integration, robust error handling, and clean code architecture that hiring managers look for.`
      );
    } else {
      setAiAdvice(
        `Focus on daily consistency rather than marathon cramming sessions. Dedicating 1 to 2 focused hours per day on hands-on building and active code exercises yields significantly higher retention than passive reading.`
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/45 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl flex flex-col overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#5F4A8B] bg-[#E8DFF0] px-2.5 py-0.5 rounded-full border border-[#E6E1EC] flex items-center gap-1">
                <Sparkles size={11} />
                <span>Career Intelligence Assistant</span>
              </span>
              <span className="text-xs text-[#E6E1EC]">•</span>
              <span className="text-xs text-[#7E778B] font-medium">Study Plan Architect</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold font-display text-[#28252D] tracking-tight m-0">
              Learning Guidance &amp; Study Plan
            </h2>

            <p className="text-xs text-[#7E778B] leading-relaxed m-0">
              Generate structured weekly milestones or get contextual learning guidance tailored to your career goal: <strong className="text-[#28252D]">{targetRole}</strong>.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#E8DFF0] text-[#7E778B] hover:text-[#28252D] cursor-pointer transition border-none bg-transparent"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-[#28252D] leading-relaxed flex-1">
          {/* Quick Questions */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163] block">
              Quick Career Inquiries
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                "What should I learn next?",
                "What project should I build for my portfolio?",
                "How should I structure my weekly study schedule?",
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => handleQuickQuestion(q)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer text-left ${
                    activeQuery === q
                      ? "bg-[#5F4A8B] text-white border-[#000000]"
                      : "bg-[#F7F5F2] border-[#E6E1EC] hover:bg-[#F7F5F2] text-[#28252D]"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Advice Card */}
          {aiAdvice && (
            <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1.5 animate-fadeIn">
              <div className="flex items-center gap-1.5 font-bold text-xs text-[#28252D]">
                <Bot size={14} className="text-[#28252D]" />
                <span>Hirevix. Career Guidance</span>
              </div>
              <p className="text-xs text-[#575163] leading-relaxed m-0">{aiAdvice}</p>
            </div>
          )}

          {/* Study Plan Generator Form */}
          <div className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div className="flex items-center gap-2">
                <Calendar size={15} className="text-[#28252D]" />
                <h4 className="font-bold text-sm text-[#28252D] m-0">
                  Generate Structured Study Plan
                </h4>
              </div>
              <span className="text-[10px] text-[#575163] font-mono">GOAL-ALIGNED MILESTONES</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-bold text-[#28252D] text-xs">
                  Available Study Commitment:
                </label>
                <select
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full py-2 px-3 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] text-xs text-[#28252D] font-semibold outline-none focus:border-[#000000] focus:bg-[#FFFFFF]"
                >
                  <option value={5}>5 hours / week (Casual)</option>
                  <option value={10}>10 hours / week (Recommended)</option>
                  <option value={15}>15 hours / week (Intensive)</option>
                  <option value={20}>20+ hours / week (Accelerated)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#28252D] text-xs">
                  Target Timeline:
                </label>
                <select
                  value={targetWeeks}
                  onChange={(e) => setTargetWeeks(Number(e.target.value))}
                  className="w-full py-2 px-3 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] text-xs text-[#28252D] font-semibold outline-none focus:border-[#000000] focus:bg-[#FFFFFF]"
                >
                  <option value={6}>6 Weeks (Fast Track)</option>
                  <option value={8}>8 Weeks (Standard)</option>
                  <option value={12}>12 Weeks (Comprehensive)</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleGeneratePlan}
              className="w-full py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold transition flex items-center justify-center gap-2 cursor-pointer border-none"
            >
              <Sparkles size={13} />
              <span>Generate My Study Plan</span>
            </button>
          </div>

          {/* Generated Plan Output */}
          {generatedPlan && (
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-[#28252D] text-xs uppercase tracking-wider flex items-center justify-between m-0">
                <span>{generatedPlan.targetWeeks}-Week Milestone Breakdown ({generatedPlan.careerGoal})</span>
                <span className="text-[#575163] font-normal font-mono">~{generatedPlan.targetHoursPerWeek} hrs/week</span>
              </h4>

              <div className="space-y-2">
                {generatedPlan.weeks.map((wk) => (
                  <div
                    key={wk.week}
                    className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-center font-mono font-bold text-[11px] text-[#28252D] shrink-0">
                      W{wk.week}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-bold text-xs text-[#28252D]">{wk.focusSkill}</span>
                        <span className="text-[10px] text-[#575163] font-mono">~{wk.estimatedHours}h</span>
                      </div>
                      <p className="text-[11px] text-[#575163] leading-snug m-0">{wk.objective}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-right">
                <button
                  onClick={() => {
                    onApplyPlan(generatedPlan);
                    onClose();
                    toast.success("Study plan saved to My Learning!");
                  }}
                  className="px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#146340] text-white text-xs font-semibold transition shadow-xs cursor-pointer border-none"
                >
                  Save &amp; Track This Plan
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
