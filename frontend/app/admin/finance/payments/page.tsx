"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  CreditCard,
  Download,
  RefreshCw,
  Search,
  DollarSign,
  CheckCircle2,
  Clock,
  Eye,
  X,
  XCircle,
  MessageSquareWarning,
  ShieldCheck,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsolePagination,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function FinancePaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [planFilter, setPlanFilter] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const [page, setPage] = useState(1);
  const pageSize = 15;

  // Inspection & UTR Verification Drawer State
  const [selectedPayment, setSelectedPayment] = useState<any | null>(null);
  const [proofUrl, setProofUrl] = useState<string | null>(null);
  const [loadingProof, setLoadingProof] = useState(false);
  const [auditNote, setAuditNote] = useState("");
  const [submittingAction, setSubmittingAction] = useState(false);
  const [confirmApprove, setConfirmApprove] = useState(false);

  const fetchPayments = async () => {
    try {
      setRefreshing(true);
      const res = await adminService.getFinancePayments(
        search || undefined,
        statusFilter || undefined,
        planFilter || undefined
      );
      setPayments(res);
      setPage(1);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load transactions");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const q = new URLSearchParams(window.location.search).get("search");
      if (q) setSearch(q);
    }
  }, []);

  useEffect(() => {
    fetchPayments();
  }, [statusFilter, planFilter]);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;
    if (selectedPayment && (selectedPayment.has_proof || selectedPayment.screenshot_url || selectedPayment.screenshot_path)) {
      setLoadingProof(true);
      setProofUrl(null);
      const id = selectedPayment.payment_id || selectedPayment.id;
      adminService
        .getPaymentProofBlob(id)
        .then((blob) => {
          if (active && blob) {
            objectUrl = URL.createObjectURL(blob);
            setProofUrl(objectUrl);
          }
        })
        .catch(() => {})
        .finally(() => {
          if (active) setLoadingProof(false);
        });
    } else {
      setProofUrl(null);
    }
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [selectedPayment]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPayments();
  };

  const handleExportCSV = async () => {
    try {
      toast.loading("Generating CSV accounting ledger...", { id: "csv-export" });
      const blob = await adminService.exportFinanceReport();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hirevix_payments_ledger_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.success("Accounting ledger downloaded", { id: "csv-export" });
    } catch (err: any) {
      toast.error(err?.message || "Failed to export CSV", { id: "csv-export" });
    }
  };

  const handleReviewAction = async (mode: "verify" | "reject" | "request_info") => {
    if (!selectedPayment) return;
    const id = selectedPayment.payment_id || selectedPayment.id;
    const note = auditNote.trim();
    if (mode !== "verify" && note.length < 3) {
      toast.error("Please enter a clear audit reason before rejecting or requesting info.");
      return;
    }
    setSubmittingAction(true);
    try {
      if (mode === "verify") {
        await adminService.verifyPayment(id, note || "Payment UTR & receipt verified.");
        toast.success("Payment approved! Pro is now active and visible in Verified records.");
        setStatusFilter("VERIFIED");
      } else if (mode === "request_info") {
        await adminService.requestPaymentInfo(id, note);
        toast.success("Clarification request logged for candidate.");
        setStatusFilter("ACTION_REQUIRED");
      } else {
        await adminService.rejectPayment(id, note);
        toast.success("Payment submission rejected.");
        setStatusFilter("REJECTED");
      }
      setSelectedPayment(null);
      setAuditNote("");
      await fetchPayments();
    } catch (err: any) {
      toast.error(err?.message || "Failed to process payment review");
    } finally {
      setSubmittingAction(false);
    }
  };

  const paginatedPayments = useMemo(() => {
    const start = (page - 1) * pageSize;
    return payments.slice(start, start + pageSize);
  }, [payments, page]);

  const totalApprovedAmount = payments
    .filter((p) => ["verified", "approved", "completed"].includes((p.payment_status || "").toLowerCase()))
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const pendingReviewCount = payments.filter((p) =>
    ["pending", "submitted", "action_required"].includes((p.payment_status || "").toLowerCase())
  ).length;

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="FINANCE OPERATIONS DESK"
        title="Payment Transactions Ledger"
        description="Inspect Cashfree & manual UPI transactions, verify UTR references and receipts, or export accounting records."
        actions={
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#28252D] shadow-xs hover:bg-[#F7F5F2] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#5F4A8B]" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={fetchPayments}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#5F4A8B] disabled:opacity-50 cursor-pointer transition-colors"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
              Sync Ledger
            </button>
          </div>
        }
      />

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#ECF5F0] text-[#287A55] flex items-center justify-center shrink-0">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider">
              Verified Settlement Volume
            </div>
            <div className="text-lg font-bold text-[#28252D] font-mono">
              ₹{totalApprovedAmount.toLocaleString("en-IN")}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider">
              Loaded Transactions
            </div>
            <div className="text-lg font-bold text-[#28252D] font-mono">
              {payments.length.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#FEF8D4] text-[#5F4A8B] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider">
              Pending Verification
            </div>
            <div className="text-lg font-bold text-[#28252D] font-mono">
              {pendingReviewCount.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 shadow-xs">
        <form onSubmit={handleSearchSubmit} className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-[#7E778B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search email, name, order ID, or UTR reference..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] placeholder:text-[#7E778B] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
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
            className="h-10 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
          >
            <option value="">All Plans</option>
            <option value="PRO_99">Pro Monthly (₹99)</option>
            <option value="PRO_199">Pro Annual / Plus (₹199)</option>
            <option value="PRO">All Pro Plans</option>
          </select>

          <button
            type="submit"
            className="h-10 px-4 rounded-xl bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] transition-colors cursor-pointer"
          >
            Apply Filter
          </button>
        </form>
      </div>

      {/* Ledger Table */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-xs overflow-hidden">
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
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FFFFFF] text-[11px] font-bold text-[#575163] uppercase tracking-wider border-b border-[#E6E1EC]">
                  <tr>
                    <th className="px-5 py-3.5">Order ID</th>
                    <th className="px-5 py-3.5">Customer</th>
                    <th className="px-5 py-3.5">Plan</th>
                    <th className="px-5 py-3.5">Amount</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">UTR Reference</th>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E1EC]">
                  {paginatedPayments.map((p) => {
                    const statusLower = (p.payment_status || "").toLowerCase();
                    const isVerified = ["verified", "approved", "completed"].includes(statusLower);
                    const isRefunded = statusLower === "refunded";
                    const isActionRequired = ["action_required", "action-required"].includes(statusLower);
                    const isPending = ["pending", "submitted"].includes(statusLower);

                    return (
                      <tr key={p.payment_id} className="hover:bg-[#F7F5F2]/60 transition-colors">
                        <td className="px-5 py-3.5 font-mono font-semibold text-[#28252D]">
                          {p.order_id || p.payment_id}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-[#28252D]">
                            {p.user_name || "Candidate"}
                          </div>
                          <div className="font-mono text-[11px] text-[#7E778B]">
                            {p.user_email}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-[#28252D]">
                          {p.selected_plan || p.plan_id || "PRO"}
                        </td>
                        <td className="px-5 py-3.5 font-mono font-bold text-[#28252D]">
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
                        <td className="px-5 py-3.5 font-mono text-[11px] text-[#575163]">
                          {p.transaction_reference || "N/A"}
                        </td>
                        <td className="px-5 py-3.5 text-[#7E778B]">
                          {p.created_at ? new Date(p.created_at).toLocaleDateString() : "N/A"}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedPayment(p);
                              setAuditNote(p.admin_note || "");
                              setConfirmApprove(false);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#E8DFF0] px-2.5 py-1.5 text-[11px] font-semibold text-[#5F4A8B] cursor-pointer transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Review
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3.5 border-t border-[#E6E1EC] bg-[#FFFFFF]">
              <ConsolePagination
                page={page}
                pageSize={pageSize}
                totalItems={payments.length}
                onPageChange={setPage}
              />
            </div>
          </>
        )}
      </div>

      {/* Transaction Inspection & Verification Modal */}
      {selectedPayment && (
        <div
          onClick={() => !submittingAction && setSelectedPayment(null)}
          className="fixed inset-0 z-50 bg-[#000000]/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#E6E1EC] flex items-center justify-between bg-[#FFFFFF]">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#5F4A8B]" />
                <div>
                  <h3 className="text-sm font-bold text-[#28252D] m-0">
                    Transaction & UTR Review
                  </h3>
                  <p className="text-[11px] text-[#7E778B] font-mono m-0">
                    {selectedPayment.order_id || selectedPayment.payment_id}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPayment(null)}
                className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#28252D] bg-transparent border-none cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl p-4">
                <div>
                  <div className="text-[10px] font-semibold text-[#7E778B] uppercase">Customer</div>
                  <div className="font-bold text-[#28252D] mt-0.5 truncate">
                    {selectedPayment.user_name || "Candidate"}
                  </div>
                  <div className="font-mono text-[10px] text-[#7E778B] truncate">
                    {selectedPayment.user_email} {selectedPayment.user_id ? `· ID #${selectedPayment.user_id}` : ""}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold text-[#7E778B] uppercase">Amount & Plan</div>
                  <div className="font-mono font-bold text-[#28252D] mt-0.5">
                    ₹{Number(selectedPayment.amount || 0).toLocaleString("en-IN")} ·{" "}
                    {selectedPayment.selected_plan || selectedPayment.plan_id || "PRO"}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold text-[#7E778B] uppercase">UTR Ref</div>
                  <div className="font-mono font-bold text-[#5F4A8B] mt-0.5">
                    {selectedPayment.transaction_reference || "Not Submitted"}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold text-[#7E778B] uppercase">Status</div>
                  <div className="font-semibold text-[#28252D] mt-0.5 uppercase">
                    {selectedPayment.payment_status}
                  </div>
                </div>
              </div>

              {/* Verification Audit Summary for Approved/Rejected Records */}
              {(selectedPayment.verified_by || selectedPayment.verified_at || selectedPayment.admin_note) && (
                <div className="rounded-xl border border-[#C9DFD2] bg-[#ECF5F0]/70 p-3.5 text-xs space-y-1">
                  <div className="font-bold text-[#287A55]">
                    Verification Record
                  </div>
                  <div className="text-[#28252D] flex flex-wrap gap-x-4 gap-y-1">
                    {selectedPayment.verified_by && (
                      <span>
                        <strong>Reviewed By:</strong> <span className="font-mono">{selectedPayment.verified_by}</span>
                      </span>
                    )}
                    {selectedPayment.verified_at && (
                      <span>
                        <strong>Verified At:</strong>{" "}
                        {new Date(selectedPayment.verified_at).toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                  {selectedPayment.admin_note && (
                    <div className="text-[#575163]">
                      <strong>Note:</strong> {selectedPayment.admin_note}
                    </div>
                  )}
                </div>
              )}

              {/* Payment Receipt Proof */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold text-[#28252D] uppercase tracking-wider">
                  Submitted Payment Screenshot
                </div>
                <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] min-h-[180px] flex items-center justify-center p-4">
                  {loadingProof ? (
                    <span className="text-xs text-[#7E778B]">Loading receipt proof...</span>
                  ) : proofUrl ? (
                    <img
                      src={proofUrl}
                      alt="Payment proof"
                      className="max-h-72 rounded-lg object-contain border border-[#E6E1EC]"
                    />
                  ) : (
                    <span className="text-xs text-[#7E778B]">
                      No receipt image attached to this transaction.
                    </span>
                  )}
                </div>
              </div>

              {/* Audit Note Input */}
              <div className="space-y-1.5">
                <label className="block font-semibold text-[#28252D]">
                  Verification / Audit Note
                </label>
                <textarea
                  rows={2}
                  value={auditNote}
                  onChange={(e) => setAuditNote(e.target.value)}
                  placeholder="Enter UTR confirmation note or rejection reason (logged to Finance Audit Trail)..."
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 text-xs text-[#28252D] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] focus:outline-none resize-none"
                />
              </div>

              {/* Action Buttons (Prevent double approval cleanly) */}
              <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
                {!["verified", "approved", "completed", "refunded"].includes(
                  (selectedPayment.payment_status || "").toLowerCase()
                ) ? (
                  <>
                    <button
                      type="button"
                      disabled={submittingAction}
                      onClick={() => handleReviewAction("reject")}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#F2D2D2]/50 bg-[#FDF0F0] hover:bg-[#FDF0F0] px-3.5 py-2 text-xs font-semibold text-[#B74747] cursor-pointer disabled:opacity-50"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject
                    </button>
                    <button
                      type="button"
                      disabled={submittingAction}
                      onClick={() => handleReviewAction("request_info")}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC]/35 bg-[#FEF8D4] hover:bg-[#FEF8D4] px-3.5 py-2 text-xs font-semibold text-[#5F4A8B] cursor-pointer disabled:opacity-50"
                    >
                      <MessageSquareWarning className="w-3.5 h-3.5" />
                      Request Info
                    </button>
                    {!confirmApprove ? (
                      <button
                        type="button"
                        disabled={submittingAction}
                        onClick={() => setConfirmApprove(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] px-4 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approve & Activate Pro
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#CBE3D6] bg-[#ECF5F0] px-3 py-1.5">
                        <span className="text-[11px] font-semibold text-[#5F4A8B]">
                          Verified ₹{Number(selectedPayment.amount || 0).toLocaleString("en-IN")} in bank/UPI?
                        </span>
                        <button
                          type="button"
                          disabled={submittingAction}
                          onClick={() => setConfirmApprove(false)}
                          className="rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-semibold text-[#28252D] cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          disabled={submittingAction}
                          onClick={() => handleReviewAction("verify")}
                          className="rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] px-3 py-1 text-[11px] font-semibold text-white cursor-pointer disabled:opacity-50"
                        >
                          {submittingAction ? "Activating..." : "Confirm & Activate Pro"}
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <span className="text-[11px] font-semibold text-[#287A55] bg-[#ECF5F0] border border-[#CBE3D6] px-3 py-1.5 rounded-lg">
                    Already Finalized ({selectedPayment.payment_status})
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
