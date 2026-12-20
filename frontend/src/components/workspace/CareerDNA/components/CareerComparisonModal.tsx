"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  SplitSquareVertical,
  Award,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Briefcase,
  ChevronDown,
} from "lucide-react";
import { PersonalizedCareerPath } from "@/src/store/useCareerProfileStore";

interface CareerComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  paths: PersonalizedCareerPath[];
  initialPathAId?: string;
  initialPathBId?: string;
  onSelectTargetRole?: (role: string) => void;
}

export function CareerComparisonModal({
  isOpen,
  onClose,
  paths,
  initialPathAId,
  initialPathBId,
  onSelectTargetRole,
}: CareerComparisonModalProps) {
  const [selectedA, setSelectedA] = useState<string>(initialPathAId || paths[0]?.id || "");
  const [selectedB, setSelectedB] = useState<string>(initialPathBId || paths[1]?.id || paths[0]?.id || "");

  if (!isOpen) return null;

  const pathA = paths.find((p) => p.id === selectedA) || paths[0];
  const pathB = paths.find((p) => p.id === selectedB) || paths[1] || paths[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#28252D]/40 ">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#E6E1EC] flex items-center justify-between sticky top-0 bg-[#FFFFFF]/95  z-10">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#5F4A8B]/20 text-[#28252D]">
                <SplitSquareVertical size={18} />
              </div>
              <div>
                <h3 className="text-lg font-black text-[#28252D] m-0">
                  Career Trajectory Comparison Engine
                </h3>
                <p className="text-xs text-[#7E778B] m-0">
                  Compare competency requirements, salary velocity, and fit side-by-side
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-[#7E778B] hover:text-[#575163] hover:bg-[#FFFFFF] transition border-none bg-transparent cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body Comparison Matrix */}
          <div className="p-6 space-y-6">
            
            {/* Pathway Selectors Header */}
            <div className="grid grid-cols-2 gap-6 pb-2 border-b border-[#E6E1EC]">
              {/* Selector A */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#28252D] uppercase tracking-wider block">
                  Path A (Primary)
                </label>
                <select
                  value={selectedA}
                  onChange={(e) => setSelectedA(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] font-bold text-xs text-[#28252D] focus:outline-hidden focus:border-[#5F4A8B]"
                >
                  {paths.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.matchScore}% Match)
                    </option>
                  ))}
                </select>
              </div>

              {/* Selector B */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-forest-700 uppercase tracking-wider block">
                  Path B (Alternative)
                </label>
                <select
                  value={selectedB}
                  onChange={(e) => setSelectedB(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] font-bold text-xs text-[#28252D] focus:outline-hidden focus:border-sage-600"
                >
                  {paths.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.matchScore}% Match)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Comparison Rows */}
            <div className="space-y-4">
              
              {/* Row 1: Match Score & Tier */}
              <div className="grid grid-cols-2 gap-6 p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC]">
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-[#7E778B] uppercase">Career Fit Match</div>
                  <div className="text-2xl font-black text-[#28252D]">{pathA.matchScore}%</div>
                  <div className="text-xs text-[#287A55] font-semibold">{pathA.matchTier}</div>
                </div>

                <div className="space-y-1 border-l border-[#E6E1EC] pl-6">
                  <div className="text-[10px] font-bold text-[#7E778B] uppercase">Career Fit Match</div>
                  <div className="text-2xl font-black text-forest-700">{pathB.matchScore}%</div>
                  <div className="text-xs text-[#287A55] font-semibold">{pathB.matchTier}</div>
                </div>
              </div>

              {/* Row 2: Projected 5-Year Compensation Scale */}
              <div className="grid grid-cols-2 gap-6 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-[#7E778B] uppercase flex items-center gap-1">
                    <DollarSign size={13} className="text-emerald-600" />
                    <span>Senior Comp Scale (5-Yr)</span>
                  </div>
                  <div className="text-lg font-black text-[#287A55]">
                    {pathA.growthPath5Year[pathA.growthPath5Year.length - 1]?.salary || "₹14L - ₹24L LPA"}
                  </div>
                  <div className="text-[11px] text-[#7E778B]">
                    Entry: {pathA.growthPath5Year[0]?.salary || "Market Starting"}
                  </div>
                </div>

                <div className="space-y-1 border-l border-[#E6E1EC] pl-6">
                  <div className="text-[10px] font-bold text-[#7E778B] uppercase flex items-center gap-1">
                    <DollarSign size={13} className="text-emerald-600" />
                    <span>Senior Comp Scale (5-Yr)</span>
                  </div>
                  <div className="text-lg font-black text-[#287A55]">
                    {pathB.growthPath5Year[pathB.growthPath5Year.length - 1]?.salary || "₹12L - ₹22L LPA"}
                  </div>
                  <div className="text-[11px] text-[#7E778B]">
                    Entry: {pathB.growthPath5Year[0]?.salary || "Market Starting"}
                  </div>
                </div>
              </div>

              {/* Row 3: Skills You Have */}
              <div className="grid grid-cols-2 gap-6 p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC]">
                <div className="space-y-2">
                  <div className="text-[10px] font-bold text-[#287A55] uppercase flex items-center gap-1">
                    <CheckCircle2 size={13} className="text-emerald-600" />
                    <span>Skills Overlap ({pathA.skillsYouHave.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {pathA.skillsYouHave.map((s, idx) => (
                      <span key={idx} className="text-[10.5px] font-semibold bg-[#ECF5F0] text-[#287A55] px-1.5 py-0.5 rounded border border-[#CBE3D6]">
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border-l border-[#E6E1EC] pl-6">
                  <div className="text-[10px] font-bold text-[#287A55] uppercase flex items-center gap-1">
                    <CheckCircle2 size={13} className="text-emerald-600" />
                    <span>Skills Overlap ({pathB.skillsYouHave.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {pathB.skillsYouHave.map((s, idx) => (
                      <span key={idx} className="text-[10.5px] font-semibold bg-[#ECF5F0] text-[#287A55] px-1.5 py-0.5 rounded border border-[#CBE3D6]">
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 4: Critical Skill Gaps */}
              <div className="grid grid-cols-2 gap-6 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                <div className="space-y-2">
                  <div className="text-[10px] font-bold text-[#5F4A8B] uppercase flex items-center gap-1">
                    <AlertCircle size={13} className="text-amber-600" />
                    <span>Missing Skills to Bridge</span>
                  </div>
                  <div className="space-y-1">
                    {pathA.skillsToDevelop.map((sk, idx) => (
                      <div key={idx} className="text-[11px] text-[#575163] font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span>{sk.name} ({sk.priority} Priority)</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border-l border-[#E6E1EC] pl-6">
                  <div className="text-[10px] font-bold text-[#5F4A8B] uppercase flex items-center gap-1">
                    <AlertCircle size={13} className="text-amber-600" />
                    <span>Missing Skills to Bridge</span>
                  </div>
                  <div className="space-y-1">
                    {pathB.skillsToDevelop.map((sk, idx) => (
                      <div key={idx} className="text-[11px] text-[#575163] font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span>{sk.name} ({sk.priority} Priority)</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-[#E6E1EC] bg-slate-50/50 rounded-b-3xl flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-xs font-bold text-[#575163] cursor-pointer"
            >
              Close Comparison
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  if (onSelectTargetRole) onSelectTargetRole(pathA.title);
                  onClose();
                }}
                className="px-4 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition shadow-xs cursor-pointer border-none"
              >
                Set {pathA.title} as Target
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onSelectTargetRole) onSelectTargetRole(pathB.title);
                  onClose();
                }}
                className="px-4 py-2.5 rounded-xl bg-sage-700 hover:bg-sage-800 text-white text-xs font-bold transition shadow-xs cursor-pointer border-none"
              >
                Set {pathB.title} as Target
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
