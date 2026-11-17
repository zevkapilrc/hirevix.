"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp, ArrowRight, ShieldAlert, CheckCircle2, Zap,
  TrendingDown, HelpCircle, Activity, ChevronRight, Sparkles
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";

const TIMELINE_STEPS = [
  {
    timeFrame: "Today",
    title: "Senior Frontend Engineer",
    probability: 100,
    salary: "₹14.8 LPA",
    description: "Deepening Next.js architectures, refining caching optimizations, and establishing codebase governance benchmarks.",
    actions: ["Inject metrics to quantifications", "Initiate system design roadmap foundations"],
    alternative: "Developer Advocate (Tech Brand)"
  },
  {
    timeFrame: "6 Months",
    title: "Lead Frontend Architect",
    probability: 88,
    salary: "₹18.5 LPA",
    description: "Orchestrating mono-repo configurations, establishing global component systems, and leading 3 engineer units.",
    actions: ["Deploy 2 core Docker/Kubernetes paradigms", "Acquire AWS Cloud Architect credentials"],
    alternative: "Technical Product Manager"
  },
  {
    timeFrame: "1 Year",
    title: "Fullstack Engineering Lead",
    probability: 76,
    salary: "₹24 LPA",
    description: "Spearheading engineering direction across client deployment platforms, designing API gateways, and structuring GraphQL adapters.",
    actions: ["Implement distributed caching mechanisms", "Introduce continuous profiling benchmarks"],
    alternative: "Solutions Architect"
  },
  {
    timeFrame: "3 Years",
    title: "Principal Engineer / Director",
    probability: 60,
    salary: "₹38 LPA",
    description: "Authoring long-term systems roadmap, managing high-throughput platform budgets, and overseeing global release matrices.",
    actions: ["Design disaster recovery paradigms", "Govern system reliability audits"],
    alternative: "Founder / Technical Advisor"
  },
  {
    timeFrame: "5 Years",
    title: "VP of Engineering / CTO",
    probability: 45,
    salary: "₹55+ LPA",
    description: "Leading technical organization design, setting engineering standards across 50+ developer arrays, and managing board relations.",
    actions: ["Direct corporate compliance frameworks", "Structure global acquisition blueprints"],
    alternative: "Venture Partner / Consultant"
  }
];

