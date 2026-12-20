"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  CheckCircle2,
  Building2,
  Clock,
  ArrowRight,
  FileText,
  Sparkles,
  Check,
  ChevronRight,
} from "lucide-react";
import { ReadinessRing } from "@/src/components/ui/ReadinessRing";

interface CampusPhase {
  id: string;
  name: string;
  timeline: string;
  tasks: string[];
  completed: boolean;
}

const DEFAULT_PHASES: CampusPhase[] = [
  {
    id: "p-1",
    name: "Phase 1: Resume Freezing & Eligibility",
    timeline: "August – September",
    tasks: [
      "Freeze single-column OCR-safe ATS resume (Workday & Taleo compliant).",
      "Verify CGPA cutoff (8.0+ for Tier-1 Product, 7.0+ for Core/GCCs).",
      "Upload GitHub repository links for capstone and dual-axis projects.",
    ],
    completed: true,
  },
  {
    id: "p-2",
    name: "Phase 2: Aptitude & DSA Online Assessment (OA)",
    timeline: "September – October",
    tasks: [
      "Complete 50 LeetCode Medium problems in dynamic programming and trees.",
      "Clear Hirevix. 30-min Speed Aptitude Assessment benchmark.",
      "Calibrate speed for HackerRank / CodeChef platform assessments.",
    ],
    completed: true,
  },
  {
    id: "p-3",
    name: "Phase 3: Technical Mock Drills & Project Defense",
    timeline: "October – November",
    tasks: [
      "Practice defending project tradeoffs (e.g. why PostgreSQL over MongoDB).",
      "Run 3 simulated technical interviews in Interview Arena.",
      "Revise OS concurrency, DBMS indexing, and computer networking fundamentals.",
    ],
    completed: false,
  },
  {
    id: "p-4",
    name: "Phase 4: Day-0 Dream Company Rounds & HR",
    timeline: "December Onwards",
    tasks: [
      "Review company-specific JD matches for shortlisted Tier-1 recruiters.",
      "Practice STAR behavioral answers for leadership and conflict questions.",
      "Track offer letters and placement cell verification status.",
    ],
    completed: false,
  },
];

export function PlacementModeSection() {
  const [phases, setPhases] = useState<CampusPhase[]>(DEFAULT_PHASES);

  const toggleTask = (phaseId: string) => {
    setPhases((prev) =>
      prev.map((p) => (p.id === phaseId ? { ...p, completed: !p.completed } : p))
    );
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-8 text-left">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E6E1EC]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold uppercase text-[#28252D] bg-[#FFFFFF] px-2.5 py-0.5 rounded-full border border-[#E6E1EC]">
              Campus Placement Mode
            </span>
            <span className="text-xs text-[#7E778B]">• Tailored for Indian Colleges</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl text-[#28252D] font-normal m-0 mt-1">
            Fresher Placement Drive Telemetry
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#7E778B] m-0 max-w-2xl">
            A structured roadmap for engineering students navigating campus recruitment seasons (Day 0 to Day 2).
          </p>
        </div>

        <Link
          href="/templates"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-sans font-semibold no-underline transition-colors shrink-0 shadow-2xs"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Fresher Resume Formats</span>
        </Link>
      </div>

      {/* 2-Column: Campus Phases Timeline vs Company-Wise Match */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: 4-Phase Campus Checklist (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <h4 className="font-serif text-lg text-[#28252D] font-normal m-0">
            Placement Season Milestones
          </h4>

          <div className="space-y-4">
            {phases.map((phase) => (
              <div
                key={phase.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-2.5 ${
                  phase.completed
                    ? "bg-[#F5FAF7] border-[#A8E1CD]"
                    : "bg-[#FFFFFF] border-[#E6E1EC]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleTask(phase.id)}
                      className={`w-5 h-5 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                        phase.completed
                          ? "bg-[#1F8A5B] border-[#1F8A5B] text-white"
                          : "bg-[#FFFFFF] border-[#E6E1EC] text-transparent hover:border-[#5F4A8B]"
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </button>
                    <span className="font-sans text-sm font-bold text-[#28252D]">
                      {phase.name}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] text-[#7E778B]">
                    {phase.timeline}
                  </span>
                </div>

                <ul className="text-xs font-sans text-[#7E778B] space-y-1 pl-7 list-disc m-0">
                  {phase.tasks.map((task, ti) => (
                    <li key={ti} className="leading-relaxed">
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Company-Wise Recruiter Match (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h4 className="font-serif text-lg text-[#28252D] font-normal m-0">
            Company-Wise Eligibility Calibrations
          </h4>

          <div className="space-y-3">
            {[
              {
                tier: "Tier-1 Product (Day 0)",
                companies: "Stripe, Razorpay, Google, Swiggy",
                cutoff: "8.5+ CGPA • High DSA + System Design",
                match: 88,
                status: "Strong Match",
                href: "/jobs",
              },
              {
                tier: "GCC / Enterprise Tech (Day 1)",
                companies: "Target, Walmart, Lowe's, JPMC",
                cutoff: "7.5+ CGPA • Core Java/Python + SQL",
                match: 94,
                status: "Ready to Clear",
                href: "/jobs",
              },
              {
                tier: "Digital & High-Volume (Day 2)",
                companies: "TCS Digital, Infosys SP, Cognizant",
                cutoff: "6.5+ CGPA • Speed Aptitude + Coding",
                match: 96,
                status: "Ready to Clear",
                href: "/jobs",
              },
            ].map((co, ci) => (
              <div
                key={ci}
                className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-2 hover:border-[#5F4A8B]/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#28252D] uppercase">
                      {co.tier}
                    </span>
                    <div className="font-sans text-xs font-bold text-[#28252D] mt-0.5">
                      {co.companies}
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#1F8A5B] bg-[#F5FAF7] px-2 py-0.5 rounded-md border border-[#A8E1CD]">
                    {co.match}% Match
                  </span>
                </div>

                <div className="text-[11px] font-sans text-[#7E778B]">
                  {co.cutoff}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1 text-xs">
            <div className="font-bold text-[#28252D]">Placement Coordinator Note:</div>
            <p className="text-[#7E778B] m-0 leading-relaxed">
              Resumes formatted in single-column OCR standards have an 82% higher automated parsing pass rate through placement portal ATS filters.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default PlacementModeSection;
