"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  SplitSquareVertical,
  DollarSign,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
} from "lucide-react";
import { PersonalizedCareerPath } from "@/src/store/useCareerProfileStore";
import { CareerComparisonModal } from "./CareerComparisonModal";

interface CareerPathProgressionProps {
  activePath: PersonalizedCareerPath;
  allPaths: PersonalizedCareerPath[];
  onSelectTargetRole: (role: string) => void;
}

export function CareerPathProgression({
  activePath,
  allPaths,
  onSelectTargetRole,
}: CareerPathProgressionProps) {
  const [comparisonModalOpen, setComparisonModalOpen] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const growthStages = activePath.growthPath5Year || [
    { year: "Current (Fresher)", role: `Junior ${activePath.title}`, focus: "Foundations, core delivery & tool mastery", salary: "₹5L - ₹8L LPA" },
    { year: "2-3 Years", role: `${activePath.title}`, focus: "Independent execution, production scale & metrics", salary: "₹9L - ₹15L LPA" },
    { year: "4-6 Years", role: `Senior / Lead ${activePath.title}`, focus: "Architecture, team leadership & strategic delivery", salary: "₹18L - ₹28L LPA" },
    { year: "6+ Years", role: "Principal / Manager", focus: "Org-wide strategy, executive alignment & scaling", salary: "₹30L - ₹50L+ LPA" },
  ];

  return (
    <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E4E0]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#28252D] mb-1">
            <TrendingUp size={13} />
            <span>Career path</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#181818] tracking-tight m-0">
            Career progression for {activePath.title}
          </h2>
          <p className="text-xs text-[#536174] mt-1 m-0">
            Typical seniority timeline, core responsibilities, and market compensation.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setComparisonModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#E5DED3] border border-[#E6E1EC] text-[#28252D] text-xs font-medium transition flex items-center gap-1.5 shadow-2xs cursor-pointer self-start sm:self-auto"
        >
          <SplitSquareVertical size={14} className="text-[#B39A72]" />
          <span>Compare paths</span>
        </button>
      </div>

      {/* ── 1. 4-STAGE PROGRESSION TIMELINE ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {growthStages.map((stage, idx) => {
          const isSelected = activeStepIndex === idx;

          return (
            <div
              key={idx}
              onClick={() => setActiveStepIndex(idx)}
              className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-4 ${
                isSelected
                  ? "bg-[#FFFFFF]/40 border-2 border-[#5F4A8B] shadow-xs ring-1 ring-[#5F4A8B]/15"
                  : "bg-[#FFFFFF] border-[#E6E4E0] hover:border-[#D5D2CC] hover:bg-[#FFFFFF]"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    idx === 0
                      ? "bg-[#ECF5F0] text-[#287A55]"
                      : idx === 1
                      ? "bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]"
                      : idx === 2
                      ? "bg-[#E8DFF0] text-[#5F4A8B]"
                      : "bg-[#5F4A8B] text-white"
                  }`}>
                    {stage.year}
                  </span>

                  <span className="text-[10px] font-medium text-[#858585]">
                    Stage {idx + 1}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-[#181818] m-0 leading-snug">
                    {stage.role}
                  </h4>
                  <p className="text-xs text-[#536174] mt-1.5 leading-relaxed m-0">
                    {stage.focus}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E6E4E0] flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 font-semibold text-[#16A34A]">
                  <DollarSign size={13} className="text-[#16A34A]" />
                  <span>{stage.salary}</span>
                </div>
                <span className="text-[10px] text-[#858585] font-medium">Market est.</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── 2. "YOU DON'T HAVE JUST ONE PATH" ALTERNATIVE DIRECTIONS ── */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E4E0] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-[#28252D]">Related paths</div>
            <h3 className="text-base font-bold text-[#181818] m-0">
              Alternative career directions
            </h3>
          </div>

          <span className="text-xs text-[#536174] font-medium">Paths that match your current skills</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {allPaths.slice(0, 4).map((p, i) => (
            <div
              key={i}
              onClick={() => onSelectTargetRole(p.title)}
              className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                p.title.toLowerCase() === activePath.title.toLowerCase()
                  ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-xs"
                  : "bg-[#FFFFFF] border-[#E6E4E0] hover:border-[#D5D2CC]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-medium text-[#858585]">
                  {i === 0 ? "Primary path" : i === 1 ? "Alternative" : i === 2 ? "Adjacent" : "Exploration"}
                </span>
                <span className="text-xs font-bold text-[#16A34A]">{p.matchScore}%</span>
              </div>
              <div className="font-bold text-[#181818] text-sm truncate">{p.title}</div>
              <div className="text-[11px] text-[#536174] truncate">{p.domain}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Side-by-Side Comparison Modal */}
      <CareerComparisonModal
        isOpen={comparisonModalOpen}
        onClose={() => setComparisonModalOpen(false)}
        paths={allPaths}
        initialPathAId={activePath.id}
        initialPathBId={allPaths.find((p) => p.id !== activePath.id)?.id}
        onSelectTargetRole={onSelectTargetRole}
      />
    </section>
  );
}
