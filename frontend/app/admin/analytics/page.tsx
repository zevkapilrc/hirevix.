"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  BarChart3,
  TrendingUp,
  Users,
  CreditCard,
  Briefcase,
  ArrowDown,
  RefreshCw,
  Award,
  FileText,
} from "lucide-react";
import {
  adminService,
  AdminDashboardData,
  AdminUser,
  AdminPayment,
  AdminSubscription,
} from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
} from "@/src/components/console/ConsolePrimitives";
import {
  AdminAreaChart,
  AdminDonutBreakdown,
  AdminBarComparison,
} from "@/src/components/console/AdminCharts";
import { HIREVIX_VIZ_PALETTE } from "@/src/components/visualizations";
import toast from "react-hot-toast";

export default function AdminAnalyticsPage() {
  const [dashboard, setDashboard] = useState<AdminDashboardData | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [payments, setPayments] = useState<AdminPayment[]>([]);
  const [subscriptions, setSubscriptions] = useState<AdminSubscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);

      const [dashRes, usersRes, paymentsRes, subsRes] =
        await Promise.allSettled([
          adminService.getDashboard(),
          adminService.getUsers(),
          adminService.getPayments(),
          adminService.getSubscriptions(),
        ]);

      if (dashRes.status === "rejected" && usersRes.status === "rejected") {
        throw new Error(
          dashRes.reason?.message || "Failed to load platform analytics."
        );
      }

      if (dashRes.status === "fulfilled") setDashboard(dashRes.value);
      if (usersRes.status === "fulfilled") setUsers(usersRes.value);
      if (paymentsRes.status === "fulfilled") setPayments(paymentsRes.value);
      if (subsRes.status === "fulfilled") setSubscriptions(subsRes.value);
    } catch (err: any) {
      const msg = err?.message || "Failed to load analytics";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const metrics = dashboard?.metrics;

  const computed = useMemo(() => {
    const totalUsers = metrics?.total_users ?? users.length;
    const activeUsers = metrics?.active_users ?? users.filter((u) => u.status === "ACTIVE").length;
    const paidUsers =
      metrics != null
        ? (metrics.pro_users || 0) + (metrics.pro_plus_users || 0)
        : users.filter((u) => u.plan === "PRO" || u.plan === "PRO_PLUS").length;

    const freeUsers = Math.max(0, totalUsers - paidUsers);
    const paidConversionPct =
      totalUsers > 0 ? ((paidUsers / totalUsers) * 100).toFixed(1) : "0.0";

    const scoredUsers = users.filter((u) => (u.ats_score || 0) > 0);
    const avgAtsScore =
      scoredUsers.length > 0
        ? Math.round(
            scoredUsers.reduce((acc, u) => acc + (u.ats_score || 0), 0) /
              scoredUsers.length
          )
        : null;

    const resumesAnalyzed = metrics?.resumes_analyzed ?? scoredUsers.length;
    const verifiedRevenue = metrics?.total_revenue_inr ?? 0;
    const todayRevenue = metrics?.today_revenue_inr ?? 0;
    const verifiedTxCount =
      metrics?.verified_payments_count ??
      payments.filter(
        (p) => (p.status || p.payment_status || "").toUpperCase() === "VERIFIED"
      ).length;

    const providerCount = Object.keys(dashboard?.job_providers || {}).length;
    const activeSubCount = subscriptions.filter(
      (s) => (s.status || "").toUpperCase() === "ACTIVE"
    ).length;

    const uniquePaymentCandidates = new Set(
      payments.map((p) => p.user_email || p.user_id).filter(Boolean)
    ).size;

    const domainCounts: Record<string, number> = {};
    for (const u of users) {
      const d = u.domain?.trim() || "Unspecified";
      domainCounts[d] = (domainCounts[d] || 0) + 1;
    }
    const domainBreakdown = Object.entries(domainCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    const pct = (part: number, whole: number) =>
      whole > 0 ? `${Math.min(100, Math.round((part / whole) * 1000) / 10)}%` : "0.0%";

    const funnelSteps = [
      {
        step: "1. Registered Candidate Accounts",
        count: totalUsers,
        rate: totalUsers > 0 ? "100.0%" : "0.0%",
        desc: "Verified accounts recorded in user store",
      },
      {
        step: "2. Active Within Reporting Window",
        count: activeUsers,
        rate: pct(activeUsers, totalUsers),
        desc: "Candidates with active account engagement",
      },
      {
        step: "3. Resume Audit Completed",
        count: Math.max(resumesAnalyzed, scoredUsers.length),
        rate: pct(scoredUsers.length, totalUsers),
        desc: "Accounts with recorded ATS evaluation scores",
      },
      {
        step: "4. Checkout / Payment Initiated",
        count: uniquePaymentCandidates,
        rate: pct(uniquePaymentCandidates, totalUsers),
        desc: "Unique candidates who submitted an order",
      },
      {
        step: "5. Active Paid Tier Conversion",
        count: paidUsers,
        rate: `${paidConversionPct}%`,
        desc: "Pro or Pro+ active plan holders",
      },
    ];

    return {
      totalUsers,
      activeUsers,
      paidUsers,
      freeUsers,
      paidConversionPct,
      avgAtsScore,
      scoredUsersCount: scoredUsers.length,
      resumesAnalyzed,
      verifiedRevenue,
      todayRevenue,
      verifiedTxCount,
      providerCount,
      jobsIndexed: metrics?.jobs_indexed ?? 0,
      activeSubCount,
      domainBreakdown,
      funnelSteps,
    };
  }, [metrics, users, payments, subscriptions, dashboard]);

  if (loading && !dashboard && users.length === 0) {
    return (
      <ConsoleLoadingState label="Aggregating verified platform metrics..." />
    );
  }

  if (error && !dashboard && users.length === 0) {
    return (
      <ConsoleErrorState
        title="Unable to load platform reports"
        message={error}
        onRetry={fetchAnalytics}
      />
    );
  }

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Operations & Finance"
        title="Platform Reports & Cohort Metrics"
        description="Live metrics computed directly from registered user records, resume audits, payment verification ledger, and job index feeds."
        actions={
          <button
            type="button"
            onClick={fetchAnalytics}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#5F4A8B] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Data
          </button>
        }
      />

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Total Candidate Accounts"
          value={computed.totalUsers.toLocaleString()}
          icon={Users}
          tone="purple"
          subtext={`${computed.activeUsers.toLocaleString()} active · ${computed.freeUsers.toLocaleString()} Free tier`}
        />
        <ConsoleStatCard
          label="Paid Tier Conversion"
          value={`${computed.paidConversionPct}%`}
          icon={Award}
          tone="emerald"
          badgeText={`${computed.paidUsers.toLocaleString()} Paid`}
          subtext={`${computed.activeSubCount.toLocaleString()} active subscription records`}
        />
        <ConsoleStatCard
          label="Verified Revenue"
          value={`₹${computed.verifiedRevenue.toLocaleString("en-IN")}`}
          icon={CreditCard}
          tone="emerald"
          badgeText={`+₹${computed.todayRevenue.toLocaleString("en-IN")} today`}
          subtext={`${computed.verifiedTxCount.toLocaleString()} verified payment transactions`}
        />
        <ConsoleStatCard
          label="Indexed Job Openings"
          value={computed.jobsIndexed.toLocaleString()}
          icon={Briefcase}
          tone="purple"
          subtext={`Across ${computed.providerCount} configured feed providers`}
        />
      </div>

      {/* Real Activity Counters */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#575163]">
            <span>Resumes Audited</span>
            <FileText className="h-4 w-4 text-[#5F4A8B]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#28252D]">
            {computed.resumesAnalyzed.toLocaleString()}
          </div>
          <p className="mt-1 text-xs text-[#575163]">
            {computed.scoredUsersCount} candidates currently have a scored resume profile
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#575163]">
            <span>Average Candidate ATS Score</span>
            <BarChart3 className="h-4 w-4 text-[#5F4A8B]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#28252D]">
            {computed.avgAtsScore !== null ? `${computed.avgAtsScore} / 100` : "-"}
          </div>
          <p className="mt-1 text-xs text-[#575163]">
            {computed.avgAtsScore !== null
              ? `Mean across ${computed.scoredUsersCount} scored candidates`
              : "No candidate ATS scores recorded yet"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#575163]">
            <span>Plan Tier Split</span>
            <TrendingUp className="h-4 w-4 text-[#5F4A8B]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#28252D]">
            {(metrics?.pro_users ?? 0).toLocaleString()} Pro ·{" "}
            {(metrics?.pro_plus_users ?? 0).toLocaleString()} Pro+
          </div>
          <p className="mt-1 text-xs text-[#575163]">
            Live distribution from user plan records
          </p>
        </div>
      </div>

      {/* Live Time-Series & Tier Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="border-b border-[#E6E1EC] pb-3">
            <h2 className="m-0 text-sm font-bold text-[#28252D]">
              Candidate Registration Trend
            </h2>
            <p className="m-0 mt-0.5 text-xs text-[#7E778B]">
              Daily signups & cumulative growth curve
            </p>
          </div>
          <AdminAreaChart
            data={(dashboard?.trends?.user_growth || []).map((pt) => ({
              label: String(pt.date || "").slice(5),
              value: Number(pt.new_users ?? 0),
              secondary: Number(pt.total_users ?? 0),
            }))}
            primaryLabel="New Users"
            secondaryLabel="Total Users"
            primaryColor={HIREVIX_VIZ_PALETTE.primary}
            secondaryColor={HIREVIX_VIZ_PALETTE.cobalt}
            height={190}
          />
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="border-b border-[#E6E1EC] pb-3">
            <h2 className="type-section-heading m-0 text-sm font-semibold font-heading text-[#28252D]">
              Verified Revenue Flow (INR)
            </h2>
            <p className="m-0 mt-0.5 text-xs text-[#7E778B]">
              Daily verified collections across active window
            </p>
          </div>
          <AdminAreaChart
            data={(dashboard?.trends?.revenue_trend || []).map((pt) => ({
              label: String(pt.date || "").slice(5),
              value: Number(pt.revenue_inr ?? 0),
              secondary: Number(pt.transactions ?? 0),
            }))}
            primaryLabel="Daily Revenue (₹)"
            secondaryLabel="Orders"
            valuePrefix="₹"
            primaryColor={HIREVIX_VIZ_PALETTE.primary}
            secondaryColor={HIREVIX_VIZ_PALETTE.cobalt}
            height={190}
          />
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="border-b border-[#E6E1EC] pb-3">
            <h2 className="type-section-heading m-0 text-sm font-semibold font-heading text-[#28252D]">
              Plan Distribution
            </h2>
            <p className="m-0 mt-0.5 text-xs text-[#7E778B]">
              Live Free vs Pro tier breakdown
            </p>
          </div>
          <AdminDonutBreakdown
            slices={
              dashboard?.trends?.subscription_distribution || [
                { label: "Free Tier", count: computed.freeUsers, color: HIREVIX_VIZ_PALETTE.inkMuted },
                { label: "Pro Tier", count: computed.paidUsers, color: HIREVIX_VIZ_PALETTE.primary },
              ]
            }
            centerLabel="Accounts"
          />
        </div>
      </div>

      {/* Breakdown & Conversion Funnel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Verified Candidate Conversion Funnel */}
        <div className="lg:col-span-2 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1EC] pb-3.5">
            <div>
              <h2 className="text-base font-bold text-[#28252D] m-0">
                Candidate Lifecycle Funnel (Live Data)
              </h2>
              <p className="text-xs text-[#575163] m-0 mt-0.5">
                Counts derived directly from current user, audit, and payment records.
              </p>
            </div>
            <ConsoleStatusBadge
              label={`Paid Share: ${computed.paidConversionPct}%`}
              tone="emerald"
            />
          </div>

          <div className="space-y-2.5">
            {computed.funnelSteps.map((f, idx) => (
              <div key={f.step} className="space-y-2">
                <div className="flex items-center justify-between rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 transition-colors hover:border-[#5F4A8B]/30">
                  <div>
                    <div className="text-sm font-bold text-[#28252D]">
                      {f.step}
                    </div>
                    <div className="text-xs text-[#575163]">{f.desc}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-base font-bold text-[#28252D]">
                      {f.count.toLocaleString()}
                    </div>
                    <div className="text-[11px] font-semibold text-[#28252D]">
                      {f.rate} of users
                    </div>
                  </div>
                </div>
                {idx < computed.funnelSteps.length - 1 && (
                  <div className="flex justify-center">
                    <ArrowDown className="h-3.5 w-3.5 text-[#5F4A8B]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Academic Domain Distribution */}
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
          <div className="border-b border-[#E6E1EC] pb-3.5">
            <h2 className="text-base font-bold text-[#28252D] m-0">
              Candidate Stream Breakdown
            </h2>
            <p className="text-xs text-[#575163] m-0 mt-0.5">
              Distribution by declared academic or career domain.
            </p>
          </div>

          {computed.domainBreakdown.length === 0 ? (
            <ConsoleEmptyState
              icon={Users}
              title="No stream distribution yet"
              description="Academic stream counts will populate as candidates register."
            />
          ) : (
            <AdminBarComparison
              data={computed.domainBreakdown.map(([domain, count], idx) => ({
                label: domain,
                value: count,
                hint:
                  users.length > 0
                    ? `${Math.round((count / users.length) * 100)}% of candidates`
                    : undefined,
                color:
                  idx === 0
                    ? HIREVIX_VIZ_PALETTE.primary
                    : idx === 1
                    ? HIREVIX_VIZ_PALETTE.cobalt
                    : HIREVIX_VIZ_PALETTE.teal,
              }))}
              primaryLabel="Candidates"
              layout="horizontal"
              height={220}
            />
          )}
        </div>
      </div>
    </div>
  );
}
