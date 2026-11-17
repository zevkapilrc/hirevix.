"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Target,
  Sparkles,
  ArrowRight,
  Check,
  AlertTriangle,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { IssueCard, ResumeIssue } from "@/src/components/cards/IssueCard";

const SAMPLE_ISSUES: ResumeIssue[] = [
  {
    id: "iss-1",
    title: "Unquantified responsibility bullet in Experience",
    severity: "high",
    pointsGain: 7,
    currentQuote: "Responsible for improving database queries and backend performance.",
    line: 18,
    whyItMatters: "Workday and Greenhouse algorithmic rankers look for Google XYZ achievements [Accomplished X, measured by Y, by doing Z].",
    suggestedText: "Engineered PostgreSQL indexing strategy, slashing P99 latency by 42% across 12M monthly queries.",
  },
  {
    id: "iss-2",
    title: "Passive participation phrasing in Summary",
    severity: "medium",
    pointsGain: 4,
    currentQuote: "Assisted senior developers with cloud microservices setup.",
    line: 6,
    whyItMatters: "Passive voice conceals your direct technical contribution and system ownership.",
    suggestedText: "Co-architected 5 containerized Go microservices deployed via GitHub Actions to AWS ECS.",
  },
  {
    id: "iss-3",
    title: "Missing critical cloud infrastructure keywords",
    severity: "medium",
    pointsGain: 5,
    currentQuote: "Built web application backend using Python and relational database.",
    line: 24,
    whyItMatters: "Missing core market taxonomy matches: Docker, CI/CD, Redis, Distributed Systems.",
    suggestedText: "Developed Python/FastAPI microservices with Redis caching, containerized via Docker with automated CI/CD pipelines.",
  },
];

const CHECK_CATEGORIES = [
  { label: "Document Geometry", score: "100%", pass: true, desc: "Single-column format, zero text overlapping" },
  { label: "Font Glyph Encoding", score: "100%", pass: true, desc: "Standard embedded fonts readable by OCR" },
  { label: "Google XYZ Metric Density", score: "54%", pass: false, desc: "7 of 14 bullets lack quantified business metrics" },
  { label: "Market Keyword Match", score: "68%", pass: false, desc: "Missing Docker, Redis, Distributed Systems" },
  { label: "Action Verb Punchiness", score: "72%", pass: true, desc: "Strong executive verbs in 11 of 14 sentences" },
  { label: "6-Second Recruiter F-Pattern", score: "88%", pass: true, desc: "Key achievements visible above the optical fold" },
];

export default function ResumeIntelligenceSection() {
  const [selectedIssueId, setSelectedIssueId] = useState<string>("iss-1");
  const selectedIssue = SAMPLE_ISSUES.find((i) => i.id === selectedIssueId) || SAMPLE_ISSUES[0];

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-slate-200 select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#17143F] bg-navy-50 px-3.5 py-1 rounded-full border border-slate-200 inline-block mb-3 shadow-xs">
            Resume Intelligence &bull; 28-Point Audit
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-900 tracking-tight leading-[1.15] mb-4">
            Feedback that explains itself with{" "}
            <span className="italic font-serif font-medium text-[#17143F]">mathematical certainty.</span>
          </h2>
          <p className="font-ui text-base sm:text-lg text-[#6B6585] leading-relaxed">
            Every score comes with exact line citations, evidence rationales, and 1-click preview fixes. No arbitrary AI scores.
          </p>
        </div>

        {/* 2-Column Interactive Inspection Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 28-Point Audit Checklists (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-[16px] bg-[#FFFFFF] border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-navy-900">
                  Diagnostic Audit Matrix
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#246342] bg-[#E8F3EA] px-2 py-0.5 rounded border border-[#B4D8C1]">
                  28 Vectors Evaluated
                </span>
              </div>

              <div className="space-y-2.5">
                {CHECK_CATEGORIES.map((cat, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#FFFFFF] border border-slate-200 flex items-center justify-between gap-3 text-xs shadow-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-ui font-semibold text-navy-900 flex items-center gap-1.5">
                        {cat.pass ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#246342] shrink-0" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5 text-[#80500D] shrink-0" />
                        )}
                        <span className="truncate">{cat.label}</span>
                      </div>
                      <p className="font-ui text-[11px] text-[#6B6585] truncate mt-0.5">
                        {cat.desc}
                      </p>
                    </div>

                    <span
                      className={cn(
                        "font-mono font-bold shrink-0 text-xs px-2 py-0.5 rounded",
                        cat.pass
                          ? "bg-[#E8F3EA] text-[#246342] border border-[#B4D8C1]"
                          : "bg-[#FFF2D6] text-[#80500D] border border-[#F6D99C]"
                      )}
                    >
                      {cat.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Audit Link */}
            <div
              className="p-4 rounded-[16px] bg-[#FFFFFF] border border-slate-200 shadow-xs flex items-center justify-between text-navy-900"
            >
              <div>
                <p className="font-ui text-xs font-bold text-navy-900 flex items-center gap-1.5 m-0">
                  <span>Audit your own resume</span>
                  <Sparkles size={12} className="text-[#E5457B]" />
                </p>
                <p className="font-ui text-[11px] text-[#6B6585] font-medium m-0 mt-0.5">
                  Instant 10-second pass report
                </p>
              </div>
              <Link
                href="/resume-ai"
                className="px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] active:bg-[#0B1D33] text-white font-ui text-xs font-semibold transition-all inline-flex items-center gap-1.5 no-underline shadow-xs cursor-pointer border border-[#0B1D33]/25"
              >
                <span>Run Scan</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Line-by-Line Issue Studio (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Issue Selector Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {SAMPLE_ISSUES.map((issue, idx) => (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => setSelectedIssueId(issue.id)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all shrink-0 cursor-pointer border",
                    selectedIssueId === issue.id
                      ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                      : "bg-[#FFFFFF] text-[#6B6585] border-slate-200 hover:text-navy-900 hover:bg-[#FAF8FF]"
                  )}
                >
                  Issue {idx + 1}: Line {issue.line} (+{issue.pointsGain} pts)
                </button>
              ))}
            </div>

            {/* Live Interactive IssueCard */}
            <IssueCard
              id={selectedIssue.id}
              title={selectedIssue.title}
              severity={selectedIssue.severity}
              pointsGain={selectedIssue.pointsGain}
              currentQuote={selectedIssue.currentQuote}
              line={selectedIssue.line}
              whyItMatters={selectedIssue.whyItMatters}
              suggestedText={selectedIssue.suggestedText}
              className="border border-slate-200 shadow-xs bg-[#FFFFFF]"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
