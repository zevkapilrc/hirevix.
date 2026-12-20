"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Workflow,
  Compass,
  FileText,
  ShieldCheck,
  Cpu,
  Briefcase,
  TrendingUp,
} from "lucide-react";
import { INTELLIGENCE_LOOP_STEPS, IntelligenceLoopStep } from "./data/about-data";

export default function IntelligenceLoopSection() {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const activeStep: IntelligenceLoopStep = INTELLIGENCE_LOOP_STEPS[activeStepIdx];

  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-32 bg-[#FFFFFF] text-[#28252D] relative overflow-hidden border-b border-[#E6E1EC]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[350px] bg-[#FDF0F0] rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-medium">
            <Workflow size={13} />
            <span>Your career journey</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#28252D] font-display leading-[1.12]">
            From understanding yourself to getting hired.
          </h2>

          <p className="text-base sm:text-lg text-[#7E778B] font-normal leading-relaxed">
            A clear career path that sharpens your profile, closes skill gaps, and prepares you for your next role.
          </p>
        </div>

        {/* Step Navigation Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-10 pb-4 overflow-x-auto">
          {INTELLIGENCE_LOOP_STEPS.map((step, idx) => {
            const isCurrent = idx === activeStepIdx;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStepIdx(idx)}
                className={`p-3 sm:p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                  isCurrent
                    ? "bg-rose-50/80 border-[#5F4A8B]/50 shadow-md ring-1 ring-[#5F4A8B]/30"
                    : "bg-[#FFFFFF] border-[#E6E1EC] hover:bg-slate-100/80 hover:border-[#E6E1EC]"
                }`}
              >
                <div className="text-[10px] font-medium text-[#28252D]">
                  Stage {step.number}
                </div>
                <div className="text-xs font-semibold text-[#28252D] mt-1 truncate">
                  {step.stage}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Spotlight Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.number}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="p-8 sm:p-12 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xl relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left: Stage Overview */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-3">
                  <span className="text-2xl sm:text-3xl font-bold font-mono text-[#28252D]">
                    Stage {activeStep.number}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] shadow-2xs">
                    {activeStep.stage}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-[#28252D] tracking-tight">
                  {activeStep.title}
                </h3>

                <p className="text-base sm:text-lg text-[#7E778B] leading-relaxed font-normal">
                  {activeStep.description}
                </p>

                {/* Progress Indicators */}
                <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#E6E1EC] text-xs font-mono">
                  <div className="space-y-1">
                    <div className="text-[#7E778B]">Key outcome</div>
                    <div className="text-[#28252D] font-bold">{activeStep.artifact}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[#7E778B]">Quality standard</div>
                    <div className="text-[#287A55] font-bold">{activeStep.metrics}</div>
                  </div>
                </div>
              </div>

              {/* Right: Abstract Visualization Card */}
              <div className="lg:col-span-5">
                <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-sm space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-[#7E778B] pb-3 border-b border-[#E6E1EC]">
                    <span>Stage {activeStep.number} of 07</span>
                    <span className="text-[#28252D] font-semibold">Career journey</span>
                  </div>

                  <div className="space-y-2">
                    {INTELLIGENCE_LOOP_STEPS.map((s, idx) => (
                      <div
                        key={s.number}
                        className={`flex items-center justify-between p-2 rounded-lg text-xs font-mono transition-all ${
                          idx === activeStepIdx
                            ? "bg-[#FDF0F0] text-[#28252D] font-bold border border-[#F2D2D2]/50"
                            : idx < activeStepIdx
                            ? "text-[#287A55] font-medium"
                            : "text-[#7E778B]"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {idx < activeStepIdx ? (
                            <CheckCircle2 size={13} className="text-emerald-600" />
                          ) : (
                            <span className="w-3.5 text-center text-[10px]">{s.number}</span>
                          )}
                          <span>{s.stage}</span>
                        </div>
                        <span className="text-[10px] text-[#7E778B]">
                          {idx === activeStepIdx ? "Current" : idx < activeStepIdx ? "Completed" : "Next"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
