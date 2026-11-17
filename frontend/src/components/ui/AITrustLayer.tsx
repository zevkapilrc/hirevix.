"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  Sparkles,
  ArrowRight,
  FileText,
  Info,
} from "lucide-react";

export interface AITrustLayerProps {
  evidence?: string;
  confidenceScore?: number; // 0 - 100
  reasoning: string;
  nextActionText?: string;
  onNextAction?: () => void;
  title?: string;
  compact?: boolean;
}

export function AITrustLayer({
  evidence,
  confidenceScore = 98,
  reasoning,
  nextActionText = "Boost Score",
  onNextAction,
  title = "AI Evidence & Trust Verification",
  compact = false,
}: AITrustLayerProps) {
  const [isOpen, setIsOpen] = useState(!compact);

  const isHighConfidence = confidenceScore >= 90;
  const isMediumConfidence = confidenceScore >= 75 && confidenceScore < 90;

  return (
    <div className="rounded-2xl bg-[#0D0D0D] border border-white/[0.08] p-4 text-xs font-sans space-y-3 transition-all hover:border-[#6941F5]/50 shadow-lg">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className={isHighConfidence ? "text-emerald-400" : "text-amber-400"} />
          <span className="font-bold font-mono text-white text-xs">{title}</span>
        </div>

        {/* Confidence Badge */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px]">
            <span className="text-slate-400 font-bold uppercase">Confidence:</span>
            <span className={isHighConfidence ? "text-emerald-400 font-black" : "text-amber-400 font-black"}>
              {confidenceScore}%
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-400 hover:text-white p-1 transition-colors cursor-pointer"
          >
            <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      {/* Expandable Details */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-3 overflow-hidden pt-1"
          >
            {/* 📌 Evidence from Resume */}
            {evidence && (
              <div className="p-3 rounded-xl bg-[#121212] border border-white/[0.06] space-y-1">
                <span className="text-[10px] font-mono font-bold text-rose-300 uppercase flex items-center gap-1">
                  <FileText size={12} /> 📌 Evidence from Resume
                </span>
                <p className="text-slate-300 italic font-mono text-[11px] leading-relaxed">
                  &quot;{evidence}&quot;
                </p>
              </div>
            )}

            {/* 💡 AI Reasoning */}
            <div className="p-3 rounded-xl bg-[#121212] border border-white/[0.06] space-y-1">
              <span className="text-[10px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1">
                <Info size={12} /> 💡 Transparent AI Reasoning
              </span>
              <p className="text-slate-300 font-sans leading-relaxed text-[11px]">
                {reasoning}
              </p>
            </div>

            {/* ⚡ Next Action CTA */}
            {onNextAction && (
              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={onNextAction}
                  className="py-1.5 px-3.5 rounded-full bg-gradient-to-r from-[#6941F5] to-[#3D66A8] hover:scale-105 transition-all text-white text-[11px] font-bold font-mono flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Sparkles size={12} className="text-amber-300" />
                  <span>{nextActionText}</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
