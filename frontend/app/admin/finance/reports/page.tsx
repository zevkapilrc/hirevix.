"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  BarChart3,
  Download,
  RefreshCw,
  TrendingUp,
  DollarSign,
  PieChart,
  Calendar,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleLoadingState,
} from "@/src/components/console/ConsolePrimitives";
import {
  AdminAreaChart,
  AdminDonutBreakdown,
} from "@/src/components/console/AdminCharts";
import toast from "react-hot-toast";

export default function FinanceReportsPage() {
  const [rangeDays, setRangeDays] = useState<7 | 14 | 30>(14);
  const [data, setData] = useState<any | null>(null);
  const [overview, setOverview] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchReports = useCallback(async (days: number) => {
    try {
      setRefreshing(true);
      const [reportsRes, overviewRes] = await Promise.all([
        adminService.getFinanceReports(),
        adminService.getFinanceOverview(days).catch(() => null),
      ]);
      setData(reportsRes);
      setOverview(overviewRes);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load financial reports");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchReports(rangeDays);
  }, [rangeDays, fetchReports]);

  const handleExportCSV = async () => {
    try {
      toast.loading("Exporting complete financial ledger...", { id: "export" });
      const blob = await adminService.exportFinanceReport();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hirevix_finance_ledger_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.success("Financial ledger CSV downloaded", { id: "export" });
    } catch (err: any) {
      toast.error(err?.message || "Export failed", { id: "export" });
    }
  };

  if (loading && !data) {
    return <ConsoleLoadingState label="Aggregating revenue analytics & accounting ledger..." />;
  }

  const revenueByPlan: Record<string, number> = data?.revenue_by_plan || {};
  const planSlices = Object.entries(revenueByPlan).map(([label, value], idx) => ({
    label,
    count: Math.round(Number(value) || 0),
    color: idx === 0 ? "#5F4A8B" : idx === 1 ? "#2B5B84" : "#0F766E",
  }));

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="ANALYTICS & ACCOUNTING"
        title="Revenue Analytics & Financial Reports"
        description="Verified settlement volume, plan revenue mix, time-series revenue trends, and downloadable CSV ledger statements."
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

            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] px-4 py-2 text-xs font-semibold text-white shadow-xs cursor-pointer transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Export Accounting CSV
            </button>

            <button
              type="button"
              onClick={() => fetchReports(rangeDays)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[#5F4A8B] ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        }
      />

      {/* Core Report KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Total Verified Revenue"
          value={`₹${Number(data?.total_verified_revenue_inr || 0).toLocaleString("en-IN")}`}
          subtext={data?.reporting_period || "Verified Ledger"}
          icon={DollarSign}
          tone="emerald"
        />
        <ConsoleStatCard
          label="Verified Transactions"
          value={Number(data?.total_transactions || 0).toLocaleString()}
          subtext="Cleared UPI & gateway orders"
          icon={BarChart3}
          tone="purple"
        />
        <ConsoleStatCard
          label="Average Order Value"
          value={`₹${Number(data?.average_order_value_inr || 0).toLocaleString("en-IN")}`}
          subtext="Mean settled ticket value"
          icon={TrendingUp}
          tone="purple"
        />
        <ConsoleStatCard
          label="Estimated MRR"
          value={`₹${Number(overview?.metrics?.estimated_mrr_inr || 0).toLocaleString("en-IN")}`}
          subtext="Active Pro subscription run-rate"
          icon={Calendar}
          tone="emerald"
        />
      </div>

      {/* Revenue Analytics Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3.5">
            <div>
              <h2 className="m-0 text-sm font-bold text-[#28252D]">
                Settled Revenue Flow ({rangeDays}D)
              </h2>
              <p className="m-0 mt-0.5 text-xs text-[#7E778B]">
                Daily verified INR volume plotted alongside cumulative settlement trajectory.
              </p>
            </div>
            <ConsoleStatusBadge label="Audit Verified" tone="emerald" dot />
          </div>
          <AdminAreaChart
            data={(overview?.trends?.revenue_daily || []).map((pt: any) => ({
              label: String(pt.date || "").slice(5),
              value: Number(pt.revenue_inr ?? 0),
              secondary: Number(pt.transactions ?? 0),
            }))}
            primaryLabel="Daily Revenue (₹)"
            secondaryLabel="Orders"
            valuePrefix="₹"
            primaryColor="#5F4A8B"
            secondaryColor="#2B5B84"
            height={220}
          />
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3.5">
            <div>
              <h2 className="m-0 text-sm font-bold text-[#28252D]">
                Revenue by Plan (INR)
              </h2>
              <p className="m-0 mt-0.5 text-xs text-[#7E778B]">
                Breakdown across Pro billing plans
              </p>
            </div>
            <PieChart className="w-4 h-4 text-[#5F4A8B]" />
          </div>
          {planSlices.length > 0 ? (
            <AdminDonutBreakdown slices={planSlices} centerLabel="INR Split" />
          ) : (
            <div className="py-12 text-center text-xs text-[#7E778B]">
              No verified plan settlements recorded yet.
            </div>
          )}
        </div>
      </div>

      {/* Accounting Ledger Export Card */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-[#28252D] m-0">
            Compliance & Tax CSV Export
          </h3>
          <p className="text-xs text-[#7E778B] m-0 mt-1">
            Downloads the complete sanitized transaction ledger (Order ID, customer email, amount, plan, UTR, status, timestamps) with strict privacy redaction.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCSV}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Finance CSV
        </button>
      </div>
    </div>
  );
}
