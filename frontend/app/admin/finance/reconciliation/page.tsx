"use client";

import React, { useState, useEffect } from "react";
import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Clock,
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

export default function FinanceReconciliationPage() {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchReconciliation = async () => {
    try {
      setRefreshing(true);
      const res = await adminService.getFinanceReconciliation();
      setData(res);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load reconciliation data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchReconciliation();
  }, []);

  if (loading) {
    return <ConsoleLoadingState label="Reconciling payment gateway records with database ledger..." />;
  }

  const discrepancies = data?.discrepancy_items || [];
  const isSync = data?.reconciliation_status === "SYNCHRONIZED";

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        title="Payment Provider Reconciliation Desk"
        description="Verify ledger consistency between payment gateway records (Cashfree / UPI) and internal database state."
        actions={
          <button
            type="button"
            onClick={fetchReconciliation}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#28252D] shadow-xs hover:bg-[#F7F5F2] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-[#5F4A8B] ${refreshing ? "animate-spin" : ""}`} />
            Re-Sync Now
          </button>
        }
      />

      {/* Sync Status Banner */}
      <div className={`rounded-2xl border p-5 flex items-center justify-between ${
        isSync ? "bg-[#ECF5F0] border-[#CBE3D6] text-emerald-950" : "bg-[#FEF8D4] border-[#E6E1EC]/35 text-amber-950"
      }`}>
        <div className="flex items-center gap-3">
          {isSync ? (
            <div className="w-10 h-10 rounded-xl bg-[#ECF5F0] flex items-center justify-center text-[#287A55]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-[#FEF8D4] flex items-center justify-center text-[#5F4A8B]">
              <AlertTriangle className="w-5 h-5" />
            </div>
          )}
          <div>
            <div className="text-sm font-bold">
              {isSync ? "Gateway Status: Synchronized & Reconciled" : "Gateway Status: Discrepancies Detected"}
            </div>
            <div className="text-xs text-[#575163] mt-0.5">
              Provider: {data?.gateway} • Last verified: {data?.last_synced_at ? new Date(data.last_synced_at).toLocaleString() : "Just now"}
            </div>
          </div>
        </div>
        <ConsoleStatusBadge
          label={isSync ? "100% Matched" : `${data?.discrepancy_count} Flags`}
          tone={isSync ? "emerald" : "amber"}
          dot
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Total Database Records"
          value={data?.total_records || 0}
          subtext="Transactions evaluated"
          icon={Layers}
          tone="purple"
        />
        <ConsoleStatCard
          label="Reconciled Volume"
          value={`₹${(data?.matched_volume_inr || 0).toLocaleString("en-IN")}`}
          subtext={`${data?.reconciled_count || 0} verified records`}
          icon={CheckCircle2}
          tone="emerald"
        />
        <ConsoleStatCard
          label="Pending Gateway Capture"
          value={data?.pending_count || 0}
          subtext="Awaiting webhook or UTR"
          icon={Clock}
          tone="amber"
        />
        <ConsoleStatCard
          label="Discrepancy Divergences"
          value={data?.discrepancy_count || 0}
          subtext="Requires investigation"
          icon={AlertTriangle}
          tone={data?.discrepancy_count > 0 ? "rose" : "emerald"}
        />
      </div>

      {/* Discrepancy Items / Audit */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-[#28252D]">
          Discrepancy Log & Variance Analysis
        </h2>

        {discrepancies.length === 0 ? (
          <div className="p-8 text-center bg-[#FFFFFF] rounded-xl border border-dashed border-[#E6E1EC]">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <div className="text-xs font-bold text-[#28252D]">Zero Ledger Discrepancies</div>
            <p className="text-[11px] text-[#575163] mt-1 max-w-md mx-auto">
              All internal payment records match the Cashfree / UPI gateway ledger with zero variance.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFFFFF] text-[11px] font-bold text-[#575163] uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Payment ID</th>
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Discrepancy Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1EC]">
                {discrepancies.map((item: any) => (
                  <tr key={item.payment_id}>
                    <td className="px-4 py-3 font-mono text-[#28252D]">{item.payment_id}</td>
                    <td className="px-4 py-3 font-mono">{item.order_id}</td>
                    <td className="px-4 py-3 font-mono font-bold">₹{item.amount}</td>
                    <td className="px-4 py-3">
                      <ConsoleStatusBadge label={item.status} tone="rose" dot />
                    </td>
                    <td className="px-4 py-3 text-[#575163]">{item.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
