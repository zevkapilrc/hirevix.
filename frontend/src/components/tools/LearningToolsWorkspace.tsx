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
          { week: "Weeks 1 – 2", topic: "TypeScript Strict & Design Tokens", deliverable: "Ship accessible multi-theme UI primitive library with strict ARIA semantics" },
          { week: "Weeks 3 – 4", topic: "Next.js RSC & Caching Boundaries", deliverable: "Implement streaming server components and optimistic UI mutations" },
          { week: "Weeks 5 – 6", topic: "Core Web Vitals & Playwright E2E", deliverable: "Benchmark LCP/CLS improvements and integrate automated visual regression suite" },
        ],
      };
    }

    if (targetTrack === "cloud") {
      return {
        track: "Cloud Infrastructure & Site Reliability",
        weeksNeeded: Math.round(8 * paceFactor),
        milestones: [
          { week: "Weeks 1 – 3", topic: "Terraform IaC & AWS VPC Networking", deliverable: "Provision isolated multi-AZ VPC, private subnets, and IAM role boundaries" },
          { week: "Weeks 4 – 6", topic: "Kubernetes Production Workloads", deliverable: "Deploy auto-scaling pods with readiness probes, HPA, and Helm releases" },
          { week: "Weeks 7 – 8", topic: "Observability & Incident Runbooks", deliverable: "Instrument Prometheus alerting and Grafana latency SLO dashboards" },
        ],
      };
    }

    return {
      track: "Distributed Backend & Data Systems",
      weeksNeeded: Math.round(6 * paceFactor),
      milestones: [
        { week: "Weeks 1 – 2", topic: "PostgreSQL Indexing & Concurrency", deliverable: "Eliminate N+1 queries and benchmark B-Tree vs. GIN index execution plans" },
        { week: "Weeks 3 – 4", topic: "Redis Distributed Locks & Rate Limiting", deliverable: "Implement token bucket API rate limiter and cache stampede prevention" },
        { week: "Weeks 5 – 6", topic: "Apache Kafka Event Streaming", deliverable: "Build idempotent consumer workers with dead-letter queue recovery" },
      ],
    };
  }, [targetTrack, weeklyHours]);

  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <ToolsHubNav activeTab="all" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Header */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E9E2FF] p-6 sm:p-8 shadow-xs mb-8 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-[#6941F5]" />
                <span>Continuous Learning &amp; Capstone Planning</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#17143F] tracking-tight m-0">
                Focused Skill Sprint &amp; Capstone Planner
              </h1>
              <p className="text-xs sm:text-sm text-[#51607A] mt-1 max-w-2xl leading-relaxed m-0">
                Turn theoretical coursework into concrete production deliverables mapped to your weekly time budget.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/learning/paths"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-xs transition-all no-underline"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Explore Learning Paths</span>
              </Link>
              <Link
                href="/learning/courses"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#FAF8FF] text-[#17143F] hover:text-[#6941F5] border border-[#E9E2FF] text-xs font-semibold shadow-2xs transition-all no-underline"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Verified Courses</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Sprint Configuration & Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
              <h2 className="text-base font-bold text-[#17143F] m-0">
                Design Your Project Sprint
              </h2>

              <div>
                <label className="block text-xs font-semibold text-[#17143F] mb-1.5">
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
                          ? "bg-[#F0ECFF] text-[#6941F5] font-semibold border border-[#6941F5]/30"
                          : "bg-[#FAF8FF] text-[#51607A] hover:bg-white border border-[#E9E2FF]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#17143F] mb-1.5">
                  Weekly Dedicated Learning Hours: <span className="text-[#6941F5]">{weeklyHours} hrs/week</span>
                </label>
                <input
                  type="range"
                  min={5}
                  max={25}
                  step={5}
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  className="w-full accent-[#6941F5] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#51607A] mt-0.5">
                  <span>5 hrs (Evening)</span>
                  <span>15 hrs (Accelerated)</span>
                  <span>25 hrs (Full-Time)</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/learning"
                  className="w-full py-2.5 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs no-underline"
                >
                  <span>Open Full Learning Ecosystem</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="p-6 rounded-[20px] bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-[#6941F5] uppercase tracking-wider block">
                  Project-First Curriculum Blueprint
                </span>
                <h2 className="text-xl font-bold text-[#17143F] mt-0.5 m-0">
                  {plan.track}
                </h2>
              </div>
              <div className="text-right shrink-0 p-3 rounded-xl bg-white border border-[#E9E2FF]">
                <span className="text-[10px] font-mono text-[#51607A] uppercase block">
                  Est. Duration
                </span>
                <span className="text-lg font-bold text-[#6941F5] font-mono">
                  {plan.weeksNeeded} Weeks
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {plan.milestones.map((m, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#6941F5]">
                      {m.week}
                    </span>
                    <span className="text-xs font-bold text-[#17143F]">
                      {m.topic}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-[#51607A] pt-1">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#17143F]">Capstone Deliverable: </strong>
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

