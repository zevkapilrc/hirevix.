"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Plus,
  FileText,
  Calendar,
  Clock,
  ShieldCheck,
  Zap,
  BookOpen
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";

interface Props {
  sessionId?: string;
  onRetryWeak?: (topics: string[]) => void;
  onBackToOverview?: () => void;
}

export function InterviewFullReportView({
  sessionId = "SES-2026-0809",
  onRetryWeak,
  onBackToOverview,
}: Props) {
  const { profile, addMissingSkill } = useCareerProfileStore();
  const [addedSkills, setAddedSkills] = React.useState<string[]>([]);

  const targetRole = profile?.targetRoles?.[0] || "Senior Software Engineer";

  const REPORT_DATA = {
    sessionId: sessionId,
    role: targetRole,
    date: "August 9, 2026",
    duration: "25 min",
    overallScore: 84,
    gradeLabel: "Proficient · Interview Ready",
    confidence: 0.92,
    confidenceLabel: "High",
    pillars: {
      technicalAccuracy: 88,
      relevance: 92,
      depth: 80,
      clarity: 87
    },
    qaBreakdown: [
      {
        questionNumber: 1,
        question: "How do you approach designing a fault-tolerant microservice architecture using asynchronous queues and Redis caching?",
        userAnswer: "We deployed stateless microservices behind an API Gateway, used Redis for caching read queries with an LRU eviction policy, and offloaded transactional events to Kafka topics with partitioned consumers.",
        score: 88,
        covered: ["Stateless services", "Redis caching", "Kafka event streaming", "Partitioned consumers"],
        missing: ["Circuit breaker failovers", "Dead-letter queue handling"],
        evidence: [
          { claim: "Used Redis for caching read queries", status: "Covered", quote: "used Redis for caching read queries with an LRU eviction policy" },
          { claim: "Offloaded events to Kafka", status: "Covered", quote: "offloaded transactional events to Kafka topics" }
        ],
        strengths: ["Clear architectural decoupling using Kafka", "Appropriate caching layer"],
        improvements: ["Explicitly state latency SLAs (p99 < 10ms) and retry policies."]
      },
      {
        questionNumber: 2,
        question: "In your resume project 'Retail Analytics API', what was the primary bottleneck and how did you resolve it?",
        userAnswer: "The bottleneck was unindexed foreign key joins during high write concurrency. We refactored the schema to composite B-tree indexes and introduced read replicas.",
        score: 86,
        covered: ["Foreign key indexing", "Composite B-tree indexes", "Read replicas"],
        missing: ["Connection pooling limits"],
        evidence: [
          { claim: "Refactored schema with B-tree indexes", status: "Covered", quote: "refactored the schema to composite B-tree indexes" }
        ],
        strengths: ["Direct root cause identification", "Quantifiable indexing resolution"],
        improvements: ["Discuss write amplification trade-offs caused by additional indexes."]
      }
    ],
    identifiedGaps: [
      { name: "Circuit Breaker Patterns (Resilience4j)", priority: "Critical", reason: "Omitted during high-scale microservices failover discussion." },
      { name: "Distributed Tracing (OpenTelemetry)", priority: "High", reason: "Needed for end-to-end debugging across microservice spans." }
    ]
  };

  const handleAddGapToGrowth = (skillName: string) => {
    addMissingSkill(skillName, targetRole);
    setAddedSkills([...addedSkills, skillName]);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6 text-[#172B45]">
      {/* Top Session Header */}
      <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E5EAF1]">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#6941F5]/10 text-[#17143F] px-2.5 py-0.5 rounded-md">
                Full Assessment Report
              </span>
              <span className="text-[12px] text-[#536174]">Session ID: {REPORT_DATA.sessionId}</span>
            </div>
            <h1 className="text-[22px] font-black text-[#172B45] mt-1">
              {REPORT_DATA.role} Assessment Report
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[10px] uppercase font-bold text-[#536174]">Overall Score</div>
              <div className="text-[34px] font-black text-[#17143F] leading-none">{REPORT_DATA.overallScore}/100</div>
            </div>
          </div>
        </div>

        {/* 4 Score Pillars */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F4F6F9] p-4 rounded-xl border border-[#E5EAF1]">
          <div>
            <span className="text-[11px] font-bold text-[#536174]">Technical Accuracy</span>
            <div className="text-[20px] font-black text-[#18794E]">{REPORT_DATA.pillars.technicalAccuracy}%</div>
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#536174]">Relevance</span>
            <div className="text-[20px] font-black text-[#245FA8]">{REPORT_DATA.pillars.relevance}%</div>
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#536174]">Depth & Nuance</span>
            <div className="text-[20px] font-black text-[#6352B8]">{REPORT_DATA.pillars.depth}%</div>
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#536174]">Communication Clarity</span>
            <div className="text-[20px] font-black text-[#147D7E]">{REPORT_DATA.pillars.clarity}%</div>
          </div>
        </div>
      </div>

      {/* Question-by-Question Deep Dive with Evidence Map */}
      <div className="flex flex-col gap-4">
        <h2 className="text-[18px] font-black text-[#172B45]">
          Question-by-Question Evidence Analysis
        </h2>

        {REPORT_DATA.qaBreakdown.map((item) => (
          <div
            key={item.questionNumber}
            className="p-6 bg-[#FFFFFF] rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col gap-4"
          >
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E5EAF1]">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-[#6941F5] text-white flex items-center justify-center text-[11px] font-bold">
                  Q{item.questionNumber}
                </span>
                <h3 className="text-[14px] font-bold text-[#172B45]">{item.question}</h3>
              </div>
              <span className="text-[14px] font-extrabold text-[#17143F] shrink-0">{item.score}%</span>
            </div>

            <div className="p-3.5 bg-[#F4F6F9] rounded-xl border border-[#E5EAF1] text-[13px] leading-relaxed">
              <strong className="text-[#536174] block text-[11px] uppercase mb-1">Candidate Answer:</strong>
              &ldquo;{item.userAnswer}&rdquo;
            </div>

            {/* Evidence Map Items */}
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase text-[#536174]">Evidence Extraction:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px]">
                {item.evidence.map((ev, idx) => (
                  <div key={idx} className="p-2.5 bg-white rounded-lg border border-[#E5EAF1] flex items-center justify-between">
                    <span className="text-[#172B45] font-medium">{ev.claim}</span>
                    <span className="text-[10px] font-bold text-[#18794E] bg-[#18794E]/10 px-2 py-0.5 rounded">
                      ✓ {ev.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths and Improvements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12px] pt-1">
              <div className="p-3 bg-[#18794E]/5 border border-[#18794E]/20 rounded-xl">
                <strong className="text-[#18794E] block mb-1">Demonstrated Strengths:</strong>
                <ul className="list-disc pl-4 text-[#172B45]">
                  {item.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>

              <div className="p-3 bg-[#B7791F]/5 border border-[#B7791F]/20 rounded-xl">
                <strong className="text-[#B7791F] block mb-1">Growth Opportunities:</strong>
                <ul className="list-disc pl-4 text-[#172B45]">
                  {item.improvements.map((imp, i) => <li key={i}>{imp}</li>)}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Identified Gaps & Growth Path Integration */}
      <div className="p-6 bg-[#FFFFFF] rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col gap-4">
        <h3 className="text-[16px] font-black text-[#172B45]">
          Identified Skill Gaps & Growth Path Actions
        </h3>

        <div className="flex flex-col gap-3">
          {REPORT_DATA.identifiedGaps.map((gap) => {
            const isAdded = addedSkills.includes(gap.name);

            return (
              <div
                key={gap.name}
                className="p-4 bg-[#F4F6F9] rounded-xl border border-[#E5EAF1] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[13px] text-[#172B45]">{gap.name}</span>
                    <span className="text-[10px] font-bold uppercase bg-[#B42318]/10 text-[#B42318] px-2 py-0.5 rounded">
                      {gap.priority}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#536174] mt-0.5">{gap.reason}</p>
                </div>

                <button
                  onClick={() => handleAddGapToGrowth(gap.name)}
                  disabled={isAdded}
                  className={`px-3.5 py-2 rounded-xl text-[12px] font-bold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer ${
                    isAdded
                      ? "bg-[#18794E]/15 text-[#18794E] border border-[#18794E]/30"
                      : "bg-[#6941F5] text-white hover:bg-[#1B1535]"
                  }`}
                >
                  {isAdded ? <CheckCircle2 size={13} /> : <Plus size={13} />}
                  <span>{isAdded ? "Added to Growth Path" : "Add to Growth Path"}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer CTAs */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {onBackToOverview && (
          <button
            onClick={onBackToOverview}
            className="px-4 py-2.5 rounded-xl bg-[#F4F6F9] text-[#172B45] font-bold text-[12px] border border-[#E5EAF1] hover:bg-[#FAF8FF] cursor-pointer"
          >
            Back to Command Center
          </button>
        )}

        {onRetryWeak && (
          <button
            onClick={() => onRetryWeak(REPORT_DATA.identifiedGaps.map((g) => g.name))}
            className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white font-bold text-[12px] flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Retry Weak Questions</span>
          </button>
        )}
      </div>
    </div>
  );
}
