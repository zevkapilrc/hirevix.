"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileSearch,
  CheckCircle2,
  ArrowRight,
  Layers,
  Briefcase,
  RefreshCw,
  FileCheck2,
  Split,
  HelpCircle,
  Copy,
  Check,
} from "lucide-react";
import { ToolsHubNav } from "./ToolsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

interface JdPreset {
  id: string;
  label: string;
  text: string;
}

const JD_PRESETS: JdPreset[] = [
  {
    id: "backend",
    label: "Distributed Backend",
    text: `Senior Distributed Systems Engineer (Backend) at Platform Core.

We are looking for an experienced software engineer with 4+ years in Go or Rust, PostgreSQL query optimization, and Apache Kafka event streaming. You will architect high-throughput transactional APIs sustaining 15,000 requests/sec with 99.99% availability.

Responsibilities:
- Design low-latency microservices with gRPC and Redis distributed caching.
- Refactor database isolation levels and composite indexes in PostgreSQL.
- Deploy containerized workloads on Kubernetes clusters in AWS.

Requirements:
- 4+ years of backend systems development experience.
- Deep understanding of distributed transactions, concurrency primitives, and ACID guarantees.
- Hands-on proficiency with Docker, Kubernetes, and CI/CD pipelines.`,
  },
  {
    id: "fullstack",
    label: "Full-Stack Platform",
    text: `Staff Full-Stack Software Engineer at Nexus Cloud.

We are seeking a product-focused engineer with 5+ years building resilient web platforms using TypeScript, React, Next.js, and Node.js backed by PostgreSQL and Redis.

Responsibilities:
- Own end-to-end architecture for customer-facing workflow portals and REST/GraphQL APIs.
- Optimize Core Web Vitals, bundle sizes, and client-side state synchronization.
- Establish automated Playwright end-to-end test suites inside GitHub Actions CI/CD.

Requirements:
- 5+ years of full-stack engineering with production TypeScript and React 18.
- Solid relational database schema design experience with PostgreSQL.
- Familiarity with AWS infrastructure, Docker containers, and observability tooling.`,
  },
  {
    id: "sre",
    label: "Cloud & SRE",
    text: `Senior Site Reliability & Infrastructure Engineer at Vertex Infra.

Join our core cloud engineering organization to manage multi-region Kubernetes clusters, Terraform infrastructure as code, and observability pipelines across AWS and GCP.

Responsibilities:
- Design zero-downtime deployment pipelines using GitHub Actions, ArgoCD, and Helm.
- Implement Prometheus, Grafana, and OpenTelemetry tracing across 80+ microservices.
- Automate infrastructure provisioning with Terraform modules and Python scripts.

Requirements:
- 4+ years of production DevOps or SRE experience in cloud environments.
- Deep Linux systems administration, VPC networking, and Kubernetes debugging skills.
- Proven experience improving system uptime SLAs and automating incident response.`,
  },
];

