"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Target,
  Compass,
  Award,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ChevronRight,
  Milestone,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { ToolsHubNav } from "./ToolsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export type CareerToolTab = "trajectory" | "skill-gap";

interface CompetencyItem {
  id: string;
  name: string;
  category: string;
  priority: "Core Requirement" | "High-Leverage Gap" | "Nice to Have";
  learningHours: number;
}

const TRACK_COMPETENCIES: Record<string, CompetencyItem[]> = {
  backend: [
    { id: "b1", name: "Relational DB Modeling & Query Optimization (PostgreSQL)", category: "Data Layer", priority: "Core Requirement", learningHours: 24 },
    { id: "b2", name: "Distributed Event Streaming (Apache Kafka / RabbitMQ)", category: "Messaging", priority: "High-Leverage Gap", learningHours: 30 },
    { id: "b3", name: "Caching Patterns & Rate Limiting (Redis Cluster)", category: "Performance", priority: "Core Requirement", learningHours: 16 },
    { id: "b4", name: "Service-to-Service Protocols (gRPC & Protobuf)", category: "Networking", priority: "High-Leverage Gap", learningHours: 18 },
    { id: "b5", name: "Container Orchestration (Docker & Kubernetes)", category: "Infrastructure", priority: "Core Requirement", learningHours: 35 },
    { id: "b6", name: "Distributed Tracing & Telemetry (OpenTelemetry)", category: "Observability", priority: "Nice to Have", learningHours: 14 },
  ],
  fullstack: [
    { id: "f1", name: "TypeScript Strict Mode & React Concurrent Patterns", category: "Frontend", priority: "Core Requirement", learningHours: 20 },
    { id: "f2", name: "Next.js App Router & Server Actions Architecture", category: "Framework", priority: "Core Requirement", learningHours: 22 },
    { id: "f3", name: "PostgreSQL & Prisma / Drizzle Relational Migrations", category: "Database", priority: "Core Requirement", learningHours: 25 },
    { id: "f4", name: "REST / GraphQL API Rate Limiting & Auth (JWT / OAuth2)", category: "Security", priority: "High-Leverage Gap", learningHours: 18 },
    { id: "f5", name: "Core Web Vitals & Bundle Optimization", category: "Performance", priority: "High-Leverage Gap", learningHours: 15 },
    { id: "f6", name: "End-to-End CI Testing (Playwright)", category: "Testing", priority: "Nice to Have", learningHours: 12 },
  ],
  cloud: [
    { id: "c1", name: "Infrastructure as Code (Terraform / Pulumi)", category: "Provisioning", priority: "Core Requirement", learningHours: 28 },
    { id: "c2", name: "Kubernetes Production Operations & Helm Charts", category: "Orchestration", priority: "Core Requirement", learningHours: 40 },
    { id: "c3", name: "AWS Networking (VPC, IAM, ALB, Security Groups)", category: "Cloud", priority: "Core Requirement", learningHours: 25 },
    { id: "c4", name: "GitOps & Zero-Downtime Canary Deployments", category: "CI/CD", priority: "High-Leverage Gap", learningHours: 20 },
    { id: "c5", name: "Prometheus Alerting & Grafana SLI/SLO Dashboards", category: "Reliability", priority: "High-Leverage Gap", learningHours: 18 },
    { id: "c6", name: "Linux Kernel Troubleshooting & eBPF Fundamentals", category: "Systems", priority: "Nice to Have", learningHours: 30 },
  ],
};

interface CareerToolsWorkspaceProps {
  initialTab?: CareerToolTab;
}

