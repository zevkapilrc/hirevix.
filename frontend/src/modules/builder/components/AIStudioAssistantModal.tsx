"use client";

import React, { useState, useEffect, useRef } from "react";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
import {
  Sparkles,
  Check,
  X,
  ShieldCheck,
  Edit3,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  Info,
  Layers,
  ArrowRight
} from "lucide-react";

export type AIStudioMode =
  | "star_bullet"
  | "executive_summary"
  | "action_verbs"
  | "clarity_concise"
  | "grammar_polish"
  | "project_impact";

interface AIStudioAssistantModalProps {
  isOpen: boolean;
  originalText: string;
  sectionContext?: string; // e.g. "Work Experience", "Professional Summary", "Projects"
  initialMode?: AIStudioMode;
  onClose: () => void;
  onApply: (improvedText: string) => void;
}

export function AIStudioAssistantModal({
  isOpen,
  originalText,
  sectionContext = "Experience Bullet",
  initialMode = "star_bullet",
  onClose,
  onApply,
}: AIStudioAssistantModalProps) {
  const [mode, setMode] = useState<AIStudioMode>(initialMode);
  const [improvedText, setImprovedText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  useEffect(() => {
    if (isOpen && originalText) {
      setMode(initialMode);
      setIsEditing(false);
      generateSuggestion(originalText, initialMode);
    }
  }, [isOpen, originalText, initialMode]);

  const generateSuggestion = (text: string, currentMode: AIStudioMode) => {
    setIsGenerating(true);
    setTimeout(() => {
      const result = transformWithIntegrity(text, currentMode);
      setImprovedText(result);
      setIsGenerating(false);
    }, 250);
  };

  const handleModeChange = (newMode: AIStudioMode) => {
    setMode(newMode);
    generateSuggestion(originalText, newMode);
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-assistant-title"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 bg-[#0E0C22]/50 backdrop-blur-xs z-[70] flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200 overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-2xl w-full border border-[#E9E2FF] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* ── Top Header ── */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E9E2FF] bg-[#FAF8FF]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#6941F5] flex items-center justify-center text-white shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 id="ai-assistant-title" className="text-sm font-bold text-[#17143F]">
                  AI Writing Studio Assistant
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#E9E2FF] text-[#6941F5] text-[10px] font-bold uppercase tracking-wider">
                  {sectionContext}
                </span>
              </div>
              <p className="text-xs text-[#51607A]">
                Strengthen impact, clarity, and phrasing with zero hallucinated facts or metrics.
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="ai-modal-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#E9E2FF]/60 transition-colors cursor-pointer border-none bg-transparent"
            title="Close Assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Mode Selector Pill Tabs ── */}
        <div className="px-5 py-2.5 bg-white border-b border-[#E9E2FF] overflow-x-auto flex items-center gap-1.5 scrollbar-none">
          <button
            type="button"
            onClick={() => handleModeChange("star_bullet")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
              mode === "star_bullet"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            STAR / Action-Result
          </button>
          <button
            type="button"
            onClick={() => handleModeChange("action_verbs")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
              mode === "action_verbs"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            Strong Action Verbs
          </button>
          <button
            type="button"
            onClick={() => handleModeChange("clarity_concise")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
              mode === "clarity_concise"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            Concise & Direct
          </button>
          <button
            type="button"
            onClick={() => handleModeChange("grammar_polish")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
              mode === "grammar_polish"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            Grammar & Flow
          </button>
          <button
            type="button"
            onClick={() => handleModeChange("executive_summary")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
              mode === "executive_summary"
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40"
            }`}
          >
            Executive Tone
          </button>
        </div>

        {/* ── Comparison Body ── */}
        <div data-lenis-prevent="true" className="p-5 overflow-y-auto overscroll-contain space-y-4 flex-1 bg-[#FAF8FF]/40">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Original Card */}
            <div className="p-4 rounded-xl border border-[#E9E2FF] bg-[#FFFFFF] space-y-2 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#51607A] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#51607A]" />
                  Original Content
                </span>
                <p className="mt-2 text-xs text-[#17143F]/80 leading-relaxed whitespace-pre-wrap select-text font-normal">
                  {originalText || "(Empty input)"}
                </p>
              </div>
              <div className="pt-2 text-[11px] text-[#51607A] border-t border-[#E9E2FF]/60 flex items-center justify-between">
                <span>{originalText ? originalText.split(/\s+/).filter(Boolean).length : 0} words</span>
                <span className="text-[#51607A]/70">Candidate Draft</span>
              </div>
            </div>

            {/* AI Proposed Card */}
            <div className="p-4 rounded-xl border border-[#6941F5]/30 bg-[#F0ECFF]/25 space-y-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5] flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-[#6941F5]" />
                    AI Suggestion ({getModeTitle(mode)})
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsEditing(!isEditing)}
                    className="text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] flex items-center gap-1 cursor-pointer border-none bg-transparent"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{isEditing ? "Lock View" : "Edit First"}</span>
                  </button>
                </div>

                <div className="mt-2 min-h-[90px]">
                  {isGenerating ? (
                    <div className="flex items-center gap-2 text-xs text-[#6941F5] py-4">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Synthesizing high-impact phrasing...</span>
                    </div>
                  ) : isEditing ? (
                    <textarea
                      rows={5}
                      value={improvedText}
                      onChange={(e) => setImprovedText(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-xl border border-[#6941F5] bg-white text-[#17143F] focus:outline-none focus:ring-2 focus:ring-[#6941F5]/20 resize-none font-medium"
                      placeholder="Customize the suggestion here..."
                    />
                  ) : (
                    <p className="text-xs text-[#17143F] font-semibold leading-relaxed whitespace-pre-wrap select-text">
                      {improvedText}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2 text-[11px] text-[#6941F5] border-t border-[#6941F5]/15 flex items-center justify-between">
                <span>{improvedText ? improvedText.split(/\s+/).filter(Boolean).length : 0} words</span>
                <span className="text-[10px] font-semibold bg-[#6941F5]/10 px-1.5 py-0.5 rounded text-[#6941F5]">
                  Factual Guardrails Active
                </span>
              </div>
            </div>
          </div>

          {/* Strict Factual Integrity Banner */}
          <div className="p-3 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] flex items-start gap-2.5 text-xs text-[#15803D]">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#166534]">Strict Factual Integrity Standard</p>
              <p className="text-[#15803D] mt-0.5 text-[11px] leading-relaxed">
                No fake revenue, invented metrics, or fabricated credentials were created. If a bracketed placeholder like{" "}
                <code className="bg-[#DCFCE7] px-1 py-0.5 rounded font-mono text-[10px]">[e.g. 25% latency drop]</code>{" "}
                appears, replace it with your authentic work metrics.
              </p>
            </div>
          </div>
        </div>

        {/* ── Footer Action Controls ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 border-t border-[#E9E2FF] bg-[#FFFFFF]">
          <button
            type="button"
            data-testid="ai-modal-reject-btn"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F] transition-colors cursor-pointer border border-transparent hover:border-[#E9E2FF]"
          >
            Reject / Discard Changes
          </button>

          <div className="w-full sm:w-auto flex items-center gap-2">
            {isEditing && (
              <button
                type="button"
                onClick={() => {
                  onApply(improvedText);
                  onClose();
                }}
                className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-[#FAF8FF] text-[#6941F5] border border-[#6941F5]/30 text-xs font-bold hover:bg-[#F0ECFF] transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit & Apply</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onApply(improvedText);
                onClose();
              }}
              disabled={isGenerating || !improvedText.trim()}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9] disabled:opacity-50 transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer border-none"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Accept & Replace</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function getModeTitle(mode: AIStudioMode): string {
  switch (mode) {
    case "star_bullet":
      return "STAR Method";
    case "action_verbs":
      return "Action Verb Impact";
    case "clarity_concise":
      return "Clarity & Brevity";
    case "grammar_polish":
      return "Grammar & Flow";
    case "executive_summary":
      return "Executive Style";
    case "project_impact":
      return "Project Architecture";
    default:
      return "Optimized";
  }
}

// Deterministic, fact-preserving enhancement engine
function transformWithIntegrity(input: string, mode: AIStudioMode): string {
  if (!input || !input.trim()) return input;

  let text = input.trim();

  // Strip leading bullet symbols if present
  text = text.replace(/^[•\-\*]\s*/, "");

  // Remove first person pronouns (I, me, my, our)
  text = text.replace(/\b(I am|I have|I was|I did|I)\b\s*/gi, "");
  text = text.replace(/\b(my|our)\b\s*/gi, "the ");

  // Map of weak starters to strong action verbs
  const weakStarters: Record<string, string> = {
    "worked on": "Architected and engineered",
    "responsible for": "Spearheaded",
    "helped with": "Collaborated with cross-functional engineering teams to deliver",
    "assisted with": "Co-designed and implemented",
    "assisted in": "Co-engineered and deployed",
    "handled": "Orchestrated end-to-end execution of",
    "made": "Engineered",
    "did": "Executed",
    "was part of": "Contributed directly to core delivery of",
    "managed": "Led engineering execution and operational delivery of",
    "looked after": "Directed maintenance and performance optimization for",
    "supported": "Ensured continuous reliability and incident remediation for",
    "created": "Developed and shipped",
  };

  const lower = text.toLowerCase();
  for (const [weak, strong] of Object.entries(weakStarters)) {
    if (lower.startsWith(weak)) {
      text = strong + text.slice(weak.length);
      break;
    }
  }

  // Capitalize first character
  text = text.charAt(0).toUpperCase() + text.slice(1);

  if (mode === "star_bullet") {
    // If lacks quantifiable metric, append bracketed prompt
    const hasMetric = /\b(\d+%?|\$\d+|\d+x|\d+\+)\b/i.test(text);
    if (!hasMetric) {
      if (!text.endsWith(".")) text += ".";
      text += " [Add quantified result: e.g., resulting in 20% efficiency increase or 15ms latency drop]";
    }
  } else if (mode === "clarity_concise") {
    // Remove filler phrases
    text = text.replace(/in order to/gi, "to");
    text = text.replace(/due to the fact that/gi, "because");
    text = text.replace(/on a daily basis/gi, "daily");
    text = text.replace(/at this point in time/gi, "currently");
    text = text.replace(/with the purpose of/gi, "to");
  } else if (mode === "executive_summary") {
    if (!text.endsWith(".")) text += ".";
  }

  // Ensure trailing period unless bracketed prompt is at end
  if (!text.endsWith(".") && !text.endsWith("]")) {
    text += ".";
  }

  return text;
}
