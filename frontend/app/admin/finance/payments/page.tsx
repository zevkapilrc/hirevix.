"use client";

import React, { useState, useEffect } from "react";
import {
  CreditCard,
  Download,
  RefreshCw,
  Search,
  Filter,
  DollarSign,
  CheckCircle2,
  Clock,
  ShieldAlert,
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

export default function FinancePaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [planFilter, setPlanFilter] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const fetchPayments = async () => {
    try {
      setRefreshing(true);
      const res = await adminService.getFinancePayments(
        search || undefined,
        statusFilter || undefined,
        planFilter || undefined
      );
      setPayments(res);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load transactions");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [statusFilter, planFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPayments();
  };

  const handleExportCSV = async () => {
    try {
      toast.loading("Exporting transaction ledger...", { id: "export" });
      const blob = await adminService.exportFinanceReport();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hirevix_payments_ledger_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast.success("Transaction ledger exported successfully", { id: "export" });
    } catch (err: any) {
      toast.error(err?.message || "Export failed", { id: "export" });
    }
  };

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        title="Payment Transactions Ledger"
        description="Comprehensive customer billing ledger with minimal data exposure. Filter by status, plan, or search by UTR & Order ID."
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-3.5 py-2 text-xs font-semibold text-[#17143F] shadow-xs hover:bg-[#FAF8FF] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#6941F5]" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={fetchPayments}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-3.5 py-2 text-xs font-semibold text-[#17143F] shadow-xs hover:bg-[#FAF8FF] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[#6941F5] ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        }
      />

      {/* Filter and Search Bar */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white p-4 shadow-xs">
        <form onSubmit={handleSearchSubmit} className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[240px]">
            <ConsoleSearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by customer name, email, order ID, or UTR..."
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 text-xs font-semibold text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="verified">Verified / Approved</option>
            <option value="pending">Pending Review</option>
            <option value="action_required">Action Required</option>
            <option value="refunded">Refunded</option>
            <option value="rejected">Rejected</option>
          </select>

          <select
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
            className="h-10 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 text-xs font-semibold text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
          >
            <option value="">All Plans</option>
            <option value="PRO">Pro Tier</option>
            <option value="ENTERPRISE">Enterprise Tier</option>
            <option value="PLUS">Pro Plus Tier</option>
          </select>

          <button
            type="submit"
            className="h-10 px-4 rounded-xl bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-colors cursor-pointer"
          >
            Filter
          </button>
        </form>
      </div>

      {/* Ledger Table */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12">
            <ConsoleLoadingState label="Loading payment transactions..." />
          </div>
        ) : payments.length === 0 ? (
          <div className="p-12">
            <ConsoleEmptyState
              title="No transactions found"
              description="No payment records matched your search or filter criteria."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8FF] text-[11px] font-bold text-[#51607A] uppercase tracking-wider border-b border-[#E9E2FF]">
                <tr>
                  <th className="px-5 py-3.5">Order ID</th>
                  <th className="px-5 py-3.5">Customer Name & Email</th>
                  <th className="px-5 py-3.5">Plan</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">UTR Reference</th>
                  <th className="px-5 py-3.5">Admin Note</th>
                  <th className="px-5 py-3.5">Date (UTC)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E2FF]">
                {payments.map((p) => {
                  const isVerified = ["verified", "approved", "completed"].includes(p.payment_status);
                  const isRefunded = ["refunded", "REFUNDED"].includes(p.payment_status);
                  const isActionRequired = ["action_required", "action-required"].includes(p.payment_status);
                  const isPending = ["pending", "submitted"].includes(p.payment_status);

                  return (
                    <tr key={p.payment_id} className="hover:bg-[#FAF8FF]/60 transition-colors">
                      <td className="px-5 py-3.5 font-mono font-semibold text-[#5427D9]">
                        {p.order_id || p.payment_id}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-[#17143F]">{p.user_name || "Candidate"}</div>
                        <div className="font-mono text-[11px] text-[#51607A]">{p.user_email}</div>
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-[#17143F]">
                        {p.selected_plan || p.plan_id || "PRO"}
                        {p.seats && p.seats > 1 ? ` (${p.seats} seats)` : ""}
                      </td>
                      <td className="px-5 py-3.5 font-mono font-bold text-[#17143F]">
                        ₹{Number(p.amount || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="px-5 py-3.5">
                        <ConsoleStatusBadge
                          label={
                            isRefunded
                              ? "Refunded"
                              : isVerified
                              ? "Verified"
                              : isActionRequired
                              ? "Action Req"
                              : isPending
                              ? "Pending"
                              : "Rejected"
                          }
                          tone={
                            isRefunded
                              ? "amber"
                              : isVerified
                              ? "emerald"
                              : isActionRequired
                              ? "amber"
                              : isPending
                              ? "purple"
                              : "rose"
                          }
                          dot
                        />
                      </td>
                      <td className="px-5 py-3.5 font-mono text-[11px] text-[#51607A]">
                        {p.transaction_reference || "N/A"}
                      </td>
                      <td className="px-5 py-3.5 text-[#51607A] max-w-xs truncate" title={p.admin_note || ""}>
                        {p.admin_note || "—"}
                      </td>
                      <td className="px-5 py-3.5 text-[#51607A]">
                        {p.created_at ? new Date(p.created_at).toLocaleString() : "N/A"}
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
