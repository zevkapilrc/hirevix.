"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  CreditCard,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  X,
  Eye,
  Check,
  Upload,
} from "lucide-react";
import { adminService, AdminPayment } from "@/src/lib/services/adminService";
import { paymentService } from "@/src/lib/services/paymentService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleSearchBar,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  ConsoleConfirmDialog,
  ConsolePagination,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<AdminPayment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("PENDING");
  const [planFilter, setPlanFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const pageSize = 15;

  const [selectedPayment, setSelectedPayment] = useState<AdminPayment | null>(
    null
  );
  const [proofBlobUrl, setProofBlobUrl] = useState<string | null>(null);
  const [loadingProof, setLoadingProof] = useState<boolean>(false);
  const [pendingDecision, setPendingDecision] = useState<{
    mode: "verify" | "reject" | "request_info";
    payment: AdminPayment;
  } | null>(null);

  const [showConfigModal, setShowConfigModal] = useState<boolean>(false);
  const [config, setConfig] = useState<any>({
    payee_name: "KAPIL DEV C",
    upi_id: "9742416206@ybl",
    is_active: true,
    currency: "INR",
    instructions:
      "Scan using PhonePe, Google Pay, Paytm, or BHIM. Enter your UTR reference to verify.",
    support_email: "support@hirevix.ai",
    qr_image_url: "/images/phonepe_qr_card.png",
  });
  const [savingConfig, setSavingConfig] = useState<boolean>(false);
  const [uploadingQr, setUploadingQr] = useState<boolean>(false);

  const handleQrUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingQr(true);
    try {
      const res = await adminService.uploadPaymentQr(file);
      setConfig((prev: any) => ({ ...prev, qr_image_url: res.qr_image_url }));
      toast.success("Official payment QR uploaded and configured.");
    } catch (err: any) {
      toast.error(err?.message || "Failed to upload QR image.");
    } finally {
      setUploadingQr(false);
    }
  };

  const fetchPayments = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await adminService.getPayments(statusFilter || undefined);
      setPayments(res);
      setPage(1);
    } catch (err: any) {
      const msg = err?.message || "Failed to load payments";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const isSuperAdmin = adminService.isSuperAdmin();

  const fetchConfig = async () => {
    if (!isSuperAdmin) return;
    try {
      const res = await adminService.getPaymentConfig();
      if (res) setConfig(res);
    } catch (err) {
      console.warn("Could not load payment config:", err);
    }
  };

  useEffect(() => {
    fetchPayments();
    if (isSuperAdmin) {
      fetchConfig();
    }
  }, [statusFilter, isSuperAdmin]);

  // Load authenticated proof image blob when an order is opened for review
  useEffect(() => {
    let active = true;
    let url: string | null = null;

    if (
      selectedPayment &&
      (selectedPayment.screenshot_url || (selectedPayment as any).screenshot_path)
    ) {
      setLoadingProof(true);
      setProofBlobUrl(null);
      const id = selectedPayment.payment_id || (selectedPayment as any).id;
      adminService
        .getPaymentProofBlob(id)
        .then((blob) => {
          if (active && blob) {
            url = URL.createObjectURL(blob);
            setProofBlobUrl(url);
          }
        })
        .catch((err) => {
          console.warn("Could not load payment proof evidence blob:", err);
        })
        .finally(() => {
          if (active) setLoadingProof(false);
        });
    } else {
      setProofBlobUrl(null);
      setLoadingProof(false);
    }

    return () => {
      active = false;
      if (url) {
        URL.revokeObjectURL(url);
      }
    };
  }, [selectedPayment]);

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingConfig(true);
      await adminService.updatePaymentConfig({
        payee_name: config.payee_name,
        upi_id: config.upi_id,
        is_active: config.is_active,
        instructions: config.instructions,
        support_email: config.support_email,
        qr_image_url: config.qr_image_url,
      });
      toast.success("Merchant payment configuration updated.");
      setShowConfigModal(false);
      await fetchConfig();
    } catch (err: any) {
      toast.error(err?.message || "Failed to update payment config");
    } finally {
      setSavingConfig(false);
    }
  };

  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      if (planFilter !== "ALL") {
        const pPlan = (p.plan_id || p.plan || "").toUpperCase();
        if (!pPlan.includes(planFilter)) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const id = (p.payment_id || p.id || "").toLowerCase();
        const orderId = (p.order_id || "").toLowerCase();
        const name = (p.user_name || "").toLowerCase();
        const email = (p.user_email || "").toLowerCase();
        const utr = (p.transaction_reference || p.utr || "").toLowerCase();
        return (
          id.includes(q) ||
          orderId.includes(q) ||
          name.includes(q) ||
          email.includes(q) ||
          utr.includes(q)
        );
      }

      return true;
    });
  }, [payments, planFilter, searchQuery]);

  const paginatedPayments = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredPayments.slice(start, start + pageSize);
  }, [filteredPayments, page]);

  const handleConfirmDecision = async (reason: string) => {
    if (!pendingDecision) return;
    const paymentId =
      pendingDecision.payment.payment_id || pendingDecision.payment.id;

    if (pendingDecision.mode === "verify") {
      await adminService.verifyPayment(
        paymentId,
        reason || "Payment verified successfully."
      );
      toast.success("Payment approved! Pro is now active — moved to Verified tab.");
      setSelectedPayment(null);
      setStatusFilter("VERIFIED");
      return;
    } else if (pendingDecision.mode === "request_info") {
      await adminService.requestPaymentInfo(
        paymentId,
        reason || "Please provide a clearer screenshot or check your UTR."
      );
      toast.success("Clarification request sent — moved to Action Required tab.");
      setSelectedPayment(null);
      setStatusFilter("ACTION_REQUIRED");
      return;
    } else {
      await adminService.rejectPayment(paymentId, reason);
      toast.success("Payment marked as rejected — moved to Rejected tab.");
      setSelectedPayment(null);
      setStatusFilter("REJECTED");
      return;
    }
  };

  const verifiedTotal = payments
    .filter((p) => p.status === "VERIFIED" || p.payment_status === "verified")
    .reduce((acc, p) => acc + (p.amount || 0), 0);

  const proMonthlyTotal = payments
    .filter(
      (p) =>
        (p.status === "VERIFIED" || p.payment_status === "verified") &&
        (p.amount === 99 || (p.plan_id || "").includes("99"))
    )
    .reduce((acc, p) => acc + (p.amount || 0), 0);

  const proAnnualTotal = payments
    .filter(
      (p) =>
        (p.status === "VERIFIED" || p.payment_status === "verified") &&
        (p.amount === 199 || p.amount === 950 || (p.plan_id || "").includes("199") || (p.plan_id || "").includes("950"))
    )
    .reduce((acc, p) => acc + (p.amount || 0), 0);

  const pendingCount = payments.filter(
    (p) =>
      p.status === "PENDING" ||
      p.payment_status === "pending" ||
      p.payment_status === "submitted"
  ).length;

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Operations & Finance"
        title="Payment & UPI Verification Desk"
        description="Inspect submitted UPI transaction proofs, validate UTR references, approve or reject orders, and manage merchant QR configuration."
        actions={
          <>
            {isSuperAdmin && (
              <button
                type="button"
                onClick={() => setShowConfigModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#49376F] cursor-pointer"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Gateway Settings
              </button>
            )}
            <button
              type="button"
              onClick={fetchPayments}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#5F4A8B] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              Sync Desk
            </button>
          </>
        }
      />

      {/* Revenue Breakdown */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Verified Revenue (Loaded)"
          value={`₹${verifiedTotal.toLocaleString("en-IN")}`}
          icon={CreditCard}
          tone="emerald"
          subtext="Audit-verified order volume"
        />
        <ConsoleStatCard
          label="Pro Monthly (₹99)"
          value={`₹${proMonthlyTotal.toLocaleString("en-IN")}`}
          icon={CheckCircle2}
          tone="purple"
          subtext="30-day candidate plans"
        />
        <ConsoleStatCard
          label="Pro Annual / Plus (₹199)"
          value={`₹${proAnnualTotal.toLocaleString("en-IN")}`}
          icon={ShieldCheck}
          tone="purple"
          subtext="Extended candidate tier"
        />
        <ConsoleStatCard
          label="Pending UPI Reviews"
          value={pendingCount.toLocaleString()}
          icon={Clock}
          tone={pendingCount > 0 ? "amber" : "neutral"}
          badgeText={pendingCount > 0 ? "Review Needed" : "Clear"}
          subtext="Awaiting manual operator sign-off"
        />
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { label: "Pending Verification", value: "PENDING" },
          { label: "Action Required", value: "ACTION_REQUIRED" },
          { label: "Verified / Approved", value: "VERIFIED" },
          { label: "Rejected Submissions", value: "REJECTED" },
          { label: "All Payment Records", value: "" },
        ].map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setStatusFilter(tab.value)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              statusFilter === tab.value
                ? "border-[#5F4A8B] bg-[#5F4A8B] text-white shadow-xs"
                : "border-[#E6E1EC] bg-[#FFFFFF] text-[#575163] hover:bg-[#F7F5F2] hover:text-[#28252D]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search & Plan Filters */}
      <ConsoleSearchBar
        value={searchQuery}
        onChange={(val) => {
          setSearchQuery(val);
          setPage(1);
        }}
        placeholder="Search by Payment ID, UTR reference, candidate name, or email..."
      >
        <select
          value={planFilter}
          onChange={(e) => {
            setPlanFilter(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by plan"
          className="h-10 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
        >
          <option value="ALL">All Plans</option>
          <option value="99">Pro ₹99</option>
          <option value="199">Pro+ ₹199</option>
        </select>
      </ConsoleSearchBar>

      {/* Payments Table */}
      {loading && payments.length === 0 ? (
        <ConsoleLoadingState label="Loading payment verification desk..." />
      ) : error && payments.length === 0 ? (
        <ConsoleErrorState
          title="Unable to load payments"
          message={error}
          onRetry={fetchPayments}
        />
      ) : filteredPayments.length === 0 ? (
        <ConsoleEmptyState
          icon={CreditCard}
          title="No payment records match your filters"
          description="Switch status tabs or clear your search query to view additional submissions."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E6E1EC] bg-[#FFFFFF] text-[#575163]">
                  <th className="py-3.5 px-4 font-semibold">Payment ID</th>
                  <th className="py-3.5 px-4 font-semibold">Candidate</th>
                  <th className="py-3.5 px-4 font-semibold">Email</th>
                  <th className="py-3.5 px-4 font-semibold">Plan</th>
                  <th className="py-3.5 px-4 font-semibold">Amount</th>
                  <th className="py-3.5 px-4 font-semibold">UTR / Reference</th>
                  <th className="py-3.5 px-4 font-semibold">Submitted</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7F5F2]">
                {paginatedPayments.map((p) => {
                  const paymentId = p.payment_id || p.id;
                  const utr = p.transaction_reference || p.utr || "-";
                  const planName = p.selected_plan || p.plan || "PRO";
                  const rawStatus = (
                    p.payment_status ||
                    p.status ||
                    "PENDING"
                  ).toUpperCase();

                  return (
                    <tr
                      key={paymentId}
                      onClick={() => setSelectedPayment(p)}
                      className="cursor-pointer transition-colors hover:bg-[#F7F5F2]"
                    >
                      <td className="py-3.5 px-4 font-mono font-semibold text-[#28252D]">
                        {paymentId}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#28252D]">
                        {p.user_name}
                      </td>
                      <td className="py-3.5 px-4 text-[#575163]">
                        {p.user_email}
                      </td>
                      <td className="py-3.5 px-4">
                        <ConsoleStatusBadge label={planName} tone="purple" />
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-[#28252D]">
                        ₹{p.amount}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-[#28252D]">
                        {utr}
                      </td>
                      <td className="py-3.5 px-4 text-[#575163]">
                        {p.submitted_at || p.payment_date
                          ? new Date(
                              p.submitted_at || p.payment_date
                            ).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "-"}
                      </td>
                      <td className="py-3.5 px-4">
                        <ConsoleStatusBadge
                          label={rawStatus}
                          tone={resolveStatusTone(rawStatus)}
                          dot
                        />
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPayment(p);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#49376F] cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Inspect
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <ConsolePagination
            page={page}
            pageSize={pageSize}
            totalItems={filteredPayments.length}
            onPageChange={setPage}
          />
        </div>
      )}

      {/* Payment Detail Modal */}
      {selectedPayment && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-[#000000]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="my-6 w-full max-w-xl rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8DFF0] text-[#5F4A8B]">
                  <CreditCard className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-[#28252D] m-0">
                  Payment Proof Audit
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPayment(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#575163] hover:bg-[#F7F5F2] hover:text-[#28252D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-[#E6E1EC]/70">
                <span className="text-[#575163]">Candidate:</span>
                <strong className="text-[#28252D]">
                  {selectedPayment.user_name} ({selectedPayment.user_email})
                </strong>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E6E1EC]/70">
                <span className="text-[#575163]">Selected Plan:</span>
                <strong className="text-[#28252D]">
                  {selectedPayment.selected_plan || selectedPayment.plan}
                </strong>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E6E1EC]/70">
                <span className="text-[#575163]">Amount:</span>
                <strong className="font-mono text-sm font-bold text-[#28252D]">
                  ₹{selectedPayment.amount}
                </strong>
              </div>
              {selectedPayment.seats && selectedPayment.seats > 1 ? (
                <div className="flex justify-between py-1 border-b border-[#E6E1EC]/70">
                  <span className="text-[#575163]">Team Member Seats:</span>
                  <strong className="text-[#5F4A8B] font-mono">
                    {selectedPayment.seats} Seats (₹149/seat)
                  </strong>
                </div>
              ) : null}
              {selectedPayment.action_required_note ? (
                <div className="p-2.5 rounded-xl bg-[#FEF8D4] border border-[#E6E1EC]/35 text-[#5F4A8B] text-xs">
                  <span className="font-bold block text-amber-950">Clarification Request:</span>
                  <span>&ldquo;{selectedPayment.action_required_note}&rdquo;</span>
                </div>
              ) : null}
              <div className="flex justify-between py-1 border-b border-[#E6E1EC]/70">
                <span className="text-[#575163]">Payment / Order ID:</span>
                <strong className="font-mono text-[#28252D]">
                  {selectedPayment.payment_id || selectedPayment.id}
                  {selectedPayment.order_id
                    ? ` · ${selectedPayment.order_id}`
                    : ""}
                </strong>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E6E1EC]/70">
                <span className="text-[#575163]">UTR Reference:</span>
                <strong className="rounded border border-[#E6E1EC] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[#28252D]">
                  {selectedPayment.transaction_reference ||
                    selectedPayment.utr ||
                    "Not provided"}
                </strong>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E6E1EC]/70">
                <span className="text-[#575163]">Submitted Date:</span>
                <span className="text-[#28252D]">
                  {selectedPayment.submitted_at || selectedPayment.payment_date
                    ? new Date(
                        selectedPayment.submitted_at ||
                          selectedPayment.payment_date
                      ).toLocaleString("en-IN")
                    : "-"}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[#575163]">Current Status:</span>
                <ConsoleStatusBadge
                  label={
                    selectedPayment.payment_status || selectedPayment.status
                  }
                  tone={resolveStatusTone(
                    selectedPayment.payment_status || selectedPayment.status
                  )}
                  dot
                />
              </div>
            </div>

            {/* Proof Viewer */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#575163]">
                <span>Payment Screenshot Evidence</span>
                {proofBlobUrl && (
                  <a
                    href={proofBlobUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5F4A8B] hover:underline"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Open full image
                  </a>
                )}
              </div>

              {loadingProof ? (
                <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-8 text-xs text-[#575163]">
                  <RefreshCw className="h-4 w-4 animate-spin text-[#5F4A8B]" />
                  <span>Loading authenticated screenshot...</span>
                </div>
              ) : proofBlobUrl ? (
                <div className="flex max-h-60 items-center justify-center overflow-hidden rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-2">
                  <img
                    src={proofBlobUrl}
                    alt="Payment screenshot proof"
                    className="max-h-56 rounded-xl object-contain"
                  />
                </div>
              ) : selectedPayment.screenshot_url ||
                (selectedPayment as any).screenshot_path ? (
                <div className="flex max-h-60 items-center justify-center overflow-hidden rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-2">
                  <img
                    src={paymentService.getProofUrl(
                      selectedPayment.payment_id || (selectedPayment as any).id
                    )}
                    alt="Payment screenshot proof"
                    className="max-h-56 rounded-xl object-contain"
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[#E6E1EC] bg-[#FFFFFF] p-4 text-center text-xs text-[#575163]">
                  No payment screenshot uploaded. Review via UTR bank ledger match.
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#E6E1EC] pt-4">
              <button
                type="button"
                onClick={() => setSelectedPayment(null)}
                className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#575163] hover:bg-[#F7F5F2] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() =>
                  setPendingDecision({
                    mode: "request_info",
                    payment: selectedPayment,
                  })
                }
                className="rounded-xl border border-[#E6E1EC]/35 bg-[#FEF8D4] px-4 py-2 text-xs font-semibold text-[#5F4A8B] hover:bg-[#FEF8D4] cursor-pointer"
              >
                Request Clarification
              </button>
              <button
                type="button"
                onClick={() =>
                  setPendingDecision({
                    mode: "reject",
                    payment: selectedPayment,
                  })
                }
                className="rounded-xl border border-[#F2D2D2]/50 bg-[#FDF0F0] px-4 py-2 text-xs font-semibold text-[#B74747] hover:bg-[#FDF0F0] cursor-pointer"
              >
                Reject Payment
              </button>
              <button
                type="button"
                onClick={() =>
                  setPendingDecision({
                    mode: "verify",
                    payment: selectedPayment,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#49376F] cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
                Approve Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Explicit Confirmation Modal before Approve/Reject/Request Clarification */}
      <ConsoleConfirmDialog
        open={Boolean(pendingDecision)}
        onClose={() => setPendingDecision(null)}
        onConfirm={handleConfirmDecision}
        variant={pendingDecision?.mode === "reject" ? "danger" : "primary"}
        requireReason={pendingDecision?.mode === "reject" || pendingDecision?.mode === "request_info"}
        title={
          pendingDecision?.mode === "verify"
            ? "Confirm Payment Verification"
            : pendingDecision?.mode === "request_info"
            ? "Request Payment Clarification"
            : "Confirm Payment Rejection"
        }
        description={
          pendingDecision
            ? pendingDecision.mode === "verify"
              ? `Approve ₹${pendingDecision.payment.amount} from ${pendingDecision.payment.user_email} (UTR: ${
                  pendingDecision.payment.transaction_reference ||
                  pendingDecision.payment.utr ||
                  "N/A"
                }) and activate the candidate's subscription?`
              : pendingDecision.mode === "request_info"
              ? `Request updated screenshot proof or clarified UTR from ${pendingDecision.payment.user_email}? The order will be marked ACTION_REQUIRED and the candidate will receive an in-app notice.`
              : `Reject payment from ${pendingDecision.payment.user_email}? The candidate will be notified of your rejection reason.`
            : ""
        }
        confirmLabel={
          pendingDecision?.mode === "verify"
            ? "Approve & Activate Plan"
            : pendingDecision?.mode === "request_info"
            ? "Dispatch Clarification Request"
            : "Reject Payment"
        }
        reasonLabel={
          pendingDecision?.mode === "verify"
            ? "Verification Audit Note"
            : pendingDecision?.mode === "request_info"
            ? "Clarification Message for Candidate"
            : "Rejection Reason"
        }
        defaultReason={
          pendingDecision?.mode === "verify"
            ? "Payment verified via UPI UTR audit."
            : pendingDecision?.mode === "request_info"
            ? "Screenshot is unreadable / UTR reference does not match merchant transaction time. Please upload a clear receipt."
            : "Transaction reference could not be verified."
        }
      />

      {/* Payment Gateway Settings Modal */}
      {showConfigModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#000000]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="my-8 w-full max-w-lg rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8DFF0] text-[#5F4A8B]">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-[#28252D] m-0">
                  Official UPI Gateway Configuration
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="rounded-lg p-1.5 text-[#575163] hover:bg-[#F7F5F2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveConfig} className="space-y-4 text-xs">
              <div className="flex items-center justify-between rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-3.5">
                <div>
                  <div className="font-semibold text-[#28252D]">
                    Accept Manual UPI Payments
                  </div>
                  <div className="text-[11px] text-[#575163]">
                    {config.is_active
                      ? "Gateway is live and accepting candidate checkout orders."
                      : "Gateway is paused across candidate checkout."}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setConfig({ ...config, is_active: !config.is_active })
                  }
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    config.is_active
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-[#F2D2D2]/50 bg-[#FDF0F0] text-[#B74747]"
                  }`}
                >
                  {config.is_active ? "LIVE" : "PAUSED"}
                </button>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#28252D]">
                  Merchant Payee Name *
                </label>
                <input
                  type="text"
                  required
                  value={config.payee_name || ""}
                  onChange={(e) =>
                    setConfig({ ...config, payee_name: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#28252D]">
                  Official Merchant UPI ID *
                </label>
                <input
                  type="text"
                  required
                  value={config.upi_id || ""}
                  onChange={(e) =>
                    setConfig({ ...config, upi_id: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center justify-between font-semibold text-[#28252D]">
                  <span>Official QR Code Asset</span>
                  {config.qr_image_url && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                      <CheckCircle2 className="h-3 w-3" /> Active Asset
                    </span>
                  )}
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] p-1">
                    {config.qr_image_url ? (
                      <img
                        src={config.qr_image_url}
                        alt="Merchant QR"
                        className="h-full w-full rounded object-contain"
                      />
                    ) : (
                      <span className="text-[9px] text-[#575163]">No QR</span>
                    )}
                  </div>
                  <div className="flex-1 space-y-1">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#5F4A8B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#49376F]">
                      {uploadingQr ? (
                        <>
                          <RefreshCw className="h-3 w-3 animate-spin" />
                          <span>Uploading QR...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-3 w-3" />
                          <span>Upload New QR Image</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleQrUpload}
                        disabled={uploadingQr}
                        className="hidden"
                      />
                    </label>
                    <p className="m-0 text-[10px] text-[#575163]">
                      PNG, JPG, or WEBP (Max 5MB)
                    </p>
                  </div>
                </div>

                <input
                  type="text"
                  value={config.qr_image_url || ""}
                  onChange={(e) =>
                    setConfig({ ...config, qr_image_url: e.target.value })
                  }
                  placeholder="/images/phonepe_qr_card.png"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#28252D]">
                  Support Contact Email
                </label>
                <input
                  type="email"
                  value={config.support_email || ""}
                  onChange={(e) =>
                    setConfig({ ...config, support_email: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#28252D]">
                  Candidate Checkout Instructions
                </label>
                <textarea
                  rows={2}
                  value={config.instructions || ""}
                  onChange={(e) =>
                    setConfig({ ...config, instructions: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-[#E6E1EC] pt-3">
                <button
                  type="button"
                  onClick={() => setShowConfigModal(false)}
                  className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#575163] hover:bg-[#F7F5F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingConfig}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#49376F] disabled:opacity-50"
                >
                  {savingConfig ? (
                    <>
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      <span>Saving Configuration...</span>
                    </>
                  ) : (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Save Configuration</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
