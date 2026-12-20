"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Maximize2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Eye,
  SlidersHorizontal,
} from "lucide-react";

export interface ResumePreviewAnnotation {
  id: string;
  section: string;
  tag: string;
  type: "good" | "improve" | "neutral";
  message: string;
  originalText?: string;
  suggestedText?: string;
}

export interface ResumePreviewFrameProps {
  title?: string;
  candidateName?: string;
  roleTitle?: string;
  institution?: string;
  summary?: string;
  experienceItems?: {
    role: string;
    company: string;
    period: string;
    bullets: string[];
  }[];
  skills?: string[];
  annotations?: ResumePreviewAnnotation[];
  atsScore?: number;
  highlightedSection?: string;
  showToolbar?: boolean;
  onUseTemplate?: () => void;
  ctaHref?: string;
  ctaLabel?: string;
  className?: string;
}

/**
 * ResumePreviewFrame
 * Premium, realistic document mockup frame for displaying verified resume manuscripts,
 * ATS diagnostics, margin annotations, and template previews with crisp typography.
 */
export function ResumePreviewFrame({
  title = "Standard ATS Single-Column",
  candidateName = "Alex Mercer",
  roleTitle = "Staff Platform Engineer",
  institution = "IIIT Bangalore · B.Tech CSE",
  summary = "Software engineer specializing in high-throughput distributed systems, event-driven pipelines, and cloud architecture with verified production impact.",
  experienceItems = [
    {
      role: "Lead Systems Engineer",
      company: "CloudScale Infra",
      period: "2023 - Present",
      bullets: [
        "Architected distributed event ingestion service handling 45,000 req/sec with 99.98% availability.",
        "Reduced p99 API query latency by 42% through Redis vector caching and PostgreSQL indexing.",
        "Mentored 6 junior engineers on deterministic ATS compliance and automated CI/CD deployment pipelines.",
      ],
    },
    {
      role: "Full-Stack Engineer",
      company: "FinTech Velocity",
      period: "2021 - 2023",
      bullets: [
        "Engineered real-time UPI transaction reconciliation system resolving ₹4.2M daily transaction volume.",
        "Built responsive Next.js analytics dashboard utilized by 1,200 merchant administrators.",
      ],
    },
  ],
  skills = [
    "TypeScript",
    "React",
    "Next.js",
    "Python",
    "PostgreSQL",
    "Docker",
    "Kubernetes",
    "System Design",
  ],
  annotations = [],
  atsScore = 91,
  highlightedSection,
  showToolbar = true,
  onUseTemplate,
  ctaHref,
  ctaLabel = "Use this format",
  className = "",
}: ResumePreviewFrameProps) {
  const [activeAnnotation, setActiveAnnotation] = useState<string | null>(
    annotations[0]?.id || null
  );

  return (
    <div
      className={`w-full bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-[0_12px_36px_rgba(16,40,68,0.06)] overflow-hidden flex flex-col text-left ${className}`}
    >
      {/* Top Paper Metadata Bar */}
      {showToolbar && (
        <div className="px-4 py-3 bg-[#FFFFFF] border-b border-[#E6E1EC] flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#1F8A5B]" />
            <span className="font-semibold text-[#28252D] truncate">{title}</span>
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-[#536174] bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-0.5 rounded">
              <ShieldCheck className="w-3 h-3 text-[#17143F]" />
              ATS Parsed
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {atsScore !== undefined && (
              <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EBF7F0] text-[#18794E] border border-[#18794E]/20">
                ATS {atsScore}/100
              </span>
            )}
            {ctaHref && (
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-1 font-semibold text-xs text-[#17143F] hover:text-[#575163] no-underline px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs transition-colors"
              >
                <span>{ctaLabel}</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Main Paper Workspace */}
      <div className="p-6 sm:p-8 bg-[#FFFFFF] relative selection:bg-[#E2EAF4]">
        {/* Subtle Paper Header */}
        <div className="border-b border-[#E6E1EC] pb-4 mb-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="font-bold text-xl sm:text-2xl text-[#28252D] tracking-tight m-0">
              {candidateName}
            </h3>
            <div className="font-mono text-xs text-[#536174]">
              alex.mercer@gmail.com • +91 98765 43210 • Bengaluru, India
            </div>
          </div>
          <div className="font-medium text-xs sm:text-sm text-[#17143F] mt-1">
            {roleTitle} • {institution}
          </div>
        </div>

        {/* Executive Summary */}
        <div className="mb-5 space-y-1">
          <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#758196] border-b border-[#F4F6F9] pb-1">
            Professional Summary
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#536174] leading-relaxed m-0">
            {summary}
          </p>
        </div>

        {/* Experience Section */}
        <div className="mb-5 space-y-3">
          <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#758196] border-b border-[#F4F6F9] pb-1">
            Work Experience
          </div>
          {experienceItems.map((exp, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-baseline justify-between text-xs">
                <span className="font-semibold text-[#28252D]">
                  {exp.role} — <span className="font-normal text-[#536174]">{exp.company}</span>
                </span>
                <span className="font-mono text-[11px] text-[#758196]">{exp.period}</span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-[#536174] leading-normal m-0">
                {exp.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="m-0">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <div className="space-y-1.5">
          <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#758196] border-b border-[#F4F6F9] pb-1">
            Core Competencies &amp; Technical Skills
          </div>
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {skills.map((skill, sIdx) => (
              <span
                key={sIdx}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F7F5F2] text-[#28252D] border border-[#E6E1EC]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Marginal Annotations if present */}
        {annotations.length > 0 && (
          <div className="mt-6 pt-4 border-t border-[#E6E1EC] space-y-2">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#17143F] flex items-center gap-1.5">
              <SlidersHorizontal className="w-3 h-3 text-[#17143F]" />
              <span>ATS Auditor Annotations ({annotations.length})</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {annotations.map((ann) => (
                <div
                  key={ann.id}
                  onClick={() => setActiveAnnotation(ann.id)}
                  className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                    activeAnnotation === ann.id
                      ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-2xs"
                      : "bg-[#FFFFFF] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold text-[#28252D]">{ann.section}</span>
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                        ann.type === "good"
                          ? "bg-[#EBF7F0] text-[#18794E]"
                          : "bg-[#FEF3F2] text-[#B42318]"
                      }`}
                    >
                      {ann.tag}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#536174] leading-relaxed m-0">
                    {ann.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumePreviewFrame;
