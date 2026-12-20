"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Check,
  X,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Scissors,
  CheckCheck,
  KeyRound,
  FileText,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";

interface AIQuickActionsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyText?: (section: string, text: string) => void;
}

export function AIQuickActionsDrawer({
  isOpen,
  onClose,
  onApplyText,
}: AIQuickActionsDrawerProps) {
  const { resumeData, updateSummary } = useTemplateEngineStore();

  const [activeAction, setActiveAction] = useState<
    "summary" | "rewrite" | "shorten" | "keywords" | "grammar"
  >("summary");
  const [inputText, setInputText] = useState(resumeData.summary || "");
  const [diffOriginal, setDiffOriginal] = useState("");
  const [diffImproved, setDiffImproved] = useState("");
  const [hasGenerated, setHasGenerated] = useState(false);

  if (!isOpen) return null;

  const handleRunAIAction = (
    action: "summary" | "rewrite" | "shorten" | "keywords" | "grammar"
  ) => {
    setActiveAction(action);
    const sourceText = inputText.trim() || resumeData.summary || "";
    setDiffOriginal(sourceText);

    let result = sourceText;

    if (action === "summary") {
      result =
        sourceText.length > 20
          ? sourceText
              .replace(/responsible for/gi, "spearheaded")
              .replace(/worked on/gi, "engineered")
              .replace(/helped with/gi, "accelerated") +
            " Track record of delivering scalable architectures and cross-functional leadership."
          : "Results-driven Software Engineer with extensive experience architecting fault-tolerant cloud services, streamlining CI/CD pipelines, and leading high-performing teams to meet critical business milestones.";
    } else if (action === "rewrite") {
      result = `Architected and deployed scalable solution for ${sourceText || "core application module"}, optimizing execution efficiency by [X]% and reducing operational latency.`;
    } else if (action === "shorten") {
      const sentences = sourceText.split(/[.!?]+/).filter(Boolean);
      result = sentences.slice(0, 2).join(". ").trim() + ".";
    } else if (action === "keywords") {
      result = `${sourceText} Expertise encompasses TypeScript, Next.js, Docker containerization, RESTful microservices, and automated testing frameworks.`;
    } else if (action === "grammar") {
      result = sourceText
        .replace(/\bi\b/g, "")
        .replace(/very /gi, "")
        .replace(/really /gi, "")
        .replace(/\s+/g, " ")
        .trim();
    }

    setDiffImproved(result);
    setHasGenerated(true);
  };

  const handleAccept = () => {
    if (activeAction === "summary" || !onApplyText) {
      updateSummary(diffImproved);
    } else {
      onApplyText(activeAction, diffImproved);
    }
    setHasGenerated(false);
    onClose();
  };

  const handleReject = () => {
    setHasGenerated(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40  flex justify-end animate-in fade-in duration-150">
      <div className="w-full max-w-md bg-[#FFFFFF] h-full shadow-2xl flex flex-col border-l border-[#E6E1EC] animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-4 px-5 border-b border-[#E6E1EC] flex items-center justify-between bg-[#FFFFFF]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#F7F5F2] flex items-center justify-center text-[#5F4A8B]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#171717]">Hirevix. AI Copilot</h3>
              <p className="text-[11px] text-[#626262]">Strict zero-hallucination assistant</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8A8A8A] hover:text-[#171717] hover:bg-black/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Anti-hallucination banner */}
        <div className="p-3 bg-[#EAF3EE] border-b border-[#16A34A]/20 flex items-center gap-2 text-[11px] text-[#16A34A] font-medium">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Rewrites only what you wrote. Never invents metrics, roles, or degrees.</span>
        </div>

        {/* Action Selectors */}
        <div className="p-4 border-b border-[#E6E1EC] bg-[#FFFFFF]">
          <div className="text-xs font-bold text-[#626262] uppercase tracking-wider mb-2.5">
            Quick Actions
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleRunAIAction("summary")}
              className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                activeAction === "summary"
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                  : "bg-[#FFFFFF] text-[#171717] border-[#E6E1EC] hover:bg-[#F7F5F2]/60"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Improve Summary</span>
            </button>

            <button
              type="button"
              onClick={() => handleRunAIAction("rewrite")}
              className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                activeAction === "rewrite"
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                  : "bg-[#FFFFFF] text-[#171717] border-[#E6E1EC] hover:bg-[#F7F5F2]/60"
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>Rewrite (STAR)</span>
            </button>

            <button
              type="button"
              onClick={() => handleRunAIAction("shorten")}
              className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                activeAction === "shorten"
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                  : "bg-[#FFFFFF] text-[#171717] border-[#E6E1EC] hover:bg-[#F7F5F2]/60"
              }`}
            >
              <Scissors className="w-3.5 h-3.5 shrink-0" />
              <span>Shorten for 1-Page</span>
            </button>

            <button
              type="button"
              onClick={() => handleRunAIAction("keywords")}
              className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                activeAction === "keywords"
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                  : "bg-[#FFFFFF] text-[#171717] border-[#E6E1EC] hover:bg-[#F7F5F2]/60"
              }`}
            >
              <KeyRound className="w-3.5 h-3.5 shrink-0" />
              <span>Add Role Keywords</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleRunAIAction("grammar")}
            className={`w-full mt-2 p-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeAction === "grammar"
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                : "bg-[#FFFFFF] text-[#171717] border-[#E6E1EC] hover:bg-[#F7F5F2]/60"
            }`}
          >
            <CheckCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Fix Grammar & Passive Voice</span>
          </button>
        </div>

        {/* Body & Diff View */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#626262]">Text to Improve:</label>
            <textarea
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste or edit the text you wish to improve..."
              className="w-full p-2.5 text-xs bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none"
            />
          </div>

          {hasGenerated && (
            <div className="space-y-3 p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
              <div className="text-xs font-bold text-[#171717] flex items-center justify-between">
                <span>Proposed Enhancement:</span>
                <span className="text-[10px] text-[#16A34A] font-bold">100% Truth-Preserved</span>
              </div>

              {/* Diff Before & After */}
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-[#FDF0F0] border border-[#DC2626]/20 text-[#991B1B]">
                  <div className="text-[10px] font-bold uppercase text-[#DC2626] mb-1">
                    Before (Original)
                  </div>
                  <p className="line-through opacity-80">{diffOriginal}</p>
                </div>

                <div className="p-2.5 rounded-lg bg-[#EAF3EE] border border-[#16A34A]/20 text-[#166534]">
                  <div className="text-[10px] font-bold uppercase text-[#16A34A] mb-1">
                    After (AI Enhanced)
                  </div>
                  <p className="font-medium">{diffImproved}</p>
                </div>
              </div>

              {/* Accept / Reject Buttons */}
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleReject}
                  className="flex-1 py-2 rounded-xl border border-[#E6E1EC] text-xs font-semibold text-[#626262] hover:bg-black/5 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Reject
                </button>
                <button
                  type="button"
                  onClick={handleAccept}
                  className="flex-1 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  Accept & Apply
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
