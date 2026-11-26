"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

interface AnalysisPipelineProps {
  onComplete?: () => void;
}

export const AnalysisPipeline: React.FC<AnalysisPipelineProps> = ({ onComplete }) => {
  const { pipelineSteps } = useResumeAIStore();
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // Simulate pipeline step progression matching backend analysis time (~4-6 seconds total)
  useEffect(() => {
    const totalSteps = pipelineSteps.length;
    const stepDuration = 350; // ms per step

    const interval = setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev < totalSteps - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          if (onComplete) {
            setTimeout(onComplete, 400);
          }
          return prev;
        }
      });
    }, stepDuration);

    return () => clearInterval(interval);
  }, [pipelineSteps.length, onComplete]);

  const currentStep = pipelineSteps[activeStepIndex] || pipelineSteps[0];
  const progressPct = Math.round(((activeStepIndex + 1) / pipelineSteps.length) * 100);

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 space-y-8">
      {/* Top Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1B1535]/30 border border-[#1B1535]/50 text-rose-300 text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-rose-400 animate-spin" />
          HYREVIX INTELLIGENCE ENGINE V3.0
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Executing 15-Stage Evidence Audit
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto">
          Parsing structure, evaluating ATS compliance, auditing projects, and generating evidence-backed score explanations.
        </p>
      </div>

      {/* Main Progress Bar */}
      <div className="space-y-2 max-w-2xl mx-auto">
        <div className="flex justify-between items-center text-xs text-slate-400">
          <span className="font-semibold text-rose-300">
            Stage {activeStepIndex + 1} of {pipelineSteps.length}
          </span>
          <span className="font-mono font-bold text-white">{progressPct}% Complete</span>
        </div>
        <div className="w-full bg-[#120D2B] h-3 rounded-full overflow-hidden border border-white/10 p-0.5">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#1B1535] via-rose-600 to-rose-400 shadow-[0_0_12px_rgba(166,25,60,0.6)]"
            initial={{ width: "0%" }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Active Stage Highlight Card */}
      <motion.div
        key={currentStep.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-[#0C0C10] border border-[#1B1535]/40 shadow-[0_0_30px_rgba(16, 40, 68,0.2)] text-center space-y-2 max-w-xl mx-auto"
      >
        <div className="flex items-center justify-center gap-2 text-[#B42318] font-semibold text-sm">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>{currentStep.name}</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed font-mono">
          {currentStep.description}
        </p>
      </motion.div>

      {/* 15 Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-4xl mx-auto">
        {pipelineSteps.map((step, idx) => {
          const isDone = idx < activeStepIndex;
          const isActive = idx === activeStepIndex;

          return (
            <div
              key={step.id}
              className={`p-3.5 rounded-xl border text-xs flex items-start gap-3 transition-all duration-200 ${
                isDone
                  ? "bg-[#0C0C10]/60 border-emerald-500/30 text-slate-300"
                  : isActive
                  ? "bg-[#120D2B] border-[#1B1535] text-white shadow-[0_0_15px_rgba(16, 40, 68,0.3)]"
                  : "bg-[#08080C]/40 border-white/5 text-slate-500 opacity-60"
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : isActive ? (
                  <Loader2 className="w-4 h-4 text-rose-400 animate-spin" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center text-[9px] font-mono">
                    {idx + 1}
                  </div>
                )}
              </div>
              <div className="space-y-0.5 overflow-hidden">
                <div className={`font-semibold truncate ${isActive ? "text-rose-300" : isDone ? "text-slate-200" : "text-slate-500"}`}>
                  {step.name}
                </div>
                <div className="text-[10px] text-slate-400 line-clamp-1">
                  {isDone ? "Complete" : isActive ? "Processing..." : "Pending"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
