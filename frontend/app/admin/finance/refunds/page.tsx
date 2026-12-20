"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  RefreshCw,
  Plus,
  Clock,
  CheckCircle2,
  X,
  AlertCircle,
  DollarSign,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function FinanceRefundsPage() {
  const [refunds, setRefunds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    payment_id: "",
    amount: "",
    reason: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchRefunds = async () => {
    try {
      setRefreshing(true);
      const res = await adminService.getFinanceRefunds();
      setRefunds(res);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load refunds");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRefunds();
  }, []);

  const handleInitiateRefund = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.payment_id.trim() || !form.reason.trim()) {
      toast.error("Payment ID and mandatory audit reason are required.");
      return;
    }

    setSubmitting(true);
    try {
      const amt = form.amount ? parseFloat(form.amount) : undefined;
      const res = await adminService.initiateRefund(form.payment_id.trim(), form.reason.trim(), amt);
      toast.success(res.message || "Refund successfully initiated.");
      setShowModal(false);
      setForm({ payment_id: "", amount: "", reason: "" });
      fetchRefunds();
    } catch (err: any) {
      toast.error(err?.message || "Failed to initiate refund.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        title="Refunds & Dispute Settlements"
        description="Supported refund lifecycle adhering to Cashfree & payment provider settlement protocols with mandatory audit trails."
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#49376F] transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Initiate Refund
            </button>
            <button
              type="button"
              onClick={fetchRefunds}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#28252D] shadow-xs hover:bg-[#F7F5F2] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[#5F4A8B] ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        }
      />

      {/* Refunds Table */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12">
            <ConsoleLoadingState label="Loading refund records..." />
          </div>
        ) : refunds.length === 0 ? (
          <div className="p-12">
            <ConsoleEmptyState
              title="No processed refunds"
              description="No refund claims or dispute settlements have been processed yet."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFFFFF] text-[11px] font-bold text-[#575163] uppercase tracking-wider border-b border-[#E6E1EC]">
                <tr>
                  <th className="px-5 py-3.5">Refund ID</th>
                  <th className="px-5 py-3.5">Order / Payment ID</th>
                  <th className="px-5 py-3.5">Customer Email</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Reason & Audit Trail</th>
                  <th className="px-5 py-3.5">Date Processed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1EC]">
                {refunds.map((r) => (
                  <tr key={r.refund_id} className="hover:bg-[#F7F5F2]/60 transition-colors">
                    <td className="px-5 py-3.5 font-mono font-semibold text-[#B74747]">
                      {r.refund_id}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[#28252D]">
                      {r.order_id || r.payment_id}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="font-semibold text-[#28252D]">{r.user_name || "Customer"}</div>
                      <div className="font-mono text-[11px] text-[#575163]">{r.user_email}</div>
                    </td>
                    <td className="px-5 py-3.5 font-mono font-bold text-[#28252D]">
                      ₹{Number(r.refund_amount || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="px-5 py-3.5">
                      <ConsoleStatusBadge label="Refunded" tone="rose" dot />
                    </td>
                    <td className="px-5 py-3.5 text-[#575163] max-w-sm truncate" title={r.reason}>
                      {r.reason}
                    </td>
                    <td className="px-5 py-3.5 text-[#575163]">
                      {r.processed_at ? new Date(r.processed_at).toLocaleString() : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Initiate Refund Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/45 p-4 "
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleInitiateRefund}
            className="w-full max-w-md rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-[#B74747]" />
                <h3 className="m-0 text-base font-bold text-[#28252D]">
                  Initiate Customer Refund
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1.5 text-[#575163] hover:bg-[#F7F5F2] border-none bg-transparent cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-[#28252D]">Payment ID / Order ID</label>
                <input
                  type="text"
                  required
                  value={form.payment_id}
                  onChange={(e) => setForm({ ...form, payment_id: e.target.value })}
                  placeholder="e.g. pay_order_xxx or pay_xxx"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#28252D]">Refund Amount (INR, leave empty for full amount)</label>
                <input
                  type="number"
                  step="0.01"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  placeholder="e.g. 99 or 199"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#28252D]">Mandatory Audit Reason</label>
                <textarea
                  required
                  rows={3}
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  placeholder="e.g. Customer billing adjustment, duplicate charge, or authorized return..."
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-[#E6E1EC] pt-4">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#575163] hover:bg-[#F7F5F2] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? "Processing..." : "Confirm & Process Refund"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
