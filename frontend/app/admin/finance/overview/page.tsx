"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  RefreshCw,
  CheckCircle2,
  Clock,
  ShieldAlert,
  ArrowUpRight,
  Download,
  Activity,
  Layers,
  ArrowRight,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function FinanceOverviewPage() {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchOverview = async () => {
    try {
      setRefreshing(true);
      const res = await adminService.getFinanceOverview();
      setData(res);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load financial telemetry");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const handleExportCSV = async () => {
    try {
      toast.loading("Generating financial export...", { id: "export" });
      const blob = await adminService.exportFinanceReport();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hirevix_finance_ledger_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast.success("Financial ledger CSV downloaded", { id: "export" });
    } catch (err: any) {
      toast.error(err?.message || "Export failed", { id: "export" });
    }
  };

  if (loading) {
    return <ConsoleLoadingState label="Connecting to secure financial ledger..." />;
  }

  const metrics = data?.metrics || {};
  const recentTx = data?.recent_transactions || [];

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        title="Financial Operations Desk"
        description="Real-time revenue metrics, transaction ledgers, subscriber distribution, and payment provider reconciliation."
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-3.5 py-2 text-xs font-semibold text-[#17143F] shadow-xs hover:bg-[#FAF8FF] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#6941F5]" />
              Export Ledger (CSV)
            </button>
            <button
              type="button"
              onClick={fetchOverview}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-3.5 py-2 text-xs font-semibold text-[#17143F] shadow-xs hover:bg-[#FAF8FF] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[#6941F5] ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        }
      />

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Total Verified Revenue"
          value={`₹${(metrics.total_revenue_inr || 0).toLocaleString("en-IN")}`}
          subtext="Lifetime processed volume"
          icon={DollarSign}
          tone="emerald"
        />
        <ConsoleStatCard
          label="Monthly Revenue (MTD)"
          value={`₹${(metrics.monthly_revenue_inr || 0).toLocaleString("en-IN")}`}
          subtext={`Today: ₹${(metrics.today_revenue_inr || 0).toLocaleString("en-IN")}`}
          icon={TrendingUp}
          tone="purple"
        />
        <ConsoleStatCard
          label="Estimated MRR"
          value={`₹${(metrics.estimated_mrr_inr || 0).toLocaleString("en-IN")}`}
          subtext="Active subscription run-rate"
          icon={CreditCard}
          tone="purple"
        />
        <ConsoleStatCard
          label="Payment Success Rate"
          value={`${metrics.success_rate_pct || 100}%`}
          subtext={`${metrics.approved_count || 0} approved / ${metrics.rejected_count || 0} rejected`}
          icon={CheckCircle2}
          tone="emerald"
        />
      </div>

      {/* Secondary Status Strip */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E9E2FF] bg-white p-5 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold text-[#51607A] uppercase tracking-wider">Gateway Status</div>
            <div className="text-sm font-bold text-[#17143F] mt-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Cashfree / UPI Production
            </div>
            <div className="text-xs text-[#51607A] mt-0.5">Automated webhook sync active</div>
          </div>
          <Link
            href="/admin/finance/reconciliation"
            className="text-xs font-semibold text-[#6941F5] hover:underline inline-flex items-center gap-1 no-underline"
          >
            Reconciliation <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="rounded-2xl border border-[#E9E2FF] bg-white p-5 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold text-[#51607A] uppercase tracking-wider">Refunds & Reversals</div>
            <div className="text-sm font-bold text-rose-600 mt-1">
              ₹{(metrics.total_refunded_amount_inr || 0).toLocaleString("en-IN")} ({metrics.refunded_count || 0} cases)
            </div>
            <div className="text-xs text-[#51607A] mt-0.5">Processed through Cashfree</div>
          </div>
          <Link
            href="/admin/finance/refunds"
            className="text-xs font-semibold text-[#6941F5] hover:underline inline-flex items-center gap-1 no-underline"
          >
            Manage <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="rounded-2xl border border-[#E9E2FF] bg-white p-5 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold text-[#51607A] uppercase tracking-wider">Active Subscribers</div>
            <div className="text-sm font-bold text-[#17143F] mt-1">
              {metrics.subscribers?.pro || 0} Pro / {metrics.subscribers?.enterprise || 0} Enterprise
            </div>
            <div className="text-xs text-[#51607A] mt-0.5">
              Total candidate base: {metrics.subscribers?.total_active_accounts || 0}
            </div>
          </div>
          <Link
            href="/admin/finance/subscriptions"
            className="text-xs font-semibold text-[#6941F5] hover:underline inline-flex items-center gap-1 no-underline"
          >
            Roster <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Recent Transaction Ledger with Data Minimization */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-4">
          <div>
            <h2 className="text-base font-bold text-[#17143F]">Recent Transactions (Data Minimized)</h2>
            <p className="text-xs text-[#51607A] mt-0.5">
              Displays customer name, email, billing plan, and UTR. Private resumes and candidate submissions are strictly excluded.
            </p>
          </div>
          <Link
            href="/admin/finance/payments"
            className="text-xs font-semibold text-[#6941F5] hover:underline inline-flex items-center gap-1 no-underline"
          >
            View Full Ledger <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentTx.length === 0 ? (
          <ConsoleEmptyState
            title="No transactions recorded"
            description="Payment transactions recorded via Cashfree or UPI will appear here."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8FF] text-[11px] font-bold text-[#51607A] uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Order / Payment ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">UTR / Ref</th>
                  <th className="px-4 py-3">Date (UTC)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E2FF]">
                {recentTx.map((tx: any) => {
                  const isVerified = ["verified", "approved", "completed"].includes(tx.payment_status);
                  const isRefunded = ["refunded", "REFUNDED"].includes(tx.payment_status);
                  const isPending = ["pending", "submitted"].includes(tx.payment_status);

                  return (
                    <tr key={tx.payment_id} className="hover:bg-[#FAF8FF]/60 transition-colors">
                      <td className="px-4 py-3 font-mono font-semibold text-[#5427D9]">
                        {tx.order_id || tx.payment_id}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#17143F]">{tx.user_name || "Customer"}</div>
                        <div className="font-mono text-[11px] text-[#51607A]">{tx.user_email}</div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#17143F]">
                        {tx.plan_id || "PRO"}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-[#17143F]">
                        ₹{Number(tx.amount || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="px-4 py-3">
                        <ConsoleStatusBadge
                          label={isRefunded ? "Refunded" : isVerified ? "Verified" : isPending ? "Pending" : "Rejected"}
                          tone={isRefunded ? "amber" : isVerified ? "emerald" : isPending ? "purple" : "rose"}
                          dot
                        />
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[#51607A]">
                        {tx.transaction_reference || "N/A"}
                      </td>
                      <td className="px-4 py-3 text-[#51607A]">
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
