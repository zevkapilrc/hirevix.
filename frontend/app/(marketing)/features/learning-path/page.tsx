"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import {
  BookOpen,
  CheckCircle,
  Circle,
  Lock,
  ExternalLink,
  ChevronRight,
  Zap,
  Clock,
  Award,
  ScanLine,
} from "lucide-react";
import Link from "next/link";
import LearningPathVisual from "@/src/components/visuals/LearningPathVisual";

const learningPath = [
  { id: 1, week: "Week 1-2", title: "Distributed Systems & Concurrency", platform: "MIT OpenCourseWare", duration: "16h", status: "completed", type: "Foundation", topics: ["MapReduce", "Raft Consensus", "Go Concurrency"], url: "#" },
  { id: 2, week: "Week 3-4", title: "High-Performance Databases & Indexing", platform: "CMU Database Group", duration: "20h", status: "active", type: "Core", topics: ["B-Tree vs LSM", "WAL & Buffer Pools", "Postgres MVCC"], url: "#" },
  { id: 3, week: "Week 5-6", title: "Production MLOps & Model Serving", platform: "DeepLearning.AI", duration: "18h", status: "locked", type: "Advanced", topics: ["vLLM & Triton", "Quantization", "Docker & K8s Deploy"], url: "#" },
  { id: 4, week: "Week 7-8", title: "Microservices & Event Mesh Architecture", platform: "Coursera", duration: "14h", status: "locked", type: "Core", topics: ["Kafka Partitioning", "Idempotency Keys", "Saga Pattern"], url: "#" },
  { id: 5, week: "Week 9-10", title: "Distributed Cache & Edge Networking", platform: "Udemy", duration: "12h", status: "locked", type: "Advanced", topics: ["Redis Cluster", "Cache Stampede", "Cloudflare Workers"], url: "#" },
  { id: 6, week: "Week 11-12", title: "Enterprise System Design Defense", platform: "Hirevix. Arena", duration: "10h", status: "locked", type: "Milestone", topics: ["P99 Latency Scenarios", "CAP Theorem Tradeoffs", "Live Rubric Drills"], url: "#" },
];

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  Foundation: { bg: "#F7F5F2", text: "#000000", border: "#E6E1EC" },
  Core: { bg: "#F7F5F2", text: "#245FA8", border: "#E6E1EC" },
  Advanced: { bg: "#F7F5F2", text: "#18794E", border: "#E6E1EC" },
  Project: { bg: "#F7F5F2", text: "#D97706", border: "#E6E1EC" },
  Certification: { bg: "#F7F5F2", text: "#5F4A8B", border: "#E6E1EC" },
  Interview: { bg: "#F7F5F2", text: "#000000", border: "#E6E1EC" },
  Milestone: { bg: "#000000", text: "#FFFFFF", border: "#000000" },
};