export function JDAnalyzerWorkspace() {
  const router = useRouter();
  const [jdText, setJdText] = useState(JD_PRESETS[0].text);
  const [copiedScreeners, setCopiedScreeners] = useState(false);

  // Load JD passed from templates if available
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("hirevix_selected_jd");
      if (stored && stored.trim().length > 20) {
        setJdText(stored);
      }
    }
  }, []);

  const extractedIntelligence = useMemo(() => {
    const text = jdText.toLowerCase();

    const terms = [
      { word: "PostgreSQL / SQL", regex: /\b(postgres(ql)?|sql)\b/gi, type: "Database" },
      { word: "Go (Golang)", regex: /\b(go|golang)\b/gi, type: "Language" },
      { word: "Rust", regex: /\b(rust)\b/gi, type: "Language" },
      { word: "Python", regex: /\b(python|django|fastapi)\b/gi, type: "Language" },
      { word: "TypeScript / JS", regex: /\b(typescript|javascript|node\.?js)\b/gi, type: "Language" },
      { word: "React / Next.js", regex: /\b(react|next\.?js)\b/gi, type: "Frontend" },
      { word: "Kubernetes (K8s)", regex: /\b(kubernetes|k8s|helm|argocd)\b/gi, type: "Infrastructure" },
      { word: "Apache Kafka", regex: /\b(kafka|event streaming)\b/gi, type: "Messaging" },
      { word: "Redis / Caching", regex: /\b(redis|cache|caching)\b/gi, type: "Database / Cache" },
      { word: "Docker / Containers", regex: /\b(docker|containers?|containerized)\b/gi, type: "Infrastructure" },
      { word: "gRPC / Protobuf", regex: /\b(grpc|protobuf)\b/gi, type: "Networking" },
      { word: "REST / GraphQL", regex: /\b(rest|graphql|apis?)\b/gi, type: "API" },
      { word: "Microservices", regex: /\b(microservices?|distributed systems?)\b/gi, type: "Architecture" },
      { word: "ACID / Transactions", regex: /\b(acid|transactions?|isolation levels?|concurrency)\b/gi, type: "Data Integrity" },
      { word: "AWS / Cloud", regex: /\b(aws|cloud|gcp|azure|vpc)\b/gi, type: "Cloud" },
      { word: "Terraform / IaC", regex: /\b(terraform|iac|infrastructure as code)\b/gi, type: "Provisioning" },
      { word: "CI/CD Pipelines", regex: /\b(ci\/cd|pipelines?|github actions)\b/gi, type: "DevOps" },
      { word: "Observability / SLA", regex: /\b(prometheus|grafana|opentelemetry|tracing|uptime|sla|availability)\b/gi, type: "Reliability" },
      { word: "Testing / Playwright", regex: /\b(playwright|e2e|end-to-end|testing)\b/gi, type: "Quality" },
    ];

    const keywords = terms
      .map((t) => {
        const matches = jdText.match(t.regex);
        return {
          word: t.word,
          count: matches ? matches.length : 0,
          type: t.type,
        };
      })
      .filter((k) => k.count > 0)
      .sort((a, b) => b.count - a.count);

    // Experience signal extraction
    const expMatch = jdText.match(/(\d+\+?\s*(?:-\s*\d+)?\s*years?)/i);
    const experienceSignal = expMatch ? expMatch[1] : "Mid-to-Senior Level (Inferred)";

    // Seniority keywords
    const seniorityMatches: string[] = [];
    if (/\bsenior\b/i.test(jdText)) seniorityMatches.push("Senior IC");
    if (/\bstaff\b/i.test(jdText)) seniorityMatches.push("Staff / Principal");
    if (/\barchitect\b/i.test(jdText)) seniorityMatches.push("System Architecture");
    if (/\bownership|lead|mentor\b/i.test(jdText)) seniorityMatches.push("Technical Ownership");

    // Dynamic screeners based on detected skills
    const screeners: string[] = [];
    if (text.includes("sql") || text.includes("postgres")) {
      screeners.push("Describe a query optimization or composite indexing strategy where you resolved lock contention under high concurrency.");
    }
    if (text.includes("kafka") || text.includes("stream") || text.includes("event")) {
      screeners.push("How do you guarantee message ordering and idempotent consumer execution during broker partition failovers?");
    }
    if (text.includes("kubernetes") || text.includes("docker") || text.includes("terraform")) {
      screeners.push("Walk through how you configure pod resource limits, health probes, and zero-downtime deployment rollouts.");
    }
    if (text.includes("react") || text.includes("next") || text.includes("typescript")) {
      screeners.push("How do you diagnose and resolve client-side rendering bottlenecks, hydration mismatches, or Core Web Vitals regressions?");
    }
    if (screeners.length === 0) {
      screeners.push("Walk through the most complex architectural component you designed and maintained in your recent position.");
      screeners.push("How do you evaluate performance bottlenecks and establish predictable reliability SLAs under production traffic?");
    }

    const wordCount = jdText.trim().split(/\s+/).filter(Boolean).length;

    return {
      keywords,
      experienceSignal,
      seniorityMatches,
      screeners,
      wordCount,
      estimatedReadingTime: Math.max(1, Math.round(wordCount / 180)),
    };
  }, [jdText]);

  const handleTailorResume = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_target_jd", jdText);
    }
    router.push("/resume/tailor");
  };

  const handleAuditResume = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_target_jd", jdText);
    }
    router.push("/resume/analyzer");
  };

  const handleCopyScreeners = () => {
    setCopiedScreeners(true);
    navigator.clipboard?.writeText(extractedIntelligence.screeners.map((q, i) => `${i + 1}. ${q}`).join("\n"));
    setTimeout(() => setCopiedScreeners(false), 2000);
  };

  return (
    <div className="min-h-screen bg-page text-ink-950 flex flex-col font-sans selection:bg-primary-50 selection:text-primary-700">
      {/* Unified Tools Navigation Hub */}
      <ToolsHubNav activeTab="jd" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* ── Page Header Strip ── */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-surface border border-line p-6 sm:p-8 shadow-level-1 mb-8 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] text-xs font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-primary-600" />
                <span>Requisition &amp; ATS Intelligence</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
                Universal Job Description &amp; Keyword Analyzer
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 mt-1 max-w-2xl leading-relaxed m-0">
                Deconstruct corporate job specifications into deterministic OCR keyword vectors, hard technical prerequisites, and anticipated technical screen questions.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/templates/job-descriptions"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface hover:bg-subtle text-ink-950 hover:text-primary-600 border border-line text-xs font-semibold shadow-2xs transition-all no-underline"
              >
                <Briefcase className="w-3.5 h-3.5 text-primary-600" />
                <span>Browse JD Templates</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Main Two-Column Analyzer Split ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Left Panel: Paste Input & Presets (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-[20px] bg-surface border border-line shadow-level-1 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-ink-950 m-0">
                  Job Posting Input
                </h2>
                <button
                  onClick={() => setJdText(JD_PRESETS[0].text)}
                  className="text-[11px] font-semibold text-primary-600 hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-0"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Default</span>
                </button>
              </div>

              {/* Sample Preset Switcher */}
              <div>
                <span className="block text-[11px] font-semibold text-[#575163] mb-1.5">
                  Load Sample Requisition:
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {JD_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => setJdText(preset.text)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-[11px] font-medium text-[#28252D] hover:text-[#5F4A8B] transition-all cursor-pointer truncate"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-[#28252D]">
                    Paste Full Job Specification Text:
                  </label>
                  <span className="text-[10px] font-mono text-[#575163]">
                    {extractedIntelligence.wordCount} words · ~{extractedIntelligence.estimatedReadingTime} min read
                  </span>
                </div>
                <textarea
                  rows={12}
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  className="w-full p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] leading-relaxed focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                  placeholder="Paste requirements, responsibilities, and qualifications from LinkedIn, Greenhouse, or Workday..."
                />
              </div>

              {/* Action Buttons connecting into Resume Ecosystem */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  onClick={handleTailorResume}
                  className="py-2.5 px-4 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
                >
                  <Split className="w-3.5 h-3.5" />
                  <span>Tailor Resume to JD</span>
                </button>
                <button
                  onClick={handleAuditResume}
                  className="py-2.5 px-4 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>Audit Match Score</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: Extracted Requirements & Screeners (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Quick Summary Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-[18px] bg-[#FFFFFF] border border-[#E6E1EC]">
                <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider block">
                  Minimum Tenure Signal
                </span>
                <div className="text-sm font-bold text-[#28252D] mt-1">
                  {extractedIntelligence.experienceSignal}
                </div>
              </div>

              <div className="p-4 rounded-[18px] bg-[#FFFFFF] border border-[#E6E1EC]">
                <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider block">
                  Identified Keywords
                </span>
                <div className="text-sm font-bold text-[#28252D] mt-1">
                  {extractedIntelligence.keywords.length} Core Technologies Detected
                </div>
              </div>
            </div>

            {/* Extracted Keyword Matrix */}
            <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E8DFF0] pb-3">
                <div>
                  <h2 className="text-base font-bold text-[#28252D] m-0">
                    Mandatory Technical Keywords & Frequency
                  </h2>
                  <p className="text-xs text-[#575163] m-0 mt-0.5">
                    Terms prioritized by Workday, Greenhouse, and Lever OCR parsers.
                  </p>
                </div>
              </div>

              {extractedIntelligence.keywords.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#575163]">
                  Paste a longer technical job description on the left to extract canonical stack terms and frequency counts.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {extractedIntelligence.keywords.map((kw, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                        <div className="truncate">
                          <span className="text-xs font-bold text-[#28252D] block truncate">
                            {kw.word}
                          </span>
                          <span className="text-[10px] text-[#575163] block">
                            {kw.type}
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] shrink-0">
                        {kw.count}x
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dynamic Interview Screening Questions */}
            <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E8DFF0] pb-3">
                <div>
                  <h2 className="text-base font-bold text-[#28252D] m-0">
                    Anticipated Technical Screening Probes
                  </h2>
                  <p className="text-xs text-[#575163] m-0 mt-0.5">
                    Questions technical hiring managers frequently ask based on this stack.
                  </p>
                </div>
                <button
                  onClick={handleCopyScreeners}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-all cursor-pointer"
                >
                  {copiedScreeners ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                  <span>{copiedScreeners ? "Copied" : "Copy Questions"}</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {extractedIntelligence.screeners.map((q, qIdx) => (
                  <div
                    key={qIdx}
                    className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-start gap-2.5 text-xs text-[#28252D] leading-relaxed"
                  >
                    <HelpCircle className="w-4 h-4 text-[#5F4A8B] shrink-0 mt-0.5" />
                    <span>{q}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/interview/prep"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] hover:underline no-underline"
                >
                  <span>Practice answers in Interview Preparation Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
export default JDAnalyzerWorkspace;

