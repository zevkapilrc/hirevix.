"use client";

import React, { useState } from "react";
import { X, ArrowLeftRight, Check, Minus, Info } from "lucide-react";

interface CareerComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (role: string) => void;
  currentRole: string;
}

interface RoleMatrixRow {
  skill: string;
  aiEngineer: "Required" | "Strongly Recommended" | "Optional";
  mlEngineer: "Required" | "Strongly Recommended" | "Optional";
  dataScientist: "Required" | "Strongly Recommended" | "Optional";
  fullStack: "Required" | "Strongly Recommended" | "Optional";
}

const COMPARISON_MATRIX: RoleMatrixRow[] = [
  { skill: "Python", aiEngineer: "Required", mlEngineer: "Required", dataScientist: "Required", fullStack: "Optional" },
  { skill: "JavaScript / TypeScript", aiEngineer: "Optional", mlEngineer: "Optional", dataScientist: "Optional", fullStack: "Required" },
  { skill: "SQL & Relational DBs", aiEngineer: "Required", mlEngineer: "Required", dataScientist: "Required", fullStack: "Required" },
  { skill: "Statistics & Probability", aiEngineer: "Required", mlEngineer: "Required", dataScientist: "Required", fullStack: "Optional" },
  { skill: "PyTorch / Deep Learning", aiEngineer: "Required", mlEngineer: "Required", dataScientist: "Optional", fullStack: "Optional" },
  { skill: "Generative AI & LLMs", aiEngineer: "Required", mlEngineer: "Strongly Recommended", dataScientist: "Optional", fullStack: "Optional" },
  { skill: "Docker Containerization", aiEngineer: "Required", mlEngineer: "Required", dataScientist: "Optional", fullStack: "Required" },
  { skill: "Kubernetes & Pod Orchestration", aiEngineer: "Strongly Recommended", mlEngineer: "Strongly Recommended", dataScientist: "Optional", fullStack: "Optional" },
  { skill: "MLOps & CI/CD Pipelines", aiEngineer: "Strongly Recommended", mlEngineer: "Required", dataScientist: "Optional", fullStack: "Optional" },
  { skill: "FastAPI / Node Backend APIs", aiEngineer: "Required", mlEngineer: "Strongly Recommended", dataScientist: "Optional", fullStack: "Required" },
];

export const CareerComparisonModal: React.FC<CareerComparisonModalProps> = ({
  isOpen,
  onClose,
  onSelectRole,
  currentRole,
}) => {
  if (!isOpen) return null;

  const renderBadge = (level: "Required" | "Strongly Recommended" | "Optional") => {
    switch (level) {
      case "Required":
        return (
          <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-[#FFFFFF] text-[#16A34A] border border-[#16A34A]/30">
            Required
          </span>
        );
      case "Strongly Recommended":
        return (
          <span className="inline-block px-2 py-0.5 rounded text-[11px] font-semibold bg-[#FFFFFF] text-[#5F4A8B] border border-[#5F4A8B]/30">
            Recommended
          </span>
        );
      case "Optional":
        return (
          <span className="inline-block px-2 py-0.5 rounded text-[11px] font-medium text-[#7E778B]">
            Optional
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E7E3F5] pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] bg-[#F7F5F2] px-2.5 py-0.5 rounded-full border border-[#E7E3F5] flex items-center gap-1">
                <ArrowLeftRight size={11} />
                <span>Multi-Career Matrix</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#575163] tracking-tight">
              Compare Career Path Skill Requirements
            </h2>
            <p className="text-xs text-[#7E778B]">
              Evaluate how core competencies shift across engineering disciplines. Informational comparison only; roles are not ranked.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F7F5F2] hover:bg-[#E5DED3] text-[#7E778B] hover:text-[#575163] flex items-center justify-center transition cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Matrix Table */}
        <div className="border border-[#E7E3F5] rounded-2xl overflow-hidden bg-[#FFFFFF]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#F7F5F2]/60 border-b border-[#E7E3F5] text-[11px] font-bold uppercase tracking-wider text-[#7E778B]">
                  <th className="py-3.5 px-4">Core Skill</th>
                  <th className={`py-3.5 px-4 ${currentRole.includes("AI") ? "bg-[#5F4A8B]/10 text-[#28252D] font-bold" : ""}`}>
                    AI Engineer
                  </th>
                  <th className={`py-3.5 px-4 ${currentRole.includes("Machine Learning") ? "bg-[#5F4A8B]/10 text-[#28252D] font-bold" : ""}`}>
                    ML Engineer
                  </th>
                  <th className={`py-3.5 px-4 ${currentRole.includes("Data Scientist") ? "bg-[#5F4A8B]/10 text-[#28252D] font-bold" : ""}`}>
                    Data Scientist
                  </th>
                  <th className={`py-3.5 px-4 ${currentRole.includes("Full Stack") ? "bg-[#5F4A8B]/10 text-[#28252D] font-bold" : ""}`}>
                    Full Stack Dev
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E3F5]">
                {COMPARISON_MATRIX.map((row) => (
                  <tr key={row.skill} className="hover:bg-[#F7F5F2]/30 transition">
                    <td className="py-3 px-4 font-bold text-[#575163]">{row.skill}</td>
                    <td className="py-3 px-4">{renderBadge(row.aiEngineer)}</td>
                    <td className="py-3 px-4">{renderBadge(row.mlEngineer)}</td>
                    <td className="py-3 px-4">{renderBadge(row.dataScientist)}</td>
                    <td className="py-3 px-4">{renderBadge(row.fullStack)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Switch Target Career CTAs */}
        <div className="bg-[#F7F5F2]/40 rounded-2xl p-4 border border-[#E7E3F5] space-y-3">
          <span className="text-xs font-bold text-[#575163] block">
            Switch Target Benchmark Role:
          </span>
          <div className="flex flex-wrap gap-2 text-xs">
            {["AI Engineer", "Machine Learning Engineer", "Data Scientist", "Full Stack Developer"].map((role) => (
              <button
                key={role}
                onClick={() => {
                  onSelectRole(role);
                  onClose();
                }}
                className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer ${
                  currentRole === role
                    ? "bg-[#5F4A8B] text-white"
                    : "bg-[#FFFFFF] text-[#7E778B] border border-[#E7E3F5] hover:bg-[#F7F5F2]"
                }`}
              >
                Benchmark as {role}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-[#E7E3F5] pt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition cursor-pointer"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
};
