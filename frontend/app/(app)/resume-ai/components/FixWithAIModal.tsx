"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Check, Loader2, Wand2, RefreshCw } from "lucide-react";
import { rewriteSection } from "@/src/modules/resume-ai/api/resume-api";

interface FixWithAIModalProps {
  isOpen: boolean;
  onClose: () => void;
  sectionType: string;
  originalContent: string;
  onApply?: (rewritten: string) => void;
}

export const FixWithAIModal: React.FC<FixWithAIModalProps> = ({
  isOpen,
  onClose,
  sectionType,
  originalContent,
  onApply,
}) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ rewritten?: string; changes_made?: string[]; improvement_reason?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRewrite = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await rewriteSection(originalContent, sectionType, "Software Engineer", "professional");
      setResult(res);
    } catch (err: any) {
      setError(err.message || "Failed to rewrite section");
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = () => {
    if (result?.rewritten && onApply) {
      onApply(result.rewritten);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-2xl rounded-2xl bg-[#FFFFFF] border border-[#E7E3F5] shadow-2xl p-6 sm:p-8 space-y-6 overflow-hidden text-[#111827]"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#E7E3F5]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#F8F7FF] border border-[#DDD6FE] text-[#6D4AFF]">
                <Wand2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0B1220]">
                  AI Section Rewriter - {sectionType.toUpperCase()}
                </h3>
                <p className="text-xs text-[#475569]">
                  Rewriting with strong action verbs and STAR methodology. Factually bounded.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-[#94A3B8] hover:text-[#111827] p-1 rounded-lg transition-colors border-none bg-transparent cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Original Content Preview */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-[#51607A] uppercase tracking-wider block">
              Original Content
            </span>
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E7E3F5] text-xs text-[#111827] font-mono leading-relaxed max-h-32 overflow-y-auto">
              {originalContent}
            </div>
          </div>

          {/* Generate Button or Loading or Result */}
          {!result && !loading && (
            <div className="text-center py-4 space-y-3">
              <p className="text-xs text-[#475569]">
                Click below to generate a STAR-optimized, ATS-friendly rewrite.
              </p>
              <button
                onClick={handleRewrite}
                className="hirevix-btn-primary h-[42px] px-6 text-xs font-bold mx-auto shadow-md"
              >
                <Sparkles className="w-4 h-4" /> Generate AI Rewrite
              </button>
            </div>
          )}

          {loading && (
            <div className="py-8 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-[#6D4AFF] animate-spin mx-auto" />
              <p className="text-xs text-[#6D4AFF] font-medium animate-pulse">
                Applying STAR methodology and removing weak descriptors...
              </p>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#DC2626] text-center">
              {error}
            </div>
          )}

          {result && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#F8F7FF] border border-[#DDD6FE] space-y-2">
                <span className="text-[10px] font-bold text-[#15803D] uppercase tracking-wider block">
                  AI STAR Rewrite Proposal
                </span>
                <p className="text-xs text-[#111827] leading-relaxed font-semibold">
                  {result.rewritten}
                </p>
              </div>

              {result.improvement_reason && (
                <p className="text-[11px] text-[#475569] italic">
                  <strong className="text-[#111827]">Why it helps:</strong> {result.improvement_reason}
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={handleRewrite}
                  className="hirevix-btn-secondary h-[38px] px-4 text-xs font-semibold"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Regenerate
                </button>

                <button
                  onClick={handleAccept}
                  className="px-5 h-[38px] rounded-[10px] bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer border-none"
                >
                  <Check className="w-4 h-4" /> Accept Rewrite
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
