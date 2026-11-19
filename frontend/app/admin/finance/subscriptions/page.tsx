"use client";

import React, { useState, useEffect } from "react";
import {
  CheckCircle2,
  RefreshCw,
  Search,
  Clock,
  Layers,
  ArrowRight,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleSearchBar,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function FinanceSubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const fetchSubscriptions = async () => {
    try {
      setRefreshing(true);
      const res = await adminService.getFinanceSubscriptions();
      setSubscriptions(res);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load subscriptions");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const filtered = subscriptions.filter((s) => {
    if (!search.trim()) return true;
    const term = search.toLowerCase();
    return (
      (s.user_email && s.user_email.toLowerCase().includes(term)) ||
      (s.user_name && s.user_name.toLowerCase().includes(term)) ||
      (s.plan_id && s.plan_id.toLowerCase().includes(term))
    );
  });

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        title="Customer Subscriptions Roster"
        description="Monitor active and recurring candidate memberships, plan durations, and billing cycles."
        actions={
          <button
            type="button"
            onClick={fetchSubscriptions}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-3.5 py-2 text-xs font-semibold text-[#17143F] shadow-xs hover:bg-[#FAF8FF] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-[#6941F5] ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        }
      />

      {/* Search Bar */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white p-4 shadow-xs">
        <ConsoleSearchBar
          value={search}
          onChange={setSearch}
          placeholder="Filter by customer name, email, or plan tier..."
        />
      </div>

      {/* Subscriptions Table */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12">
            <ConsoleLoadingState label="Loading customer subscriptions..." />
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12">
            <ConsoleEmptyState
              title="No subscriptions found"
              description="No subscription records matched your search query."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8FF] text-[11px] font-bold text-[#51607A] uppercase tracking-wider border-b border-[#E9E2FF]">
                <tr>
                  <th className="px-5 py-3.5">Subscription ID</th>
                  <th className="px-5 py-3.5">Customer</th>
                  <th className="px-5 py-3.5">Tier</th>
                  <th className="px-5 py-3.5">Billing Cycle</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Period End</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E2FF]">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-[#FAF8FF]/60 transition-colors">
                    <td className="px-5 py-3.5 font-mono font-semibold text-[#5427D9]">
                      {s.id}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="font-semibold text-[#17143F]">{s.user_name || "Customer"}</div>
                      <div className="font-mono text-[11px] text-[#51607A]">{s.user_email}</div>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#17143F]">
                      {s.plan_id || "PRO"}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[11px] text-[#51607A]">
                      {s.billing_cycle || "MONTHLY"}
                    </td>
                    <td className="px-5 py-3.5 font-mono font-bold text-[#17143F]">
                      ₹{Number(s.amount || 799).toLocaleString("en-IN")}
                    </td>
                    <td className="px-5 py-3.5">
                      <ConsoleStatusBadge
                        label={s.status === "ACTIVE" ? "Active" : s.status === "CANCELLED" ? "Cancelled" : "Expired"}
                        tone={s.status === "ACTIVE" ? "emerald" : "amber"}
                        dot
                      />
                    </td>
                    <td className="px-5 py-3.5 text-[#51607A]">
                      {s.end_date ? new Date(s.end_date).toLocaleDateString() : "Auto-renewing"}
                    </td>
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
