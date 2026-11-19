"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  FileText,
  FileCheck2,
  Briefcase,
  GraduationCap,
  Mic,
  Compass,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  Bookmark,
  Calendar,
  Sparkles,
  TrendingUp,
  Award,
  ChevronRight,
  RefreshCw,
  Bell,
  Layers,
  Flame,
  Check,
  Target,
  Send,
  ExternalLink,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "@/src/components/account/AccountHubNav";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import {
  dashboardService,
  DashboardOverviewResponse,
  NextAction,
  TimelineEvent,
  JourneyStage,
} from "@/src/lib/services/dashboardService";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";

export function HirevixMasterDashboard() {
  const { user } = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);

  // Client store fallbacks
  const profile = useCareerProfileStore((s) => s.profile);
  const targetRoles = useCareerProfileStore((s) => s.targetRoles);
  const activeTargetRole = useCareerProfileStore((s) => s.activeTargetRole);
  const savedJobsMap = useSavedJobsStore((s) => s.savedJobs);
  const enrolledPathIds = useLearningStore((s) => s.enrolledPathIds);
  const completedModuleIds = useLearningStore((s) => s.completedModuleIds);
  const savedResourceIds = useLearningStore((s) => s.savedResourceIds);
  const unreadCount = useNotificationStore((s) => s.unreadCount);

  // Dashboard state
  const [data, setData] = useState<DashboardOverviewResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const overview = await dashboardService.getOverview();
      setData(overview);
    } catch (err: any) {
      console.warn("[Dashboard] Backend overview fetch notice:", err?.message);
      setError(err?.message || "Failed to load complete dashboard overview.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Resolve user identity
  const userName =
    data?.user_summary?.name ||
    user?.displayName ||
    authStoreUser?.name ||
    profile?.personalInfo?.name ||
    (user?.email ? user.email.split("@")[0] : "Candidate");

  const userPlan = data?.user_summary?.plan_badge || "Free";

  // Fallback calculations if backend returned empty / pending state
  const targetRole =
    data?.modules?.career?.target_role ||
    activeTargetRole ||
    targetRoles?.[0] ||
    profile?.targetRoles?.[0] ||
    "Software Engineer";

  const profilePercent = data?.profile_completion?.percent ?? 65;
  const missingFields = data?.profile_completion?.missing_fields ?? [
    "Add portfolio link",
    "Define target salary",
  ];

  // Quick Action items
  const quickActions = [
    {
      title: "Build Resume",
      desc: "ATS-optimized templates & live preview",
      href: "/resume/builder",
      icon: FileText,
      color: "text-[#6941F5]",
      bgColor: "bg-[#FAF8FF]",
    },
    {
      title: "Analyze Resume",
      desc: "28-point diagnostic scoring & checks",
      href: "/resume/analyze",
      icon: FileCheck2,
      color: "text-[#4F46E5]",
      bgColor: "bg-[#EEF2FF]",
    },
    {
      title: "Practice Interview",
      desc: "AI technical & behavioral mock sessions",
      href: "/interview",
      icon: Mic,
      color: "text-[#0D9488]",
      bgColor: "bg-[#F0FDFA]",
    },
    {
      title: "Find Jobs",
      desc: "Discover matched openings & internships",
      href: "/jobs",
      icon: Briefcase,
      color: "text-[#2563EB]",
      bgColor: "bg-[#EFF6FF]",
    },
    {
      title: "Continue Learning",
      desc: "Curated learning paths & skill labs",
      href: "/learning",
      icon: GraduationCap,
      color: "text-[#D97706]",
      bgColor: "bg-[#FFFBEB]",
    },
    {
      title: "Explore Career Path",
      desc: "Interactive milestone roadmap & gaps",
      href: "/career-intelligence",
      icon: Compass,
      color: "text-[#7C3AED]",
      bgColor: "bg-[#F5F3FF]",
    },
  ];

  // Helper for module icon badge
  const getModuleBadge = (mod: string) => {
    switch (mod.toLowerCase()) {
      case "career":
        return { label: "Career", color: "bg-purple-100 text-purple-700 border-purple-200" };
      case "resume":
        return { label: "Resume", color: "bg-violet-100 text-violet-700 border-violet-200" };
      case "interview":
        return { label: "Interview", color: "bg-teal-100 text-teal-700 border-teal-200" };
      case "jobs":
        return { label: "Jobs", color: "bg-blue-100 text-blue-700 border-blue-200" };
      case "learning":
        return { label: "Learning", color: "bg-amber-100 text-amber-700 border-amber-200" };
      default:
        return { label: "System", color: "bg-slate-100 text-slate-700 border-slate-200" };
    }
  };

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-24 text-left font-['General_Sans',sans-serif]">
        {/* Account Hub Tab Bar */}
        <AccountHubNav activeTab="dashboard" subscriptionState={userPlan === "Free" ? null : "active"} />

        {/* ── SECTION 1: HEADER / HERO & QUICK ACTIONS ── */}
        <section className="mt-4 rounded-3xl bg-gradient-to-br from-[#FAF8FF] via-[#FFFFFF] to-[#F5F1FF] border border-[#E9E2FF] p-6 sm:p-8 lg:p-10 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#6941F5]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E9E2FF]/80">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] shadow-2xs">
                  Your Career Dashboard
                </span>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#6941F5]/10 text-[#6941F5] border border-[#6941F5]/20">
                  {userPlan} Plan
                </span>
                {targetRole && (
                  <span className="text-xs text-[#51607A]">
                    Target: <strong className="text-[#1B1535]">{targetRole}</strong>
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] tracking-tight m-0">
                Welcome back, {userName}.
              </h1>

              <p className="text-sm sm:text-base text-[#51607A] max-w-2xl m-0 leading-relaxed">
                Everything you&apos;re building, learning and working toward — in one place.
              </p>
            </div>

            {/* Profile Completion Widget */}
            <div className="shrink-0 bg-white p-4 sm:p-5 rounded-2xl border border-[#E9E2FF] shadow-2xs min-w-[260px] max-w-sm">
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-xs font-bold text-[#1B1535]">Profile Readiness</span>
                <span className="text-xs font-bold text-[#6941F5] font-mono">{profilePercent}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#6941F5] to-[#8C62FF] rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(5, profilePercent))}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px]">
                {missingFields.length > 0 ? (
                  <span className="text-[#51607A] truncate">
                    Next: {missingFields[0]}
                  </span>
                ) : (
                  <span className="text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Profile fully complete
                  </span>
                )}
                <Link
                  href="/profile"
                  className="text-[#6941F5] hover:text-[#5427D9] font-semibold shrink-0 ml-2 no-underline"
                >
                  Edit →
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Actions Shortcuts */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#51607A]">
                Quick Actions
              </span>
              <span className="text-xs text-[#51607A]">6 Direct Workspaces</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {quickActions.map((act) => {
                const Icon = act.icon;
                return (
                  <Link
                    key={act.href}
                    href={act.href}
                    className="p-3.5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5] hover:shadow-xs transition-all flex flex-col justify-between group no-underline text-left"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl ${act.bgColor} border border-[#E9E2FF]/60 ${act.color} flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="w-4 h-4 stroke-[2]" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1B1535] group-hover:text-[#6941F5] transition-colors leading-snug">
                        {act.title}
                      </div>
                      <div className="text-[10px] text-[#51607A] mt-0.5 line-clamp-1">
                        {act.desc}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── ERROR RECOVERY BANNER ── */}
        {error && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-4 text-xs text-amber-800">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                Backend synchronization note: Showing local workspace state. ({error})
              </span>
            </div>
            <button
              type="button"
              onClick={fetchDashboardData}
              className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-amber-900 font-semibold hover:bg-amber-100 cursor-pointer inline-flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Sync</span>
            </button>
          </div>
        )}

        {/* ── SECTION 2: FIVE CONNECTED MODULE SUMMARIES ── */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
                Connected Module Intelligence
              </h2>
              <p className="text-xs text-[#51607A] m-0 mt-0.5">
                Real-time operational metrics across all 5 career operating pillars.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* 1. Career Intelligence */}
            <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/60 hover:shadow-sm transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#1B1535]">Career Path</span>
                  <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center">
                    <Compass className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] truncate">
                  {data?.modules?.career?.target_role || targetRole}
                </div>
                <div className="mt-2 space-y-1 text-xs text-[#51607A]">
                  <div className="flex justify-between">
                    <span>Role Readiness:</span>
                    <strong className="text-[#6941F5] font-mono">
                      {data?.modules?.career?.readiness_score ?? 60}%
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Milestones:</span>
                    <span>
                      {data?.modules?.career?.active_milestones ?? 2}/
                      {data?.modules?.career?.total_milestones ?? 6} Active
                    </span>
                  </div>
                </div>
              </div>
              <Link
                href="/career-intelligence"
                className="mt-4 pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] no-underline"
              >
                <span>View Career Path</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 2. Resume Intelligence */}
            <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/60 hover:shadow-sm transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#1B1535]">Resume Diagnostics</span>
                  <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#4F46E5] flex items-center justify-center">
                    <FileCheck2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono text-[#1B1535]">
                    {data?.modules?.resume?.latest_ats_score ?? 74}
                  </span>
                  <span className="text-xs font-semibold text-[#51607A]">/ 100 ATS</span>
                </div>
                <div className="mt-2 space-y-1 text-xs text-[#51607A]">
                  <div className="flex justify-between">
                    <span>Format Score:</span>
                    <strong className="text-emerald-600 font-mono">
                      {data?.modules?.resume?.ats_breakdown?.format ?? 78}%
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Impact & Skills:</span>
                    <strong className="text-violet-600 font-mono">
                      {data?.modules?.resume?.ats_breakdown?.skills ?? 70}%
                    </strong>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E9E2FF] flex items-center justify-between gap-2">
                <Link
                  href="/resume/analyze"
                  className="text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] no-underline"
                >
                  Analyze New
                </Link>
                <Link
                  href="/resume/builder"
                  className="text-xs font-semibold text-[#51607A] hover:text-[#1B1535] no-underline"
                >
                  Open Studio
                </Link>
              </div>
            </div>

            {/* 3. Interview Intelligence */}
            <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/60 hover:shadow-sm transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#1B1535]">Interview Readiness</span>
                  <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#0D9488] flex items-center justify-center">
                    <Mic className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono text-[#1B1535]">
                    {data?.modules?.interview?.sessions_completed ?? 0}
                  </span>
                  <span className="text-xs font-semibold text-[#51607A]">Mock Sessions</span>
                </div>
                <div className="mt-2 space-y-1 text-xs text-[#51607A]">
                  <div className="flex justify-between">
                    <span>Average Rating:</span>
                    <strong className="text-[#0D9488] font-mono">
                      {data?.modules?.interview?.average_score
                        ? `${data.modules.interview.average_score}%`
                        : "Ready to start"}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Weaknesses:</span>
                    <span>
                      {data?.modules?.interview?.weaknesses_detected ?? 0} Detected
                    </span>
                  </div>
                </div>
              </div>
              <Link
                href="/interview"
                className="mt-4 pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-xs font-semibold text-[#0D9488] hover:text-[#0f766e] no-underline"
              >
                <span>Practice Questions</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 4. Job Intelligence */}
            <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/60 hover:shadow-sm transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#1B1535]">Job Pipeline</span>
                  <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#2563EB] flex items-center justify-center">
                    <Briefcase className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono text-[#1B1535]">
                    {data?.modules?.jobs?.applications_count ?? Object.keys(savedJobsMap || {}).length}
                  </span>
                  <span className="text-xs font-semibold text-[#51607A]">Tracked Roles</span>
                </div>
                <div className="mt-2 space-y-1 text-xs text-[#51607A]">
                  <div className="flex justify-between">
                    <span>Interviews Scheduled:</span>
                    <strong className="text-[#2563EB] font-mono">
                      {data?.modules?.jobs?.active_interviews ?? 0}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Saved Postings:</span>
                    <span>{data?.modules?.jobs?.saved_count ?? Object.keys(savedJobsMap || {}).length} Saved</span>
                  </div>
                </div>
              </div>
              <Link
                href="/jobs/tracker"
                className="mt-4 pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-xs font-semibold text-[#2563EB] hover:text-[#1d4ed8] no-underline"
              >
                <span>Pipeline Tracker</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 5. Learning Intelligence */}
            <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/60 hover:shadow-sm transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#1B1535]">Learning Progress</span>
                  <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#D97706] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono text-[#1B1535]">
                    {data?.modules?.learning?.courses_in_progress ?? completedModuleIds.length}
                  </span>
                  <span className="text-xs font-semibold text-[#51607A]">Completed</span>
                </div>
                <div className="mt-2 space-y-1 text-xs text-[#51607A]">
                  <div className="flex justify-between">
                    <span>Hours Invested:</span>
                    <strong className="text-[#D97706] font-mono">
                      {data?.modules?.learning?.hours_spent ?? 12}h
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Active Paths:</span>
                    <span>{data?.modules?.learning?.active_paths_count ?? enrolledPathIds.length} Enrolled</span>
                  </div>
                </div>
              </div>
              <Link
                href="/learning/my-learning"
                className="mt-4 pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-xs font-semibold text-[#D97706] hover:text-[#b45309] no-underline"
              >
                <span>My Learning</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── SECTION 3: SEVEN-STAGE CAREER JOURNEY ── */}
        <section className="mt-10 p-6 sm:p-8 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                  End-to-End Progression
                </span>
                <span className="text-xs text-[#51607A]">· 7 Strategic Stages</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0 mt-0.5">
                Your Career Journey
              </h2>
            </div>
            <Link
              href="/career-intelligence"
              className="text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] flex items-center gap-1 no-underline"
            >
              <span>Explore Milestones</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Stepper Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3">
            {(data?.journey_stages || [
              {
                stage_key: "discover",
                title: "1. Discover",
                description: "Define target role & aspirations",
                status: "completed",
                progress_percent: 100,
                action_href: "/career-intelligence",
                action_label: "View Role",
              },
              {
                stage_key: "skills",
                title: "2. Skills",
                description: "Diagnostic gap assessment",
                status: "completed",
                progress_percent: 100,
                action_href: "/career-intelligence",
                action_label: "Review Gaps",
              },
              {
                stage_key: "learn",
                title: "3. Learn",
                description: "Skill acquisition & labs",
                status: "in_progress",
                progress_percent: 45,
                action_href: "/learning",
                action_label: "Resume Track",
              },
              {
                stage_key: "resume",
                title: "4. Resume",
                description: "ATS optimization & bullets",
                status: "in_progress",
                progress_percent: 74,
                action_href: "/resume/analyze",
                action_label: "Audit ATS",
              },
              {
                stage_key: "interview",
                title: "5. Interview",
                description: "Mock technical & behavioral",
                status: "recommended",
                progress_percent: 20,
                action_href: "/interview",
                action_label: "Start Mock",
              },
              {
                stage_key: "opportunities",
                title: "6. Opportunities",
                description: "Role & internship discovery",
                status: "recommended",
                progress_percent: 10,
                action_href: "/jobs",
                action_label: "Match Jobs",
              },
              {
                stage_key: "applications",
                title: "7. Applications",
                description: "Pipeline & offer follow-up",
                status: "locked",
                progress_percent: 0,
                action_href: "/jobs/tracker",
                action_label: "Open Board",
              },
            ]).map((stage) => {
              const isDone = stage.status === "completed";
              const isInProgress = stage.status === "in_progress";
              const isRecommended = stage.status === "recommended";

              return (
                <div
                  key={stage.stage_key}
                  className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                    isInProgress
                      ? "bg-[#FAF8FF] border-[#6941F5] shadow-xs"
                      : isDone
                      ? "bg-white border-emerald-200"
                      : "bg-[#FAFAFC] border-[#E9E2FF]/80"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-[#1B1535]">{stage.title}</span>
                      {isDone ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      ) : isInProgress ? (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#6941F5] animate-pulse" />
                      ) : (
                        <span className="text-[10px] text-[#51607A] font-mono">
                          {stage.progress_percent}%
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#51607A] leading-snug line-clamp-2 min-h-[30px] m-0">
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-3">
                    <div className="w-full h-1.5 rounded-full bg-[#E9E2FF]/60 overflow-hidden mb-2.5">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isDone
                            ? "bg-emerald-500"
                            : isInProgress
                            ? "bg-[#6941F5]"
                            : "bg-slate-300"
                        }`}
                        style={{ width: `${stage.progress_percent}%` }}
                      />
                    </div>

                    <Link
                      href={stage.action_href}
                      className={`w-full py-1.5 px-2 rounded-xl text-[11px] font-semibold text-center block no-underline transition-colors ${
                        isInProgress
                          ? "bg-[#6941F5] hover:bg-[#5427D9] text-white"
                          : isDone
                          ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          : "bg-white border border-[#E9E2FF] text-[#51607A] hover:text-[#1B1535]"
                      }`}
                    >
                      {stage.action_label}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── SECTION 4 & 5: NEXT ACTIONS & CHRONOLOGICAL TIMELINE (12 COLS) ── */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Personalized Next Actions (7 cols) */}
          <section className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs">
              <div className="flex items-center justify-between pb-4 border-b border-[#E9E2FF]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
                      Personalized Next Actions
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Contextual recommendations calculated from your profile, diagnostics and goals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3.5">
                {(data?.next_actions || [
                  {
                    id: "act-1",
                    module: "resume",
                    title: "Optimize resume bullet impact metrics",
                    description: "Add quantifiable results (revenue, latency, users) to boost your ATS score from 74% to 85%+.",
                    reason: "Because your ATS impact score is currently 68%",
                    cta_label: "Audit in Resume Studio",
                    cta_url: "/resume/analyze",
                    priority: "high",
                    badge: "High Priority",
                  },
                  {
                    id: "act-2",
                    module: "interview",
                    title: `Run mock behavioral interview for ${targetRole}`,
                    description: "Practice answering STAR-method situational prompts to build verbal confidence.",
                    reason: "Because you haven't completed a mock interview this week",
                    cta_label: "Practice Interview",
                    cta_url: "/interview",
                    priority: "medium",
                    badge: "Readiness",
                  },
                  {
                    id: "act-3",
                    module: "jobs",
                    title: "Apply to 3 matched full-time openings",
                    description: "3 new software roles matching your skill profile were detected in the pipeline.",
                    reason: "Based on 85%+ match with your active profile",
                    cta_label: "View Matches",
                    cta_url: "/jobs",
                    priority: "high",
                    badge: "Opportunities",
                  },
                ]).map((action: any) => {
                  const modBadge = getModuleBadge(action.module);
                  const isHigh = action.priority === "high";

                  return (
                    <div
                      key={action.id}
                      className="p-4 sm:p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5]/60 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${modBadge.color}`}
                          >
                            {modBadge.label}
                          </span>
                          {action.badge && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                isHigh
                                  ? "bg-rose-100 text-rose-700 border border-rose-200"
                                  : "bg-slate-100 text-slate-700 border border-slate-200"
                              }`}
                            >
                              {action.badge}
                            </span>
                          )}
                        </div>

                        <div className="text-sm font-bold text-[#1B1535]">
                          {action.title}
                        </div>

                        <p className="text-xs text-[#51607A] leading-relaxed m-0">
                          {action.description}
                        </p>

                        {action.reason && (
                          <div className="text-[11px] font-medium text-[#6941F5] flex items-center gap-1 pt-0.5">
                            <span>↳</span>
                            <span>{action.reason}</span>
                          </div>
                        )}
                      </div>

                      <Link
                        href={action.cta_url}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold no-underline shrink-0 shadow-2xs transition-colors self-start sm:self-center"
                      >
                        <span>{action.cta_label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chronological Activity Timeline */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs">
              <div className="flex items-center justify-between pb-4 border-b border-[#E9E2FF]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
                      Activity Timeline
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Consolidated record of completed milestones across all modules.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {(data?.timeline || [
                  {
                    id: "ev-1",
                    module: "resume",
                    action_type: "analyzed",
                    title: "Resume Analyzed",
                    description: "Standard Engineering Resume scored 74% ATS compatibility.",
                    timestamp: new Date().toISOString(),
                    relative_time: "Today",
                    href: "/resume/analyze",
                  },
                  {
                    id: "ev-2",
                    module: "learning",
                    action_type: "progress",
                    title: "System Design Module Completed",
                    description: "Finished Distributed Caching & Message Queues lab.",
                    timestamp: new Date(Date.now() - 86400000).toISOString(),
                    relative_time: "Yesterday",
                    href: "/learning",
                  },
                  {
                    id: "ev-3",
                    module: "career",
                    action_type: "target_set",
                    title: "Target Role Set",
                    description: `Selected ${targetRole} as primary career focus.`,
                    timestamp: new Date(Date.now() - 172800000).toISOString(),
                    relative_time: "2 days ago",
                    href: "/career-intelligence",
                  },
                ]).map((event: any, idx: number) => {
                  const mod = getModuleBadge(event.module);
                  return (
                    <div key={event.id || idx} className="flex items-start gap-3.5 group">
                      <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                        {idx + 1}
                      </div>

                      <div className="flex-1 min-w-0 pb-3 border-b border-[#E9E2FF]/60 group-last:border-none">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#1B1535]">
                              {event.title}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${mod.color}`}
                            >
                              {mod.label}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#51607A] shrink-0 font-mono">
                            {event.relative_time}
                          </span>
                        </div>

                        <p className="text-xs text-[#51607A] mt-1 m-0 leading-relaxed">
                          {event.description}
                        </p>

                        {event.href && (
                          <Link
                            href={event.href}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6941F5] hover:underline mt-1.5 no-underline"
                          >
                            <span>Inspect record</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Right Column: Weekly Progress, Saved Items, Upcoming & Alerts (5 cols) */}
          <aside className="lg:col-span-5 space-y-6">
            {/* Weekly Momentum Tracker */}
            <div className="p-6 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#1B1535] m-0">Weekly Momentum</h2>
                    <span className="text-[11px] text-[#51607A]">Activity & Learning Hours</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold">
                  <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                  <span>{data?.weekly_progress?.current_streak ?? 3} Day Streak</span>
                </div>
              </div>

              {/* 7-Day Activity Bars */}
              <div className="pt-2">
                <div className="flex items-end justify-between gap-1.5 h-20 px-2 bg-[#FAF8FF] rounded-2xl border border-[#E9E2FF] p-3">
                  {(
                    data?.weekly_progress?.days || [
                      { day: "Mon", activities_count: 2 },
                      { day: "Tue", activities_count: 4 },
                      { day: "Wed", activities_count: 3 },
                      { day: "Thu", activities_count: 5 },
                      { day: "Fri", activities_count: 1 },
                      { day: "Sat", activities_count: 0 },
                      { day: "Sun", activities_count: 0 },
                    ]
                  ).map((d) => {
                    const heightPercent = Math.min(100, Math.max(15, d.activities_count * 20));
                    const isToday = d.day === "Thu"; // relative reference
                    return (
                      <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                        <div className="w-full flex items-end justify-center h-12">
                          <div
                            className={`w-full max-w-[18px] rounded-t-md transition-all ${
                              d.activities_count > 0
                                ? isToday
                                  ? "bg-[#6941F5]"
                                  : "bg-[#8C62FF]/60"
                                : "bg-slate-200"
                            }`}
                            style={{ height: `${heightPercent}%` }}
                            title={`${d.day}: ${d.activities_count} activities`}
                          />
                        </div>
                        <span className="text-[10px] font-mono text-[#51607A]">{d.day}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-[#51607A]">
                  <span>Weekly Goal: 5 hours</span>
                  <strong className="text-[#1B1535]">
                    {data?.weekly_progress?.weekly_hours_completed ?? 3.5} /{" "}
                    {data?.weekly_progress?.weekly_goal_hours ?? 5.0} hrs
                  </strong>
                </div>

                <div className="w-full h-2 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] overflow-hidden mt-1.5">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-[#6941F5] rounded-full"
                    style={{
                      width: `${Math.min(
                        100,
                        data?.weekly_progress?.goal_progress_percent ?? 70
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Saved & Upcoming Hub */}
            <div className="p-6 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center">
                    <Bookmark className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#1B1535] m-0">Saved &amp; Upcoming</h2>
                    <span className="text-[11px] text-[#51607A]">Pinned items and events</span>
                  </div>
                </div>
                <Link
                  href="/dashboard/saved"
                  className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                >
                  View All →
                </Link>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="text-xs font-bold text-[#1B1535]">Saved Jobs</div>
                      <div className="text-[11px] text-[#51607A]">
                        {data?.saved_and_upcoming?.summary?.saved_jobs_count ??
                          Object.keys(savedJobsMap || {}).length}{" "}
                        postings tracked
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/dashboard/saved?tab=jobs"
                    className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                  >
                    Manage
                  </Link>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-4 h-4 text-amber-600" />
                    <div>
                      <div className="text-xs font-bold text-[#1B1535]">Saved Learning</div>
                      <div className="text-[11px] text-[#51607A]">
                        {data?.saved_and_upcoming?.summary?.saved_learning_count ??
                          savedResourceIds.length}{" "}
                        courses &amp; labs
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/dashboard/saved?tab=courses"
                    className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                  >
                    Manage
                  </Link>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <div>
                      <div className="text-xs font-bold text-[#1B1535]">Skill Progress</div>
                      <div className="text-[11px] text-[#51607A]">Detailed competency metrics</div>
                    </div>
                  </div>
                  <Link
                    href="/dashboard/progress"
                    className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                  >
                    Open
                  </Link>
                </div>
              </div>
            </div>

            {/* Notifications & System Alerts Preview */}
            <div className="p-6 rounded-3xl bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-violet-50 border border-violet-200 text-violet-600 flex items-center justify-center">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#1B1535] m-0">Notifications</h2>
                    <span className="text-[11px] text-[#51607A]">System and pipeline updates</span>
                  </div>
                </div>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 text-[10px] font-bold">
                    {unreadCount} unread
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {(data?.notifications?.latest || [
                  {
                    id: "nt-1",
                    title: "Resume Analysis Ready",
                    message: "Diagnostic ATS scan has completed with actionable feedback.",
                    created_at: "1 hour ago",
                    read: false,
                  },
                  {
                    id: "nt-2",
                    title: "New Job Opening",
                    message: "3 new roles matching your target skills were added to the directory.",
                    created_at: "Today",
                    read: true,
                  },
                ]).map((n: any) => (
                  <div
                    key={n.id}
                    className={`p-3 rounded-xl border text-xs ${
                      n.read ? "bg-white border-[#E9E2FF]" : "bg-[#FAF8FF] border-[#6941F5]/30"
                    }`}
                  >
                    <div className="font-bold text-[#1B1535]">{n.title}</div>
                    <div className="text-[#51607A] text-[11px] mt-0.5 leading-snug">
                      {n.message}
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/notifications"
                className="w-full py-2.5 rounded-xl border border-[#E9E2FF] hover:bg-[#FAF8FF] text-xs font-semibold text-[#51607A] hover:text-[#1B1535] block text-center no-underline transition-colors"
              >
                Notification Center →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </HirevixAppShell>
  );
}
export default HirevixMasterDashboard;
