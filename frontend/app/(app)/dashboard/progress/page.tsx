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
import {
  VisualizationCard,
  ChartHeader,
  ScoreIndicator,
  ProgressIndicator,
  PremiumBarChart,
  HIREVIX_VIZ_PALETTE,
} from "@/src/components/visualizations";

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

  // Skills Matrix derived strictly from recorded user & resume data
  const profileSkillsList = Array.isArray(profile?.skills) ? profile.skills : [];
  const userProfileSkills = profileSkillsList.map((s: string) => ({
    name: s,
    source: "Self-Declared",
    level: "Profile",
  }));

  const resumeExtractedList: string[] = Array.isArray((profile as any)?.resumeSkills)
    ? (profile as any).resumeSkills
    : [];
  const resumeSkills = resumeExtractedList.map((s: string) => ({
    name: s,
    source: "Resume-Extracted",
    level: "Extracted",
  }));

  const validatedList: string[] = Array.isArray((profile as any)?.verifiedSkills)
    ? (profile as any).verifiedSkills
    : [];
  const validatedSkills = validatedList.map((s: string) => ({
    name: s,
    source: "Assessment-Validated",
    level: "Verified",
  }));

  const projectSkills: { name: string; source: string; level: string }[] = [];

  const allSkills = [...userProfileSkills, ...resumeSkills, ...validatedSkills];

  const careerReadinessScore =
    typeof data?.modules?.career?.readiness_score === "number"
      ? data.modules.career.readiness_score
      : typeof profile?.careerReadiness === "number"
      ? profile.careerReadiness
      : null;

  const activeMilestones = data?.modules?.career?.active_milestones ?? 0;
  const totalMilestones = data?.modules?.career?.total_milestones ?? 0;
  const milestonePct =
    totalMilestones > 0 ? Math.round((activeMilestones / totalMilestones) * 100) : 0;

  const latestAtsScore =
    typeof data?.modules?.resume?.latest_ats_score === "number"
      ? data.modules.resume.latest_ats_score
      : null;

  const savedJobsArr = Object.values(savedJobsMap || {});
  const appliedJobsCount = savedJobsArr.filter((j: any) =>
    ["applied", "submitted", "interview", "offer"].includes(String(j?.status || "").toLowerCase())
  ).length;
  const interviewStageCount = savedJobsArr.filter((j: any) =>
    ["interview", "offer"].includes(String(j?.status || "").toLowerCase())
  ).length;
  const offerStageCount = savedJobsArr.filter(
    (j: any) => String(j?.status || "").toLowerCase() === "offer"
  ).length;

  const getSourceBadge = (src: string) => {
    switch (src) {
      case "Self-Declared":
        return "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]";
      case "Resume-Extracted":
        return "bg-[#E8DFF0] text-forest-700 border-sage-200";
      case "Assessment-Validated":
        return "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]";
      case "Project-Demonstrated":
        return "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]/35";
      default:
        return "bg-[#FFFFFF] text-[#575163]";
    }
  };

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-24 text-left font-sans">
        {/* Account Hub Tab Bar */}
        <AccountHubNav activeTab="progress" />

        {/* ── HEADER ── */}
        <section className="relative isolate overflow-hidden mt-4 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-8 lg:p-10 shadow-sm">
          <HomeHeroBackdrop />
          <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] shadow-2xs">
                  Career Progress Intelligence
                </span>
                <span className="text-xs text-[#575163]">
                  Target: <strong className="text-[#28252D]">{targetRole}</strong>
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[#28252D] tracking-tight m-0">
                Your Growth &amp; Competency Matrix
              </h1>
              <p className="text-sm sm:text-base text-[#575163] max-w-2xl m-0 leading-relaxed">
                Track verified improvements across career milestones, resume ATS scores, mock interviews, and skill acquisition.
              </p>
            </div>

            {/* Overall Readiness Dial */}
            <div className="bg-[#F7FAF9] p-4 rounded-2xl border border-[#E6E1EC] flex items-center gap-4">
              <ScoreIndicator
                score={careerReadinessScore}
                maxScore={100}
                size={76}
                variant="ring"
                showPercentage
              />
              <div>
                <div className="font-heading text-sm font-semibold text-[#28252D]">
                  Overall Readiness
                </div>
                <div className="text-xs text-[#7E778B] mt-0.5">
                  Calculated from recorded milestones, ATS score, and interview runs
                </div>
              </div>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 pt-4 border-t border-[#E6E1EC]">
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
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                    : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40 hover:text-[#28252D]"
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
                <VisualizationCard className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#7E778B]">
                      Career Milestones
                    </span>
                    <Compass className="w-4 h-4 text-[#5F4A8B]" />
                  </div>
                  <div
                    data-numeric="true"
                    className="type-dashboard-number text-2xl font-semibold font-sans text-[#28252D] tabular-nums"
                  >
                    {activeMilestones} / {totalMilestones}
                  </div>
                  <ProgressIndicator
                    value={totalMilestones > 0 ? milestonePct : null}
                    max={100}
                    size="sm"
                    helperText={
                      totalMilestones > 0
                        ? `${milestonePct}% of target role path`
                        : "Select a target roadmap"
                    }
                  />
                </VisualizationCard>

                <VisualizationCard className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#7E778B]">
                      Latest ATS Score
                    </span>
                    <FileCheck2 className="w-4 h-4 text-[#5F4A8B]" />
                  </div>
                  <div
                    data-numeric="true"
                    className="type-dashboard-number text-2xl font-semibold font-sans text-[#28252D] tabular-nums"
                  >
                    {latestAtsScore !== null ? `${latestAtsScore}%` : "—"}
                  </div>
                  <ProgressIndicator
                    value={latestAtsScore}
                    max={100}
                    size="sm"
                    helperText={
                      latestAtsScore !== null
                        ? "From latest saved ATS scan"
                        : "Run an ATS scan to score"
                    }
                  />
                </VisualizationCard>

                <VisualizationCard className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#7E778B]">
                      Mock Interviews
                    </span>
                    <Mic className="w-4 h-4 text-[#0F766E]" />
                  </div>
                  <div
                    data-numeric="true"
                    className="type-dashboard-number text-2xl font-semibold font-sans text-[#28252D] tabular-nums"
                  >
                    {data?.modules?.interview?.sessions_completed ?? 0} Sessions
                  </div>
                  <span className="text-xs text-[#7E778B] block">
                    Avg score:{" "}
                    {typeof data?.modules?.interview?.average_score === "number"
                      ? `${data.modules.interview.average_score}%`
                      : "Pending first session"}
                  </span>
                </VisualizationCard>

                <VisualizationCard className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#7E778B]">
                      Skills In Inventory
                    </span>
                    <Award className="w-4 h-4 text-[#5F4A8B]" />
                  </div>
                  <div
                    data-numeric="true"
                    className="type-dashboard-number text-2xl font-semibold font-sans text-[#28252D] tabular-nums"
                  >
                    {allSkills.length} Total
                  </div>
                  <span className="text-xs text-[#7E778B] block">
                    {validatedSkills.length} verified assessments
                  </span>
                </VisualizationCard>
              </div>

              {/* Progress Stepper & Funnel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 p-6 sm:p-7 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
                  <h2 className="text-base font-bold text-[#28252D] m-0">
                    Milestone Progression Timeline
                  </h2>
                  <p className="text-xs text-[#575163] m-0">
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
                      <div key={idx} className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC]">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-bold text-[#28252D]">{step.title}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              step.status === "Completed"
                                ? "bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]"
                                : step.status === "In Progress"
                                ? "bg-[#E8DFF0] text-forest-700 border border-sage-200"
                                : "bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC]"
                            }`}
                          >
                            {step.status}
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E8DFF0] overflow-hidden mt-2">
                          <div
                            className={`h-full rounded-full ${
                              step.progress === 100
                                ? "bg-emerald-500"
                                : step.progress > 0
                                ? "bg-[#5F4A8B]"
                                : "bg-slate-300"
                            }`}
                            style={{ width: `${step.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <VisualizationCard className="lg:col-span-5 space-y-4" ariaLabel="Application Conversion Funnel">
                  <ChartHeader
                    eyebrow="LIVE JOB PIPELINE"
                    title="Application Conversion Funnel"
                    subtitle="Counts computed strictly from your tracked job pipeline."
                    provenance="Verified Evidence"
                  />

                  <PremiumBarChart
                    data={
                      savedJobsArr.length > 0
                        ? [
                            { label: "Saved & Tracked", value: savedJobsArr.length, color: HIREVIX_VIZ_PALETTE.primary },
                            { label: "Applications Submitted", value: appliedJobsCount, color: HIREVIX_VIZ_PALETTE.cobalt },
                            { label: "Interviews Reached", value: interviewStageCount, color: HIREVIX_VIZ_PALETTE.teal },
                            { label: "Offers", value: offerStageCount, color: HIREVIX_VIZ_PALETTE.amber },
                          ]
                        : []
                    }
                    layout="horizontal"
                    primaryLabel="Jobs"
                    emptyTitle="No applications tracked yet"
                    emptyDescription="Save or track jobs in the Job Hub to visualize your conversion funnel."
                    height={160}
                  />

                  <Link
                    href="/jobs/tracker"
                    className="w-full py-2.5 rounded-xl border border-[#E6E1EC] hover:bg-[#F7FAF9] text-xs font-medium text-[#5F4A8B] block text-center no-underline transition-colors"
                  >
                    Open Job Pipeline Tracker →
                  </Link>
                </VisualizationCard>
              </div>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E6E1EC]">
                <div>
                  <h2 className="text-lg font-bold font-display text-[#28252D] m-0">
                    Comprehensive Competency Inventory
                  </h2>
                  <p className="text-xs text-[#575163] m-0 mt-0.5">
                    Categorized by verification source: self-declared, resume-extracted, assessment-validated, and project-demonstrated.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-full bg-[#FFFFFF] text-[#575163] font-medium">
                    Self-Declared
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#E8DFF0] text-forest-700 font-medium">
                    Resume-Extracted
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#ECF5F0] text-[#287A55] font-medium">
                    Assessment-Validated
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#FEF8D4] text-[#5F4A8B] font-medium">
                    Project-Demonstrated
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {allSkills.map((sk, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 transition-all flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#28252D]">{sk.name}</div>
                      <span
                        className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getSourceBadge(
                          sk.source
                        )}`}
                      >
                        {sk.source}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[#5F4A8B] font-semibold">
                      {sk.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "career" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-6">
              <h2 className="text-lg font-bold font-display text-[#28252D] m-0">
                Career Milestones &amp; Path Architecture
              </h2>
              <p className="text-xs text-[#575163] m-0">
                Track your structured roadmap to become a {targetRole}.
              </p>
              <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#28252D]">Explore Complete Career Intelligence</div>
                  <div className="text-xs text-[#575163] mt-0.5">
                    Interactive role requirements, salary insights, and gap mitigation.
                  </div>
                </div>
                <Link
                  href="/career-intelligence"
                  className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold no-underline"
                >
                  Open Career Path
                </Link>
              </div>
            </div>
          )}

          {activeTab === "resume" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-6">
              <h2 className="text-lg font-bold font-display text-[#28252D] m-0">
                Resume Evolution &amp; ATS Score Trends
              </h2>
              <p className="text-xs text-[#575163] m-0">
                Every version of your resume tracked against our 28-point diagnostic benchmark.
              </p>
              <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#28252D]">Latest Diagnostic Score: 74%</div>
                  <div className="text-xs text-[#575163] mt-0.5">
                    Formatting 78% · Impact 68% · Keyword Match 70%
                  </div>
                </div>
                <Link
                  href="/resume/analyze"
                  className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold no-underline"
                >
                  Run New Diagnostic
                </Link>
              </div>
            </div>
          )}

          {activeTab === "interview" && (
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-6">
              <h2 className="text-lg font-bold font-display text-[#28252D] m-0">
                Interview Preparedness &amp; Mock Sessions
              </h2>
              <p className="text-xs text-[#575163] m-0">
                Role-specific behavioral, technical, and live coding performance.
              </p>
              <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#28252D]">Practice Your First Mock Interview</div>
                  <div className="text-xs text-[#575163] mt-0.5">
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
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-6">
              <h2 className="text-lg font-bold font-display text-[#28252D] m-0">
                Learning Progress &amp; Completed Labs
              </h2>
              <p className="text-xs text-[#575163] m-0">
                Structured skill acquisition across active engineering tracks.
              </p>
              <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#28252D]">
                    {completedModuleIds.length} Modules Completed
                  </div>
                  <div className="text-xs text-[#575163] mt-0.5">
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