export default function LearningPathPage() {
  const { isAnalyzed } = useResume();
  const [selected, setSelected] = useState<number | null>(2);

  if (!isAnalyzed) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center mb-6 text-[#28252D] shadow-xs">
          <BookOpen className="w-8 h-8 text-[#28252D]" />
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
          <span>CURATED SYLLABUS ENGINE</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight m-0 mb-3">
          Upload your resume first
        </h2>
        <p className="font-sans text-sm text-[#536174] leading-relaxed mb-6 m-0">
          Your personalized week-by-week syllabus is generated directly from your verified engineering gaps and target role requirements.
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

  const selNode = learningPath.find((n) => n.id === selected);

  return (
    <div className="space-y-8 max-w-5xl mx-auto text-left">
      {/* Header */}
      <div className="grid lg:grid-cols-2 gap-8 items-center pb-6 border-b border-[#E6E1EC]">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
            <BookOpen className="w-3.5 h-3.5 text-[#28252D]" />
            <span>LEARNING PATHWAY & SYLLABUS</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#28252D] tracking-tight leading-tight m-0 mb-2">
            Your <span className="text-[#28252D] italic font-serif">AI-curated</span> roadmap
          </h1>
          <p className="font-sans text-sm text-[#536174] leading-relaxed m-0">
            Week-by-week curriculum integrating open courseware and high-performance engineering specs, auto-built from your skill gaps.
          </p>
        </div>
        <div className="flex justify-center">
          <LearningPathVisual className="w-full max-w-[380px]" />
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
        <div className="flex justify-between text-xs font-mono font-semibold text-[#536174] mb-2">
          <span>Overall Syllabus Progress</span>
          <span className="text-[#18794E]">1 of {learningPath.length} Modules Completed</span>
        </div>
        <div className="h-2 rounded-full bg-[#FFFFFF] overflow-hidden">
          <div className="h-2 rounded-full bg-[#18794E] transition-all duration-700" style={{ width: "16.6%" }} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline Nodes */}
        <div className="lg:col-span-2 space-y-0 relative">
          <div className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-[#E8DFF0] z-0" />

          {learningPath.map((node) => {
            const tc = typeColors[node.type] ?? typeColors.Foundation;
            const isActive = selected === node.id;
            const isDone = node.status === "completed";
            const isLocked = node.status === "locked";

            return (
              <div
                key={node.id}
                className="relative flex gap-4 cursor-pointer group mb-3"
                onClick={() => setSelected(node.id)}
              >
                {/* Node Dot */}
                <div className="relative z-10 shrink-0 mt-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 border-2 ${
                      isActive
                        ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                        : isDone
                        ? "bg-[#18794E]/10 border-[#18794E] text-[#18794E]"
                        : "bg-[#FFFFFF] border-[#E6E1EC] text-[#758196]"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle size={15} />
                    ) : isLocked ? (
                      <Lock size={13} />
                    ) : (
                      <Circle size={13} className="animate-pulse" />
                    )}
                  </div>
                </div>

                {/* Card */}
                <div
                  className={`flex-1 p-4 rounded-xl transition-all duration-200 border ${
                    isActive
                      ? "bg-[#F7F5F2] border-[#5F4A8B] shadow-2xs"
                      : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#E6E1EC]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196] mb-0.5">
                        {node.week}
                      </div>
                      <div className={`text-sm font-bold ${isActive ? "text-[#28252D]" : "text-[#28252D]"}`}>
                        {node.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] font-mono font-semibold text-[#758196]">{node.duration}</span>
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold"
                        style={{ background: tc.bg, color: tc.text, border: `1px solid ${tc.border}` }}
                      >
                        {node.type}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail Panel */}
        <div>
          {selNode && (
            <div className="rounded-2xl p-5 bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs sticky top-24 space-y-4">
              <div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196] mb-1">
                  {selNode.week} Syllabus Focus
                </div>
                <h3 className="font-display text-lg font-bold text-[#28252D] m-0 mb-1">{selNode.title}</h3>
                <div className="flex items-center gap-2 text-xs text-[#536174]">
                  <span className="font-semibold text-[#28252D]">{selNode.platform}</span>
                  <span>· {selNode.duration} Estimated</span>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#E6E1EC]">
                <span className="text-[10px] font-mono uppercase font-bold text-[#758196] block">
                  Core Topics Covered
                </span>
                {selNode.topics.map((t) => (
                  <div key={t} className="flex items-center gap-2 text-xs text-[#536174]">
                    <ChevronRight size={12} className="text-[#28252D] shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                {selNode.status !== "locked" ? (
                  <a
                    href={selNode.url}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-semibold bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white no-underline shadow-xs transition-colors"
                  >
                    <ExternalLink size={13} />
                    <span>Open Module Syllabus</span>
                  </a>
                ) : (
                  <div className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-semibold bg-[#F7F5F2] text-[#758196] border border-[#E6E1EC]">
                    <Lock size={12} />
                    <span>Complete previous step</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
