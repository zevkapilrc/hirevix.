"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  FileText,
  FileCheck2,
  Briefcase,
  GraduationCap,
  Mic,
  Target,
  ArrowRight,
  CheckCircle2,
  Bell,
  Plus,
  ExternalLink,
  User,
  CreditCard,
  Activity,
  RefreshCw,
  AlertCircle,
  Bookmark,
  Layers,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "@/src/components/account/AccountHubNav";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import {
  paymentService,
  SubscriptionStatusResult,
} from "@/src/lib/services/paymentService";
import {
  getCandidateAnalyses,
  getSavedResumeDrafts,
  auditProfileCompleteness,
  RecentAnalysisItem,
  ResumeDraftItem,
} from "@/src/lib/services/authenticatedHomeService";

export function HirevixMasterDashboard() {
  const { user } = useFirebaseAuth();
  const profile = useCareerProfileStore((s) => s.profile);
  const targetRoles = useCareerProfileStore((s) => s.targetRoles);
  const activeTargetRole = useCareerProfileStore((s) => s.activeTargetRole);
  const savedJobsMap = useSavedJobsStore((s) => s.savedJobs);

  const enrolledPathIds = useLearningStore((s) => s.enrolledPathIds);
  const completedModuleIds = useLearningStore((s) => s.completedModuleIds);
  const savedResourceIds = useLearningStore((s) => s.savedResourceIds);

  const notifications = useNotificationStore((s) => s.notifications);
  const unreadCount = useNotificationStore((s) => s.unreadCount);
  const fetchNotifications = useNotificationStore((s) => s.fetchNotifications);
  const markAsRead = useNotificationStore((s) => s.markAsRead);

  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);
  const [analyses, setAnalyses] = useState<RecentAnalysisItem[]>([]);
  const [drafts, setDrafts] = useState<ResumeDraftItem[]>([]);
  const [subscriptionInfo, setSubscriptionInfo] =
    useState<SubscriptionStatusResult | null>(null);

  const loadWorkspaceData = useCallback(async () => {
    setLoadingData(true);
    setDataError(null);
    try {
      const [loadedAnalyses, loadedDrafts] = await Promise.all([
        getCandidateAnalyses(),
        Promise.resolve(getSavedResumeDrafts()),
      ]);
      setAnalyses(loadedAnalyses);
      setDrafts(loadedDrafts);

      if (user?.uid) {
        fetchNotifications(user.uid);
        paymentService
          .getSubscriptionStatus()
          .then((res) => setSubscriptionInfo(res))
          .catch(() => {
            // Unauthenticated or offline backend: keep null rather than fabricating plan data
            setSubscriptionInfo(null);
          });
      }
    } catch (err: any) {
      setDataError(err?.message || "Unable to load workspace records.");
    } finally {
      setLoadingData(false);
    }
  }, [user?.uid, fetchNotifications]);

  useEffect(() => {
    loadWorkspaceData();
  }, [loadWorkspaceData]);

  // Resolve real user display name without fabricating placeholder persona
  const rawName =
    user?.displayName ||
    (profile?.personalInfo?.name &&
    profile.personalInfo.name !== "Candidate Profile"
      ? profile.personalInfo.name
      : "") ||
    (user?.email ? user.email.split("@")[0] : "");

  const firstName = rawName
    ? rawName.trim().split(" ")[0].charAt(0).toUpperCase() +
      rawName.trim().split(" ")[0].slice(1)
    : "";

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const configuredTargetRole =
    activeTargetRole || targetRoles?.[0] || profile?.targetRoles?.[0] || "";

  const savedJobsList = Object.values(savedJobsMap || {});
  const activeApplicationsCount = savedJobsList.filter(
    (j) => j.status !== "Saved" && j.status !== "Closed" && j.status !== "Withdrawn"
  ).length;

  const profileAudit = auditProfileCompleteness(profile);
  const latestAnalysis = analyses.length > 0 ? analyses[0] : null;

  const quickActions = [
    {
      title: "Build Resume",
      desc: "Live A4 editor with ATS-tested templates",
      href: "/resume/builder",
      icon: FileText,
    },
    {
      title: "Analyze Resume",
      desc: "28-point diagnostic audit with line-level feedback",
      href: "/resume/analyze",
      icon: FileCheck2,
    },
    {
      title: "Find Jobs",
      desc: "Browse matched openings & save to pipeline",
      href: "/jobs",
      icon: Briefcase,
    },
    {
      title: "Prepare for Interview",
      desc: "Role-specific questions & mock evaluation",
      href: "/interview",
      icon: Mic,
    },
    {
      title: "Explore Learning",
      desc: "Structured engineering tracks & verified courses",
      href: "/learning",
      icon: GraduationCap,
    },
    {
      title: "Career Missions",
      desc: "Practical milestones aligned to target roles",
      href: "/career/missions",
      icon: Target,
    },
  ];

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-20 text-left">
        {/* Shared Account Ecosystem Navigation */}
        <AccountHubNav
          activeTab="dashboard"
          subscriptionState={subscriptionInfo?.state ?? null}
        />

        <div className="space-y-8">
          {/* ── 1. Welcome Header ── */}
          <section className="rounded-[24px] bg-gradient-to-r from-[#FAF8FF] via-white to-white border border-[#E9E2FF] p-6 sm:p-8 shadow-2xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] font-semibold">
                    Career Workspace
                  </span>
                  {configuredTargetRole ? (
                    <span className="text-[#51607A]">
                      Target Role:{" "}
                      <strong className="text-[#17143F]">{configuredTargetRole}</strong>
                    </span>
                  ) : (
                    <Link
                      href="/preferences"
                      className="text-[#6941F5] font-medium hover:underline no-underline"
                    >
                      + Set target career role
                    </Link>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold text-[#17143F] tracking-tight m-0">
                  {firstName ? `${getGreeting()}, ${firstName}` : getGreeting()}
                </h1>

                <p className="text-sm text-[#51607A] max-w-2xl m-0 leading-relaxed">
                  Review your resume diagnostics, manage active applications, and track skill progression from one unified workspace.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  href="/resume/analyze"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-xs transition-all no-underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Analyze Resume</span>
                </Link>
                <Link
                  href="/resume/builder"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF] text-xs font-semibold transition-all no-underline"
                >
                  <FileText className="w-3.5 h-3.5 text-[#6941F5]" />
                  <span>Resume Studio</span>
                </Link>
                <Link
                  href="/profile"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF] text-xs font-semibold transition-all no-underline"
                >
                  <User className="w-3.5 h-3.5 text-[#6941F5]" />
                  <span>Profile</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Error Recovery Banner (if data load failed) */}
          {dataError && (
            <div className="p-4 rounded-2xl bg-[#FEF2F2] border border-[#DC2626]/25 flex items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-2.5 text-[#DC2626]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{dataError}</span>
              </div>
              <button
                type="button"
                onClick={loadWorkspaceData}
                className="px-3 py-1.5 rounded-full bg-white border border-[#DC2626]/30 text-[#DC2626] font-semibold hover:bg-[#FEF2F2] cursor-pointer inline-flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {/* ── 2. Grounded Overview Cards (Real User Data Only) ── */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/resume/my-resumes"
              className="p-5 rounded-[20px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 shadow-2xs hover:shadow-sm transition-all group no-underline"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#51607A]">
                  Resume Analyses
                </span>
                <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center">
                  <FileCheck2 className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold text-[#17143F] font-mono">
                {loadingData ? "—" : analyses.length}
              </div>
              <span className="text-[11px] text-[#51607A] mt-1 block">
                {latestAnalysis
                  ? `Latest ATS score: ${latestAnalysis.atsScore}%`
                  : `${drafts.length} saved builder draft${drafts.length === 1 ? "" : "s"}`}
              </span>
            </Link>

            <Link
              href="/jobs/tracker"
              className="p-5 rounded-[20px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 shadow-2xs hover:shadow-sm transition-all group no-underline"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#51607A]">
                  Jobs &amp; Applications
                </span>
                <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold text-[#17143F] font-mono">
                {savedJobsList.length}
              </div>
              <span className="text-[11px] text-[#51607A] mt-1 block">
                {activeApplicationsCount > 0
                  ? `${activeApplicationsCount} active application${activeApplicationsCount === 1 ? "" : "s"}`
                  : "Saved opportunities tracked"}
              </span>
            </Link>

            <Link
              href="/learning/my-learning"
              className="p-5 rounded-[20px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 shadow-2xs hover:shadow-sm transition-all group no-underline"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#51607A]">
                  Learning Progress
                </span>
                <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold text-[#17143F] font-mono">
                {completedModuleIds.length}
              </div>
              <span className="text-[11px] text-[#51607A] mt-1 block">
                Modules completed across {enrolledPathIds.length} track
                {enrolledPathIds.length === 1 ? "" : "s"}
              </span>
            </Link>

            <Link
              href="/profile"
              className="p-5 rounded-[20px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 shadow-2xs hover:shadow-sm transition-all group no-underline"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#51607A]">
                  Profile Completion
                </span>
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    profileAudit.score >= 80
                      ? "bg-[#FAF8FF] text-[#10B981]"
                      : "bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold text-[#17143F] font-mono">
                {profileAudit.score}%
              </div>
              <span className="text-[11px] text-[#51607A] mt-1 block">
                {profileAudit.missingSteps.length === 0
                  ? "All sections populated"
                  : `${profileAudit.missingSteps.length} section${profileAudit.missingSteps.length === 1 ? "" : "s"} remaining`}
              </span>
            </Link>
          </section>

          {/* ── 3. Quick Actions Grid (6 Real Feature Shortcuts) ── */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#17143F] m-0">
                Quick Actions
              </h2>
              <Link
                href="/tools"
                className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
              >
                View all career tools →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickActions.map((act) => {
                const Icon = act.icon;
                return (
                  <Link
                    key={act.href}
                    href={act.href}
                    className="p-4 rounded-[18px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 shadow-2xs hover:shadow-sm transition-all flex items-start gap-3.5 no-underline group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center shrink-0 group-hover:bg-[#6941F5] group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xs font-bold text-[#17143F] group-hover:text-[#6941F5] transition-colors m-0">
                          {act.title}
                        </h3>
                        <ArrowRight className="w-3.5 h-3.5 text-[#51607A] group-hover:text-[#6941F5] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </div>
                      <p className="text-[11px] text-[#51607A] mt-0.5 m-0 leading-snug">
                        {act.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* ── 4. Two-Column Main Activity Area ── */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column (7 cols): Recent Analyses + Saved Drafts & Resources */}
            <div className="lg:col-span-7 space-y-6">
              {/* Recent Resume Analyses */}
              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#F0ECFF] pb-3">
                  <div>
                    <h2 className="text-base font-bold text-[#17143F] m-0">
                      Recent Resume Analyses
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Reports generated from your uploaded documents.
                    </p>
                  </div>
                  <Link
                    href="/resume/analyze"
                    className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                  >
                    + Upload resume
                  </Link>
                </div>

                {loadingData ? (
                  <div className="space-y-3 animate-pulse">
                    <div className="h-14 bg-[#FAF8FF] rounded-xl" />
                    <div className="h-14 bg-[#FAF8FF] rounded-xl" />
                  </div>
                ) : analyses.length > 0 ? (
                  <div className="space-y-3">
                    {analyses.slice(0, 4).map((item) => (
                      <div
                        key={item.analysisId}
                        className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-white border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#17143F] truncate">
                              {item.fileName}
                            </div>
                            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#51607A] font-mono mt-0.5">
                              <span>
                                {new Date(item.createdAt).toLocaleDateString()}
                              </span>
                              <span>·</span>
                              <span className="text-[#6941F5] font-semibold">
                                ATS {item.atsScore}%
                              </span>
                            </div>
                          </div>
                        </div>

                        <Link
                          href={`/resume/report/${encodeURIComponent(item.analysisId)}`}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold no-underline shrink-0 transition-colors"
                        >
                          <span>View Report</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-3">
                    <h3 className="text-sm font-bold text-[#17143F] m-0">
                      No resume analyses yet
                    </h3>
                    <p className="text-xs text-[#51607A] m-0 leading-relaxed">
                      Upload a resume PDF or DOCX to run your baseline 28-point ATS diagnostic and unlock targeted bullet improvements.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Link
                        href="/resume/analyze"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold no-underline transition-colors"
                      >
                        <span>Run First Analysis</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="/resume/builder"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E9E2FF] text-[#17143F] hover:text-[#6941F5] text-xs font-semibold no-underline transition-colors"
                      >
                        <span>Start in Builder</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Continue Where You Left Off: Drafts & Saved Learning */}
              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#F0ECFF] pb-3">
                  <div>
                    <h2 className="text-base font-bold text-[#17143F] m-0">
                      Continue Working
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Saved resume drafts and bookmarked learning materials.
                    </p>
                  </div>
                  <Link
                    href="/learning/my-learning"
                    className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                  >
                    My Learning →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {drafts.length > 0 ? (
                    drafts.slice(0, 2).map((d) => (
                      <Link
                        key={d.id}
                        href="/resume/builder"
                        className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5]/40 transition-all no-underline block"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-mono font-bold uppercase text-[#6941F5]">
                            Resume Draft
                          </span>
                          <span className="text-[10px] text-[#51607A]">
                            {d.lastUpdated}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-[#17143F] truncate">
                          {d.title}
                        </div>
                        <div className="text-[11px] text-[#51607A] mt-0.5">
                          {d.sectionCount} populated sections
                        </div>
                      </Link>
                    ))
                  ) : (
                    <Link
                      href="/resume/builder"
                      className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5]/40 transition-all no-underline block"
                    >
                      <span className="text-[10px] font-mono font-bold uppercase text-[#6941F5] block mb-1">
                        Document Studio
                      </span>
                      <div className="text-xs font-bold text-[#17143F]">
                        Create a Resume Draft
                      </div>
                      <div className="text-[11px] text-[#51607A] mt-0.5">
                        Build a clean, single-column layout in Resume Studio
                      </div>
                    </Link>
                  )}

                  <Link
                    href="/learning/my-learning"
                    className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5]/40 transition-all no-underline block"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono font-bold uppercase text-[#6941F5]">
                        Saved Resources
                      </span>
                      <Bookmark className="w-3.5 h-3.5 text-[#6941F5]" />
                    </div>
                    <div className="text-xs font-bold text-[#17143F]">
                      {savedResourceIds.length} Bookmarked Resource
                      {savedResourceIds.length === 1 ? "" : "s"}
                    </div>
                    <div className="text-[11px] text-[#51607A] mt-0.5">
                      {enrolledPathIds.length} active learning path
                      {enrolledPathIds.length === 1 ? "" : "s"}
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column (5 cols): Saved Jobs + Notifications + Account Usage/Billing */}
            <div className="lg:col-span-5 space-y-6">
              {/* Saved Jobs & Applications */}
              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#F0ECFF] pb-3">
                  <div>
                    <h2 className="text-base font-bold text-[#17143F] m-0">
                      Job Pipeline
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Saved jobs and tracked applications.
                    </p>
                  </div>
                  <Link
                    href="/jobs/tracker"
                    className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                  >
                    Open Tracker
                  </Link>
                </div>

                {savedJobsList.length > 0 ? (
                  <div className="space-y-2.5">
                    {savedJobsList.slice(0, 4).map((job) => (
                      <div
                        key={job.id}
                        className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#17143F] truncate">
                            {job.title}
                          </div>
                          <div className="text-[11px] text-[#51607A] truncate">
                            {job.company} · {job.location}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white border border-[#E9E2FF] text-[#6941F5]">
                            {job.status}
                          </span>
                          {job.applicationUrl && (
                            <a
                              href={job.applicationUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-lg text-[#51607A] hover:text-[#6941F5]"
                              title="Open posting"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-2.5">
                    <div className="text-xs font-bold text-[#17143F]">
                      Your job pipeline is empty
                    </div>
                    <p className="text-[11px] text-[#51607A] m-0 leading-relaxed">
                      Save roles from the job board to track application stages and match scores.
                    </p>
                    <Link
                      href="/jobs"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                    >
                      <span>Explore open roles</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Recent Notifications Preview */}
              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#F0ECFF] pb-3">
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-[#17143F] m-0">
                      Notifications
                    </h2>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-[#F0ECFF] text-[#6941F5] text-[10px] font-bold">
                        {unreadCount} unread
                      </span>
                    )}
                  </div>
                  <Link
                    href="/notifications"
                    className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                  >
                    Manage all
                  </Link>
                </div>

                {notifications.length > 0 ? (
                  <div className="space-y-2.5">
                    {notifications.slice(0, 3).map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3 rounded-xl border transition-all ${
                          notif.isRead
                            ? "bg-white border-[#E9E2FF]"
                            : "bg-[#FAF8FF] border-[#6941F5]/30"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-xs font-semibold text-[#17143F]">
                            {notif.title}
                          </div>
                          {!notif.isRead && user?.uid && (
                            <button
                              type="button"
                              onClick={() => markAsRead(notif.id, user.uid)}
                              className="text-[10px] font-semibold text-[#6941F5] hover:underline bg-transparent border-none cursor-pointer shrink-0"
                            >
                              Mark read
                            </button>
                          )}
                        </div>
                        <p className="text-[11px] text-[#51607A] m-0 mt-0.5 line-clamp-2">
                          {notif.message}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center gap-3 text-xs text-[#51607A]">
                    <Bell className="w-4 h-4 text-[#6941F5] shrink-0" />
                    <span>No notifications right now. Alerts appear here as your activity grows.</span>
                  </div>
                )}
              </div>

              {/* Plan & Usage Quick Summary */}
              <div className="p-6 rounded-[20px] bg-[#FAF8FF] border border-[#E9E2FF] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#17143F]">
                    Account Plan &amp; Quotas
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-[#6941F5]">
                    {subscriptionInfo?.plan_id || "FREE"}
                  </span>
                </div>
                <p className="text-[11px] text-[#51607A] m-0 leading-relaxed">
                  {subscriptionInfo?.subscription?.message ||
                    "Manage subscription billing, UPI payment verifications, and daily tool usage allowances."}
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <Link
                    href="/billing"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Billing &amp; Plans</span>
                  </Link>
                  <span className="text-[#E7E3F5]">·</span>
                  <Link
                    href="/usage"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                  >
                    <Activity className="w-3.5 h-3.5" />
                    <span>View Quotas</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* ── 5. Profile Grounding & Completeness Checklist ── */}
          <section className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#F0ECFF]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#17143F]">
                    Career Profile Completeness
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] font-mono text-[11px] font-bold">
                    {profileAudit.score}%
                  </span>
                </div>
                <p className="text-xs text-[#51607A] m-0 mt-0.5">
                  Complete core sections to keep job match scoring and career tools accurate.
                </p>
              </div>
              <Link
                href="/profile"
                className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
              >
                Update Profile →
              </Link>
            </div>

            {profileAudit.missingSteps.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {profileAudit.missingSteps.map((step) => (
                  <Link
                    key={step.id}
                    href={step.href}
                    className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5]/40 transition-all no-underline flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#17143F]">
                        {step.label}
                      </div>
                      <p className="text-[11px] text-[#51607A] mt-1 m-0 leading-snug">
                        {step.description}
                      </p>
                    </div>
                    <div className="mt-2 pt-2 border-t border-[#E9E2FF] text-[11px] font-semibold text-[#6941F5] flex items-center gap-1">
                      <span>Complete step</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#10B981]/25 text-xs text-[#10B981] font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>All profile foundations are populated and ready across Hirevix tools.</span>
              </div>
            )}
          </section>
        </div>
      </div>
    </HirevixAppShell>
  );
}

export default HirevixMasterDashboard;
