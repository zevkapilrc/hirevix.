"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, FolderGit2, CheckCircle2, Award, ExternalLink } from "lucide-react";
import { DirectionalConnector } from "./DirectionalConnector";

export interface EvidenceNode {
  skill: string;
  category: string;
  project: {
    title: string;
    repoOrUrl: string;
    metrics: string;
  };
  assessment: {
    name: string;
    score: string;
    date: string;
  };
  evidenceRecord: {
    status: "verified" | "evidence_attached" | "self_reported";
    trustLevel: string;
    hashOrRef: string;
  };
}

export interface EvidenceFlowProps {
  title?: string;
  subtitle?: string;
  nodes?: EvidenceNode[];
  showAction?: boolean;
  className?: string;
}

const DEFAULT_NODES: EvidenceNode[] = [
  {
    skill: "PostgreSQL & Query Optimization",
    category: "Database Engineering",
    project: {
      title: "Distributed Transaction Ledger",
      repoOrUrl: "github.com/alex/ledger-engine",
      metrics: "38% p99 latency cut, JSONB indexes",
    },
    assessment: {
      name: "Hirevix. System DB Audit",
      score: "94th percentile",
      date: "Oct 2026",
    },
    evidenceRecord: {
      status: "verified",
      trustLevel: "Code & Benchmark Verified",
      hashOrRef: "EV-DB-88124",
    },
  },
  {
    skill: "React / Next.js Architecture",
    category: "Frontend Systems",
    project: {
      title: "High-Traffic Merchant Checkout",
      repoOrUrl: "github.com/alex/merchant-checkout",
      metrics: "24 modular components, 1.1s LCP",
    },
    assessment: {
      name: "Frontend Architecture Drill",
      score: "92 / 100 Verified",
      date: "Sep 2026",
    },
    evidenceRecord: {
      status: "verified",
      trustLevel: "PR & Lighthouse Verified",
      hashOrRef: "EV-FE-90412",
    },
  },
];

/**
 * EvidenceFlow
 * Visual diagram mapping Skill → Project → Assessment → Evidence Record.
 * Demonstrates the Proof-of-Skill Passport philosophy with transparent trust tiers.
 */
export function EvidenceFlow({
  title = "Skill to Proof Verification Pipeline",
  subtitle = "Every claimed skill on your profile connects to tangible project repos, structured assessments, and verifiable evidence records.",
  nodes = DEFAULT_NODES,
  showAction = true,
  className = "",
}: EvidenceFlowProps) {
  return (
    <div
      className={`w-full bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(16,40,68,0.04)] text-left ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#E6E1EC]">
        <div className="max-w-xl space-y-1.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#17143F] bg-[#FFFFFF] px-2.5 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-[#17143F]" />
            <span>Proof-of-Skill Passport</span>
          </div>
          <h3 className="font-bold text-2xl sm:text-3xl text-[#28252D] tracking-tight m-0">
            {title}
          </h3>
          <p className="text-sm text-[#536174] leading-relaxed m-0">
            {subtitle}
          </p>
        </div>

        {showAction && (
          <Link
            href="/career-intelligence/passport"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#28252D] text-white text-xs font-semibold no-underline shadow-xs shrink-0 transition-colors"
          >
            <span>Open Skill Passport</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {/* Nodes Pipeline Stack */}
      <div className="space-y-6">
        {nodes.map((node, idx) => (
          <div
            key={idx}
            className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-4"
          >
            {/* 4-Stage Horizontal Pipeline (Stack on Mobile) */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center relative">
              
              {/* STAGE 1: SKILL CLAIM */}
              <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-left">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#758196]">
                  01. Skill Claim
                </span>
                <div className="font-bold text-xs sm:text-sm text-[#28252D] mt-1">
                  {node.skill}
                </div>
                <div className="text-[11px] text-[#536174] mt-0.5">
                  {node.category}
                </div>
              </div>

              {/* STAGE 2: PRODUCTION PROJECT */}
              <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-left">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#17143F] flex items-center gap-1">
                  <FolderGit2 className="w-3 h-3 text-[#17143F]" />
                  <span>02. Real Project</span>
                </span>
                <div className="font-bold text-xs sm:text-sm text-[#28252D] mt-1 truncate">
                  {node.project.title}
                </div>
                <div className="font-mono text-[10px] text-[#536174] mt-0.5 truncate">
                  {node.project.metrics}
                </div>
              </div>

              {/* STAGE 3: ASSESSMENT EVALUATION */}
              <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-left">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#125955] flex items-center gap-1">
                  <Award className="w-3 h-3 text-[#125955]" />
                  <span>03. Assessment</span>
                </span>
                <div className="font-bold text-xs sm:text-sm text-[#28252D] mt-1 truncate">
                  {node.assessment.name}
                </div>
                <div className="font-mono text-[10px] text-[#18794E] font-semibold mt-0.5">
                  {node.assessment.score} • {node.assessment.date}
                </div>
              </div>

              {/* STAGE 4: EVIDENCE RECORD */}
              <div className="p-3.5 rounded-xl bg-[#EBF7F0] border border-[#18794E]/30 text-left">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#18794E] flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#18794E]" />
                  <span>04. Passport Proof</span>
                </span>
                <div className="font-bold text-xs sm:text-sm text-[#28252D] mt-1">
                  {node.evidenceRecord.trustLevel}
                </div>
                <div className="font-mono text-[10px] text-[#536174] mt-0.5">
                  Ref: {node.evidenceRecord.hashOrRef}
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EvidenceFlow;
