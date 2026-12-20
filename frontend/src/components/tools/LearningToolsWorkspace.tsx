"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  BookOpen,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Clock,
  Layers,
} from "lucide-react";
import { ToolsHubNav } from "./ToolsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

interface SprintPlan {
  track: string;
  weeksNeeded: number;
  milestones: { week: string; topic: string; deliverable: string }[];
}

export function LearningToolsWorkspace() {
  const [targetTrack, setTargetTrack] = useState<"distributed" | "frontend" | "cloud">("distributed");
  const [weeklyHours, setWeeklyHours] = useState<number>(10);

  const plan: SprintPlan = useMemo(() => {
    const paceFactor = weeklyHours >= 15 ? 0.75 : weeklyHours >= 10 ? 1 : 1.5;

    if (targetTrack === "frontend") {
      return {
        track: "Frontend Platform & Design Systems",
        weeksNeeded: Math.round(6 * paceFactor),
        milestones: [
          { week: "Weeks 1-2", topic: "TypeScript Strict & Design Tokens", deliverable: "Ship accessible multi-theme UI primitive library with strict ARIA semantics" },
          { week: "Weeks 3-4", topic: "Next.js RSC & Caching Boundaries", deliverable: "Implement streaming server components and optimistic UI mutations" },
          { week: "Weeks 5-6", topic: "Core Web Vitals & Playwright E2E", deliverable: "Benchmark LCP/CLS improvements and integrate automated visual regression suite" },
        ],
      };
    }

    if (targetTrack === "cloud") {
      return {
        track: "Cloud Infrastructure & Site Reliability",
        weeksNeeded: Math.round(8 * paceFactor),
        milestones: [
          { week: "Weeks 1-3", topic: "Terraform IaC & AWS VPC Networking", deliverable: "Provision isolated multi-AZ VPC, private subnets, and IAM role boundaries" },
          { week: "Weeks 4-6", topic: "Kubernetes Production Workloads", deliverable: "Deploy auto-scaling pods with readiness probes, HPA, and Helm releases" },
          { week: "Weeks 7-8", topic: "Observability & Incident Runbooks", deliverable: "Instrument Prometheus alerting and Grafana latency SLO dashboards" },
        ],
      };
    }

    return {
      track: "Distributed Backend & Data Systems",
      weeksNeeded: Math.round(6 * paceFactor),
      milestones: [
        { week: "Weeks 1-2", topic: "PostgreSQL Indexing & Concurrency", deliverable: "Eliminate N+1 queries and benchmark B-Tree vs. GIN index execution plans" },
        { week: "Weeks 3-4", topic: "Redis Distributed Locks & Rate Limiting", deliverable: "Implement token bucket API rate limiter and cache stampede prevention" },
        { week: "Weeks 5-6", topic: "Apache Kafka Event Streaming", deliverable: "Build idempotent consumer workers with dead-letter queue recovery" },
      ],
    };
  }, [targetTrack, weeklyHours]);

  return (
    <div className="min-h-screen bg-page text-ink-950 flex flex-col font-sans selection:bg-primary-50 selection:text-primary-700">
      <ToolsHubNav activeTab="all" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Header */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-surface border border-line p-6 sm:p-8 shadow-level-1 mb-8 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] text-xs font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-primary-600" />
                <span>Continuous Learning &amp; Capstone Planning</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
                Focused Skill Sprint &amp; Capstone Planner
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 mt-1 max-w-2xl leading-relaxed m-0">
                Turn theoretical coursework into concrete production deliverables mapped to your weekly time budget.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/learning/paths"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Explore Learning Paths</span>
              </Link>
              <Link
                href="/learning/courses"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface hover:bg-subtle text-ink-950 hover:text-primary-600 border border-line text-xs font-semibold shadow-2xs transition-all no-underline"
              >
                <BookOpen className="w-3.5 h-3.5 text-primary-600" />
                <span>Verified Courses</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Sprint Configuration & Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-[20px] bg-surface border border-line shadow-level-1 space-y-4">
              <h2 className="text-base font-bold text-ink-950 m-0">
                Design Your Project Sprint
              </h2>

              <div>
                <label className="block text-xs font-semibold text-ink-950 mb-1.5">
                  Target Engineering Domain:
                </label>
                <div className="space-y-1.5">
                  {[
                    { id: "distributed", label: "Distributed Backend & Data Systems" },
                    { id: "frontend", label: "Frontend Platform & Design Systems" },
                    { id: "cloud", label: "Cloud Infrastructure & Site Reliability" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setTargetTrack(item.id as any)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                        targetTrack === item.id
                          ? "bg-[#E8DFF0] text-[#5F4A8B] font-semibold border border-[#5F4A8B]/30"
                          : "bg-[#FFFFFF] text-[#575163] hover:bg-[#F7F5F2] border border-[#E6E1EC]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#28252D] mb-1.5">
                  Weekly Dedicated Learning Hours: <span className="text-[#5F4A8B]">{weeklyHours} hrs/week</span>
                </label>
                <input
                  type="range"
                  min={5}
                  max={25}
                  step={5}
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  className="w-full accent-[#5F4A8B] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#575163] mt-0.5">
                  <span>5 hrs (Evening)</span>
                  <span>15 hrs (Accelerated)</span>
                  <span>25 hrs (Full-Time)</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/learning"
                  className="w-full py-2.5 px-4 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs no-underline"
                >
                  <span>Open Full Learning Ecosystem</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider block">
                  Project-First Curriculum Blueprint
                </span>
                <h2 className="text-xl font-bold text-[#28252D] mt-0.5 m-0">
                  {plan.track}
                </h2>
              </div>
              <div className="text-right shrink-0 p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                <span className="text-[10px] font-mono text-[#575163] uppercase block">
                  Est. Duration
                </span>
                <span className="text-lg font-bold text-[#5F4A8B] font-mono">
                  {plan.weeksNeeded} Weeks
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {plan.milestones.map((m, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#5F4A8B]">
                      {m.week}
                    </span>
                    <span className="text-xs font-bold text-[#28252D]">
                      {m.topic}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-[#575163] pt-1">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#28252D]">Capstone Deliverable: </strong>
                      {m.deliverable}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
export default LearningToolsWorkspace;

