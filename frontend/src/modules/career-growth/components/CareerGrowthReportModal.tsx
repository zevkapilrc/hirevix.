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
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden text-slate-900 flex flex-col max-h-[90vh]"
        >
          {/* Header Action Bar (Hidden when printing) */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80 print:hidden">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Official Hyrevix Career Growth Report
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
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Printable Report Document */}
          <div className="p-8 sm:p-10 space-y-6 overflow-y-auto bg-white print:p-0 print:overflow-visible">
            {/* Document Header */}
            <div className="border-b-2 border-slate-900 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 font-bold block mb-1">
                  HYREVIX CAREER OPERATING SYSTEM
                </span>
                <h1 className="text-2xl font-black text-slate-950 tracking-tight">
                  CAREER GROWTH & READINESS AUDIT
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Candidate:{" "}
                  <strong className="text-slate-900">
                    {profile.personalInfo.name || "Verified Candidate"}
                  </strong>{" "}
                  • Trajectory:{" "}
                  <strong className="text-blue-700">
                    {profile.currentRole || "Emerging Specialist"} → {targetRole}
                  </strong>
                </p>
              </div>

              <div className="text-right text-[11px] text-slate-500 font-mono">
                <span className="block">Audit Date: September 2026</span>
                <span className="block text-emerald-600 font-bold">
                  Status: Evidence Grounded
                </span>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-1 flex items-center gap-1.5">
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
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-1.5">
                <Layers size={13} className="text-indigo-600" /> 10X Career Growth Scorecard
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
                {scorecard.map((dim) => (
                  <div
                    key={dim.id}
                    className="p-3 rounded-lg border border-slate-200 bg-white"
                  >
                    <span className="text-[10px] font-bold text-slate-500 block truncate mb-1">
                      {dim.name}
                    </span>
                    <div className="flex items-baseline justify-between mb-1.5">
                      <span className="text-base font-black text-slate-900">{dim.score}%</span>
                      <span className="text-[9px] text-slate-400 font-mono">
                        {dim.evidenceCount} facts
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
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
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/30">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-600" /> Verified Competencies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {profile.skills.slice(0, 8).map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded bg-emerald-100/70 text-emerald-800 text-[11px] font-medium border border-emerald-200"
                    >
                      ✓ {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/30">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-2 flex items-center gap-1.5">
                  <Compass size={13} className="text-amber-600" /> High-Priority Gaps to Bridge
                </h4>
                <div className="space-y-1.5">
                  {gaps.slice(0, 3).map((gap) => (
                    <div key={gap.id} className="text-[11px] text-amber-900">
                      <strong>• {gap.title}: </strong>
                      {gap.recommendedAction}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Roadmap Milestones */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-1.5">
                <Compass size={13} className="text-blue-600" /> Personalized Stage Trajectory
              </h4>
              <div className="space-y-2">
                {roadmap.map((stage) => (
                  <div
                    key={stage.id}
                    className="p-3 rounded-lg border border-slate-200 bg-slate-50/50 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-mono text-slate-400 font-bold mr-2">
                        {stage.stageNumber}.
                      </span>
                      <strong className="text-slate-900">{stage.name}</strong>
                      <span className="text-slate-500 text-[11px] block mt-0.5">
                        {stage.description}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                        stage.status === "Completed"
                          ? "bg-emerald-100 text-emerald-800"
                          : stage.status === "In Progress"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {stage.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification Watermark */}
            <div className="pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400 font-mono flex items-center justify-center gap-2">
              <ShieldCheck size={12} className="text-emerald-500" />
              HYREVIX VERIFIED CAREER AUDIT • GROUNDED IN VERIFIED RESUME DATA • NO PREDICTIVE PROMISES
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
