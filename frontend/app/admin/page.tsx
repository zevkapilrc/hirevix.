"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Users,
  UserCheck,
  CreditCard,
  Clock,
  Cpu,
  Activity,
  ArrowUpRight,
  RefreshCw,
  Sparkles,
  ScrollText,
  SlidersHorizontal,
} from "lucide-react";
import { adminService, AdminDashboardData } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleErrorState,
} from "@/src/components/console/ConsolePrimitives";
import {
  AdminAreaChart,
  AdminDonutBreakdown,
  AdminSkeletonGrid,
} from "@/src/components/console/AdminCharts";

export default function AdminOverviewPage() {
  const [rangeDays, setRangeDays] = useState<7 | 14 | 30>(14);
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOverview = useCallback(async (days: number) => {
    setLoading(true);
    setError("");
    try {
      const res = await adminService.getDashboard(days);
      setData(res);
    } catch (err: any) {
      setError(err?.message || "Failed to load Super Admin platform overview");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview(rangeDays);
  }, [rangeDays, fetchOverview]);

  if (loading && !data) {
    return (
      <div className="space-y-6">
        <ConsolePageHeader
          eyebrow="SUPERVISORY CONTROL CENTER"
          title="Platform Command Overview"
          description="Synchronizing real-time telemetry across user accounts, subscriptions, UPI/UTR ledger, and Hirevix AI Core 2.0."
        />
        <AdminSkeletonGrid cards={8} />
      </div>
    );
  }

  if (error && !data) {
    return (
      <ConsoleErrorState
        title="Unable to load Control Center telemetry"
        message={error}
        onRetry={() => fetchOverview(rangeDays)}
      />
    );
  }

  const metrics = data?.metrics;
  const trends = data?.trends;
  const aiProviders = data?.ai_providers || {};
  const health = data?.system_health_summary;
  const paidUsers = (metrics?.pro_users ?? 0) + (metrics?.pro_plus_users ?? 0);
  const freeUsers =
    metrics?.free_users ?? Math.max(0, (metrics?.total_users ?? 0) - paidUsers);

  const userGrowthData = (trends?.user_growth || []).map((pt) => ({
    label: String(pt.date || "").slice(5),
    value: Number(pt.new_users ?? 0),
    secondary: Number(pt.total_users ?? 0),
  }));

  const revenueTrendData = (trends?.revenue_trend || []).map((pt) => ({
    label: String(pt.date || "").slice(5),
    value: Number(pt.revenue_inr ?? 0),
    secondary: Number(pt.transactions ?? 0),
  }));

  const aiUsageData = (trends?.ai_usage_trend || []).map((pt) => ({
    label: String(pt.date || "").slice(5),
    value: Number(pt.gemini ?? 0),
    secondary: Number(pt.groq ?? 0),
  }));

  const subSlices =
    trends?.subscription_distribution?.length
      ? trends.subscription_distribution
      : [
          { label: "Free Tier", count: freeUsers, color: "#7E778B" },
          { label: "Pro Tier", count: paidUsers, color: "#5F4A8B" },
        ];

  const paySlices =
    trends?.payment_status_distribution?.length
      ? trends.payment_status_distribution
      : [
          {
            label: "Verified",
            count: metrics?.verified_payments_count ?? 0,
            color: "#5F4A8B",
          },
          {
            label: "Pending",
            count: metrics?.pending_payments ?? 0,
            color: "#B45309",
          },
          {
            label: "Rejected",
            count: metrics?.rejected_payments ?? 0,
            color: "#B42318",
          },
        ];

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="SUPERVISORY CONTROL CENTER"
        title="Platform Command Overview"
        description="Real-time operational metrics, growth telemetry, revenue posture, and AI Core health across Hirevix."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {/* Date-range switcher */}
            <div className="inline-flex rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-1">
              {([7, 14, 30] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setRangeDays(d)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer border-none ${
                    rangeDays === d
                      ? "bg-[#5F4A8B] text-white shadow-xs"
                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  {d}D
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => fetchOverview(rangeDays)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#5F4A8B] ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>
        }
      />

      {/* Primary KPI Grid-Row 1: Growth & Revenue */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Total Registered Users"
          value={(metrics?.total_users ?? 0).toLocaleString()}
          icon={Users}
          tone="purple"
          badgeText={`+${metrics?.new_registrations_7d ?? 0} in 7d`}
          subtext={`${metrics?.new_registrations_30d ?? 0} registrations in last 30d`}
        />
        <ConsoleStatCard
          label="Active & Paid Accounts"
          value={`${(metrics?.active_users ?? 0).toLocaleString()}`}
          icon={UserCheck}
          tone="emerald"
          badgeText={`${paidUsers} Pro`}
          subtext={`${freeUsers.toLocaleString()} Free · ${metrics?.pro_plus_users ?? 0} Annual`}
        />
        <ConsoleStatCard
          label="Verified Revenue & MRR"
          value={`₹${(metrics?.total_revenue_inr ?? 0).toLocaleString("en-IN")}`}
          icon={CreditCard}
          tone="emerald"
          badgeText={`MRR ₹${(metrics?.mrr_inr ?? 0).toLocaleString("en-IN")}`}
          subtext={`₹${(metrics?.today_revenue_inr ?? 0).toLocaleString("en-IN")} collected today`}
        />
        <ConsoleStatCard
          label="Payment Queue Status"
          value={(metrics?.pending_payments ?? 0).toLocaleString()}
          icon={Clock}
          tone={(metrics?.pending_payments ?? 0) > 0 ? "amber" : "neutral"}
          badgeText={`${metrics?.verified_payments_count ?? 0} Verified`}
          subtext={`${metrics?.rejected_payments ?? 0} rejected · ${(metrics?.open_support_tickets ?? 0)} open tickets`}
        />
      </div>

      {/* System & AI Quick Status Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 flex items-center justify-between shadow-xs">
          <div>
            <div className="text-[11px] font-semibold text-[#7E778B] uppercase tracking-wider">
              AI Core Requests
            </div>
            <div className="text-xl font-bold text-[#28252D] mt-1 font-mono">
              {(metrics?.ai_total_requests ?? 0).toLocaleString()}
            </div>
            <div className="text-[11px] text-[#575163] mt-0.5">
              Gemini: {(metrics?.ai_gemini_requests ?? 0).toLocaleString()} · Groq:{" "}
              {(metrics?.ai_groq_requests ?? 0).toLocaleString()}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] flex items-center justify-center text-[#5F4A8B]">
            <Cpu className="w-5 h-5" />
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 flex items-center justify-between shadow-xs">
          <div>
            <div className="text-[11px] font-semibold text-[#7E778B] uppercase tracking-wider">
              Resumes Analyzed
            </div>
            <div className="text-xl font-bold text-[#28252D] mt-1 font-mono">
              {(metrics?.resumes_analyzed ?? 0).toLocaleString()}
            </div>
            <div className="text-[11px] text-[#575163] mt-0.5">
              {metrics?.jobs_indexed ?? 0} live jobs indexed
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center text-[#28252D]">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 flex items-center justify-between shadow-xs">
          <div>
            <div className="text-[11px] font-semibold text-[#7E778B] uppercase tracking-wider">
              Gemini & Groq Status
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <ConsoleStatusBadge
                label={`Gemini: ${aiProviders?.gemini?.available ? "ONLINE" : aiProviders?.gemini?.enabled === false ? "OFF" : "DEGRADED"}`}
                tone={aiProviders?.gemini?.available ? "emerald" : "amber"}
                dot
              />
              <ConsoleStatusBadge
                label={`Groq: ${aiProviders?.groq?.available ? "ONLINE" : aiProviders?.groq?.enabled === false ? "OFF" : "DEGRADED"}`}
                tone={aiProviders?.groq?.available ? "emerald" : "amber"}
                dot
              />
            </div>
            <div className="text-[11px] text-[#7E778B] mt-1 font-mono">
              {aiProviders?.gemini?.default_model || "gemini-2.5-flash"}
            </div>
          </div>
          <Link
            href="/admin/ai"
            className="w-9 h-9 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] flex items-center justify-center text-[#5F4A8B]"
            title="Open AI Control Center"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 flex items-center justify-between shadow-xs">
          <div>
            <div className="text-[11px] font-semibold text-[#7E778B] uppercase tracking-wider">
              Infrastructure Health
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <ConsoleStatusBadge
                label={data?.maintenance_mode ? "MAINTENANCE" : health?.overall_status || "UNAVAILABLE"}
                tone={data?.maintenance_mode ? "amber" : health?.overall_status === "Operational" ? "emerald" : "slate"}
                dot
              />
            </div>
            <div className="text-[11px] text-[#575163] mt-1">
              Database: {health?.database || "Not reported"}
            </div>
          </div>
          <Link
            href="/admin/system-health"
            className="w-9 h-9 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] flex items-center justify-center text-[#28252D]"
            title="Open System Health"
          >
            <Activity className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Real Data Visualizations Row 1: User Growth & Revenue Trends */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3.5">
            <div>
              <h2 className="text-sm font-bold text-[#28252D] m-0">
                Candidate Growth ({rangeDays}D)
              </h2>
              <p className="text-xs text-[#7E778B] m-0 mt-0.5">
                Daily registrations alongside active resume pipeline velocity.
              </p>
            </div>
            <Link
              href="/admin/analytics"
              className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline inline-flex items-center gap-1"
            >
              Deep Analytics <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <AdminAreaChart
            data={userGrowthData}
            primaryLabel="New Users"
            secondaryLabel="Cumulative"
            primaryColor="#5F4A8B"
            secondaryColor="#2B5B84"
            height={210}
          />
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3.5">
            <div>
              <h2 className="type-section-heading text-sm font-semibold font-heading text-[#28252D] m-0">
                Verified Revenue Trend ({rangeDays}D)
              </h2>
              <p className="text-xs text-[#7E778B] m-0 mt-0.5">
                Verified INR inflows across manual UPI & gateway settlements.
              </p>
            </div>
            <Link
              href="/admin/finance/overview"
              className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline inline-flex items-center gap-1"
            >
              Finance Desk <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <AdminAreaChart
            data={revenueTrendData}
            primaryLabel="Daily Revenue (₹)"
            secondaryLabel="Orders"
            valuePrefix="₹"
            primaryColor="#5F4A8B"
            secondaryColor="#2B5B84"
            height={210}
          />
        </div>
      </div>

      {/* Real Data Visualizations Row 2: AI Provider Usage + Donuts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3.5">
            <div>
              <h2 className="type-section-heading text-sm font-semibold font-heading text-[#28252D] m-0">
                AI Usage Trend ({rangeDays}D)
              </h2>
              <p className="text-xs text-[#7E778B] m-0 mt-0.5">
                Gemini vs Groq call volume logged in usage records.
              </p>
            </div>
            <Link
              href="/admin/ai"
              className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline"
            >
              Controls →
            </Link>
          </div>
          <AdminAreaChart
            data={aiUsageData}
            primaryLabel="Gemini Calls"
            secondaryLabel="Groq Calls"
            primaryColor="#5F4A8B"
            secondaryColor="#2B5B84"
            height={190}
          />
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="border-b border-[#E6E1EC] pb-3.5">
            <h2 className="text-sm font-bold text-[#28252D] m-0">
              Subscription Distribution
            </h2>
            <p className="text-xs text-[#7E778B] m-0 mt-0.5">
              Current Free vs Pro ₹99 vs Pro ₹199 active accounts.
            </p>
          </div>
          <AdminDonutBreakdown slices={subSlices} centerLabel="Accounts" />
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="border-b border-[#E6E1EC] pb-3.5">
            <h2 className="text-sm font-bold text-[#28252D] m-0">
              Payment Ledger Split
            </h2>
            <p className="text-xs text-[#7E778B] m-0 mt-0.5">
              Verified, pending review, and rejected orders.
            </p>
          </div>
          <AdminDonutBreakdown slices={paySlices} centerLabel="Orders" />
        </div>
      </div>

      {/* Bottom Split: Pending Payments Quick Queue & Recent Audit Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent / Pending Payments */}
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3.5">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#5F4A8B]" />
              <h2 className="text-sm font-bold text-[#28252D] m-0">
                Recent Payment Submissions
              </h2>
            </div>
            <Link
              href="/admin/upi-verification"
              className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline"
            >
              Open Verification Desk →
            </Link>
          </div>

          {!data?.recent_payments?.length ? (
            <div className="py-10 text-center text-xs text-[#7E778B]">
              No payment submissions recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-[#E6E1EC]">
              {data.recent_payments.slice(0, 6).map((p: any) => {
                const statusUpper = (p.status || "").toUpperCase();
                return (
                  <div
                    key={p.id}
                    className="py-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-[#28252D] truncate">
                        {p.user_email}
                      </div>
                      <div className="text-[11px] text-[#7E778B] font-mono truncate">
                        UTR: {p.utr || "-"} · {p.plan || "PRO"}
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="font-mono font-bold text-[#28252D]">
                        ₹{(p.amount || 0).toLocaleString("en-IN")}
                      </span>
                      <ConsoleStatusBadge
                        label={statusUpper || "PENDING"}
                        tone={
                          statusUpper === "VERIFIED" || statusUpper === "APPROVED"
                            ? "emerald"
                            : statusUpper === "REJECTED"
                            ? "rose"
                            : "amber"
                        }
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Immutable Audit Trail */}
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3.5">
            <div className="flex items-center gap-2">
              <ScrollText className="w-4 h-4 text-[#5F4A8B]" />
              <h2 className="text-sm font-bold text-[#28252D] m-0">
                Recent Administrative Audit Trail
              </h2>
            </div>
            <Link
              href="/admin/security"
              className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline"
            >
              Full Audit Logs →
            </Link>
          </div>

          {!data?.recent_audit_logs?.length ? (
            <div className="py-10 text-center text-xs text-[#7E778B]">
              No administrative actions logged yet.
            </div>
          ) : (
            <div className="divide-y divide-[#E6E1EC]">
              {data.recent_audit_logs.slice(0, 6).map((log) => (
                <div key={log.id} className="py-3 flex items-start justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#E8DFF0] text-[#5F4A8B] font-mono text-[10px] font-bold">
                        {log.action}
                      </span>
                      <span className="font-semibold text-[#28252D] truncate">
                        {log.target_id}
                      </span>
                    </div>
                    <p className="m-0 mt-1 text-[11px] text-[#575163] truncate">
                      {log.details}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[11px] font-mono text-[#7E778B]">
                      {log.admin}
                    </div>
                    <div className="text-[10px] text-[#7E778B]">
                      {log.timestamp ? new Date(log.timestamp).toLocaleDateString() : ""}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Control Center Links */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#28252D]">
              Platform Governance Shortcuts
            </div>
            <div className="text-[11px] text-[#7E778B]">
              Jump directly to Super Admin controls or Finance Operations.
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/users"
            className="px-3.5 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#E8DFF0] text-xs font-semibold text-[#28252D] no-underline transition"
          >
            Manage Users
          </Link>
          <Link
            href="/admin/subscriptions"
            className="px-3.5 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#E8DFF0] text-xs font-semibold text-[#28252D] no-underline transition"
          >
            Subscriptions
          </Link>
          <Link
            href="/admin/admins"
            className="px-3.5 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#E8DFF0] text-xs font-semibold text-[#28252D] no-underline transition"
          >
            Admin Roles
          </Link>
          <Link
            href="/admin/settings"
            className="px-3.5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-xs font-semibold text-white no-underline transition"
          >
            Platform Settings
          </Link>
        </div>
      </div>
    </div>
  );
}
