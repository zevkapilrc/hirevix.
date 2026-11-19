"use client";

import React, { useState, useEffect } from "react";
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
import toast from "react-hot-toast";

export default function FinanceReportsPage() {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchReports = async () => {
    try {
      setRefreshing(true);
      const res = await adminService.getFinanceReports();
      setData(res);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load financial reports");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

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
      toast.success("Financial ledger CSV downloaded", { id: "export" });
    } catch (err: any) {
      toast.error(err?.message || "Export failed", { id: "export" });
    }
  };

  if (loading) {
    return <ConsoleLoadingState label="Generating financial reports and plan breakdowns..." />;
  }

  const planBreakdown = data?.revenue_by_plan || {};

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        title="Revenue Reports & Plan Attribution"
        description="Comprehensive accounting metrics, average transaction values, plan tier attribution, and exportable ledgers."
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-3.5 py-2 text-xs font-semibold text-[#17143F] shadow-xs hover:bg-[#FAF8FF] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#6941F5]" />
              Export Full Ledger (CSV)
            </button>
            <button
              type="button"
              onClick={fetchReports}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-3.5 py-2 text-xs font-semibold text-[#17143F] shadow-xs hover:bg-[#FAF8FF] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[#6941F5] ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        }
      />

      {/* KPI Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ConsoleStatCard
          label="Total Verified Revenue"
          value={`₹${(data?.total_verified_revenue_inr || 0).toLocaleString("en-IN")}`}
          subtext="Lifetime revenue volume"
          icon={DollarSign}
          tone="emerald"
        />
        <ConsoleStatCard
          label="Total Settled Orders"
          value={data?.total_transactions || 0}
          subtext="Verified transactions"
          icon={TrendingUp}
          tone="purple"
        />
        <ConsoleStatCard
          label="Average Order Value (AOV)"
          value={`₹${(data?.average_order_value_inr || 0).toLocaleString("en-IN")}`}
          subtext="Per successful transaction"
          icon={BarChart3}
          tone="purple"
        />
      </div>

      {/* Plan Attribution Breakdown */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
          <div className="flex items-center gap-2">
            <PieChart className="h-4 w-4 text-[#6941F5]" />
            <h2 className="m-0 text-base font-bold text-[#17143F]">
              Revenue Breakdown by Subscription Tier
            </h2>
          </div>
          <ConsoleStatusBadge label="YTD 2026" tone="purple" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(planBreakdown).map(([planName, amount]: [string, any]) => (
            <div
              key={planName}
              className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#51607A]">
                  Plan Tier
                </span>
                <div className="text-sm font-bold text-[#17143F] mt-0.5">{planName}</div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E9E2FF] flex items-center justify-between">
                <span className="text-xs text-[#51607A]">Volume</span>
                <span className="text-sm font-mono font-bold text-emerald-600">
                  ₹{Number(amount).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
