"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  CheckCircle2,
  Clock,
  RefreshCw,
  ArrowUpRight,
  ArrowRight,
  QrCode,
  FileSpreadsheet,
  ShieldAlert,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleEmptyState,
  ConsoleErrorState,
} from "@/src/components/console/ConsolePrimitives";
import {
  AdminAreaChart,
  AdminDonutBreakdown,
  AdminSkeletonGrid,
} from "@/src/components/console/AdminCharts";

export default function FinanceOverviewPage() {
  const [rangeDays, setRangeDays] = useState<7 | 14 | 30>(14);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchOverview = useCallback(async (days: number) => {
    setRefreshing(true);
    setError("");
    try {
      const res = await adminService.getFinanceOverview(days);
      setData(res);
    } catch (err: any) {
      setError(err?.message || "Failed to load finance operations overview");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview(rangeDays);
  }, [rangeDays, fetchOverview]);

  if (loading && !data) {
    return (
      <div className="space-y-6">
        <ConsolePageHeader
          eyebrow="FINANCE OPERATIONS DESK"
          title="Financial Command Overview"
          description="Loading verified payment ledger, pending UTR queue, MRR run-rate, and settlement analytics."
        />
        <AdminSkeletonGrid cards={8} />
      </div>
    );
  }

  if (error && !data) {
    return (
      <ConsoleErrorState
        title="Unable to load Finance Workspace"
        message={error}
        onRetry={() => fetchOverview(rangeDays)}
      />
    );
  }

  const metrics = data?.metrics || {};
  const trends = data?.trends || {};
  const recentTx = data?.recent_transactions || [];
  const subs = metrics.subscribers || {};

  const statusSlices = trends?.payment_status_distribution?.length
    ? trends.payment_status_distribution
    : [
        { label: "Verified", count: metrics.approved_count || 0, color: "#5F4A8B" },
        { label: "Pending", count: metrics.pending_count || 0, color: "#B45309" },
        { label: "Rejected", count: metrics.rejected_count || 0, color: "#B42318" },
        { label: "Refunded", count: metrics.refunded_count || 0, color: "#2B5B84" },
      ];

  const planSlices = trends?.plan_distribution?.length
    ? trends.plan_distribution
    : [
        { label: "Free Tier", count: subs.free || 0, color: "#7E778B" },
        { label: "Pro ₹99", count: subs.pro_99 || 0, color: "#2B5B84" },
        { label: "Pro ₹199", count: subs.pro_199 || 0, color: "#5F4A8B" },
      ];

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="FINANCE OPERATIONS DESK"
        title="Financial Command Overview"
        description="Verify pending UTR proofs, monitor verified collections, activate Pro memberships, and track real revenue settlements."
        actions={
          <div className="flex flex-wrap items-center gap-2">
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

            <Link
              href="/admin/upi-verification"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] px-4 py-2 text-xs font-semibold text-white no-underline shadow-xs transition"
            >
              <QrCode className="h-3.5 w-3.5" />
              Pending Queue ({metrics.pending_count || 0})
            </Link>

            <button
              type="button"
              onClick={() => fetchOverview(rangeDays)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#28252D] shadow-xs hover:bg-[#F7F5F2] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#5F4A8B] ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>
        }
      />

      {/* Primary Revenue KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Total Verified Revenue"
          value={`₹${(metrics.total_revenue_inr || 0).toLocaleString("en-IN")}`}
          subtext={`Lifetime verified collections (${metrics.approved_count || 0} orders)`}
          icon={DollarSign}
          tone="emerald"
        />
        <ConsoleStatCard
          label="Monthly Revenue (MTD)"
          value={`₹${(metrics.monthly_revenue_inr || 0).toLocaleString("en-IN")}`}
          badgeText={`Today ₹${(metrics.today_revenue_inr || 0).toLocaleString("en-IN")}`}
          subtext="Current billing cycle settlements"
          icon={TrendingUp}
          tone="purple"
        />
        <ConsoleStatCard
          label="Estimated MRR"
          value={`₹${(metrics.estimated_mrr_inr || 0).toLocaleString("en-IN")}`}
          subtext={`${subs.pro || 0} active Pro memberships`}
          icon={CreditCard}
          tone="purple"
        />
        <ConsoleStatCard
          label="Pending Verifications"
          value={(metrics.pending_count || 0).toLocaleString()}
          badgeText={metrics.success_rate_pct !== undefined && metrics.success_rate_pct !== null ? `${metrics.success_rate_pct}% Success` : "No data"}
          subtext={`${metrics.approved_count || 0} approved · ${metrics.rejected_count || 0} rejected`}
          icon={Clock}
          tone={(metrics.pending_count || 0) > 0 ? "amber" : "emerald"}
        />
      </div>

      {/* Operations Shortcuts Strip */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider">
              Gateway & Manual UPI
            </div>
            <div className="text-sm font-bold text-[#28252D] mt-1 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${metrics.gateway_status ? "bg-emerald-500" : "bg-[#969094]"}`} />
              {metrics.gateway_status || "Status unavailable"}
            </div>
            <div className="text-xs text-[#575163] mt-0.5">
              UTR validation & receipt desk ready
            </div>
          </div>
          <Link
            href="/admin/finance/reconciliation"
            className="text-xs font-semibold text-[#5F4A8B] hover:underline inline-flex items-center gap-1 no-underline"
          >
            Reconcile <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider">
              Refunds & Reversals
            </div>
            <div className="text-sm font-bold text-[#B74747] mt-1 font-mono">
              ₹{(metrics.total_refunded_amount_inr || 0).toLocaleString("en-IN")} ({metrics.refunded_count || 0} cases)
            </div>
            <div className="text-xs text-[#575163] mt-0.5">Tracked with audit reasons</div>
          </div>
          <Link
            href="/admin/finance/refunds"
            className="text-xs font-semibold text-[#5F4A8B] hover:underline inline-flex items-center gap-1 no-underline"
          >
            Refund Desk <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider">
              Subscriber Tiers
            </div>
            <div className="text-sm font-bold text-[#28252D] mt-1">
              {subs.pro_99 ?? subs.pro ?? 0} Pro ₹99 · {subs.pro_199 ?? 0} Pro ₹199
            </div>
            <div className="text-xs text-[#575163] mt-0.5">
              {subs.free || 0} Free accounts · {subs.total_active_accounts || 0} total
            </div>
          </div>
          <Link
            href="/admin/finance/subscriptions"
            className="text-xs font-semibold text-[#5F4A8B] hover:underline inline-flex items-center gap-1 no-underline"
          >
            Activate Pro <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Revenue Analytics & Breakdown Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
            <div>
              <h2 className="m-0 text-sm font-bold text-[#28252D]">
                Revenue Trend ({rangeDays}D)
              </h2>
              <p className="m-0 mt-0.5 text-xs text-[#7E778B]">
                Daily verified INR inflow & cumulative total
              </p>
            </div>
            <Link
              href="/admin/finance/reports"
              className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline inline-flex items-center gap-1"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Reports
            </Link>
          </div>
          <AdminAreaChart
            data={(trends?.revenue_daily || []).map((pt: any) => ({
              label: String(pt.date || "").slice(5),
              value: Number(pt.revenue_inr ?? 0),
              secondary: Number(pt.transactions ?? 0),
            }))}
            primaryLabel="Daily Revenue (₹)"
            secondaryLabel="Orders"
            valuePrefix="₹"
            primaryColor="#5F4A8B"
            secondaryColor="#2B5B84"
            height={190}
          />
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="border-b border-[#E6E1EC] pb-3">
            <h2 className="m-0 text-sm font-bold text-[#28252D]">
              Transaction Status Mix
            </h2>
            <p className="m-0 mt-0.5 text-xs text-[#7E778B]">
              Verified vs pending, rejected, and refunded
            </p>
          </div>
          <AdminDonutBreakdown slices={statusSlices} centerLabel="Payments" />
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="border-b border-[#E6E1EC] pb-3">
            <h2 className="m-0 text-sm font-bold text-[#28252D]">
              Plan Distribution
            </h2>
            <p className="m-0 mt-0.5 text-xs text-[#7E778B]">
              Active Free vs Pro ₹99 & Pro ₹199 distribution
            </p>
          </div>
          <AdminDonutBreakdown slices={planSlices} centerLabel="Accounts" />
        </div>
      </div>

      {/* Quick Action Bar */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#575163]">
          Financial Operations Shortcuts
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/upi-verification?tab=utr"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#28252D] no-underline transition"
          >
            <QrCode className="w-3.5 h-3.5 text-[#5F4A8B]" />
            UTR Verification
          </Link>
          <Link
            href="/admin/upi-verification?tab=receipts"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#28252D] no-underline transition"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#287A55]" />
            Receipt Review
          </Link>
          <Link
            href="/admin/finance/subscriptions"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold text-[#28252D] no-underline transition"
          >
            Subscription Activations
          </Link>
          <Link
            href="/admin/finance/audit-logs"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-xs font-semibold text-white no-underline transition"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Finance Logs
          </Link>
        </div>
      </div>

      {/* Recent Transaction Ledger */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
          <div>
            <h2 className="text-base font-bold text-[#28252D] m-0">
              Recent Transactions
            </h2>
            <p className="text-xs text-[#7E778B] m-0 mt-0.5">
              Verified, pending, and rejected UPI/gateway submissions with strict PII minimization.
            </p>
          </div>
          <Link
            href="/admin/finance/payments"
            className="text-xs font-semibold text-[#5F4A8B] hover:underline inline-flex items-center gap-1 no-underline"
          >
            Full Transaction Ledger <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentTx.length === 0 ? (
          <ConsoleEmptyState
            title="No transactions recorded"
            description="Payment submissions via UPI or gateway checkout will appear here."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFFFFF] text-[11px] font-bold text-[#575163] uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Order / Payment ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">UTR / Ref</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1EC]">
                {recentTx.map((tx: any) => {
                  const rawStatus = (tx.payment_status || "").toLowerCase();
                  const isVerified = ["verified", "approved", "completed"].includes(rawStatus);
                  const isRefunded = rawStatus === "refunded";
                  const isPending = ["pending", "submitted", "action_required"].includes(rawStatus);

                  return (
                    <tr key={tx.payment_id} className="hover:bg-[#F7F5F2]/60 transition-colors">
                      <td className="px-4 py-3 font-mono font-semibold text-[#28252D]">
                        {tx.order_id || tx.payment_id}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#28252D]">
                          {tx.user_name || "Customer"}
                        </div>
                        <div className="font-mono text-[11px] text-[#7E778B]">
                          {tx.user_email}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#28252D]">
                        {tx.plan_id || "PRO"}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-[#28252D]">
                        ₹{Number(tx.amount || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="px-4 py-3">
                        <ConsoleStatusBadge
                          label={
                            isRefunded
                              ? "Refunded"
                              : isVerified
                              ? "Verified"
                              : isPending
                              ? "Pending"
                              : "Rejected"
                          }
                          tone={
                            isRefunded
                              ? "amber"
                              : isVerified
                              ? "emerald"
                              : isPending
                              ? "purple"
                              : "rose"
                          }
                          dot
                        />
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[#575163]">
                        {tx.transaction_reference || "N/A"}
                      </td>
                      <td className="px-4 py-3 text-[#7E778B]">
                        {tx.created_at ? new Date(tx.created_at).toLocaleString() : "N/A"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
