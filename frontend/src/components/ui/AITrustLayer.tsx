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
    <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] p-4 text-xs font-sans space-y-3 transition-all hover:border-[#CFC7DC] shadow-sm">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#E6E1EC] pb-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className={isHighConfidence ? "text-[#247A57]" : "text-[#9C6B21]"} />
          <span className="font-semibold font-mono text-[#28252D] text-xs">{title}</span>
        </div>

        {/* Confidence Badge */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] font-mono text-[10px]">
            <span className="text-[#7E778B] uppercase">Confidence:</span>
            <span className={isHighConfidence ? "text-[#247A57] font-semibold" : isMediumConfidence ? "text-[#9C6B21] font-semibold" : "text-[#5F4A8B] font-semibold"}>
              {confidenceScore}%
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Collapse verification details" : "Expand verification details"}
            className="text-[#7E778B] hover:text-[#28252D] p-1 rounded-md hover:bg-[#F3EEF8] transition-colors cursor-pointer"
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
            {/* Evidence from Resume */}
            {evidence && (
              <div className="p-3 rounded-xl bg-[#F3EEF8] border border-[#D9CEE6] space-y-1">
                <span className="text-[10px] font-mono text-[#5F4A8B] uppercase flex items-center gap-1.5">
                  <FileText size={12} /> Evidence from Resume
                </span>
                <p className="text-[#28252D] italic font-mono text-[11px] leading-relaxed m-0">
                  &quot;{evidence}&quot;
                </p>
              </div>
            )}

            {/* AI Reasoning */}
            <div className="p-3 rounded-xl bg-[#FEF8D4]/70 border border-[#EDE3AE] space-y-1">
              <span className="text-[10px] font-mono text-[#4A3D18] uppercase flex items-center gap-1.5">
                <Info size={12} /> Transparent AI Reasoning
              </span>
              <p className="text-[#28252D] font-sans leading-relaxed text-[11.5px] m-0">
                {reasoning}
              </p>
            </div>

            {/* Next Action CTA */}
            {onNextAction && (
              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={onNextAction}
                  className="py-1.5 px-3.5 rounded-full bg-[#5F4A8B] hover:bg-[#49376F] active:bg-[#392A59] transition-colors text-white text-[11px] font-semibold font-sans flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Sparkles size={12} className="text-[#FEF8D4]" />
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
