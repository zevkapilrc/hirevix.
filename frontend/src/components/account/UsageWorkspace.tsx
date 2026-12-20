"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Activity,
  FileCheck2,
  Mic,
  Briefcase,
  CheckCircle2,
  Lock,
  RefreshCw,
  AlertCircle,
  ArrowRight,
  CreditCard,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "./AccountHubNav";
import {
  paymentService,
  SubscriptionStatusResult,
} from "@/src/lib/services/paymentService";
import { resolvePlanConfig } from "@/src/lib/constants/plans";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { getCandidateAnalyses } from "@/src/lib/services/authenticatedHomeService";
import QRPaymentModal from "@/src/components/payment/QRPaymentModal";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export function UsageWorkspace() {
  const { user, loading: authLoading } = useFirebaseAuth();
  const savedJobsMap = useSavedJobsStore((s) => s.savedJobs);
  const completedModuleIds = useLearningStore((s) => s.completedModuleIds);
  const enrolledPathIds = useLearningStore((s) => s.enrolledPathIds);

  const [subscriptionInfo, setSubscriptionInfo] =
    useState<SubscriptionStatusResult | null>(null);
  const [totalAnalysesCount, setTotalAnalysesCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState<boolean>(false);

  const fetchUsageData = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMsg(null);
      const [subStatus, analysesList] = await Promise.all([
        paymentService.getSubscriptionStatus(),
        getCandidateAnalyses(),
      ]);
      setSubscriptionInfo(subStatus);
      setTotalAnalysesCount(analysesList.length);
    } catch (err: any) {
      setErrorMsg(
        err?.message || "Usage and quota telemetry could not be retrieved."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading) {
      if (user) {
        fetchUsageData();
      } else {
        setLoading(false);
        setErrorMsg("Sign in to inspect server-enforced daily usage quotas and plan entitlements.");
      }
    }
  }, [user, authLoading, fetchUsageData]);

  const quotas = subscriptionInfo?.quotas;
  const resumeQuota = quotas?.resume_scans;
  const interviewQuota = quotas?.interview_attempts;
  const jobDepthQuota = quotas?.job_match_depth;

  const isPro = Boolean(subscriptionInfo?.is_pro);
  const activePlan = subscriptionInfo?.plan_id
    ? resolvePlanConfig(subscriptionInfo.plan_id)
    : resolvePlanConfig("FREE");

  const renderQuotaBar = (
    title: string,
    icon: React.ElementType,
    quota: Record<string, any> | undefined,
    fallbackUnit: string,
    href: string,
    ctaLabel: string
  ) => {
    const Icon = icon;
    const limit = Number(quota?.limit ?? 0);
    const used = Number(quota?.used ?? 0);
    const isUnlimited = limit >= 999999;
    const pct =
      isUnlimited || limit <= 0
        ? isUnlimited
          ? 0
          : 100
        : Math.min(100, Math.round((used / limit) * 100));

    return (
      <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#28252D] m-0">{title}</h3>
              <span className="text-[11px] text-[#575163]">
                {isUnlimited
                  ? "Unlimited daily allowance"
                  : `${used} of ${limit} ${fallbackUnit} used today`}
              </span>
            </div>
          </div>

          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold ${
              isUnlimited
                ? "bg-[#FFFFFF] text-[#10B981]"
                : quota?.allowed === false
                ? "bg-[#FEF2F2] text-[#DC2626]"
                : "bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B]"
            }`}
          >
            {isUnlimited ? "Unlimited" : `${used} / ${limit}`}
          </span>
        </div>

        {/* Progress Visualization */}
        <div className="w-full h-2.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] overflow-hidden">
          {isUnlimited ? (
            <div className="h-full w-full bg-[#10B981]/40" />
          ) : (
            <div
              className={`h-full transition-all duration-300 ${
                pct >= 100
                  ? "bg-[#DC2626]"
                  : pct >= 75
                  ? "bg-[#F59E0B]"
                  : "bg-[#5F4A8B]"
              }`}
              style={{ width: `${pct}%` }}
            />
          )}
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="text-[#575163]">
            {quota?.message || "Enforced daily by Hirevix. entitlements."}
          </span>
          <Link
            href={href}
            className="font-semibold text-[#5F4A8B] hover:underline no-underline shrink-0"
          >
            {ctaLabel} →
          </Link>
        </div>
      </div>
    );
  };

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-20 text-left">
        <AccountHubNav
          activeTab="usage"
          subscriptionState={subscriptionInfo?.state ?? null}
        />

        <div className="space-y-8">
          {/* Header */}
          <section className="relative isolate overflow-hidden rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-8 shadow-2xs">
            <HomeHeroBackdrop />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#28252D] tracking-tight m-0">
                  Usage &amp; Plan Management
                </h1>
                <p className="text-xs sm:text-sm text-[#575163] mt-1 m-0 max-w-2xl">
                  Real-time daily tool quotas, plan entitlements, and workspace resource counts enforced by your active tier.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={fetchUsageData}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-semibold text-[#28252D] cursor-pointer"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${
                      loading ? "animate-spin text-[#5F4A8B]" : "text-[#575163]"
                    }`}
                  />
                  <span>Refresh</span>
                </button>

                <Link
                  href="/billing"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold no-underline shadow-xs"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Manage Plan</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Unavailable / Auth Error State */}
          {errorMsg && (
            <div className="p-5 rounded-[20px] bg-[#FEF2F2] border border-[#DC2626]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div className="flex items-start gap-2.5 text-[#DC2626]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <strong className="block">Usage data unavailable</strong>
                  <span>{errorMsg}</span>
                </div>
              </div>
              {user ? (
                <button
                  type="button"
                  onClick={fetchUsageData}
                  className="px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#DC2626]/30 text-[#DC2626] font-semibold cursor-pointer shrink-0"
                >
                  Retry
                </button>
              ) : (
                <Link
                  href="/login?redirect=/usage"
                  className="px-4 py-2 rounded-full bg-[#5F4A8B] text-white font-semibold no-underline shrink-0"
                >
                  Sign In
                </Link>
              )}
            </div>
          )}

          {/* Plan Banner + Upgrade Action */}
          {!errorMsg && (
            <section className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                  Active Entitlement Tier
                </span>
                <h2 className="text-xl font-bold text-[#28252D] m-0">
                  {loading ? "Checking status..." : activePlan.displayName}
                </h2>
                <p className="text-xs text-[#575163] m-0">
                  {subscriptionInfo?.subscription?.message ||
                    "Quotas reset automatically every 24 hours on Free plans."}
                </p>
              </div>

              {!isPro && !loading && (
                <button
                  type="button"
                  onClick={() => setShowUpgradeModal(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold shadow-xs cursor-pointer border-none shrink-0"
                >
                  <span>Unlock Unlimited Quotas</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </section>
          )}

          {/* Daily Quota Cards */}
          {!errorMsg && (
            <section className="space-y-4">
              <h2 className="text-base font-bold text-[#28252D] m-0">
                Daily Server-Enforced Quotas
              </h2>

              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 animate-pulse">
                  <div className="h-36 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC]" />
                  <div className="h-36 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC]" />
                  <div className="h-36 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC]" />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {renderQuotaBar(
                    "Resume ATS Analyses",
                    FileCheck2,
                    resumeQuota,
                    "scans",
                    "/resume/analyze",
                    "Analyze Resume"
                  )}
                  {renderQuotaBar(
                    "Mock Interview Sessions",
                    Mic,
                    interviewQuota,
                    "attempts",
                    "/interview",
                    "Practice Interview"
                  )}

                  {/* Job Match Depth Card */}
                  <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0">
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#28252D] m-0">
                            Job Match Search Depth
                          </h3>
                          <span className="text-[11px] text-[#575163]">
                            Maximum ranked results per query
                          </span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B]">
                        Top {jobDepthQuota?.limit ?? (isPro ? 50 : 5)}
                      </span>
                    </div>

                    <div className="w-full h-2.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] overflow-hidden">
                      <div
                        className="h-full bg-[#5F4A8B]"
                        style={{ width: isPro ? "100%" : "20%" }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="text-[#575163]">
                        {isPro
                          ? "50+ deep telemetry job matches unlocked."
                          : "Free tier displays top 5 matches per search."}
                      </span>
                      <Link
                        href="/jobs"
                        className="font-semibold text-[#5F4A8B] hover:underline no-underline shrink-0"
                      >
                        Browse Jobs →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Feature Entitlements & Stored Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Entitlements Matrix */}
            <div className="lg:col-span-7 p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
              <div className="pb-3 border-b border-[#E8DFF0]">
                <h2 className="text-base font-bold text-[#28252D] m-0">
                  Plan Capabilities &amp; Access Rules
                </h2>
                <p className="text-xs text-[#575163] m-0 mt-0.5">
                  Features authorized for your current tier ({activePlan.name}).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  {
                    label: "Unlimited Daily ATS Resume Audits",
                    unlocked: isPro,
                  },
                  {
                    label: "Unlimited Mock Interview Rounds",
                    unlocked: isPro,
                  },
                  {
                    label: "Deep Job Match Telemetry (50+ Roles)",
                    unlocked: isPro,
                  },
                  {
                    label: "Clean Vector PDF Export",
                    unlocked: isPro,
                  },
                  {
                    label: "Resume Studio & Templates",
                    unlocked: true,
                  },
                  {
                    label: "Career Twin & Skill Passport",
                    unlocked: true,
                  },
                ].map((ent, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${
                      ent.unlocked
                        ? "bg-[#FFFFFF] border-[#E6E1EC] text-[#28252D]"
                        : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163]"
                    }`}
                  >
                    <span className="font-medium">{ent.label}</span>
                    {ent.unlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    ) : (
                      <Lock className="w-4 h-4 text-[#7E778B] shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Real Stored Workspace Activity */}
            <div className="lg:col-span-5 p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
              <div className="pb-3 border-b border-[#E8DFF0]">
                <h2 className="text-base font-bold text-[#28252D] m-0">
                  Stored Workspace Records
                </h2>
                <p className="text-xs text-[#575163] m-0 mt-0.5">
                  Saved career records currently held in your account.
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                  <span className="text-[#575163]">Saved ATS Analysis Reports</span>
                  <strong className="font-mono text-[#28252D]">
                    {totalAnalysesCount}
                  </strong>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                  <span className="text-[#575163]">Tracked Jobs in Pipeline</span>
                  <strong className="font-mono text-[#28252D]">
                    {Object.keys(savedJobsMap || {}).length}
                  </strong>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                  <span className="text-[#575163]">Enrolled Learning Paths</span>
                  <strong className="font-mono text-[#28252D]">
                    {enrolledPathIds.length}
                  </strong>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                  <span className="text-[#575163]">Completed Learning Modules</span>
                  <strong className="font-mono text-[#28252D]">
                    {completedModuleIds.length}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preserved Authoritative Upgrade Modal */}
        <QRPaymentModal
          isOpen={showUpgradeModal}
          onClose={() => setShowUpgradeModal(false)}
          defaultPlanId="PRO_99"
          onSuccess={() => {
            fetchUsageData();
          }}
        />
      </div>
    </HirevixAppShell>
  );
}

export default UsageWorkspace;

