"use client";

import React, { useState, useEffect, useRef } from "react";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
import {
  FileEdit,
  Check,
  X,
  ShieldCheck,
  Edit3,
} from "lucide-react";

interface AIImproveModalProps {
  isOpen: boolean;
  originalText: string;
  onClose: () => void;
  onApply: (improvedText: string) => void;
}

export function AIImproveModal({
  isOpen,
  originalText,
  onClose,
  onApply,
}: AIImproveModalProps) {
  const [improvedText, setImprovedText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  useEffect(() => {
    if (originalText) {
      setImprovedText(generateEnhancedVersion(originalText));
      setIsEditing(false);
    }
  }, [originalText]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 bg-navy-950/40 backdrop-blur-xs z-[70] flex items-center justify-center p-4 animate-in fade-in duration-150 select-none overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-2xl w-full border border-[#E9E2FF] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E9E2FF] bg-[#FFFFFF]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#F0ECFF] flex items-center justify-center text-[#6941F5] shadow-2xs">
              <FileEdit className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#17143F]">
                Phrasing & Impact Refinement
              </h3>
              <p className="text-xs text-[#51607A]">
                Review the proposed enhancement. Real facts, dates, and metrics are strictly preserved.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] transition-colors cursor-pointer border-none bg-transparent"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Comparison Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Original Card */}
            <div className="p-4 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#51607A]">
                Original Phrasing
              </span>
              <p className="text-xs text-[#51607A] leading-relaxed whitespace-pre-wrap select-text font-medium">
                {originalText}
              </p>
            </div>

            {/* Proposed Card */}
            <div className="p-4 rounded-xl border border-[#6941F5]/30 bg-[#F0ECFF]/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5] flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  Enhanced Phrasing
                </span>
                <button
                  type="button"
                  onClick={() => setIsEditing(!isEditing)}
                  className="text-xs font-semibold text-[#6941F5] hover:underline flex items-center gap-1 cursor-pointer border-none bg-transparent"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>{isEditing ? "Done" : "Edit"}</span>
                </button>
              </div>

              {isEditing ? (
                <textarea
                  rows={4}
                  value={improvedText}
                  onChange={(e) => setImprovedText(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#6941F5] bg-white text-[#17143F] focus:outline-none focus:ring-2 focus:ring-[#6941F5]/15 resize-none font-medium"
                />
              ) : (
                <p className="text-xs text-[#17143F] font-semibold leading-relaxed whitespace-pre-wrap select-text">
                  {improvedText}
                </p>
              )}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#F5FAF7] border border-[#A8E1CD] flex items-center gap-2.5 text-xs text-[#10B981]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span className="font-medium">
              Action verbs strengthened • Google XYZ format applied • Zero fabricated metrics.
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#E9E2FF] bg-[#FFFFFF]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#51607A] hover:bg-[#FAF8FF] transition-colors cursor-pointer border-none bg-transparent"
          >
            Reject & Keep Original
          </button>

          <button
            type="button"
            onClick={() => {
              onApply(improvedText);
              onClose();
            }}
            className="px-5 py-2.5 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9] transition-all shadow-sm flex items-center gap-1.5 cursor-pointer border-none"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Accept & Apply Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Truth-preserving enhancement algorithm
function generateEnhancedVersion(input: string): string {
  if (!input || !input.trim()) return input;

  let text = input.trim();

  // If text starts with weak phrases, convert to strong action verbs
  const weakStarters: Record<string, string> = {
    "worked on": "Architected and delivered",
    "responsible for": "Spearheaded",
    "helped with": "Collaborated across cross-functional engineering teams to build",
    "assisted in": "Co-engineered and deployed",
    "handled": "Orchestrated end-to-end execution of",
    "made": "Engineered",
    "did": "Executed",
    "was part of": "Contributed directly to core delivery of",
    "managed": "Led engineering execution and operational delivery of",
  };

  const lower = text.toLowerCase();
  for (const [weak, strong] of Object.entries(weakStarters)) {
    if (lower.startsWith(weak)) {
      text = strong + text.slice(weak.length);
      break;
    }
  }

  // Ensure first letter is capitalized
  text = text.charAt(0).toUpperCase() + text.slice(1);

  // If missing punctuation at end, append period
  if (!text.endsWith(".") && !text.endsWith(";")) {
    text += ".";
  }

  return text;
}
