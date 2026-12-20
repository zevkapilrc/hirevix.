"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { Target, Zap, ChevronRight, BookOpen, Clock, AlertTriangle, ScanLine } from "lucide-react";
import Link from "next/link";

const gapData = [
  { skill: "Distributed Systems & Go", current: 78, required: 90, priority: "High", hours: 25, difficulty: "Medium" },
  { skill: "PostgreSQL Query Plan Tuning", current: 65, required: 85, priority: "High", hours: 30, difficulty: "Medium" },
  { skill: "Redis Cluster Idempotency", current: 50, required: 80, priority: "Critical", hours: 40, difficulty: "Hard" },
  { skill: "Kubernetes Pod Orchestration", current: 40, required: 75, priority: "Critical", hours: 45, difficulty: "Hard" },
  { skill: "gRPC & Protocol Buffers", current: 70, required: 85, priority: "Medium", hours: 20, difficulty: "Easy" },
  { skill: "vLLM & Model Inferencing", current: 30, required: 70, priority: "Critical", hours: 50, difficulty: "Hard" },
];

const weeklyPlan = [
  { week: "Week 1-2", focus: "PostgreSQL MVCC & Query Optimization", tasks: ["EXPLAIN ANALYZE deep dive", "Composite indexing strategies", "Connection pooling"], platform: "CMU OpenCourse" },
  { week: "Week 3-4", focus: "Redis Distributed Caching", tasks: ["Distributed locking with Redlock", "Cache stampede prevention", "Pub/Sub pipelines"], platform: "Redis University" },
  { week: "Week 5-6", focus: "Kubernetes & Production Deployments", tasks: ["Helm charts", "Ingress controllers", "Horizontal pod autoscalers"], platform: "Linux Foundation" },
  { week: "Week 7-8", focus: "High-Throughput Model Serving", tasks: ["FastAPI async workers", "vLLM batching", "Triton inference server"], platform: "DeepLearning.AI" },
];

function PriorityBadge({ priority }: { priority: string }) {
  const colors: Record<string, { bg: string; text: string; border: string }> = {
    Critical: { bg: "#FFF1F2", text: "#DC2626", border: "#FEF2F2" },
    High: { bg: "#F7F5F2", text: "#D97706", border: "#FDE68A" },
    Medium: { bg: "#EFF6FF", text: "#245FA8", border: "#DDD6FE" },
    Low: { bg: "#F0FDF4", text: "#18794E", border: "#BBF7D0" },
  };
  const c = colors[priority] ?? colors.Low;
  return (
    <span
      className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider"
      style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}
    >
      {priority}
    </span>
  );
}

