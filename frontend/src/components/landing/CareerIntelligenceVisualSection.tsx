"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Compass,
  TrendingUp,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface Milestone {
  id: string;
  level: string;
  title: string;
  compRange: string;
  status: "achieved" | "current" | "next";
  milestones: string[];
  keyCompetencies: string[];
}

const CAREER_LEVELS: Milestone[] = [
  {
    id: "l4",
    level: "L4",
    title: "Mid-Level Software Engineer",
    compRange: "$130K - $165K",
    status: "achieved",
    milestones: [
      "Independently deliver backend service endpoints",
      "Write comprehensive unit & integration tests",
      "Contribute to team sprint on-call rotations",
    ],
    keyCompetencies: ["Go / Python", "SQL Query Optimization", "REST APIs", "Docker"],
  },
  {
    id: "l5",
    level: "L5",
    title: "Senior Distributed Systems Engineer",
    compRange: "$185K - $230K",
    status: "current",
    milestones: [
      "Architect multi-region Kafka streaming cluster handling 14M events/min",
      "Lead zero-downtime database migration across 28 nodes",
      "Spearhead technical RFC governance across 4 backend pods",
    ],
    keyCompetencies: ["Distributed Consensus", "CockroachDB", "Kafka Streaming", "eBPF Profiling"],
  },
  {
    id: "l6",
    level: "L6",
    title: "Staff Infrastructure Architect",
    compRange: "$250K - $340K+",
    status: "next",
    milestones: [
      "Define multi-year technical platform roadmap for 150+ engineers",
      "Cut annual cloud infrastructure egress costs by $500K+",
      "Represent organization in open-source standards & RFCs",
    ],
    keyCompetencies: ["Multi-Cloud Strategy", "Platform Engineering", "Executive Governance", "FinOps"],
  },
];

export default function CareerIntelligenceVisualSection() {
  const [selectedLevelId, setSelectedLevelId] = useState<string>("l5");
  const activeLevel = CAREER_LEVELS.find((l) => l.id === selectedLevelId) || CAREER_LEVELS[1];

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] text-[#171719] border-b border-[#E7E4E1]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F8ECEF] border border-[#5F4A8B]/20 text-xs font-bold font-mono uppercase tracking-wider text-[#28252D] mb-2.5">
            <Compass size={12} />
            <span>Career Trajectory Intelligence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171719]">
            Visual progression maps. Calibrated to market compensation.
          </h2>
          <p className="text-base text-[#5F6065] mt-2">
            Understand where you stand today and the exact verifiable milestones required to advance to your
            target role-backed by 500,000+ verified compensation data points.
          </p>
        </div>

        {/* Progression Map Timeline Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Interactive Career Progression Pathway (5 Cols) */}
          <div className="lg:col-span-5 space-y-3 text-left">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#5F6065] font-semibold mb-2">
              Career Milestone Hierarchy
            </div>

            {CAREER_LEVELS.map((level, idx) => {
              const isSelected = level.id === selectedLevelId;
              const isLast = idx === CAREER_LEVELS.length - 1;

              return (
                <div key={level.id} className="relative">
                  {!isLast && (
                    <div
                      className={`absolute left-[20px] top-[50px] w-[2px] h-[22px] ${
                        isSelected ? "bg-[#5F4A8B]" : "bg-[#E7E4E1]"
                      }`}
                    />
                  )}

                  <div
                    onClick={() => setSelectedLevelId(level.id)}
                    className={`p-4 rounded-[12px] border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-xs"
                        : "bg-[#FFFFFF] border-[#E7E4E1] hover:bg-[#F7F5F2]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-md flex items-center justify-center font-mono font-bold text-xs ${
                          level.status === "achieved"
                            ? "bg-[#EAF5EE] text-[#217A52]"
                            : level.status === "current"
                            ? "bg-[#5F4A8B] text-white"
                            : "bg-[#F8ECEF] text-[#28252D]"
                        }`}
                      >
                        {level.level}
                      </div>

                      <div>
                        <div className="font-bold text-xs text-[#171719] flex items-center gap-1.5">
                          <span>{level.title}</span>
                          {level.status === "current" && (
                            <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-[#F8ECEF] text-[#28252D]">
                              Current Match
                            </span>
                          )}
                          {level.status === "next" && (
                            <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-[#F5F3F1] text-[#5F6065]">
                              Next Milestone
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] font-mono text-[#5F6065] mt-0.5">
                          {level.compRange}
                        </div>
                      </div>
                    </div>

                    <ArrowRight
                      size={14}
                      className={isSelected ? "text-[#28252D]" : "text-[#909196]"}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Detailed Milestone & Valuation Inspector (7 Cols) */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-[14px] border border-[#E7E4E1] p-6 text-left">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7E4E1]">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#28252D] font-bold">
                  Target Level Analysis
                </span>
                <h3 className="text-xl font-bold text-[#171719] mt-0.5">
                  {activeLevel.title}
                </h3>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-mono text-[#5F6065]">Market Benchmark</div>
                <div className="text-base font-extrabold text-[#28252D] font-mono">
                  {activeLevel.compRange}
                </div>
              </div>
            </div>

            {/* Core Advancement Milestones */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#171719] font-mono">
                Required Evidence Milestones
              </span>

              <div className="space-y-2">
                {activeLevel.milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E7E4E1] flex items-start gap-2.5 text-xs text-[#171719]"
                  >
                    <CheckCircle2
                      size={15}
                      className={`shrink-0 mt-0.5 ${
                        activeLevel.status === "achieved" || (activeLevel.status === "current" && idx === 0)
                          ? "text-[#217A52]"
                          : "text-[#909196]"
                      }`}
                    />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Market Competencies */}
            <div className="mt-5 pt-4 border-t border-[#E7E4E1]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#171719] font-mono block mb-2">
                Evaluated Competency Cluster
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeLevel.keyCompetencies.map((c) => (
                  <span
                    key={c}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#FFFFFF] border border-[#E7E4E1] text-[#171719]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E7E4E1] flex items-center justify-between">
              <span className="text-xs text-[#5F6065]">
                Benchmark your background against 100+ role tracks.
              </span>
              <Link
                href="/career-radar"
                className="text-xs font-bold text-[#28252D] hover:text-[#521025] inline-flex items-center gap-1 no-underline"
              >
                <span>Launch Career Radar</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
