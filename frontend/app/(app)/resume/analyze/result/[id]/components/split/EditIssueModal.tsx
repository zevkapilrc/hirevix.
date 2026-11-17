"use client";

import React, { useState } from "react";
import { X, Check, Edit3, AlertCircle } from "lucide-react";
import { IssueItem } from "../../data/mockSplitViewData";

interface EditIssueModalProps {
  issue: IssueItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (issueId: string, updatedText: string) => void;
}

export function EditIssueModal({ issue, isOpen, onClose, onSave }: EditIssueModalProps) {
  const [customText, setCustomText] = useState(issue?.suggestedText || "");

  React.useEffect(() => {
    if (issue?.suggestedText) {
      setCustomText(issue.suggestedText);
    }
  }, [issue?.suggestedText]);

  if (!isOpen || !issue) return null;

  const handleSave = () => {
    onSave(issue.id, customText);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4 animate-fade-in select-none">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-[#6941F5]" />
            <h3 className="text-sm font-bold text-navy-900">Customize Resume Wording</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#6B6585] hover:text-navy-900 hover:bg-[#FAF8FF] p-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Original text */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase tracking-wider text-[#6B6585]">
            Detected Text (Line {issue.resumeLine})
          </label>
          <div className="text-xs text-rose-800 bg-rose-50/70 p-3 rounded-xl border border-rose-200 line-through leading-relaxed">
            {issue.currentQuote}
          </div>
        </div>

        {/* Editable rewrite */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase tracking-wider text-navy-900">
            Your Verified Edit
          </label>
          <textarea
            rows={4}
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            className="w-full text-xs font-sans text-navy-900 bg-white p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#6941F5]/20 focus:border-[#6941F5] leading-relaxed font-medium"
          />
        </div>

        {/* Caution */}
        <div className="p-3 bg-[#FAF8FF] rounded-xl border border-[#F59E0B]/30 text-[#D97706] text-xs flex items-start gap-2 leading-relaxed">
          <AlertCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
          <span>
            {issue.cautionNote} Ensure metrics reflect your genuine hands-on technical scope.
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
          <button
            onClick={onClose}
            className="px-3.5 py-2 rounded-lg text-xs font-bold text-[#6B6585] hover:bg-[#FAF8FF] border border-slate-200 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#6941F5] hover:bg-[#5B3FD9] shadow-xs flex items-center gap-1.5 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply Verified Fix</span>
          </button>
        </div>
      </div>
    </div>
  );
}