function GapBar({ skill, current, required, priority, hours, difficulty }: (typeof gapData)[0]) {
  const gap = required - current;
  return (
    <div className="space-y-2.5 p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs hover:shadow-xs transition-all">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-[#28252D]">{skill}</span>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-[#758196]">{hours}h study</span>
          <PriorityBadge priority={priority} />
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-[10px] font-mono font-semibold text-[#536174]">
          <span>Current Competency</span>
          <span className="text-[#18794E]">{current}%</span>
        </div>
        <div className="h-2 rounded-full bg-[#FFFFFF] overflow-hidden">
          <div
            className="h-2 rounded-full bg-[#18794E] transition-all duration-700"
            style={{ width: `${current}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono font-semibold text-[#536174]">
          <span>Target Requisition Level</span>
          <span className="text-[#28252D]">{required}%</span>
        </div>
        <div className="h-2 rounded-full bg-[#FFFFFF] overflow-hidden">
          <div
            className="h-2 rounded-full bg-[#5F4A8B] transition-all duration-700"
            style={{ width: `${required}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono font-semibold text-[#758196] pt-0.5">
          <span>Delta Gap to Offer</span>
          <span className="text-[#5F4A8B]">−{gap}% Required</span>
        </div>
      </div>
      <div className="text-[11px] text-[#758196] font-mono pt-1 border-t border-[#E6E1EC]">
        Difficulty: <strong className="text-[#28252D]">{difficulty}</strong>
      </div>
    </div>
  );
}

export default function SkillGapPage() {
  const { isAnalyzed, resumeData } = useResume();
  const [activeTab, setActiveTab] = useState<"gap" | "plan">("gap");

  if (!isAnalyzed) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center mb-6 text-[#28252D] shadow-xs">
          <Target className="w-8 h-8 text-[#28252D]" />
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
          <span>ROLE DELTA SKILL RADAR</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight m-0 mb-3">
          Upload your resume first
        </h2>
        <p className="font-sans text-sm text-[#536174] leading-relaxed mb-6 m-0">
          Skill gap deltas are automatically synthesized by benchmarking your verified background against target role requirements.
        </p>
        <Link
          href="/resume/analyze"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white no-underline shadow-xs transition-colors"
        >
          <ScanLine className="w-4 h-4" />
          <span>Start Free Resume Analysis</span>
        </Link>
      </div>
    );
  }

  const totalHours = gapData.reduce((a, b) => a + b.hours, 0);

  return (
    <div className="space-y-8 max-w-5xl mx-auto text-left">
      {/* Header */}
      <div className="pb-6 border-b border-[#E6E1EC]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
          <Target className="w-3.5 h-3.5 text-[#28252D]" />
          <span>SKILL GAP AUDIT & REMEDIATION</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#28252D] tracking-tight leading-tight m-0 mb-2">
          Close your <span className="text-[#28252D] italic font-serif">skill gaps</span>
        </h1>
        <p className="font-sans text-sm text-[#536174] leading-relaxed m-0">
          Deterministic gap delta between your current verified experience and benchmark target role requirements.
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Skills Audited", val: `${gapData.length}`, color: "#000000" },
          { label: "Critical Gaps", val: `${gapData.filter((g) => g.priority === "Critical").length}`, color: "#DC2626" },
          { label: "Remediation Time", val: `${totalHours}h`, color: "#D97706" },
          { label: "Est. Offer Timeline", val: "8 wks", color: "#18794E" },
        ].map((s) => (
          <div key={s.label} className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
            <div className="text-2xl font-black font-numbers mb-1" style={{ color: s.color }}>
              {s.val}
            </div>
            <div className="text-[10px] font-mono uppercase font-bold text-[#758196]">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 p-1 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] w-fit">
        {(["gap", "plan"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize transition-all border-none cursor-pointer ${
              activeTab === tab
                ? "bg-[#5F4A8B] text-white shadow-xs"
                : "bg-transparent text-[#536174] hover:text-[#28252D]"
            }`}
          >
            {tab === "gap" ? "Target Skill Gaps" : "Remediation Plan"}
          </button>
        ))}
      </div>

      {activeTab === "gap" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {gapData.map((g, i) => (
            <GapBar key={i} {...g} />
          ))}
        </div>
      )}

      {activeTab === "plan" && (
        <div className="space-y-4">
          {weeklyPlan.map((w, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase font-bold text-[#28252D] mb-0.5">
                    {w.week} Priority
                  </div>
                  <div className="text-base font-bold text-[#28252D]">{w.focus}</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]">
                  {w.platform}
                </span>
              </div>
              <div className="space-y-1.5 pt-1">
                {w.tasks.map((t, j) => (
                  <div key={j} className="flex items-center gap-2 text-xs text-[#536174]">
                    <ChevronRight size={12} className="text-[#28252D] shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="p-5 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-2">
            <div className="flex items-center gap-2">
              <BookOpen size={14} className="text-[#28252D]" />
              <span className="text-[11px] font-mono uppercase font-bold text-[#28252D]">
                Automated Remediation Order
              </span>
            </div>
            <p className="text-xs text-[#536174] leading-relaxed m-0">
              Based on your engineering background, prioritize PostgreSQL transaction isolation and Redis cluster keys. Your strong core programming foundation enables accelerating through Week 1-2 quickly.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
