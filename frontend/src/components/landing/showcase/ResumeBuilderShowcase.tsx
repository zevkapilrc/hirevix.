"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Sliders,
  CheckCircle2,
  ArrowRight,
  Download,
  Eye,
  Type,
  Maximize2,
  Check,
  Sparkles,
  AlignLeft,
  ChevronRight,
  Plus,
  Trash2,
} from "lucide-react";

export function ResumeBuilderShowcase() {
  const [activeSection, setActiveSection] = useState<"experience" | "skills" | "education" | "projects">("experience");
  const [selectedTemplate, setSelectedTemplate] = useState<"classic" | "modern" | "ivy">("classic");
  const [activeBulletIndex, setActiveBulletIndex] = useState<number>(0);

  const sampleBullets = [
    {
      role: "Staff Distributed Systems Engineer",
      company: "Stripe Cloud Platform",
      period: "2021 – Present",
      location: "San Francisco, CA",
      bullets: [
        "Architected high-throughput event streaming engine in Go processing 140k msgs/sec, reducing p99 processing latency from 320ms to 42ms.",
        "Engineered zero-downtime multi-region active-active database failover across 4 AWS availability zones.",
        "Mentored 6 senior and staff engineers on distributed consensus mechanisms and high-throughput cache invalidation.",
      ],
      starFeedback: "Situation & Scale detected · +87% Latency Reduction metric validated · Clean action verb: Architected",
    },
    {
      role: "Senior Backend Infrastructure Engineer",
      company: "FinTech Cloud Solutions",
      period: "2018 – 2021",
      location: "San Francisco, CA",
      bullets: [
        "Re-indexed 14 core PostgreSQL ledger tables, reducing query contention by 48% across 45M daily financial records.",
        "Designed asynchronous settlement worker pools in Python and Redis handling $80M+ daily settlement volume.",
      ],
      starFeedback: "Database scale identified · Quantifiable business impact: 48% query contention drop",
    },
  ];

  return (
    <section id="resume-builder-showcase" className="py-20 sm:py-28 bg-white border-b border-[#E9E2FF] select-none text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5]" />
              <span>Full-Featured Editor</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#17143F] tracking-tight leading-[1.12] font-sans m-0">
              Create a resume that <br className="hidden sm:inline" />
              <span className="text-[#6941F5]">moves you forward.</span>
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#51607A] leading-relaxed m-0">
              Live A4 canvas with deterministic ATS formatting, STAR bullet guidance, and real-time layout validation. Zero guesswork.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/resume/builder"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-sm font-semibold transition-all shadow-md shadow-[#6941F5]/25 hover:shadow-lg no-underline"
            >
              <span>Open Resume Builder</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Large Editorial Application Workstation */}
        <div className="rounded-[24px] bg-[#FAF8FF] border border-[#E9E2FF] shadow-[0_24px_60px_-12px_rgba(23,20,63,0.1)] overflow-hidden">
          
          {/* Top Application Ribbon */}
          <div className="px-5 py-3.5 bg-white border-b border-[#E9E2FF] flex flex-wrap items-center justify-between gap-4">
            {/* Left: Document info */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-xs text-[#17143F] block leading-tight">
                  Alex Chen — Staff Distributed Systems Engineer
                </span>
                <span className="text-[10px] text-[#51607A] font-mono">
                  ATS Verified Format · UTF-8 Plaintext Compatible
                </span>
              </div>
            </div>

            {/* Center: Template Switcher */}
            <div className="flex items-center gap-1.5 bg-[#FAF8FF] p-1 rounded-xl border border-[#E9E2FF] text-xs">
              <span className="text-[10px] font-mono uppercase text-[#51607A] px-2 font-bold hidden sm:inline">
                Template:
              </span>
              <button
                type="button"
                onClick={() => setSelectedTemplate("classic")}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedTemplate === "classic"
                    ? "bg-white text-[#6941F5] shadow-xs font-bold border border-[#E9E2FF]"
                    : "text-[#51607A] hover:text-[#17143F]"
                }`}
              >
                Classic ATS
              </button>
              <button
                type="button"
                onClick={() => setSelectedTemplate("modern")}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedTemplate === "modern"
                    ? "bg-white text-[#6941F5] shadow-xs font-bold border border-[#E9E2FF]"
                    : "text-[#51607A] hover:text-[#17143F]"
                }`}
              >
                Modern Dual
              </button>
              <button
                type="button"
                onClick={() => setSelectedTemplate("ivy")}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedTemplate === "ivy"
                    ? "bg-white text-[#6941F5] shadow-xs font-bold border border-[#E9E2FF]"
                    : "text-[#51607A] hover:text-[#17143F]"
                }`}
              >
                Ivy Serif
              </button>
            </div>

            {/* Right: Layout Stats */}
            <div className="flex items-center gap-3 text-xs">
              <span className="hidden lg:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#10B981] bg-[#E6F7F0] px-2.5 py-1 rounded-full font-semibold">
                <Check className="w-3 h-3 stroke-[3]" /> Single-Page Strict Fit
              </span>
              <Link
                href="/resume/builder"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-semibold text-[#17143F] transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Export PDF</span>
              </Link>
            </div>
          </div>

          {/* Workstation Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
            
            {/* ── LEFT PANE: Section Navigation & Live Content Controls (5 cols) ── */}
            <div className="lg:col-span-5 p-5 sm:p-6 bg-white border-b lg:border-b-0 lg:border-r border-[#E9E2FF] flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                
                {/* Section Navigation Tabs */}
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#51607A] block mb-2">
                    Document Sections
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {[
                      { id: "experience", label: "Experience" },
                      { id: "skills", label: "Skills" },
                      { id: "projects", label: "Projects" },
                      { id: "education", label: "Education" },
                    ].map((sec) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setActiveSection(sec.id as any)}
                        className={`py-2 px-2.5 rounded-xl text-xs font-semibold text-center transition-all cursor-pointer ${
                          activeSection === sec.id
                            ? "bg-[#6941F5] text-white shadow-xs font-bold"
                            : "bg-[#FAF8FF] text-[#51607A] hover:bg-[#F0ECFF] hover:text-[#17143F] border border-[#E9E2FF]"
                        }`}
                      >
                        {sec.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section Content Editor */}
                {activeSection === "experience" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#17143F]">
                        Role 1 of 2: {sampleBullets[0].role}
                      </span>
                      <span className="text-[10px] font-mono text-[#10B981] font-bold bg-[#E6F7F0] px-2 py-0.5 rounded">
                        Full STAR Match
                      </span>
                    </div>

                    {/* Role Entry Card */}
                    <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-3">
                      <div>
                        <div className="text-xs font-bold text-[#17143F]">
                          {sampleBullets[0].role}
                        </div>
                        <div className="text-[11px] text-[#51607A]">
                          {sampleBullets[0].company} · {sampleBullets[0].period}
                        </div>
                      </div>

                      {/* Bullet selector list */}
                      <div className="space-y-2 pt-1">
                        <label className="text-[10px] font-mono uppercase font-bold text-[#51607A] block">
                          Active Bullet Points (Click to inspect)
                        </label>
                        {sampleBullets[0].bullets.map((b, idx) => (
                          <div
                            key={idx}
                            onClick={() => setActiveBulletIndex(idx)}
                            className={`p-2.5 rounded-lg text-xs leading-relaxed transition-all cursor-pointer border ${
                              activeBulletIndex === idx
                                ? "bg-white border-[#6941F5] text-[#17143F] shadow-xs ring-1 ring-[#6941F5]/20 font-medium"
                                : "bg-white/80 border-[#E9E2FF] text-[#51607A] hover:border-[#DDD6FE]"
                            }`}
                          >
                            <span className="font-mono text-[10px] font-bold text-[#6941F5] mr-1.5">
                              0{idx + 1}.
                            </span>
                            {b}
                          </div>
                        ))}
                      </div>

                      {/* Smart In-Editor STAR Bullet Assistance */}
                      <div className="p-3 rounded-xl bg-[#F0ECFF] border border-[#DDD6FE] text-xs space-y-1.5">
                        <div className="flex items-center justify-between text-[#6941F5] font-bold text-[11px]">
                          <span className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 stroke-[3] text-[#10B981]" />
                            <span>Deterministic STAR Telemetry</span>
                          </span>
                          <span className="font-mono text-[10px] bg-white px-2 py-0.5 rounded text-[#6941F5]">
                            Score: 98
                          </span>
                        </div>
                        <p className="text-[11px] text-[#17143F] leading-relaxed m-0 font-medium">
                          {sampleBullets[0].starFeedback}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeSection === "skills" && (
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-[#17143F] block">
                      Categorized Technical Taxonomy
                    </span>
                    <div className="space-y-2 text-xs">
                      <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                        <span className="text-[10px] font-mono uppercase font-bold text-[#51607A] block mb-1">
                          Core Languages
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {["Go", "Rust", "TypeScript", "Python", "SQL"].map((s) => (
                            <span key={s} className="px-2 py-1 rounded bg-white border border-[#E9E2FF] text-[#17143F] text-[11px] font-medium">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                        <span className="text-[10px] font-mono uppercase font-bold text-[#51607A] block mb-1">
                          Distributed Systems &amp; Infra
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {["Kafka", "Kubernetes", "PostgreSQL", "Redis", "Docker", "gRPC"].map((s) => (
                            <span key={s} className="px-2 py-1 rounded bg-white border border-[#E9E2FF] text-[#17143F] text-[11px] font-medium">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeSection === "projects" && (
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-[#17143F] block">
                      Verified Technical Projects
                    </span>
                    <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs space-y-1">
                      <div className="font-bold text-[#17143F]">Distributed Raft Consensus Engine</div>
                      <p className="text-[11px] text-[#51607A]">
                        Implemented leader election and log replication in Go. Verified with Jepsen tests under 30% simulated packet loss.
                      </p>
                      <span className="text-[10px] font-mono text-[#10B981] font-semibold block pt-1">
                        ✓ GitHub Repository Artifact Linked
                      </span>
                    </div>
                  </div>
                )}

                {activeSection === "education" && (
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-[#17143F] block">
                      Education &amp; Credentials
                    </span>
                    <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs">
                      <div className="font-bold text-[#17143F]">B.S. in Computer Science &amp; Systems</div>
                      <div className="text-[11px] text-[#51607A]">University of California, Berkeley · 3.9 GPA</div>
                      <span className="text-[10px] font-mono text-[#6941F5] font-semibold block mt-1">
                        ATS Single-Line Verified
                      </span>
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Micro Actions */}
              <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-between text-xs text-[#51607A]">
                <span className="font-mono text-[11px]">Format: Single-Column Standard</span>
                <span className="font-mono text-[11px] text-[#10B981] font-bold">✓ 0 Parsing Flaws</span>
              </div>
            </div>

            {/* ── RIGHT PANE: Realistic A4 Document Surface Preview (7 cols) ── */}
            <div className="lg:col-span-7 p-6 sm:p-8 bg-[#FAF8FF] flex items-center justify-center">
              <div
                className={`w-full max-w-[520px] bg-white rounded-xl border border-[#E9E2FF] shadow-[0_16px_36px_-6px_rgba(23,20,63,0.12)] p-6 sm:p-8 space-y-4 text-left transition-all ${
                  selectedTemplate === "ivy" ? "font-serif" : "font-sans"
                }`}
              >
                {/* Resume Header */}
                <div className="border-b-2 border-[#17143F] pb-3 text-center sm:text-left">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17143F] tracking-tight m-0">
                    Alex Chen
                  </h1>
                  <p className="text-xs font-semibold text-[#6941F5] mt-1 font-sans">
                    Staff Distributed Systems Engineer
                  </p>
                  <p className="text-[11px] text-[#51607A] mt-1 font-sans">
                    San Francisco, CA &bull; (415) 890-2341 &bull; alex.chen@domain.io &bull; github.com/alexchen
                  </p>
                </div>

                {/* Professional Summary */}
                <div className="space-y-1">
                  <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-[#17143F] border-b border-[#E9E2FF] pb-1">
                    Executive Summary
                  </h3>
                  <p className="text-[11px] text-[#334155] leading-relaxed font-sans">
                    Staff-level systems engineer with 8+ years designing high-throughput distributed event architectures, low-latency streaming pipelines, and fault-tolerant cloud backends. Specialized in Go, Kafka, and database query optimization.
                  </p>
                </div>

                {/* Experience */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-[#17143F] border-b border-[#E9E2FF] pb-1">
                    Work Experience
                  </h3>

                  {sampleBullets.map((exp, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs font-sans">
                        <span className="font-bold text-[#17143F]">{exp.role}</span>
                        <span className="font-mono text-[10px] text-[#51607A]">{exp.period}</span>
                      </div>
                      <div className="text-[11px] text-[#51607A] font-sans">
                        {exp.company} &bull; {exp.location}
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-[11px] text-[#334155] leading-relaxed font-sans">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Technical Skills */}
                <div className="space-y-1 pt-1">
                  <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-[#17143F] border-b border-[#E9E2FF] pb-1">
                    Core Technical Competencies
                  </h3>
                  <p className="text-[11px] text-[#334155] leading-relaxed font-sans">
                    <strong>Languages &amp; Runtimes:</strong> Go, Rust, TypeScript, Python, SQL, C++ <br />
                    <strong>Systems &amp; Storage:</strong> Apache Kafka, PostgreSQL, Redis, Kubernetes, Docker, gRPC, AWS ECS
                  </p>
                </div>

                {/* Document Sub-status */}
                <div className="pt-2 border-t border-[#E9E2FF] flex items-center justify-between text-[10px] text-[#51607A] font-mono">
                  <span>Page 1 of 1 · Strict A4 Guidelines</span>
                  <span className="text-[#10B981] font-semibold">100% Deterministic ATS Compatible</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default ResumeBuilderShowcase;

