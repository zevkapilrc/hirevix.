"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Printer,
  Download,
  ShieldCheck,
  CheckCircle2,
  Award,
  BookOpen,
  Briefcase,
  Compass,
  Layers,
  Sparkles,
  Calendar,
} from "lucide-react";
import type { CareerProfile } from "@/src/store/useCareerProfileStore";
import type { GrowthDimension, CareerGap, RoadmapStage } from "../types";

interface CareerGrowthReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: CareerProfile;
  targetRole: string;
  scorecard: GrowthDimension[];
  gaps: CareerGap[];
  roadmap: RoadmapStage[];
}

export function CareerGrowthReportModal({
  isOpen,
  onClose,
  profile,
  targetRole,
  scorecard,
  gaps,
  roadmap,
}: CareerGrowthReportModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#28252D]/40 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl overflow-hidden text-[#28252D] flex flex-col max-h-[90vh]"
        >
          {/* Header Action Bar (Hidden when printing) */}
          <div className="px-6 py-4 border-b border-[#E6E1EC] flex items-center justify-between bg-slate-50/80 print:hidden">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <h3 className="text-sm font-bold text-[#28252D]">
                Official Hirevix. Career Growth Report
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="py-1.5 px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5"
              >
                <Printer size={13} /> Print / Export PDF
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#7E778B] hover:bg-[#FFFFFF] transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Printable Report Document */}
          <div className="p-8 sm:p-10 space-y-6 overflow-y-auto bg-[#FFFFFF] print:p-0 print:overflow-visible">
            {/* Document Header */}
            <div className="border-b-2 border-[#5F4A8B] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 font-bold block mb-1">
                  Hirevix. CAREER OPERATING SYSTEM
                </span>
                <h1 className="text-2xl font-black text-[#28252D] tracking-tight">
                  CAREER GROWTH & READINESS AUDIT
                </h1>
                <p className="text-xs text-[#7E778B] mt-1">
                  Candidate:{" "}
                  <strong className="text-[#28252D]">
                    {profile.personalInfo.name || "Verified Candidate"}
                  </strong>{" "}
                  • Trajectory:{" "}
                  <strong className="text-[#5F4A8B]">
                    {profile.currentRole || "Emerging Specialist"} → {targetRole}
                  </strong>
                </p>
              </div>

              <div className="text-right text-[11px] text-[#7E778B] font-mono">
                <span className="block">Audit Date: September 2026</span>
                <span className="block text-emerald-600 font-bold">
                  Status: Evidence Grounded
                </span>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#575163] leading-relaxed">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#28252D] mb-1 flex items-center gap-1.5">
                <Sparkles size={13} className="text-blue-600" /> Executive Diagnostic Summary
              </h4>
              This personalized audit evaluates candidate readiness against active market demand for{" "}
              <strong>{targetRole}</strong>. The profile exhibits solid technical foundations with an ATS
              compatibility score of <strong>{profile.atsScore}/100</strong> and an overall trajectory
              readiness of <strong>{profile.careerReadiness}%</strong>. Targeted execution in containerization
              and production architecture represents the primary acceleration vector.
            </div>

            {/* 10X Scorecard Overview */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#28252D] mb-3 flex items-center gap-1.5">
                <Layers size={13} className="text-indigo-600" /> 10X Career Growth Scorecard
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
                {scorecard.map((dim) => (
                  <div
                    key={dim.id}
                    className="p-3 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF]"
                  >
                    <span className="text-[10px] font-bold text-[#7E778B] block truncate mb-1">
                      {dim.name}
                    </span>
                    <div className="flex items-baseline justify-between mb-1.5">
                      <span className="text-base font-black text-[#28252D]">{dim.score}%</span>
                      <span className="text-[9px] text-[#7E778B] font-mono">
                        {dim.evidenceCount} facts
                      </span>
                    </div>
                    <div className="w-full bg-[#FFFFFF] h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full"
                        style={{ width: `${dim.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Skills vs Critical Gaps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl border border-[#CBE3D6] bg-emerald-50/30">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#287A55] mb-2 flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-600" /> Verified Competencies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {profile.skills.slice(0, 8).map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded bg-emerald-100/70 text-[#287A55] text-[11px] font-medium border border-[#CBE3D6]"
                    >
                      ✓ {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#E6E1EC]/35 bg-amber-50/30">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5F4A8B] mb-2 flex items-center gap-1.5">
                  <Compass size={13} className="text-amber-600" /> High-Priority Gaps to Bridge
                </h4>
                <div className="space-y-1.5">
                  {gaps.slice(0, 3).map((gap) => (
                    <div key={gap.id} className="text-[11px] text-[#5F4A8B]">
                      <strong>• {gap.title}: </strong>
                      {gap.recommendedAction}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Roadmap Milestones */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#28252D] mb-2 flex items-center gap-1.5">
                <Compass size={13} className="text-blue-600" /> Personalized Stage Trajectory
              </h4>
              <div className="space-y-2">
                {roadmap.map((stage) => (
                  <div
                    key={stage.id}
                    className="p-3 rounded-lg border border-[#E6E1EC] bg-slate-50/50 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-mono text-[#7E778B] font-bold mr-2">
                        {stage.stageNumber}.
                      </span>
                      <strong className="text-[#28252D]">{stage.name}</strong>
                      <span className="text-[#7E778B] text-[11px] block mt-0.5">
                        {stage.description}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                        stage.status === "Completed"
                          ? "bg-[#ECF5F0] text-[#287A55]"
                          : stage.status === "In Progress"
                          ? "bg-[#E8DFF0] text-[#5F4A8B]"
                          : "bg-[#E6E1EC] text-[#575163]"
                      }`}
                    >
                      {stage.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification Watermark */}
            <div className="pt-4 border-t border-[#E6E1EC] text-center text-[10px] text-[#7E778B] font-mono flex items-center justify-center gap-2">
              <ShieldCheck size={12} className="text-emerald-500" />
              Hirevix. VERIFIED CAREER AUDIT • GROUNDED IN VERIFIED RESUME DATA • NO PREDICTIVE PROMISES
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
