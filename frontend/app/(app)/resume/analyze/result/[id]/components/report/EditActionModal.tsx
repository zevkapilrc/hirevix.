"use client";

import React, { useState } from "react";
import { X, Check, Edit3, AlertCircle, Sparkles } from "lucide-react";
import { ActionPlanItem } from "../../data/mockReportData";

interface EditActionModalProps {
  item: ActionPlanItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, updatedText: string) => void;
}

export function EditActionModal({ item, isOpen, onClose, onSave }: EditActionModalProps) {
  const [text, setText] = useState(item?.suggestedText || "");

  React.useEffect(() => {
    if (item?.suggestedText) {
      setText(item.suggestedText);
    }
  }, [item?.suggestedText]);

  if (!isOpen || !item) return null;

  const handleApply = () => {
    onSave(item.id, text);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50  flex items-center justify-center p-4">
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl max-w-lg w-full p-6 space-y-4 animate-fade-in select-none">
        <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
          <div className="flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-[#5F4A8B]" />
            <h3 className="text-sm font-serif font-bold text-navy-900">Customize Action Rewrite</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#7E778B] hover:text-navy-900 hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B]">
            Detected Wording ({item.location})
          </label>
          <div className="text-xs text-[#DC2626] bg-[#FFFFFF] p-3 rounded-xl border border-[#DC2626]/20 line-through leading-relaxed">
            {item.currentText}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase tracking-wider text-navy-900">
            Your Verified Edit
          </label>
          <textarea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full text-xs font-sans text-navy-900 bg-[#FFFFFF] p-3 rounded-xl border border-[#E6E1EC] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/30 focus:border-[#5F4A8B] leading-relaxed font-medium"
          />
        </div>

        <div className="p-3 bg-[#FFFFFF] rounded-xl border border-[#F59E0B]/30 text-[#5F4A8B] text-xs flex items-start gap-2 leading-relaxed">
          <AlertCircle className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0 mt-0.5" />
          <span><strong>Honest AI:</strong> {item.caution}</span>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
          <button
            onClick={onClose}
            className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#7E778B] hover:bg-[#FFFFFF] border border-[#E6E1EC] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#392A59] shadow-sm flex items-center gap-1.5 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply Custom Fix</span>
          </button>
        </div>
      </div>
    </div>
  );
}
