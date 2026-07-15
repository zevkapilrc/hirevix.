"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Brain, Check } from "lucide-react";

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

  // Progress and steps interval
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
    <div className="flex flex-col items-center justify-center min-h-[500px] w-full max-w-xl mx-auto p-8 relative overflow-hidden bg-surface-0/60 backdrop-blur-xl rounded-3xl border border-white/[0.05] shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(196,72,110,0.12)_0%,transparent_70%)] blur-[40px] pointer-events-none" />
      
      {/* Top Floating Icons */}
      <div className="absolute top-6 right-6 text-burgundy-light/20">
        <Sparkles size={32} className="animate-pulse" />
      </div>

      {/* AI Pulse Sphere */}
      <div className="relative mb-12 flex items-center justify-center">
        {/* Pulsing rings */}
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-36 h-36 rounded-full border border-burgundy-light/30 bg-burgundy/5"
        />
        <motion.div
          animate={{ scale: [1.1, 1.6, 1.1], opacity: [0.05, 0.2, 0.05] }}
          transition={{ duration: 3, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-44 h-44 rounded-full border border-burgundy-light/10"
        />
        
        {/* Core brain icon */}
        <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-burgundy to-burgundy-light/80 border border-burgundy-light/40 flex items-center justify-center shadow-[0_0_40px_rgba(196,72,110,0.4)]">
          <Brain size={36} className="text-white animate-pulse" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-4px] rounded-[18px] border border-dashed border-white/20"
          />
        </div>
      </div>

      {/* Title */}
      <h3 className="font-display font-bold text-xl text-white text-center mb-1">
        Initializing Career Intelligence
      </h3>
      <p className="text-xs text-text-muted mb-8 text-center uppercase tracking-widest font-mono">
        helix engine is mapping your profile
      </p>

      {/* Progress Bar & Steps */}
      <div className="w-full flex flex-col gap-5 relative z-10">
        {/* Estimated Time Indicator */}
        <div className="flex justify-between items-center text-[10px] text-text-muted uppercase font-mono tracking-wider">
          <span>Processing Pipeline</span>
          <span>{timeLeft}s remaining</span>
        </div>

        {/* Bar */}
        <div className="w-full h-1.5 rounded-full bg-white/[0.04] border border-white/[0.05] overflow-hidden relative">
          <motion.div
            style={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-burgundy to-burgundy-light"
            layoutId="loaderProgress"
          />
        </div>

        {/* Current Active Step */}
        <div className="h-16 relative overflow-hidden flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-center flex items-center gap-2.5"
            >
              <Sparkles size={14} className="text-burgundy-light animate-spin" style={{ animationDuration: "3s" }} />
              <span className="text-[14px] font-bold text-text-primary">
                {STEPS[currentStep]}...
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Miniature steps checklist preview */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 pt-4 border-t border-white/[0.04]">
          {STEPS.map((step, idx) => {
            const isDone = idx < currentStep;
            const isActive = idx === currentStep;
            return (
              <div
                key={idx}
                className={`flex items-center gap-2 transition-all duration-300 ${
                  isDone
                    ? "text-emerald-400/80"
                    : isActive
                    ? "text-burgundy-light font-semibold scale-[1.02]"
                    : "text-text-faint"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] border transition-all ${
                    isDone
                      ? "bg-emerald-500/10 border-emerald-500/30"
                      : isActive
                      ? "bg-burgundy/10 border-burgundy-light/40 animate-pulse"
                      : "bg-white/[0.02] border-white/[0.05]"
                  }`}
                >
                  {isDone ? (
                    <Check size={8} strokeWidth={3} />
                  ) : (
                    <span className="font-mono text-[8px]">{idx + 1}</span>
                  )}
                </div>
                <span className="text-[10.5px] truncate">{step}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
