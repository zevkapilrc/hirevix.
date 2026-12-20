"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, PenLine, ArrowRight, CornerDownRight, FileEdit } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export type MarginNoteType = "critical" | "improve" | "good" | "evidence";

export interface MarginNoteProps {
  type?: MarginNoteType;
  tag?: string;
  label?: string;
  lineText?: string;
  explanation?: string;
  suggestedFix?: string;
  onApplyFix?: () => void;
  onClick?: () => void;
  className?: string;
  isInline?: boolean;
  handwrittenNote?: string;
}

const TYPE_CONFIG: Record<
  MarginNoteType,
  {
    tagBg: string;
    tagText: string;
    tagBorder: string;
    lineHighlight: string;
    icon: React.ReactNode;
  }
> = {
  critical: {
    tagBg: "#FCEAEB",
    tagText: "#C2272D",
    tagBorder: "#F3B5B8",
    lineHighlight: "bg-[#FCEAEB]/60 border-l-2 border-[#C2272D]",
    icon: <AlertCircle className="w-3 h-3 text-[#C2272D]" />,
  },
  improve: {
    tagBg: "#FCF4E8",
    tagText: "#C98A1B",
    tagBorder: "#F4DBAF",
    lineHighlight: "bg-[#FCF4E8]/60 border-l-2 border-[#C98A1B]",
    icon: <PenLine className="w-3 h-3 text-[#C98A1B]" />,
  },
  good: {
    tagBg: "#E8F6EF",
    tagText: "#1F8A5B",
    tagBorder: "#A3DFC0",
    lineHighlight: "bg-[#E8F6EF]/50 border-l-2 border-[#1F8A5B]",
    icon: <CheckCircle2 className="w-3 h-3 text-[#1F8A5B]" />,
  },
  evidence: {
    tagBg: "#F7F5F2",
    tagText: "#000000",
    tagBorder: "#E6E1EC",
    lineHighlight: "bg-[#FFFFFF]/50 border-l-2 border-[#5F4A8B]",
    icon: <CheckCircle2 className="w-3 h-3 text-[#28252D]" />,
  },
};

/**
 * Hirevix. Signature Margin Notes Component
 * Manuscript-style annotated line with small wine callout tag, spring pop-in, and suggestion panel.
 * Can also be used as a standalone clickable margin callout badge.
 */
export function MarginNote({
  type = "improve",
  tag,
  label,
  lineText,
  explanation,
  suggestedFix,
  onApplyFix,
  onClick,
  className = "",
  isInline = false,
  handwrittenNote,
}: MarginNoteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG.improve;
  const displayTag = tag || label || "Note";

  const handleLineClick = () => {
    if (onClick) {
      onClick();
    } else {
      setIsOpen((prev) => !prev);
    }
  };

  // If used as a standalone callout badge
  if (!lineText) {
    return (
      <button
        type="button"
        onClick={handleLineClick}
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold tracking-wide shadow-xs border transition-transform hover:scale-105 ${className}`}
        style={{
          backgroundColor: cfg.tagBg,
          color: cfg.tagText,
          borderColor: cfg.tagBorder,
        }}
      >
        {cfg.icon}
        <span>{displayTag}</span>
      </button>
    );
  }

  return (
    <div
      className={`relative group font-sans text-sm transition-all my-1.5 ${
        isOpen ? "z-20" : "z-10"
      } ${className}`}
    >
      <div
        className={`px-3 py-2 rounded-lg transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${cfg.lineHighlight}`}
        onClick={handleLineClick}
      >
        {/* Annotated Resume Line */}
        <span className="text-[#28252D] leading-relaxed select-text font-normal">
          {lineText}
        </span>

        {/* Small Margin Note Callout Tag + Optional Handwritten Note */}
        <div className="shrink-0 flex items-center gap-2 self-start sm:self-center">
          {handwrittenNote && (
            <span className="hidden sm:inline font-hand text-base font-bold text-[#28252D] -rotate-2 select-none pr-1 tracking-tight">
              {handwrittenNote}
            </span>
          )}
          <motion.span
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold tracking-wide shadow-xs border transition-transform group-hover:scale-105"
            style={{
              backgroundColor: cfg.tagBg,
              color: cfg.tagText,
              borderColor: cfg.tagBorder,
            }}
          >
            {cfg.icon}
            <span>{displayTag}</span>
          </motion.span>
        </div>
      </div>

      {/* Flyout Annotation Panel on Click/Expand */}
      <AnimatePresence>
        {isOpen && (explanation || suggestedFix) && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 p-3.5 rounded-card bg-[#FFFFFF] border border-[#E6E1EC] shadow-md text-xs space-y-2 text-left"
          >
            {explanation && (
              <p className="text-[#7E778B] leading-relaxed">
                {explanation}
              </p>
            )}

            {suggestedFix && (
              <div className="pt-2 border-t border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#7E778B] block">
                    Suggested Remediation
                  </span>
                  <p className="text-xs font-medium text-[#28252D] font-sans">
                    {suggestedFix}
                  </p>
                </div>

                {onApplyFix && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onApplyFix();
                    }}
                    className="btn-crafted shrink-0 px-3 py-1.5 rounded-btn bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold flex items-center gap-1"
                  >
                    <span>Apply fix</span>
                    <CornerDownRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default MarginNote;