export function CareerTimeline() {
  const { resumeData, resumeAnalysis } = useResume();
  const [activeTab, setActiveTab] = useState<"projection" | "mapping" | "forecasts">("projection");
  const [activeStep, setActiveStep] = useState<number>(0);
  const [showAlternative, setShowAlternative] = useState(false);

  const timelineData = ((resumeData as any)?.careerTimeline || TIMELINE_STEPS) as any[];
  const suggestions = resumeAnalysis?.careerPathSuggestions || (resumeData as any)?.careerPathSuggestions || [];
  const currentStep = timelineData[activeStep] || timelineData[0];

  return (
    <div className="p-8 max-w-[1720px] mx-auto flex flex-col gap-8">
      {/* Overview Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/[0.04]">
        <div>
          <span className="tag-burgundy text-[9px] font-black uppercase tracking-widest mb-1.5 inline-block">Trajectory Forecast</span>
          <h1 className="font-display font-black text-3xl text-white mb-2 leading-none">Career Radar</h1>
          <p className="text-xs text-text-muted">Projections, milestone actions, alternative paths, and technical demand indices.</p>
        </div>

        {/* Functional Tabs: 5-Year Projection | Role Mapping | AI Forecasts */}
        <div className="flex items-center gap-1 p-1 bg-white/[0.03] border border-white/[0.06] rounded-2xl">
          {[
            { id: "projection", label: "5-Year Projection" },
            { id: "mapping", label: "Role Mapping" },
            { id: "forecasts", label: "AI Forecasts" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border-none ${
                activeTab === t.id
                  ? "bg-burgundy text-white shadow-glow"
                  : "bg-transparent text-text-muted hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Roadmap Split */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Vertical Timeline stepper */}
        <div className="lg:col-span-5 card-glass rounded-3xl p-6 border border-white/[0.05] flex flex-col gap-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2 font-mono">Milestone Trajectory</h3>
          
          <div className="relative flex flex-col gap-6 pl-4 border-l border-white/[0.04]">
            {timelineData.map((step: any, idx: number) => {
              const isActive = idx === activeStep;
              return (
                <div
                  key={step.timeFrame}
                  onClick={() => setActiveStep(idx)}
                  className={`relative pl-6 cursor-pointer group transition-all duration-200 ${
                    isActive ? "scale-[1.01]" : ""
                  }`}
                >
                  {/* Step Bubble marker */}
                  <div
                    className={`absolute -left-[23px] top-1.5 w-4 h-4 rounded-full border transition-all flex items-center justify-center text-[8px] font-bold ${
                      isActive
                        ? "bg-burgundy border-burgundy-light/60 text-white shadow-[0_0_12px_rgba(16, 40, 68,0.4)]"
                        : "bg-[#09090D] border-white/[0.06] text-text-muted group-hover:border-white/20"
                    }`}
                  >
                    {idx + 1}
                  </div>

                  <span className={`text-[10px] uppercase font-mono tracking-wider mb-0.5 block ${
                    isActive ? "text-burgundy-light" : "text-text-faint"
                  }`}>
                    {step.timeFrame}
                  </span>
                  
                  <h4 className={`text-[13px] font-bold transition-colors ${
                    isActive ? "text-white" : "text-text-muted group-hover:text-text-secondary"
                  }`}>
                    {showAlternative ? (step.alternativePath || TIMELINE_STEPS[idx].alternative) : step.title}
                  </h4>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Step details and analysis */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Active Step details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep + (showAlternative ? "-alt" : "-normal")}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="card-glass rounded-3xl p-6 border border-white/[0.05] flex flex-col gap-5"
              style={{ background: "rgba(12,12,17,0.4)" }}
            >
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <span className="text-[10px] font-mono text-burgundy-light uppercase tracking-widest">{currentStep.timeFrame} Goal</span>
                  <h3 className="font-heading font-black text-lg text-white mt-1">
                    {showAlternative ? (currentStep.alternativePath || TIMELINE_STEPS[activeStep].alternative) : currentStep.title}
                  </h3>
                </div>
                <div className="flex gap-3">
                  <div className="px-3.5 py-2 rounded-xl bg-white/[0.02] border border-white/[0.04] flex flex-col items-center">
                    <span className="text-[8px] text-text-muted uppercase font-mono">Value</span>
                    <span className="text-xs font-bold text-white mt-0.5">{currentStep.salaryEstimate || TIMELINE_STEPS[activeStep].salary}</span>
                  </div>
                  <div className="px-3.5 py-2 rounded-xl bg-white/[0.02] border border-white/[0.04] flex flex-col items-center">
                    <span className="text-[8px] text-text-muted uppercase font-mono">Probability</span>
                    <span className="text-xs font-bold text-emerald-400 mt-0.5">{currentStep.probability}%</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-text-secondary leading-relaxed">
                {currentStep.description}
              </p>

              {/* Action checklist */}
              <div className="pt-5 border-t border-white/[0.04] space-y-3">
                <h4 className="text-[10px] font-bold text-white uppercase tracking-wider font-mono">Milestone Action checklist</h4>
                <div className="grid gap-2.5">
                  {currentStep.actions.map((act: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.01] border border-white/[0.03]">
                      <CheckCircle2 size={13} className="text-burgundy-light mt-0.5 shrink-0" />
                      <span className="text-xs text-text-secondary">{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Risk and Demand analytics indicators */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="card-glass rounded-2xl p-5 border border-white/[0.05]">
              <h4 className="text-[10px] font-bold text-white uppercase tracking-wider font-mono mb-3 flex items-center gap-1.5">
                <ShieldAlert size={12} className="text-burgundy-light animate-pulse" />
                Risk Analysis
              </h4>
              <p className="text-[11px] text-text-muted leading-relaxed">
                Primary roadmap dependencies rest on cloud migration and orchestrating. Delays in system designs will drop transition odds by 18%.
              </p>
            </div>
            <div className="card-glass rounded-2xl p-5 border border-white/[0.05]">
              <h4 className="text-[10px] font-bold text-white uppercase tracking-wider font-mono mb-3 flex items-center gap-1.5">
                <Activity size={12} className="text-emerald-400" />
                Demand Forecast
              </h4>
              <p className="text-[11px] text-text-muted leading-relaxed">
                Frontend Architecture needs are pacing up +42% in tech stacks. Server-side render technologies hold highest local hiring probability indexes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
