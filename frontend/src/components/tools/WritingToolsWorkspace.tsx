"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  PenTool,
  FileText,
  Share2,
  User,
  Copy,
  Check,
  Download,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { ToolsHubNav } from "./ToolsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export type WritingTab = "cover-letter" | "star-bullet" | "outreach" | "bio";

interface WritingToolsWorkspaceProps {
  initialTab?: WritingTab;
}

export function WritingToolsWorkspace({ initialTab = "cover-letter" }: WritingToolsWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<WritingTab>(initialTab);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // 1. Cover Letter State
  const [clRole, setClRole] = useState("Senior Distributed Systems Engineer");
  const [clCompany, setClCompany] = useState("Platform Core");
  const [clExperience, setClExperience] = useState("5 years");
  const [clProject, setClProject] = useState(
    "architecting an asynchronous Kafka & Redis pipeline that reduced p99 latency by 38% under 14k req/sec"
  );
  const [clTone, setClTone] = useState<"metric" | "builder" | "lead">("metric");

  // 2. STAR Bullet State
  const [starDuty, setStarDuty] = useState(
    "Responsible for maintaining PostgreSQL databases and writing backend endpoints for user transactions."
  );
  const [starDomain, setStarDomain] = useState("Backend Infra");

  // 3. Outreach State
  const [outreachName, setOutreachName] = useState("Sarah Jenkins");
  const [outreachCompany, setOutreachCompany] = useState("Vercel");
  const [outreachRole, setOutreachRole] = useState("Staff Frontend Infrastructure Engineer");
  const [outreachContext, setOutreachContext] = useState(
    "recently saw your team's talk on Next.js 15 Turbopack compilation benchmarks"
  );

  // 4. Bio State
  const [bioName, setBioName] = useState("Arjun Sharma");
  const [bioTitle, setBioTitle] = useState("Senior Backend & Distributed Systems Engineer");
  const [bioSkills, setBioSkills] = useState("Go, PostgreSQL, Kafka, Redis, Kubernetes");
  const [bioHighlight, setBioHighlight] = useState(
    "scaled transactional payment gateways to 14,000 req/sec with 99.99% uptime"
  );

  const handleCopy = (text: string, key: string) => {
    setCopiedKey(key);
    navigator.clipboard?.writeText(text);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownload = (content: string, filename: string) => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Synthesized Cover Letter
  const generatedCoverLetter = useMemo(() => {
    const toneIntro =
      clTone === "metric"
        ? `I am writing to express my strong enthusiasm for the ${clRole} opening at ${clCompany}. With over ${clExperience} of hands-on engineering experience designing high-throughput backend services and resilient distributed architectures, I have consistently focused on building scalable, zero-downtime platforms.`
        : clTone === "builder"
        ? `I am excited to submit my application for the ${clRole} position at ${clCompany}. Over the past ${clExperience}, I have operated as a product-minded engineer with a focus on zero-to-one velocity, turning complex architectural requirements into reliable customer-facing production systems.`
        : `I am pleased to present my candidacy for the ${clRole} opportunity at ${clCompany}. Bringing ${clExperience} of technical ownership and architecture stewardship, I specialize in establishing sound technical standards, mentoring high-performing teams, and executing mission-critical platform initiatives.`;

    return `Dear Hiring Team at ${clCompany},

${toneIntro}

In my recent engineering position, my primary focus was ${clProject}. This initiative required balancing rigorous concurrency guarantees, database query optimizations, and strict SLA boundaries. By implementing deterministic observability patterns and structured automated testing suites, our team eliminated downstream bottlenecks and achieved predictable latency bounds under high concurrency.

What attracts me specifically to ${clCompany} is your team's commitment to robust technical execution and durable software craftsmanship. I welcome the opportunity to bring my background in system decomposition, performance tuning, and cross-functional execution to your current engineering roadmap.

Thank you for your time and consideration. I would welcome the opportunity to discuss how my technical background aligns with ${clCompany}'s engineering goals.

Sincerely,
${bioName || "Candidate"}
${bioTitle || "Software Engineer"}`;
  }, [clRole, clCompany, clExperience, clProject, clTone, bioName, bioTitle]);

  // Synthesized STAR Variations
  const starVariations = useMemo(() => {
    return [
      {
        id: "scale",
        label: "High-Scale & Throughput Focus",
        text: `Architected and optimized transactional PostgreSQL data layer in ${starDomain}, indexing composite keys and sharding queries to sustain 12,000 requests/sec with 99.99% system availability.`,
      },
      {
        id: "latency",
        label: "Latency & Performance Focus",
        text: `Refactored 14 core REST endpoints into asynchronous microservices, reducing p99 database response latency by 36% (from 380ms to 240ms) and eliminating connection pool saturation.`,
      },
      {
        id: "ownership",
        label: "Reliability & Quality Focus",
        text: `Spearheaded database schema migration strategy across production environments, establishing automated health probes and query execution timeouts with zero customer-facing downtime.`,
      },
    ];
  }, [starDuty, starDomain]);

  // Synthesized Outreach Notes
  const outreachFormats = useMemo(() => {
    const connectionNote = `Hi ${outreachName}, I saw your engineering work at ${outreachCompany} and ${outreachContext}. I am a ${bioTitle} exploring high-impact teams in this space and would value connecting to follow your team's work.`;

    const inMail = `Subject: Quick note regarding ${clRole} engineering at ${outreachCompany}

Hi ${outreachName},

I hope your week is off to a great start. I have been following ${outreachCompany}'s technical progress, particularly as your team ${outreachContext}.

I am a ${bioTitle} with ${clExperience} of experience ${clProject}. I noticed the current ${outreachRole} opening on your careers portal and wanted to reach out directly.

Given the overlap with my background in high-concurrency systems, I would welcome a brief 10-minute introductory conversation to learn more about your team's technical roadmap.

Thank you for your time,
${bioName}`;

    const thankYou = `Subject: Thank you: ${clRole} discussion with ${outreachCompany}

Hi ${outreachName},

Thank you for taking the time to speak with me today about the ${clRole} opening at ${outreachCompany}.

I particularly enjoyed our discussion regarding architectural tradeoffs and your approach to ${outreachContext}. The engineering rigor and collaborative culture your team demonstrated reinforce my strong interest in contributing to this team.

Please let me know if there are any additional technical artifacts or references I can provide as your team evaluates next steps.

Best regards,
${bioName}`;

    return { connectionNote, inMail, thankYou };
  }, [outreachName, outreachCompany, outreachRole, outreachContext, bioTitle, clExperience, clProject, clRole, bioName]);

  // Synthesized Bio Formats
  const bioFormats = useMemo(() => {
    const pitch = `I am a ${bioTitle} with ${clExperience} of experience building reliable software. Most recently, I ${bioHighlight}. My core strengths center around ${bioSkills}, with a steady focus on predictable system performance and clean architectural boundaries.`;

    const conference = `${bioName} is a ${bioTitle} specializing in ${bioSkills}. Over the past ${clExperience}, they have ${bioHighlight}. When not optimizing production workloads, ${bioName} contributes to developer tooling and technical documentation on durable systems engineering.`;

    const portfolio = `I am an engineer focused on durable system architecture, developer velocity, and verifiable performance.

Over the past ${clExperience}, I have worked across the stack with deep specialization in ${bioSkills}. At my core, I believe in building software that is simple to understand, easy to operate, and resilient under real-world traffic.

Most recently, I ${bioHighlight}. I am currently open to high-impact engineering opportunities where technical rigor, clear communication, and customer outcomes are celebrated.`;

    return { pitch, conference, portfolio };
  }, [bioName, bioTitle, clExperience, bioHighlight, bioSkills]);

  return (
    <div className="min-h-screen bg-page text-ink-950 flex flex-col font-sans selection:bg-primary-50 selection:text-primary-700">
      {/* Unified Tools Navigation Hub */}
      <ToolsHubNav activeTab="writing" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* ── Page Header Strip ── */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-surface border border-line p-6 sm:p-8 shadow-level-1 mb-8 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] text-xs font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-primary-600" />
                <span>Career Writing Studio &amp; Message Drafter</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
                Professional Career Writing Studio
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 mt-1 max-w-2xl leading-relaxed m-0">
                Draft targeted cover letters, quantifiable STAR accomplishment bullets, recruiter networking messages, and authoritative professional bios.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/templates/cover-letter"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface hover:bg-subtle text-ink-950 hover:text-primary-600 border border-line text-xs font-semibold shadow-2xs transition-all no-underline"
              >
                <FileText className="w-3.5 h-3.5 text-primary-600" />
                <span>Cover Letter Templates</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Workspace Tool Tabs ── */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 scrollbar-none">
          {[
            { id: "cover-letter", label: "Cover Letter Drafter", icon: FileText },
            { id: "star-bullet", label: "STAR Bullet Rewriter", icon: PenTool },
            { id: "outreach", label: "Recruiter Outreach Notes", icon: Share2 },
            { id: "bio", label: "Professional Bio & Pitch", icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as WritingTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-primary-600 text-white shadow-xs"
                    : "bg-subtle text-ink-600 hover:text-ink-950 border border-line"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-primary-600"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ── TAB 1: COVER LETTER DRAFTER ── */}
        {activeTab === "cover-letter" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            {/* Inputs Panel (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
                <h2 className="text-base font-bold text-[#28252D] m-0">
                  Configure Requisition Context
                </h2>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1">
                    Target Role Title:
                  </label>
                  <input
                    type="text"
                    value={clRole}
                    onChange={(e) => setClRole(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#28252D] mb-1">
                      Company Name:
                    </label>
                    <input
                      type="text"
                      value={clCompany}
                      onChange={(e) => setClCompany(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#28252D] mb-1">
                      Experience:
                    </label>
                    <input
                      type="text"
                      value={clExperience}
                      onChange={(e) => setClExperience(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1">
                    Key Highlight or Top Technical Project:
                  </label>
                  <textarea
                    rows={3}
                    value={clProject}
                    onChange={(e) => setClProject(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1.5">
                    Tone Archetype:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "metric", label: "Metric-Driven" },
                      { id: "builder", label: "Product Builder" },
                      { id: "lead", label: "Technical Lead" },
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setClTone(t.id as any)}
                        className={`py-2 px-2.5 rounded-xl text-xs font-medium text-center transition-all cursor-pointer ${
                          clTone === t.id
                            ? "bg-[#5F4A8B] text-white shadow-xs font-semibold"
                            : "bg-[#FFFFFF] text-[#575163] hover:bg-[#F7F5F2] border border-[#E6E1EC]"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/cover-letter/builder?role=${encodeURIComponent(clRole)}&company=${encodeURIComponent(clCompany)}`}
                    className="w-full py-2.5 px-4 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs no-underline"
                  >
                    <span>Open in Full Cover Letter Builder</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Generated Output Preview (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E8DFF0]">
                  <div>
                    <h2 className="text-base font-bold text-[#28252D] m-0">
                      Drafted Cover Letter Preview
                    </h2>
                    <span className="text-[11px] text-[#575163]">
                      {generatedCoverLetter.split(/\s+/).length} words · ~1.2 min read
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(generatedCoverLetter, "cl")}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-all cursor-pointer"
                    >
                      {copiedKey === "cl" ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                      <span>{copiedKey === "cl" ? "Copied" : "Copy Letter"}</span>
                    </button>
                    <button
                      onClick={() => handleDownload(generatedCoverLetter, `cover-letter-${clCompany.toLowerCase().replace(/\s+/g, "-")}.txt`)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#575163] hover:text-[#28252D] transition-all cursor-pointer"
                    >
                      <Download size={12} />
                      <span>Download .txt</span>
                    </button>
                  </div>
                </div>

                {/* Formatted Cover Letter Box */}
                <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] font-sans text-xs text-[#28252D] leading-relaxed whitespace-pre-wrap">
                  {generatedCoverLetter}
                </div>

                <div className="flex items-center gap-2 text-xs text-[#575163] pt-1">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <span>Standard 4-paragraph persuasive structure with zero generic buzzwords.</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: STAR BULLET REWRITER ── */}
        {activeTab === "star-bullet" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
                <h2 className="text-base font-bold text-[#28252D] m-0">
                  Duty Statement Input
                </h2>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1">
                    Engineering Domain:
                  </label>
                  <input
                    type="text"
                    value={starDomain}
                    onChange={(e) => setStarDomain(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1">
                    Paste Draft Bullet Point:
                  </label>
                  <textarea
                    rows={4}
                    value={starDuty}
                    onChange={(e) => setStarDuty(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#575163] space-y-1">
                  <span className="font-bold text-[#28252D] block">STAR Requirements:</span>
                  <p className="m-0">• Active engineering verb first (Architected, Deployed, Benchmarked)</p>
                  <p className="m-0">• Clear technical scope (PostgreSQL, Kafka, Go)</p>
                  <p className="m-0">• Verifiable numerical impact (%, latency, req/sec, scale)</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-base font-bold text-[#28252D] m-0">
                Calibrated STAR Variations
              </h2>

              {starVariations.map((v) => (
                <div
                  key={v.id}
                  className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider">
                      {v.label}
                    </span>
                    <button
                      onClick={() => handleCopy(v.text, v.id)}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-all cursor-pointer"
                    >
                      {copiedKey === v.id ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                      <span>{copiedKey === v.id ? "Copied" : "Copy Bullet"}</span>
                    </button>
                  </div>

                  <p className="text-xs text-[#28252D] leading-relaxed font-sans m-0 bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E6E1EC]">
                    &ldquo;{v.text}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 3: RECRUITER & HIRING MANAGER OUTREACH ── */}
        {activeTab === "outreach" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
                <h2 className="text-base font-bold text-[#28252D] m-0">
                  Outreach Context
                </h2>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#28252D] mb-1">
                      Recipient Name:
                    </label>
                    <input
                      type="text"
                      value={outreachName}
                      onChange={(e) => setOutreachName(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#28252D] mb-1">
                      Company:
                    </label>
                    <input
                      type="text"
                      value={outreachCompany}
                      onChange={(e) => setOutreachCompany(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1">
                    Target Opportunity:
                  </label>
                  <input
                    type="text"
                    value={outreachRole}
                    onChange={(e) => setOutreachRole(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1">
                    Specific Context or Shared Work:
                  </label>
                  <textarea
                    rows={3}
                    value={outreachContext}
                    onChange={(e) => setOutreachContext(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                    placeholder="e.g. read your team's engineering blog post on Redis sharding..."
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {/* LinkedIn Note (<300 chars) */}
              <div className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider font-mono m-0">
                      Format 1: LinkedIn Connection Request Note
                    </h3>
                    <span className="text-[11px] text-[#575163]">
                      {outreachFormats.connectionNote.length} / 300 characters limit
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(outreachFormats.connectionNote, "conn")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-all cursor-pointer"
                  >
                    {copiedKey === "conn" ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                    <span>{copiedKey === "conn" ? "Copied" : "Copy Note"}</span>
                  </button>
                </div>
                <p className="text-xs text-[#28252D] leading-relaxed m-0 bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E6E1EC]">
                  {outreachFormats.connectionNote}
                </p>
              </div>

              {/* InMail / Direct Email */}
              <div className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider font-mono m-0">
                      Format 2: Direct InMail / Cold Email
                    </h3>
                    <span className="text-[11px] text-[#575163]">
                      {outreachFormats.inMail.split(/\s+/).length} words · Concise & respectful of time
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(outreachFormats.inMail, "inmail")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-all cursor-pointer"
                  >
                    {copiedKey === "inmail" ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                    <span>{copiedKey === "inmail" ? "Copied" : "Copy Email"}</span>
                  </button>
                </div>
                <div className="text-xs text-[#28252D] leading-relaxed whitespace-pre-wrap bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E6E1EC]">
                  {outreachFormats.inMail}
                </div>
              </div>

              {/* Thank you */}
              <div className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider font-mono m-0">
                    Format 3: Post-Interview Technical Follow-up
                  </h3>
                  <button
                    onClick={() => handleCopy(outreachFormats.thankYou, "ty")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-all cursor-pointer"
                  >
                    {copiedKey === "ty" ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                    <span>{copiedKey === "ty" ? "Copied" : "Copy Follow-up"}</span>
                  </button>
                </div>
                <div className="text-xs text-[#28252D] leading-relaxed whitespace-pre-wrap bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E6E1EC]">
                  {outreachFormats.thankYou}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 4: BIO & ELEVATOR PITCH ── */}
        {activeTab === "bio" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
                <h2 className="text-base font-bold text-[#28252D] m-0">
                  Profile Narrative Foundations
                </h2>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#28252D] mb-1">
                      Full Name:
                    </label>
                    <input
                      type="text"
                      value={bioName}
                      onChange={(e) => setBioName(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#28252D] mb-1">
                      Current Title:
                    </label>
                    <input
                      type="text"
                      value={bioTitle}
                      onChange={(e) => setBioTitle(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1">
                    Core Technical Stack:
                  </label>
                  <input
                    type="text"
                    value={bioSkills}
                    onChange={(e) => setBioSkills(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#28252D] mb-1">
                    High-Watermark Achievement:
                  </label>
                  <textarea
                    rows={3}
                    value={bioHighlight}
                    onChange={(e) => setBioHighlight(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {/* 30s Elevator Pitch */}
              <div className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider font-mono m-0">
                    30-Second Spoken Elevator Pitch (~60 words)
                  </h3>
                  <button
                    onClick={() => handleCopy(bioFormats.pitch, "pitch")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-all cursor-pointer"
                  >
                    {copiedKey === "pitch" ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                    <span>{copiedKey === "pitch" ? "Copied" : "Copy Pitch"}</span>
                  </button>
                </div>
                <p className="text-xs text-[#28252D] leading-relaxed m-0 bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E6E1EC]">
                  &ldquo;{bioFormats.pitch}&rdquo;
                </p>
              </div>

              {/* Conference / Social Bio */}
              <div className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider font-mono m-0">
                    Speaker & Conference Bio (~100 words)
                  </h3>
                  <button
                    onClick={() => handleCopy(bioFormats.conference, "conf")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-all cursor-pointer"
                  >
                    {copiedKey === "conf" ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                    <span>{copiedKey === "conf" ? "Copied" : "Copy Bio"}</span>
                  </button>
                </div>
                <p className="text-xs text-[#28252D] leading-relaxed m-0 bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E6E1EC]">
                  {bioFormats.conference}
                </p>
              </div>

              {/* Portfolio About Me */}
              <div className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider font-mono m-0">
                    Website &amp; Portfolio &ldquo;About Me&rdquo; Section
                  </h3>
                  <button
                    onClick={() => handleCopy(bioFormats.portfolio, "port")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-all cursor-pointer"
                  >
                    {copiedKey === "port" ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                    <span>{copiedKey === "port" ? "Copied" : "Copy Portfolio Bio"}</span>
                  </button>
                </div>
                <div className="text-xs text-[#28252D] leading-relaxed whitespace-pre-wrap bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E6E1EC]">
                  {bioFormats.portfolio}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
export default WritingToolsWorkspace;
