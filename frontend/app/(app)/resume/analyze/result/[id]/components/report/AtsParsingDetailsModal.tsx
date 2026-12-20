"use client";

import React from "react";
import { X, FileCode, Check, ShieldCheck } from "lucide-react";

interface AtsParsingDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AtsParsingDetailsModal({ isOpen, onClose }: AtsParsingDetailsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
      <div className="bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] shadow-2xl max-w-2xl w-full p-6 space-y-5 animate-in fade-in-50 zoom-in-95 select-none">
        <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-[#5F4A8B]" />
            <h3 className="text-sm font-serif font-bold text-navy-900">
              ATS Plain-Text Stream & Section Mappings
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-[#7E778B] hover:text-navy-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div className="p-3 bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] flex items-center justify-between">
            <span className="font-semibold text-navy-900">Extraction Confidence Score</span>
            <span className="font-mono font-bold text-[#16A34A]">94% Verified</span>
          </div>

          <div className="space-y-1">
            <span className="font-semibold text-navy-900">Extracted Token Stream</span>
            <pre className="p-3.5 bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] font-mono text-[11px] text-navy-900 leading-relaxed max-h-60 overflow-y-auto select-text">
{`[PARSER]: UTF-8 Vector Extraction
[CONTACT]: Kapil Sharma | Bengaluru, India | kapil.sharma@email.com | +91 98765 43210
[SUMMARY]: AI & Data Science Engineer with practical experience designing machine learning pipelines...
[EXPERIENCE]: Machine Learning Engineer Intern @ Nexus AI Labs (Jun 2023 - Present)
[BULLET_1]: Developed an AI recommendation system. (Warning: no metric found)
[BULLET_2]: Built automated data ingestion pipelines for machine learning models.
[BULLET_3]: Assisted the engineering team in model testing and evaluation.
[PROJECTS]: Real-Time Semantic Search Engine (2022-2023), Customer Churn Prediction Service
[SKILLS]: Python, SQL, JavaScript, C++, Git, Linux, Jupyter, MLflow, Flask, PyTorch, Scikit-Learn`}
            </pre>
          </div>
        </div>

        <div className="pt-2 flex justify-end border-t border-[#E6E1EC]">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-navy-900 hover:bg-[#5F4A8B] text-white rounded-lg text-xs font-semibold cursor-pointer"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}
