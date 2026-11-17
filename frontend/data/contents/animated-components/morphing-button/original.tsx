"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface MorphingButtonProps {
  buttonText?: string;
  onSubmit?: () => void;
  className?: string;
}

export function MorphingButton({
  buttonText = "Notify Me",
  onSubmit,
  className,
}: MorphingButtonProps) {
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");

  const handleClick = () => {
    if (state !== "idle") return;
    setState("loading");
    if (onSubmit) onSubmit();

    setTimeout(() => {
      setState("success");
      setTimeout(() => {
        setState("idle");
      }, 2500);
    }, 900);
  };

  return (
    <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
      <motion.button
        layout
        onClick={handleClick}
        className={cn(
          "relative overflow-hidden font-mono text-xs uppercase tracking-widest font-semibold transition-all active:scale-[0.98]",
          state === "idle" &&
            "h-12 w-48 rounded-lg border border-[#8A1F38] bg-[#102844] text-white shadow-[0_0_20px_rgba(101,0,21,0.5)] hover:bg-[#8A1F38]",
          state === "loading" &&
            "h-12 w-12 rounded-full border border-[#8A1F38] bg-[#42000D] text-white shadow-[0_0_20px_rgba(101,0,21,0.6)]",
          state === "success" &&
            "h-12 w-48 rounded-lg border border-emerald-500/50 bg-emerald-950/60 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
        )}
      >
        <AnimatePresence mode="wait">
          {state === "idle" && (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex items-center justify-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white/70 animate-ping" />
              {buttonText}
            </motion.span>
          )}

          {state === "loading" && (
            <motion.span
              key="loading"
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: 360 }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              className="flex items-center justify-center"
            >
              <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className="opacity-90"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
            </motion.span>
          )}

          {state === "success" && (
            <motion.span
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center justify-center gap-2 font-bold"
            >
              <span>✓</span> REGISTERED
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
      <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
        {state === "idle" ? "[ Click to Trigger ]" : state === "loading" ? "[ Processing... ]" : "[ Confirmed ]"}
      </span>
    </div>
  );
}
