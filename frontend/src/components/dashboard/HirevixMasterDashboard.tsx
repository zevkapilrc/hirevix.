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
import { PersonalizedRecommendationsWidget } from "./PersonalizedRecommendationsWidget";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { SpatialPerspectiveFrame } from "@/src/components/effects";

export function HirevixMasterDashboard() {
  const { user } = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);

  // Client store fallbacks
  const profile = useCareerProfileStore((s) => s.profile);
  const masterBundle = useCareerProfileStore((s) => s.masterBundle);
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

  const profilePercent =
    masterBundle?.completion?.percentage !== undefined
      ? Math.round(masterBundle.completion.percentage)
      : data?.profile_completion?.percent ??
        (profile?.personalInfo?.name &&
        profile.personalInfo.name !== "Candidate Profile"
          ? 50
          : 0);
  const missingFields =
    masterBundle?.completion?.incomplete_sections?.length
      ? masterBundle.completion.incomplete_sections.map((s) => `Complete ${s.label}`)
      : data?.profile_completion?.missing_fields ?? [
          "Complete profile basics",
          "Upload or build your first resume",
        ];

  // Quick Action items (Curated Multi-Domain SaaS Accents anchored by Forest Green)
  const quickActions = [
    {
      title: "Build Resume",
      desc: "ATS-optimized templates & live preview",
      href: "/resume/builder",
      icon: FileText,
      color: "text-[#5F4A8B]",
      bgColor: "bg-[#E8DFF0] border-[#CFC7DC]",
    },
    {
      title: "Analyze Resume",
      desc: "28-point diagnostic scoring & checks",
      href: "/resume/analyze",
      icon: FileCheck2,
      color: "text-[#0F766E]",
      bgColor: "bg-[#E5F4F2] border-[#B5DFDA]",
    },
    {
      title: "Practice Interview",
      desc: "Structured technical & behavioral mock loops",
      href: "/interview",
      icon: Mic,
      color: "text-[#B8563A]",
      bgColor: "bg-[#FBEFEA] border-[#EAC5B8]",
    },
    {
      title: "Find Jobs",
      desc: "Discover matched openings & internships",
      href: "/jobs",
      icon: Briefcase,
      color: "text-[#1E7A55]",
      bgColor: "bg-[#E3F4EC] border-[#B8DFCD]",
    },
    {
      title: "Continue Learning",
      desc: "Curated learning paths & skill labs",
      href: "/learning",
      icon: GraduationCap,
      color: "text-[#9A6B2F]",
      bgColor: "bg-[#FEF8D4] border-[#E5D2B0]",
    },
    {
      title: "Explore Career Path",
      desc: "Interactive milestone roadmap & gaps",
      href: "/career-intelligence",
      icon: Compass,
      color: "text-[#2B5B84]",
      bgColor: "bg-[#EAF1F8] border-[#BED4EB]",
    },
  ];

  // Helper for module icon badge
  const getModuleBadge = (mod: string) => {
    switch (mod.toLowerCase()) {
      case "career":
        return { label: "Career", color: "bg-[#EAF1F8] text-[#2B5B84] border-[#BED4EB]" };
      case "resume":
        return { label: "Resume", color: "bg-[#E8DFF0] text-[#5F4A8B] border-[#CFC7DC]" };
      case "interview":
        return { label: "Interview", color: "bg-[#FBEFEA] text-[#B8563A] border-[#EAC5B8]" };
      case "jobs":
        return { label: "Jobs", color: "bg-[#E5F4F2] text-[#0F766E] border-[#B5DFDA]" };
      case "learning":
        return { label: "Learning", color: "bg-[#FEF8D4] text-[#9A6B2F] border-[#E5D2B0]" };
      default:
        return { label: "System", color: "bg-subtle text-ink-700 border-line" };
    }
  };

  const careerStrengthScore = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        data?.modules?.career?.readiness_score ??
          data?.modules?.resume?.latest_ats_score ??
          profilePercent
      )
    )
  );
  const apiNextAction = data?.next_actions?.[0];
  const nextBestCta = {
    title:
      apiNextAction?.title ||
      (data?.modules?.resume?.latest_ats_score
        ? "Calibrate target role roadmap"
        : "Run 28-point ATS resume scan"),
    href:
      apiNextAction?.cta_url ||
      (data?.modules?.resume?.latest_ats_score ? "/career/roadmap" : "/resume/analyze"),
    badge: apiNextAction?.badge || "Recommended Step",
  };
  const ringCircumference = 2 * Math.PI * 34;
  const ringOffset = ringCircumference - (careerStrengthScore / 100) * ringCircumference;

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-12 text-left font-sans">
        {/* Account Hub Tab Bar */}
        <AccountHubNav activeTab="dashboard" subscriptionState={userPlan === "Free" ? null : "active"} />

        {/* ── SECTION 1: WORKSPACE OVERVIEW, CAREER STRENGTH HERO & QUICK LAUNCH ── */}
        <section className="relative isolate overflow-hidden mt-3 rounded-2xl sm:rounded-[26px] bg-white border border-[#DCE7E2] p-4 sm:p-6 lg:p-7 shadow-[0_8px_30px_-14px_rgba(20,31,25,0.08)]">
          <HomeHeroBackdrop />
          <div className="relative z-10 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch pb-5 border-b border-[#E6E1EC]">
              {/* Left Welcome + Executive Pulse + Profile Readiness */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-4 min-w-0">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="type-tech-label text-[10px] sm:text-[11px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[#E6F2ED] border border-[#C6DDD4] text-[#5F4A8B]">
                      Career Command Center
                    </span>
                    <span className="type-tech-label text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-full bg-[#F7F5F2] text-[#42554B] border border-[#DCE7E2]">
                      {userPlan} Plan
                    </span>
                    {targetRole && (
                      <span className="type-body text-xs text-[#42554B] inline-flex items-center gap-1 max-w-full truncate">
                        Target: <strong className="font-semibold text-[#28252D] truncate">{targetRole}</strong>
                      </span>
                    )}
                  </div>

                  <h1 className="type-page-heading text-2xl sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#28252D] m-0">
                    Welcome back, {userName}.
                  </h1>

                  <p className="type-body text-xs sm:text-sm text-[#42554B] max-w-2xl m-0 leading-relaxed">
                    Track ATS resume health, matched jobs, skill gaps, and interview readiness inside one centralized workspace.
                  </p>
                </div>

                {/* Live 3-Stat Executive Pulse Strip */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="rounded-xl bg-[#F7FAF9] border border-[#DCE7E2] px-3 py-2.5">
                    <span className="type-tech-label block text-[10px] uppercase tracking-wider text-[#7E778B]">
                      Latest ATS
                    </span>
                    <span className="type-dashboard-number text-lg sm:text-xl text-[#28252D] tabular-nums mt-0.5 block">
                      {loading && !data ? "—" : data?.modules?.resume?.latest_ats_score !== undefined && data?.modules?.resume?.latest_ats_score !== null ? `${data.modules.resume.latest_ats_score}%` : "--"}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#F7FAF9] border border-[#DCE7E2] px-3 py-2.5">
                    <span className="type-tech-label block text-[10px] uppercase tracking-wider text-[#7E778B]">
                      Role Fit
                    </span>
                    <span className="type-dashboard-number text-lg sm:text-xl text-[#5F4A8B] tabular-nums mt-0.5 block">
                      {loading && !data ? "—" : `${data?.modules?.career?.readiness_score ?? 0}%`}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#F7FAF9] border border-[#DCE7E2] px-3 py-2.5">
                    <span className="type-tech-label block text-[10px] uppercase tracking-wider text-[#7E778B]">
                      Tracked Jobs
                    </span>
                    <span className="type-dashboard-number text-lg sm:text-xl text-[#28252D] tabular-nums mt-0.5 block">
                      {loading && !data ? "—" : data?.modules?.jobs?.applications_count ?? Object.keys(savedJobsMap || {}).length}
                    </span>
                  </div>
                </div>

                {/* Compact Profile Readiness Meter */}
                <div className="bg-[#F9FCFB] p-3.5 rounded-xl border border-[#DCE7E2]">
                  <div className="flex items-center justify-between gap-4 mb-1.5">
                    <span className="type-section-heading text-xs text-[#28252D]">Profile Completeness</span>
                    <span className="type-dashboard-number text-xs text-[#5F4A8B] tabular-nums">{profilePercent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#E6EFEA] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, Math.max(4, profilePercent))}%`,
                        background: "linear-gradient(90deg, #5F4A8B 0%, #1F6E57 70%, #C69750 100%)",
                      }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] gap-2">
                    {missingFields.length > 0 ? (
                      <span className="type-body text-[#7E778B] truncate">
                        Next: {missingFields[0]}
                      </span>
                    ) : (
                      <span className="type-button text-[#5F4A8B] flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Master Profile Ready
                      </span>
                    )}
                    <Link
                      href="/profile"
                      className="type-button text-[#5F4A8B] hover:text-[#49376F] shrink-0 no-underline inline-flex items-center gap-1"
                    >
                      Edit Profile <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right: Deep Emerald Career Strength & Next Best Action Hero Card */}
              <div className="lg:col-span-5">
                <SpatialPerspectiveFrame maxTilt={3} perspective={1100} className="h-full">
                  <div className="h-full rounded-2xl bg-gradient-to-br from-[#5F4A8B] via-[#133E31] to-[#0B271F] border border-[#246652] shadow-[0_20px_42px_-14px_rgba(23,76,60,0.44)] text-white p-5 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <span className="type-tech-label text-[10px] uppercase tracking-[0.14em] text-[#E6C280] block">
                      Career Strength Index
                    </span>
                    <h2 className="type-section-heading text-base sm:text-lg text-white m-0 truncate">
                      {targetRole}
                    </h2>
                    <p className="type-body text-xs text-[#D5E6DF] m-0 leading-snug">
                      Composite readiness synced across Master Profile, ATS diagnostics & Career Twin.
                    </p>
                  </div>

                  {/* Brushed Gold & Emerald SVG Score Ring */}
                  <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                    <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90">
                      <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="6" />
                      <circle
                        cx="40"
                        cy="40"
                        r="34"
                        fill="none"
                        stroke="#E6C280"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="type-dashboard-number text-lg text-white tabular-nums leading-none">
                        {careerStrengthScore}
                      </span>
                      <span className="type-tech-label text-[9px] text-[#CDE3DB] uppercase mt-0.5">/100</span>
                    </div>
                  </div>
                </div>

                <Link
                  href={nextBestCta.href}
                  className="p-3.5 rounded-xl bg-white/10 hover:bg-white/16 border border-white/15 flex items-center justify-between gap-3 no-underline transition-all"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#E6C280]">
                        Next Best Action
                      </span>
                      {nextBestCta.badge && (
                        <span className="type-tech-label text-[10px] px-1.5 py-0.5 rounded bg-[#E6C280] text-[#28252D]">
                          {nextBestCta.badge}
                        </span>
                      )}
                    </div>
                    <div className="type-button text-xs sm:text-[13px] text-white truncate mt-1">
                      {nextBestCta.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#E6C280] shrink-0" />
                </Link>
                  </div>
                </SpatialPerspectiveFrame>
              </div>
            </div>

            {/* Quick Actions Shortcuts */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="type-tech-label text-[11px] uppercase tracking-[0.12em] text-[#7E778B]">
                  Quick Launch Workspace
                </span>
                <span className="type-tech-label text-[11px] text-[#7E778B]">6 Core Tools</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
                {quickActions.map((act) => {
                  const Icon = act.icon;
                  return (
                    <Link
                      key={act.href}
                      href={act.href}
                      className="p-3 sm:p-3.5 rounded-xl bg-[#F9FCFB] border border-[#DCE7E2] hover:border-[#5F4A8B]/40 hover:bg-white hover:-translate-y-0.5 transition-all flex flex-col justify-between group no-underline text-left shadow-[0_1px_2px_rgba(20,31,25,0.03)] min-h-[92px]"
                    >
                      <div
                        className={`w-8 h-8 rounded-lg ${act.bgColor} border ${act.color} flex items-center justify-center mb-2 transition-transform group-hover:scale-105`}
                      >
                        <Icon className="w-4 h-4 stroke-[2]" />
                      </div>
                      <div>
                        <div className="type-button text-xs text-[#28252D] group-hover:text-[#5F4A8B] transition-colors leading-snug">
                          {act.title}
                        </div>
                        <div className="type-body text-[10.5px] text-[#7E778B] mt-0.5 line-clamp-1">
                          {act.desc}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── ERROR RECOVERY BANNER ── */}
        {error && (
          <div className="mt-6 p-4 rounded-2xl bg-[#FEF8D4] border border-[#E6E1EC]/35 flex items-center justify-between gap-4 text-xs text-[#5F4A8B]">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                Backend synchronization note: Showing local workspace state. ({error})
              </span>
            </div>
            <button
              type="button"
              onClick={fetchDashboardData}
              className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]/35 text-[#5F4A8B] font-semibold hover:bg-[#FEF8D4] cursor-pointer inline-flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Sync</span>
            </button>
          </div>
        )}

        {/* ── SECTION 2: FIVE CONNECTED MODULE SUMMARIES ── */}
        <section className="mt-7 sm:mt-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="type-section-heading text-lg sm:text-xl text-[#28252D] m-0">
                Connected Module Intelligence
              </h2>
              <p className="type-body text-xs text-[#7E778B] m-0 mt-0.5">
                Real-time operational metrics across all 5 career operating pillars.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {/* 1. Career Intelligence */}
            <div className="p-5 rounded-2xl bg-white border border-[#DCE7E2] hover:border-[#5F4A8B]/35 hover:shadow-[0_8px_24px_-12px_rgba(20,31,25,0.12)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="type-section-heading text-xs text-[#28252D]">Career Path</span>
                  <div className="w-8 h-8 rounded-xl bg-[#EAF1F8] border border-[#BED4EB] text-[#2B5B84] flex items-center justify-center">
                    <Compass className="w-4 h-4" />
                  </div>
                </div>
                <div className="type-section-heading text-base sm:text-lg text-[#28252D] truncate">
                  {data?.modules?.career?.target_role || targetRole}
                </div>
                <div className="mt-2.5 space-y-1.5 text-xs text-[#42554B]">
                  <div className="flex justify-between">
                    <span>Role Readiness:</span>
                    <strong className="type-dashboard-number text-[#5F4A8B] tabular-nums">
                      {data?.modules?.career?.readiness_score ?? 0}%
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Milestones:</span>
                    <span className="tabular-nums">
                      {data?.modules?.career?.active_milestones ?? 0}/
                      {data?.modules?.career?.total_milestones ?? 0} Active
                    </span>
                  </div>
                </div>
              </div>
              <Link
                href="/career-intelligence"
                className="type-button mt-4 pt-3 border-t border-[#E6EFEA] flex items-center justify-between text-xs text-[#5F4A8B] hover:text-[#49376F] no-underline"
              >
                <span>View Career Path</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 2. Resume Intelligence */}
            <div className="p-5 rounded-2xl bg-white border border-[#DCE7E2] hover:border-[#5F4A8B]/35 hover:shadow-[0_8px_24px_-12px_rgba(20,31,25,0.12)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="type-section-heading text-xs text-[#28252D]">Resume Diagnostics</span>
                  <div className="w-8 h-8 rounded-xl bg-[#E6F2ED] border border-[#C6DDD4] text-[#5F4A8B] flex items-center justify-center">
                    <FileCheck2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span data-numeric="true" className="type-dashboard-number text-2xl tabular-nums text-[#28252D]">
                    {data?.modules?.resume?.latest_ats_score ?? "--"}
                  </span>
                  <span className="type-tech-label text-xs text-[#7E778B]">/ 100 ATS</span>
                </div>
                <div className="mt-2.5 space-y-1.5 text-xs text-[#42554B]">
                  <div className="flex justify-between">
                    <span>Format Score:</span>
                    <strong className="type-dashboard-number text-[#5F4A8B] tabular-nums">
                      {data?.modules?.resume?.ats_breakdown?.format !== undefined
                        ? `${data.modules.resume.ats_breakdown.format}%`
                        : "Pending scan"}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Impact &amp; Skills:</span>
                    <strong className="type-dashboard-number text-[#28252D] tabular-nums">
                      {data?.modules?.resume?.ats_breakdown?.skills !== undefined
                        ? `${data.modules.resume.ats_breakdown.skills}%`
                        : "Pending scan"}
                    </strong>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E6EFEA] flex items-center justify-between gap-2">
                <Link
                  href="/resume/analyze"
                  className="type-button text-xs text-[#5F4A8B] hover:text-[#49376F] no-underline"
                >
                  Analyze New
                </Link>
                <Link
                  href="/resume/builder"
                  className="type-button text-xs text-[#42554B] hover:text-[#28252D] no-underline"
                >
                  Open Studio
                </Link>
              </div>
            </div>

            {/* 3. Interview Intelligence */}
            <div className="p-5 rounded-2xl bg-white border border-[#DCE7E2] hover:border-[#5F4A8B]/35 hover:shadow-[0_8px_24px_-12px_rgba(20,31,25,0.12)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="type-section-heading text-xs text-[#28252D]">Interview Readiness</span>
                  <div className="w-8 h-8 rounded-xl bg-[#FBEFEA] border border-[#EAC5B8] text-[#B8563A] flex items-center justify-center">
                    <Mic className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span data-numeric="true" className="type-dashboard-number text-2xl tabular-nums text-[#28252D]">
                    {data?.modules?.interview?.sessions_completed ?? 0}
                  </span>
                  <span className="type-tech-label text-xs text-[#7E778B]">Mock Sessions</span>
                </div>
                <div className="mt-2.5 space-y-1.5 text-xs text-[#42554B]">
                  <div className="flex justify-between">
                    <span>Average Rating:</span>
                    <strong className="type-dashboard-number text-[#5F4A8B] tabular-nums">
                      {data?.modules?.interview?.average_score
                        ? `${data.modules.interview.average_score}%`
                        : "Ready to start"}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Weaknesses:</span>
                    <span className="tabular-nums">
                      {data?.modules?.interview?.weaknesses_detected ?? 0} Detected
                    </span>
                  </div>
                </div>
              </div>
              <Link
                href="/interview"
                className="type-button mt-4 pt-3 border-t border-[#E6EFEA] flex items-center justify-between text-xs text-[#5F4A8B] hover:text-[#49376F] no-underline"
              >
                <span>Practice Questions</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 4. Job Intelligence */}
            <div className="p-5 rounded-2xl bg-white border border-[#DCE7E2] hover:border-[#5F4A8B]/35 hover:shadow-[0_8px_24px_-12px_rgba(20,31,25,0.12)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="type-section-heading text-xs text-[#28252D]">Job Pipeline</span>
                  <div className="w-8 h-8 rounded-xl bg-[#E5F4F2] border border-[#B5DFDA] text-[#0F766E] flex items-center justify-center">
                    <Briefcase className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span data-numeric="true" className="type-dashboard-number text-2xl tabular-nums text-[#28252D]">
                    {data?.modules?.jobs?.applications_count ?? Object.keys(savedJobsMap || {}).length}
                  </span>
                  <span className="type-tech-label text-xs text-[#7E778B]">Tracked Roles</span>
                </div>
                <div className="mt-2.5 space-y-1.5 text-xs text-[#42554B]">
                  <div className="flex justify-between">
                    <span>Interviews Scheduled:</span>
                    <strong className="type-dashboard-number text-[#5F4A8B] tabular-nums">
                      {data?.modules?.jobs?.active_interviews ?? 0}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Saved Postings:</span>
                    <span className="tabular-nums">{data?.modules?.jobs?.saved_count ?? Object.keys(savedJobsMap || {}).length} Saved</span>
                  </div>
                </div>
              </div>
              <Link
                href="/jobs/tracker"
                className="type-button mt-4 pt-3 border-t border-[#E6EFEA] flex items-center justify-between text-xs text-[#5F4A8B] hover:text-[#49376F] no-underline"
              >
                <span>Pipeline Tracker</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 5. Learning Intelligence */}
            <div className="p-5 rounded-2xl bg-white border border-[#DCE7E2] hover:border-[#5F4A8B]/35 hover:shadow-[0_8px_24px_-12px_rgba(20,31,25,0.12)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="type-section-heading text-xs text-[#28252D]">Learning Progress</span>
                  <div className="w-8 h-8 rounded-xl bg-[#FEF8D4] border border-[#E5D2B0] text-[#9A6B2F] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span data-numeric="true" className="type-dashboard-number text-2xl tabular-nums text-[#28252D]">
                    {data?.modules?.learning?.courses_in_progress ?? completedModuleIds.length}
                  </span>
                  <span className="type-tech-label text-xs text-[#7E778B]">Completed</span>
                </div>
                <div className="mt-2.5 space-y-1.5 text-xs text-[#42554B]">
                  <div className="flex justify-between">
                    <span>Hours Invested:</span>
                    <strong className="type-dashboard-number text-[#5F4A8B] tabular-nums">
                      {data?.modules?.learning?.hours_spent ?? 0}h
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Active Paths:</span>
                    <span className="tabular-nums">{data?.modules?.learning?.active_paths_count ?? enrolledPathIds.length} Enrolled</span>
                  </div>
                </div>
              </div>
              <Link
                href="/learning/my-learning"
                className="type-button mt-4 pt-3 border-t border-[#E6EFEA] flex items-center justify-between text-xs text-[#5F4A8B] hover:text-[#49376F] no-underline"
              >
                <span>My Learning</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── SECTION 3: SEVEN-STAGE CAREER JOURNEY ── */}
        <section className="mt-7 sm:mt-10 p-4 sm:p-7 rounded-2xl sm:rounded-[26px] bg-white border border-[#DCE7E2] shadow-[0_6px_24px_-12px_rgba(20,31,25,0.08)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="type-tech-label text-[11px] uppercase tracking-wider text-[#5F4A8B]">
                  End-to-End Progression
                </span>
                <span className="type-tech-label text-[11px] text-[#7E778B]">· 7 Stages</span>
              </div>
              <h2 className="type-section-heading text-lg sm:text-xl text-[#28252D] m-0 mt-0.5">
                Your Career Journey
              </h2>
            </div>
            <Link
              href="/career-intelligence"
              className="type-button text-xs text-[#5F4A8B] hover:text-[#49376F] flex items-center gap-1 no-underline"
            >
              <span>Explore Milestones</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile horizontal snap track + Desktop 7-col grid */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 scrollbar-none lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0">
            {(data?.journey_stages || [
              {
                stage_key: "discover",
                title: "1. Discover",
                description: "Define target role & aspirations",
                status: activeTargetRole ? "completed" : "recommended",
                progress_percent: activeTargetRole ? 100 : 0,
                action_href: "/career",
                action_label: "Set Role",
              },
              {
                stage_key: "skills",
                title: "2. Skills",
                description: "Diagnostic gap assessment",
                status: "recommended",
                progress_percent: 0,
                action_href: "/career",
                action_label: "Audit Gaps",
              },
              {
                stage_key: "learn",
                title: "3. Learn",
                description: "Skill acquisition & labs",
                status: enrolledPathIds.length > 0 ? "in_progress" : "pending",
                progress_percent: enrolledPathIds.length > 0 ? Math.min(100, completedModuleIds.length * 20) : 0,
                action_href: "/learning",
                action_label: "Start Path",
              },
              {
                stage_key: "resume",
                title: "4. Resume",
                description: "ATS optimization & bullets",
                status: (data?.modules?.resume?.total_resumes ?? 0) > 0 ? "in_progress" : "recommended",
                progress_percent: (data?.modules?.resume?.total_resumes ?? 0) > 0 ? 50 : 0,
                action_href: "/resume/analyze",
                action_label: "Scan ATS",
              },
              {
                stage_key: "interview",
                title: "5. Interview",
                description: "Mock technical & behavioral",
                status: "pending",
                progress_percent: 0,
                action_href: "/interview",
                action_label: "Practice Mock",
              },
              {
                stage_key: "opportunities",
                title: "6. Opportunities",
                description: "Role & internship discovery",
                status: Object.keys(savedJobsMap || {}).length > 0 ? "in_progress" : "pending",
                progress_percent: Object.keys(savedJobsMap || {}).length > 0 ? 40 : 0,
                action_href: "/jobs",
                action_label: "Find Jobs",
              },
              {
                stage_key: "applications",
                title: "7. Applications",
                description: "Pipeline & offer follow-up",
                status: "pending",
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
                  className={`min-w-[205px] sm:min-w-[225px] lg:min-w-0 snap-start p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                    isInProgress
                      ? "bg-[#E6F2ED]/80 border-[#5F4A8B]/35 shadow-2xs"
                      : isDone
                      ? "bg-white border-[#B8DFCD]"
                      : "bg-[#F9FCFB] border-[#DCE7E2]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-ink-950">{stage.title}</span>
                      {isDone ? (
                        <div className="w-5 h-5 rounded-full bg-[#ECF5F0] text-emerald-600 flex items-center justify-center">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      ) : isInProgress ? (
                        <span className="w-2.5 h-2.5 rounded-full bg-primary-600 animate-pulse" />
                      ) : (
                        <span className="text-[10px] text-ink-500 font-mono tabular-nums">
                          {stage.progress_percent}%
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-ink-600 leading-snug line-clamp-2 min-h-[30px] m-0">
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-3">
                    <div className="w-full h-1.5 rounded-full bg-surface border border-line overflow-hidden mb-2.5">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isDone
                            ? "bg-[#1E7A55]"
                            : isInProgress
                            ? "bg-[#5F4A8B]"
                            : "bg-[#E6E1EC]"
                        }`}
                        style={{ width: `${stage.progress_percent}%` }}
                      />
                    </div>

                    <Link
                      href={stage.action_href}
                      className={`type-button w-full py-1.5 px-2 rounded-xl text-[11px] text-center block no-underline transition-colors ${
                        isInProgress
                          ? "bg-[#5F4A8B] hover:bg-[#49376F] text-white"
                          : isDone
                          ? "bg-[#E3F4EC] text-[#5F4A8B] hover:bg-[#D5ECE1]"
                          : "bg-white border border-[#DCE7E2] text-[#42554B] hover:text-[#28252D]"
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
          {/* Left: Personalized Next Actions / Recommendations (7 cols) */}
          <section className="lg:col-span-7 space-y-6">
            <PersonalizedRecommendationsWidget />

            {/* Chronological Activity Timeline */}
            <div className="p-6 sm:p-7 rounded-[24px] bg-surface border border-line shadow-level-1">
              <div className="flex items-center justify-between pb-4 border-b border-line">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-primary-50 border border-primary-200 text-primary-600 flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold font-display text-ink-950 m-0">
                      Activity Timeline
                    </h2>
                    <p className="text-xs text-ink-600 m-0 mt-0.5">
                      Consolidated record of completed milestones across all modules.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {(data?.timeline || []).length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-line bg-subtle p-5 text-center">
                    <p className="text-xs font-semibold text-ink-950 m-0">No recent career events recorded yet</p>
                    <p className="text-[11px] text-ink-600 mt-1 mb-3">
                      Run an ATS resume scan, complete a learning lab, or save a role to populate your timeline.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <Link
                        href="/resume/analyze"
                        className="px-3.5 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-[11px] font-semibold no-underline"
                      >
                        Run ATS Scan
                      </Link>
                      <Link
                        href="/jobs"
                        className="px-3.5 py-1.5 rounded-lg bg-surface border border-line hover:border-primary-600 text-ink-950 text-[11px] font-semibold no-underline"
                      >
                        Explore Jobs
                      </Link>
                    </div>
                  </div>
                ) : (
                  (data?.timeline || []).map((event: any, idx: number) => {
                  const mod = getModuleBadge(event.module);
                  return (
                    <div key={event.id || idx} className="flex items-start gap-3.5 group">
                      <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                        {idx + 1}
                      </div>

                      <div className="flex-1 min-w-0 pb-3 border-b border-[#E6E1EC]/60 group-last:border-none">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#28252D]">
                              {event.title}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${mod.color}`}
                            >
                              {mod.label}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#575163] shrink-0 font-mono">
                            {event.relative_time}
                          </span>
                        </div>

                        <p className="text-xs text-[#575163] mt-1 m-0 leading-relaxed">
                          {event.description}
                        </p>

                        {event.href && (
                          <Link
                            href={event.href}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5F4A8B] hover:underline mt-1.5 no-underline"
                          >
                            <span>Inspect record</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                }))}
              </div>
            </div>
          </section>

          {/* Right Column: Weekly Progress, Saved Items, Upcoming & Alerts (5 cols) */}
          <aside className="lg:col-span-5 space-y-6">
            {/* Weekly Momentum Tracker */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#FEF8D4] border border-[#E6E1EC]/35 text-amber-600 flex items-center justify-center">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#28252D] m-0">Weekly Momentum</h2>
                    <span className="text-[11px] text-[#575163]">Activity & Learning Hours</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-bold">
                  <Flame className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span>{data?.weekly_progress?.current_streak ?? 0} Day Streak</span>
                </div>
              </div>

              {/* 7-Day Activity Bars */}
              <div className="pt-2">
                <div className="flex items-end justify-between gap-1.5 h-20 px-2 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-3">
                  {(
                    data?.weekly_progress?.days || [
                      { day: "Mon", activities_count: 0 },
                      { day: "Tue", activities_count: 0 },
                      { day: "Wed", activities_count: 0 },
                      { day: "Thu", activities_count: 0 },
                      { day: "Fri", activities_count: 0 },
                      { day: "Sat", activities_count: 0 },
                      { day: "Sun", activities_count: 0 },
                    ]
                  ).map((d) => {
                    const heightPercent = d.activities_count > 0 ? Math.min(100, Math.max(20, d.activities_count * 20)) : 12;
                    return (
                      <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                        <div className="w-full flex items-end justify-center h-12">
                          <div
                            className="w-full max-w-[20px] rounded-t-md transition-all"
                            style={{
                              height: `${heightPercent}%`,
                              background:
                                d.activities_count > 0
                                  ? "linear-gradient(180deg, #5F4A8B 0%, #3E8E75 100%)"
                                  : "#DCE7E2",
                            }}
                            title={`${d.day}: ${d.activities_count} activities`}
                          />
                        </div>
                        <span className="type-tech-label text-[10px] text-[#7E778B]">{d.day}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-[#575163]">
                  <span>Weekly Goal: {data?.weekly_progress?.weekly_goal_hours ?? 5} hours</span>
                  <strong className="text-[#28252D]">
                    {data?.weekly_progress?.weekly_hours_completed ?? 0} /{" "}
                    {data?.weekly_progress?.weekly_goal_hours ?? 5.0} hrs
                  </strong>
                </div>

                <div className="w-full h-2 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] overflow-hidden mt-1.5">
                  <div
                    className="h-full bg-[#5F4A8B] rounded-full"
                    style={{
                      width: `${Math.min(
                        100,
                        data?.weekly_progress?.goal_progress_percent ?? 0
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Saved & Upcoming Hub */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center">
                    <Bookmark className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#28252D] m-0">Saved &amp; Upcoming</h2>
                    <span className="text-[11px] text-[#575163]">Pinned items and events</span>
                  </div>
                </div>
                <Link
                  href="/dashboard/saved"
                  className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline"
                >
                  View All →
                </Link>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-4 h-4 text-[#5F4A8B]" />
                    <div>
                      <div className="text-xs font-bold text-[#28252D]">Saved Jobs</div>
                      <div className="text-[11px] text-[#575163]">
                        {data?.saved_and_upcoming?.summary?.saved_jobs_count ??
                          Object.keys(savedJobsMap || {}).length}{" "}
                        postings tracked
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/dashboard/saved?tab=jobs"
                    className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline"
                  >
                    Manage
                  </Link>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-4 h-4 text-amber-600" />
                    <div>
                      <div className="text-xs font-bold text-[#28252D]">Saved Learning</div>
                      <div className="text-[11px] text-[#575163]">
                        {data?.saved_and_upcoming?.summary?.saved_learning_count ??
                          savedResourceIds.length}{" "}
                        courses &amp; labs
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/dashboard/saved?tab=courses"
                    className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline"
                  >
                    Manage
                  </Link>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <div>
                      <div className="text-xs font-bold text-[#28252D]">Skill Progress</div>
                      <div className="text-[11px] text-[#575163]">Detailed competency metrics</div>
                    </div>
                  </div>
                  <Link
                    href="/dashboard/progress"
                    className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline"
                  >
                    Open
                  </Link>
                </div>
              </div>
            </div>

            {/* Notifications & System Alerts Preview */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#E8DFF0] border border-sage-200 text-forest-600 flex items-center justify-center">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#28252D] m-0">Notifications</h2>
                    <span className="text-[11px] text-[#575163]">System and pipeline updates</span>
                  </div>
                </div>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#E8DFF0] text-forest-700 text-[10px] font-bold">
                    {unreadCount} unread
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {(data?.notifications?.latest || []).length === 0 ? (
                  <div className="p-3.5 rounded-xl border border-dashed border-[#E6E1EC] bg-[#FFFFFF] text-center text-xs text-[#7E778B]">
                    No recent notifications yet.
                  </div>
                ) : (
                  (data?.notifications?.latest || []).map((n: any) => (
                  <div
                    key={n.id}
                    className={`p-3 rounded-xl border text-xs ${
                      n.read ? "bg-[#FFFFFF] border-[#E6E1EC]" : "bg-[#FFFFFF] border-[#5F4A8B]/30"
                    }`}
                  >
                    <div className="font-bold text-[#28252D]">{n.title}</div>
                    <div className="text-[#575163] text-[11px] mt-0.5 leading-snug">
                      {n.message}
                    </div>
                  </div>
                )))}
              </div>

              <Link
                href="/notifications"
                className="w-full py-2.5 rounded-xl border border-[#E6E1EC] hover:bg-[#FFFFFF] text-xs font-semibold text-[#575163] hover:text-[#28252D] block text-center no-underline transition-colors"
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