export function CareerToolsWorkspace({ initialTab = "trajectory" }: CareerToolsWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<CareerToolTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Trajectory Planner State
  const [currentRole, setCurrentRole] = useState("Software Engineer I");
  const [targetRole, setTargetRole] = useState("Senior Distributed Systems Engineer");
  const [experienceLevel, setExperienceLevel] = useState<"student" | "1-2" | "3-5" | "5+">("1-2");
  const [weeklyHours, setWeeklyHours] = useState<number>(10);

  // Skill Gap State
  const [selectedTrack, setSelectedTrack] = useState<"backend" | "fullstack" | "cloud">("backend");
  const [masteredIds, setMasteredIds] = useState<string[]>(["b1", "b3", "f1", "f2", "c3"]);

  const toggleMastery = (id: string) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Trajectory Calculations
  const trajectoryMetrics = useMemo(() => {
    const baseReadiness =
      experienceLevel === "student" ? 38 : experienceLevel === "1-2" ? 64 : experienceLevel === "3-5" ? 82 : 91;

    const monthsEstimate =
      experienceLevel === "student"
        ? weeklyHours >= 15 ? "6 – 9 Months" : "9 – 14 Months"
        : experienceLevel === "1-2"
        ? weeklyHours >= 15 ? "4 – 6 Months" : "6 – 9 Months"
        : experienceLevel === "3-5"
        ? "3 – 5 Months"
        : "1 – 3 Months";

    const phases = [
      {
        phase: "Phase 1: Core Architecture & Production Depth",
        timeline: "Months 1 – 2",
        objective: `Establish rock-solid fundamentals bridging ${currentRole} responsibilities to system-level ownership.`,
        deliverables: [
          "Eliminate blocking bottlenecks in database indexes and transactional boundaries",
          "Author 2 architectural design documents (ADRs) with quantified failure modes",
          "Implement automated integration & load testing scripts in CI",
        ],
      },
      {
        phase: "Phase 2: Scaled Concurrency & Distributed Reliability",
        timeline: "Months 3 – 4",
        objective: `Demonstrate capability to lead cross-service reliability initiatives expected of a ${targetRole}.`,
        deliverables: [
          "Deliver a multi-service asynchronous workflow with idempotent retry handling",
          "Instrument distributed tracing, latency percentiles (p95/p99), and SLO alerts",
          "Conduct post-incident operational reviews with preventative action items",
        ],
      },
      {
        phase: "Phase 3: Cross-Team Technical Stewardship",
        timeline: "Months 5 – 6+",
        objective: "Solidify evidence artifacts, mentorship track record, and interview system defense.",
        deliverables: [
          "Lead technical execution across a cross-functional 3–5 engineer squad",
          "Translate recent architectural wins into verified STAR portfolio case studies",
          "Complete mock system design and behavioral defense evaluations",
        ],
      },
    ];

    return { baseReadiness, monthsEstimate, phases };
  }, [currentRole, targetRole, experienceLevel, weeklyHours]);

  // Skill Gap Calculations
  const trackSkills = TRACK_COMPETENCIES[selectedTrack];
  const gapMetrics = useMemo(() => {
    const total = trackSkills.length;
    const mastered = trackSkills.filter((s) => masteredIds.includes(s.id));
    const missing = trackSkills.filter((s) => !masteredIds.includes(s.id));
    const coveragePct = Math.round((mastered.length / total) * 100);
    const totalGapHours = missing.reduce((sum, s) => sum + s.learningHours, 0);

    return {
      total,
      masteredCount: mastered.length,
      missing,
      coveragePct,
      totalGapHours,
    };
  }, [trackSkills, masteredIds]);

  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      {/* Unified Tools Navigation Hub */}
      <ToolsHubNav activeTab="career" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* ── Header Strip ── */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E9E2FF] p-6 sm:p-8 shadow-xs mb-8 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-[#6941F5]" />
                <span>Career Planning &amp; Competency Assessment</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#17143F] tracking-tight m-0">
                Career Trajectory &amp; Skill Gap Tools
              </h1>
              <p className="text-xs sm:text-sm text-[#51607A] mt-1 max-w-2xl leading-relaxed m-0">
                Model engineering progression ladders, isolate missing technical competencies, and synchronize directly with your Career Twin and Dynamic Roadmap.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/career/twin"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-xs transition-all no-underline"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Open Career Twin</span>
              </Link>
              <Link
                href="/career/roadmap"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#FAF8FF] text-[#17143F] hover:text-[#6941F5] border border-[#E9E2FF] text-xs font-semibold shadow-2xs transition-all no-underline"
              >
                <Milestone className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Full Roadmap</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Workspace Tabs ── */}
        <div className="flex items-center gap-2 mb-8">
          <button
            onClick={() => setActiveTab("trajectory")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "trajectory"
                ? "bg-[#6941F5] text-white shadow-xs"
                : "bg-[#FAF8FF] text-[#51607A] hover:text-[#17143F] border border-[#E9E2FF]"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Career Trajectory Engine</span>
          </button>

          <button
            onClick={() => setActiveTab("skill-gap")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "skill-gap"
                ? "bg-[#6941F5] text-white shadow-xs"
                : "bg-[#FAF8FF] text-[#51607A] hover:text-[#17143F] border border-[#E9E2FF]"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Skill Gap Delta Calculator</span>
          </button>
        </div>

        {/* ── TAB 1: TRAJECTORY ENGINE ── */}
        {activeTab === "trajectory" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            {/* Left Configuration Panel (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
                <h2 className="text-base font-bold text-[#17143F] m-0">
                  Configure Progression Target
                </h2>

                <div>
                  <label className="block text-xs font-semibold text-[#17143F] mb-1">
                    Current Title / Baseline:
                  </label>
                  <input
                    type="text"
                    value={currentRole}
                    onChange={(e) => setCurrentRole(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#17143F] mb-1">
                    Target Seniority / Role:
                  </label>
                  <input
                    type="text"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#17143F] mb-1">
                    Current Industry Tenure:
                  </label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5] transition-all"
                  >
                    <option value="student">Final Year Student / New Grad</option>
                    <option value="1-2">1 – 2 Years Experience</option>
                    <option value="3-5">3 – 5 Years Experience</option>
                    <option value="5+">5+ Years Experience</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#17143F] mb-1.5">
                    Weekly Upskilling Focus: <span className="text-[#6941F5]">{weeklyHours} hrs/week</span>
                  </label>
                  <input
                    type="range"
                    min={4}
                    max={25}
                    step={1}
                    value={weeklyHours}
                    onChange={(e) => setWeeklyHours(Number(e.target.value))}
                    className="w-full accent-[#6941F5] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#51607A] mt-0.5">
                    <span>4 hrs (Light)</span>
                    <span>12 hrs (Focused)</span>
                    <span>25 hrs (Intensive)</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/career/roadmap?role=${encodeURIComponent(targetRole)}`}
                    className="w-full py-2.5 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs no-underline"
                  >
                    <span>Generate Interactive Roadmap</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Ecosystem Bridges */}
              <div className="p-5 rounded-[20px] bg-[#FAF8FF] border border-[#E9E2FF] space-y-2.5">
                <span className="text-xs font-bold text-[#17143F] uppercase tracking-wider block">
                  Integrated Career Platforms
                </span>
                <Link
                  href="/career/skill-passport"
                  className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 text-xs font-medium text-[#17143F] hover:text-[#6941F5] transition-all no-underline group"
                >
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#6941F5]" />
                    <span>Proof of Skill Passport</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-[#51607A] group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/career/missions"
                  className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 text-xs font-medium text-[#17143F] hover:text-[#6941F5] transition-all no-underline group"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#6941F5]" />
                    <span>Adaptive Career Missions</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-[#51607A] group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right Trajectory Analysis (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              {/* Velocity Summary Card */}
              <div className="p-6 rounded-[20px] bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono font-bold text-[#6941F5] uppercase tracking-wider block">
                    Estimated Progression Timeline
                  </span>
                  <h2 className="text-xl font-bold text-[#17143F] mt-0.5 mb-1">
                    {trajectoryMetrics.monthsEstimate}
                  </h2>
                  <p className="text-xs text-[#51607A] m-0">
                    Transitioning from <strong>{currentRole}</strong> to <strong>{targetRole}</strong> at {weeklyHours} hrs/week.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 p-3.5 rounded-2xl bg-white border border-[#E9E2FF]">
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-[#51607A] uppercase block">
                      Baseline Overlap
                    </span>
                    <span className="text-xl font-bold text-[#6941F5] font-mono">
                      {trajectoryMetrics.baseReadiness}%
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#F0ECFF] flex items-center justify-center text-[#6941F5] font-bold text-xs">
                    OK
                  </div>
                </div>
              </div>

              {/* Phase Ladder Cards */}
              <div className="space-y-4">
                {trajectoryMetrics.phases.map((p, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-[#F0ECFF] pb-2.5">
                      <h3 className="text-sm font-bold text-[#17143F] m-0">
                        {p.phase}
                      </h3>
                      <span className="text-[11px] font-mono font-semibold text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-full border border-[#E9E2FF]">
                        {p.timeline}
                      </span>
                    </div>

                    <p className="text-xs text-[#51607A] leading-relaxed m-0">
                      {p.objective}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      {p.deliverables.map((del, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2 text-xs text-[#17143F]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: SKILL GAP DELTA CALCULATOR ── */}
        {activeTab === "skill-gap" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            {/* Left Track Selector & Interactive Checklist (6 cols) */}
            <div className="lg:col-span-6 space-y-5">
              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
                <div>
                  <h2 className="text-base font-bold text-[#17143F] m-0">
                    Select Engineering Track Archetype
                  </h2>
                  <p className="text-xs text-[#51607A] mt-0.5 m-0">
                    Check off capabilities you can verify with production project evidence.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "backend", label: "Backend Infra" },
                    { id: "fullstack", label: "Full-Stack" },
                    { id: "cloud", label: "Cloud & SRE" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTrack(t.id as any)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold text-center transition-all cursor-pointer ${
                        selectedTrack === t.id
                          ? "bg-[#6941F5] text-white shadow-xs"
                          : "bg-[#FAF8FF] text-[#51607A] hover:bg-white border border-[#E9E2FF]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Competency Self-Audit Checklist */}
                <div className="space-y-2.5 pt-2">
                  {trackSkills.map((skill) => {
                    const isChecked = masteredIds.includes(skill.id);
                    return (
                      <div
                        key={skill.id}
                        onClick={() => toggleMastery(skill.id)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                          isChecked
                            ? "bg-[#FAF8FF] border-[#6941F5]/40"
                            : "bg-white border-[#E9E2FF] hover:border-[#6941F5]/30"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                              isChecked
                                ? "bg-[#6941F5] border-[#6941F5] text-white"
                                : "bg-white border-[#CFD7E2]"
                            }`}
                          >
                            {isChecked && <CheckCircle2 className="w-3 h-3" />}
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-[#17143F]">
                              {skill.name}
                            </div>
                            <span className="text-[11px] text-[#51607A]">
                              {skill.category} · Est. {skill.learningHours} hrs to demonstrate
                            </span>
                          </div>
                        </div>

                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 ${
                            isChecked
                              ? "bg-[#FAF8FF] text-[#10B981] font-semibold"
                              : "bg-[#FAF8FF] text-[#C98A1B] font-semibold"
                          }`}
                        >
                          {isChecked ? "Verified" : "Gap"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Computed Gap Analysis (6 cols) */}
            <div className="lg:col-span-6 space-y-5">
              {/* Readiness Score Box */}
              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#F0ECFF] pb-4">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#6941F5] uppercase tracking-wider block">
                      Target Bar Readiness
                    </span>
                    <h2 className="text-xl font-bold text-[#17143F] mt-0.5 m-0">
                      {gapMetrics.coveragePct}% Archetype Match
                    </h2>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-semibold text-[#17143F] block">
                      {gapMetrics.masteredCount} / {gapMetrics.total} Skills
                    </span>
                    <span className="text-[11px] text-[#51607A]">
                      {gapMetrics.totalGapHours} hrs total remediation
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2.5 bg-[#FAF8FF] rounded-full overflow-hidden border border-[#E9E2FF]">
                  <div
                    className="h-full bg-[#6941F5] transition-all duration-300"
                    style={{ width: `${gapMetrics.coveragePct}%` }}
                  />
                </div>

                {/* Prioritized Missing Competencies */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold text-[#17143F] uppercase tracking-wider font-mono m-0">
                    Prioritized Missing Capabilities ({gapMetrics.missing.length})
                  </h3>

                  {gapMetrics.missing.length === 0 ? (
                    <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#10B981]/30 text-xs text-[#17143F] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                      <span>You satisfy 100% of core baseline competencies for this engineering track!</span>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {gapMetrics.missing.map((gap) => (
                        <div
                          key={gap.id}
                          className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-2.5">
                            <XCircle className="w-4 h-4 text-[#E0603F] shrink-0 mt-0.5" />
                            <div>
                              <div className="text-xs font-semibold text-[#17143F]">
                                {gap.name}
                              </div>
                              <div className="text-[11px] text-[#51607A]">
                                {gap.priority} · Recommended sprint: {gap.learningHours} hrs
                              </div>
                            </div>
                          </div>
                          <Link
                            href="/learning/courses"
                            className="text-[11px] font-semibold text-[#6941F5] hover:underline shrink-0"
                          >
                            Find Course →
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#F0ECFF]">
                  <Link
                    href="/career/skill-passport"
                    className="w-full py-2.5 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs no-underline"
                  >
                    <span>Verify Skills in Skill Passport</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
export default CareerToolsWorkspace;
