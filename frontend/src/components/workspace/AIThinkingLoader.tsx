"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Check } from "lucide-react";
import { HirevixSvgLoader } from "@/src/components/shared/HirevixSvgLoader";

interface AIThinkingLoaderProps {
  onComplete?: () => void;
  duration?: number; // total duration in ms
}

const STEPS = [
  "Parsing Resume",
  "Extracting Skills",
  "Reading Projects",
  "Analyzing Grammar",
  "Comparing ATS",
  "Finding Missing Skills",
  "Generating Career Paths",
  "Estimating Salary",
  "Matching Companies",
  "Preparing Intelligence",
  "Finalizing Dashboard",
];

export function AIThinkingLoader({ onComplete, duration = 12000 }: AIThinkingLoaderProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [timeLeft, setTimeLeft] = useState(Math.round(duration / 1000));

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      const stepIndex = Math.min(
        STEPS.length - 1,
        Math.floor((elapsed / duration) * STEPS.length)
      );
      setCurrentStep(stepIndex);

      const remaining = Math.max(0, Math.round((duration - elapsed) / 1000));
      setTimeLeft(remaining);

      if (elapsed >= duration) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, 50);

    return () => clearInterval(interval);
  }, [duration, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] w-full max-w-xl mx-auto p-8 relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200 shadow-2xl">
      {/* Ambient Lighting Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#3D66A8]/10 blur-[50px] pointer-events-none" />
      
      {/* Top Floating Sparkle */}
      <div className="absolute top-6 right-6 text-[#3D66A8]/40">
        <Sparkles size={28} className="animate-pulse" />
      </div>

      {/* SVG Stroke Dash Loader */}
      <div className="mb-4">
        <HirevixSvgLoader size={90} text="" color="#3D66A8" />
      </div>

      {/* Title */}
      <h3 className="font-display font-black text-2xl text-slate-900 text-center mb-1">
        Initializing Career Intelligence
      </h3>
      <p className="text-xs text-slate-500 mb-8 text-center uppercase tracking-widest font-mono font-bold">
        Helix AI engine is mapping your candidate profile
      </p>

      {/* Progress Bar & Steps */}
      <div className="w-full flex flex-col gap-5 relative z-10 font-mono">
        <div className="flex justify-between items-center text-[10px] text-slate-500 uppercase font-bold tracking-wider">
          <span>Processing Pipeline</span>
          <span>{timeLeft}s remaining</span>
        </div>

        <div className="w-full h-2 rounded-full bg-slate-100 border border-slate-200 overflow-hidden relative">
          <motion.div
            style={{ width: `${progress}%` }}
            className="h-full bg-[#3D66A8]"
          />
        </div>

        {/* Current Active Step */}
        <div className="h-12 relative overflow-hidden flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center flex items-center gap-2"
            >
              <Sparkles size={14} className="text-[#3D66A8] animate-spin" />
              <span className="text-xs font-bold text-slate-900">
                {STEPS[currentStep]}...
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Miniature steps checklist preview */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 pt-4 border-t border-slate-100 text-xs">
          {STEPS.map((step, idx) => {
            const isDone = idx < currentStep;
            const isActive = idx === currentStep;
            return (
              <div
                key={idx}
                className={`flex items-center gap-2 ${
                  isDone
                    ? "text-emerald-600 font-bold"
                    : isActive
                    ? "text-[#3D66A8] font-black"
                    : "text-slate-400"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] border ${
                    isDone
                      ? "bg-emerald-50 border-emerald-300"
                      : isActive
                      ? "bg-rose-50 border-rose-300 animate-pulse"
                      : "bg-slate-50 border-slate-200"
                  }`}
                >
                  {isDone ? <Check size={10} /> : <span className="text-[8px]">{idx + 1}</span>}
                </div>
                <span className="truncate">{step}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
