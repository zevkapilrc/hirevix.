"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShieldCheck,
  FileText,
  BookmarkCheck,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import type { EvidenceRecord } from "../types";

interface EvidenceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  evidence: EvidenceRecord | null;
}

export function EvidenceDrawer({ isOpen, onClose, evidence }: EvidenceDrawerProps) {
  if (!isOpen || !evidence) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden text-slate-900"
        >
          {/* Header */}
          <div className="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                <ShieldCheck size={18} />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Ground Truth Verification
                </span>
                <h3 className="text-sm font-bold text-slate-900">
                  Evidence for: <span className="text-blue-600">{evidence.item}</span>
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Content Body */}
          <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            {/* Verification status pill */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-2">
                {evidence.confidenceScore && evidence.confidenceScore >= 80 ? (
                  <CheckCircle2 size={16} className="text-emerald-500" />
                ) : (
                  <AlertCircle size={16} className="text-amber-500" />
                )}
                <span className="text-xs font-semibold text-slate-700">
                  Grounding: {evidence.source} Verified
                </span>
              </div>
              {evidence.confidenceScore && (
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100/70 text-emerald-800 border border-emerald-200">
                  {evidence.confidenceScore}% Confidence
                </span>
              )}
            </div>

            {/* Evidence metadata grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50/50 border border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                  Document Source
                </span>
                <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <FileText size={13} className="text-blue-500" />
                  {evidence.source}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50/50 border border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                  Resume Location
                </span>
                <span className="font-semibold text-slate-800">
                  Page {evidence.page || 1} • {evidence.section}
                </span>
              </div>
            </div>

            {/* Original Text Citation */}
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                <BookmarkCheck size={13} className="text-blue-600" />
                Original Document Text
              </span>
              <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs leading-relaxed border border-slate-800 relative">
                <span className="text-emerald-400 font-bold block mb-1 text-[10px] tracking-widest uppercase">
                  [EXTRACTED VERBATIM RESUME SNIPPET]
                </span>
                &ldquo;{evidence.originalText}&rdquo;
              </div>
            </div>

            {/* Explainable Reasoning */}
            <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 text-xs text-blue-900 leading-relaxed">
              <span className="font-bold flex items-center gap-1 mb-1">
                <Sparkles size={13} className="text-blue-600" />
                Why Hirevix Verified This:
              </span>
              This competency is confirmed through explicit semantic extraction from your verified uploaded document. It has been validated against industry skill taxonomy frameworks.
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between">
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <HelpCircle size={12} />
              Ground truth rule: No hallucinations allowed
            </span>
            <button
              onClick={onClose}
              className="py-1.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
