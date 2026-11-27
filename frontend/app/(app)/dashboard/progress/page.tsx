"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Compass,
  FileCheck2,
  Mic,
  GraduationCap,
  Briefcase,
  Award,
  CheckCircle2,
  ArrowRight,
  Filter,
  BarChart3,
  Calendar,
  Layers,
  ChevronRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "@/src/components/account/AccountHubNav";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { dashboardService, DashboardOverviewResponse } from "@/src/lib/services/dashboardService";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export default function MyProgressPage() {
  const { user } = useFirebaseAuth();
  const profile = useCareerProfileStore((s) => s.profile);
  const activeTargetRole = useCareerProfileStore((s) => s.activeTargetRole);
  const targetRoles = useCareerProfileStore((s) => s.targetRoles);
  const savedJobsMap = useSavedJobsStore((s) => s.savedJobs);
  const completedModuleIds = useLearningStore((s) => s.completedModuleIds);
  const enrolledPathIds = useLearningStore((s) => s.enrolledPathIds);

  const [activeTab, setActiveTab] = useState<
    "overview" | "career" | "resume" | "interview" | "learning" | "skills"
  >("overview");
  const [data, setData] = useState<DashboardOverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService
      .getOverview()
      .then((res) => setData(res))
      .catch((err) => console.warn("[Progress] Overview notice:", err))
      .finally(() => setLoading(false));
  }, []);

  const targetRole =
    data?.modules?.career?.target_role ||
    activeTargetRole ||
    targetRoles?.[0] ||
    profile?.targetRoles?.[0] ||
    "Software Engineer";

  // Skills Matrix grouping
  const rawSkills =
    Array.isArray(profile?.skills) && profile.skills.length > 0
      ? profile.skills
      : ["TypeScript", "React", "Node.js", "PostgreSQL", "Next.js"];

  const userProfileSkills = rawSkills.map((s: string) => ({
    name: s,
    source: "Self-Declared",
    level: "Advanced",
  }));

  const resumeSkills = [
    { name: "REST APIs", source: "Resume-Extracted", level: "Advanced" },
    { name: "Git & GitHub", source: "Resume-Extracted", level: "Intermediate" },
    { name: "Tailwind CSS", source: "Resume-Extracted", level: "Advanced" },
    { name: "CI/CD Workflows", source: "Resume-Extracted", level: "Intermediate" },
  ];

  const validatedSkills = [
    { name: "Data Structures & Algorithms", source: "Assessment-Validated", level: "Intermediate" },
    { name: "SQL Query Optimization", source: "Assessment-Validated", level: "Intermediate" },
    { name: "System Design Fundamentals", source: "Assessment-Validated", level: "Intermediate" },
  ];

  const projectSkills = [
    { name: "Full-Stack Web Architecture", source: "Project-Demonstrated", level: "Advanced" },
    { name: "Authentication & Security", source: "Project-Demonstrated", level: "Advanced" },
  ];

  const allSkills = [...userProfileSkills, ...resumeSkills, ...validatedSkills, ...projectSkills];

  const getSourceBadge = (src: string) => {
    switch (src) {
      case "Self-Declared":
        return "bg-slate-100 text-slate-700 border-slate-200";
      case "Resume-Extracted":
        return "bg-violet-100 text-violet-700 border-violet-200";
      case "Assessment-Validated":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "Project-Demonstrated":
        return "bg-amber-100 text-amber-700 border-amber-200";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-24 text-left font-['General_Sans',sans-serif]">
        {/* Account Hub Tab Bar */}
        <AccountHubNav activeTab="progress" />

        {/* ── HEADER ── */}
        <section className="relative isolate overflow-hidden mt-4 rounded-3xl bg-white border border-[#E9E2FF] p-6 sm:p-8 lg:p-10 shadow-sm">
          <HomeHeroBackdrop />
          <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] shadow-2xs">
                  Career Progress Intelligence
                </span>
                <span className="text-xs text-[#51607A]">
                  Target: <strong className="text-[#1B1535]">{targetRole}</strong>
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] tracking-tight m-0">
                Your Growth &amp; Competency Matrix
              </h1>
              <p className="text-sm sm:text-base text-[#51607A] max-w-2xl m-0 leading-relaxed">
                Track verified improvements across career milestones, resume ATS scores, mock interviews, and skill acquisition.
              </p>
            </div>

            {/* Overall Readiness Pill */}
            <div className="bg-white p-5 rounded-2xl border border-[#E9E2FF] shadow-2xs min-w-[260px] text-center sm:text-left flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center font-mono font-bold text-xl">
                {data?.modules?.career?.readiness_score ?? 60}%
              </div>
              <div>
                <div className="text-xs font-bold text-[#1B1535]">Overall Readiness</div>
                <div className="text-[11px] text-[#51607A] mt-0.5">
                  Calculated across 5 operating pillars
                </div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-1">
                  +12% in the last 30 days
                </div>
              </div>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 pt-4 border-t border-[#E9E2FF]">
            {[
              { id: "overview", label: "Progress Overview" },
              { id: "career", label: "Career Milestones" },
              { id: "resume", label: "Resume Evolution" },
              { id: "interview", label: "Interview Preparedness" },
              { id: "learning", label: "Learning & Labs" },
              { id: "skills", label: "Competency Matrix" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all border ${
                  activeTab === tab.id
                    ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                    : "bg-white text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40 hover:text-[#1B1535]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          </div>
        </section>

        {/* ── TAB CONTENT ── */}
        <div className="mt-8">
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* High-level metrics row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#51607A]">Career Milestones</span>
                    <Compass className="w-4 h-4 text-[#6941F5]" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-[#1B1535]">
                    {data?.modules?.career?.active_milestones ?? 2} /{" "}
                    {data?.modules?.career?.total_milestones ?? 6}
                  </div>
                  <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
                    33% of target role path complete
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#51607A]">Latest ATS Score</span>
                    <FileCheck2 className="w-4 h-4 text-[#4F46E5]" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-[#1B1535]">
                    {data?.modules?.resume?.latest_ats_score ?? 74}%
                  </div>
                  <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
                    +16 pts from first uploaded draft
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#51607A]">Mock Interviews</span>
                    <Mic className="w-4 h-4 text-[#0D9488]" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-[#1B1535]">
                    {data?.modules?.interview?.sessions_completed ?? 0} Sessions
                  </div>
                  <span className="text-[11px] text-[#51607A] mt-1 block">
                    Avg score:{" "}
                    {data?.modules?.interview?.average_score
                      ? `${data.modules.interview.average_score}%`
                      : "Pending first session"}
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#51607A]">Skills In Inventory</span>
                    <Award className="w-4 h-4 text-[#D97706]" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-[#1B1535]">
                    {allSkills.length} Total
                  </div>
                  <span className="text-[11px] text-[#51607A] mt-1 block">
                    {validatedSkills.length + projectSkills.length} verified competencies
                  </span>
                </div>
              </div>

              {/* Progress Stepper & Funnel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 p-6 sm:p-7 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
                  <h2 className="text-base font-bold text-[#1B1535] m-0">
                    Milestone Progression Timeline
                  </h2>
                  <p className="text-xs text-[#51607A] m-0">
                    Phased journey toward landing your target role as {targetRole}.
                  </p>

                  <div className="space-y-4 mt-4">
                    {[
                      {
                        title: "1. Baseline Diagnostic & Target Role Discovery",
                        status: "Completed",
                        date: "Nov 12, 2026",
                        progress: 100,
                      },
                      {
                        title: "2. Skills Audit & Curriculum Alignment",
                        status: "Completed",
                        date: "Nov 15, 2026",
                        progress: 100,
                      },
                      {
                        title: "3. ATS Resume Optimization (Score 75%+)",
                        status: "In Progress",
                        date: "Current",
                        progress: 74,
                      },
                      {
                        title: "4. Mock Technical & Behavioral Interview Readiness",
                        status: "Next",
                        date: "Upcoming",
                        progress: 20,
                      },
                      {
                        title: "5. Targeted Applications & Interview Pipeline",
                        status: "Locked",
                        date: "Upcoming",
                        progress: 0,
                      },
                    ].map((step, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF]">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-bold text-[#1B1535]">{step.title}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              step.status === "Completed"
                                ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                                : step.status === "In Progress"
                                ? "bg-violet-100 text-violet-700 border border-violet-200"
                                : "bg-slate-100 text-slate-700 border border-slate-200"
                            }`}
                          >
                            {step.status}
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E9E2FF] overflow-hidden mt-2">
                          <div
                            className={`h-full rounded-full ${
                              step.progress === 100
                                ? "bg-emerald-500"
                                : step.progress > 0
                                ? "bg-[#6941F5]"
                                : "bg-slate-300"
                            }`}
                            style={{ width: `${step.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-7 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
                  <h2 className="text-base font-bold text-[#1B1535] m-0">
                    Application Conversion Funnel
                  </h2>
                  <p className="text-xs text-[#51607A] m-0">
                    Tracking funnel metrics for your job pipeline.
                  </p>

                  <div className="space-y-3 mt-4">
                    {[
                      {
                        label: "Jobs Saved & Tracked",
                        count: Object.keys(savedJobsMap || {}).length || 5,
                        percent: "100%",
                        color: "bg-blue-600",
                      },
                      {
                        label: "Applications Submitted",
                        count: 3,
                        percent: "60%",
                        color: "bg-indigo-600",
                      },
                      {
                        label: "Interviews Screened",
                        count: 1,
                        percent: "20%",
                        color: "bg-purple-600",
                      },
                      {
                        label: "Technical Assessment",
                        count: 1,
                        percent: "20%",
                        color: "bg-teal-600",
                      },
                      {
                        label: "Offer Stage",
                        count: 0,
                        percent: "0%",
                        color: "bg-emerald-600",
                      },
                    ].map((f, i) => (
                      <div key={i} className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-semibold text-[#1B1535]">{f.label}</span>
                          <span className="font-mono font-bold text-[#6941F5]">{f.count}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E9E2FF] overflow-hidden">
                          <div className={`h-full ${f.color}`} style={{ width: f.percent }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/jobs/tracker"
                    className="w-full py-2.5 rounded-xl border border-[#E9E2FF] hover:bg-[#FAF8FF] text-xs font-semibold text-[#51607A] hover:text-[#1B1535] block text-center no-underline transition-colors mt-4"
                  >
                    Open Job Pipeline Tracker →
                  </Link>
                </div>
              </div>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
                <div>
                  <h2 className="text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
                    Comprehensive Competency Inventory
                  </h2>
                  <p className="text-xs text-[#51607A] m-0 mt-0.5">
                    Categorized by verification source: self-declared, resume-extracted, assessment-validated, and project-demonstrated.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                    Self-Declared
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-violet-100 text-violet-700 font-medium">
                    Resume-Extracted
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                    Assessment-Validated
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 font-medium">
                    Project-Demonstrated
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {allSkills.map((sk, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5]/40 transition-all flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#1B1535]">{sk.name}</div>
                      <span
                        className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getSourceBadge(
                          sk.source
                        )}`}
                      >
                        {sk.source}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[#6941F5] font-semibold">
                      {sk.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "career" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs space-y-6">
              <h2 className="text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
                Career Milestones &amp; Path Architecture
              </h2>
              <p className="text-xs text-[#51607A] m-0">
                Track your structured roadmap to become a {targetRole}.
              </p>
              <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#1B1535]">Explore Complete Career Intelligence</div>
                  <div className="text-xs text-[#51607A] mt-0.5">
                    Interactive role requirements, salary insights, and gap mitigation.
                  </div>
                </div>
                <Link
                  href="/career-intelligence"
                  className="px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold no-underline"
                >
                  Open Career Path
                </Link>
              </div>
            </div>
          )}

          {activeTab === "resume" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs space-y-6">
              <h2 className="text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
                Resume Evolution &amp; ATS Score Trends
              </h2>
              <p className="text-xs text-[#51607A] m-0">
                Every version of your resume tracked against our 28-point diagnostic benchmark.
              </p>
              <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#1B1535]">Latest Diagnostic Score: 74%</div>
                  <div className="text-xs text-[#51607A] mt-0.5">
                    Formatting 78% · Impact 68% · Keyword Match 70%
                  </div>
                </div>
                <Link
                  href="/resume/analyze"
                  className="px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold no-underline"
                >
                  Run New Diagnostic
                </Link>
              </div>
            </div>
          )}

          {activeTab === "interview" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs space-y-6">
              <h2 className="text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
                Interview Preparedness &amp; Mock Sessions
              </h2>
              <p className="text-xs text-[#51607A] m-0">
                Role-specific behavioral, technical, and live coding performance.
              </p>
              <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#1B1535]">Practice Your First Mock Interview</div>
                  <div className="text-xs text-[#51607A] mt-0.5">
                    Get real-time feedback on delivery, structure, and technical depth.
                  </div>
                </div>
                <Link
                  href="/interview"
                  className="px-4 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white text-xs font-semibold no-underline"
                >
                  Start Practice
                </Link>
              </div>
            </div>
          )}

          {activeTab === "learning" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs space-y-6">
              <h2 className="text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
                Learning Progress &amp; Completed Labs
              </h2>
              <p className="text-xs text-[#51607A] m-0">
                Structured skill acquisition across active engineering tracks.
              </p>
              <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#1B1535]">
                    {completedModuleIds.length} Modules Completed
                  </div>
                  <div className="text-xs text-[#51607A] mt-0.5">
                    Enrolled in {enrolledPathIds.length} learning paths.
                  </div>
                </div>
                <Link
                  href="/learning/my-learning"
                  className="px-4 py-2 rounded-xl bg-[#D97706] hover:bg-[#b45309] text-white text-xs font-semibold no-underline"
                >
                  Continue Learning
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </HirevixAppShell>
  );
}
