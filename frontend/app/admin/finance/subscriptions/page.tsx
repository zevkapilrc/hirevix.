"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  CheckCircle2,
  RefreshCw,
  Clock,
  Layers,
  Plus,
  CalendarPlus,
  XCircle,
  X,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleSearchBar,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsolePagination,
  ConsoleConfirmDialog,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function FinanceSubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 15;

  // Activate Pro Subscription Modal State
  const [showActivateModal, setShowActivateModal] = useState(false);
  const [activating, setActivating] = useState(false);
  const [activateForm, setActivateForm] = useState({
    userIdentifier: "",
    planId: "PRO_99" as "PRO_99" | "PRO_950" | "PRO_199",
    durationDays: 30,
    reason: "",
  });

  // Extend / Cancel Confirm Modal
  const [subAction, setSubAction] = useState<{
    mode: "extend" | "cancel";
    sub: any;
  } | null>(null);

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

  const filtered = useMemo(() => {
    return subscriptions.filter((s) => {
      if (statusFilter !== "ALL" && (s.status || "").toUpperCase() !== statusFilter) {
        return false;
      }
      if (!search.trim()) return true;
      const term = search.toLowerCase();
      return (
        (s.user_email && s.user_email.toLowerCase().includes(term)) ||
        (s.user_name && s.user_name.toLowerCase().includes(term)) ||
        (s.plan_id && s.plan_id.toLowerCase().includes(term)) ||
        (s.sub_id && s.sub_id.toLowerCase().includes(term))
      );
    });
  }, [subscriptions, search, statusFilter]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  const handleActivateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activateForm.userIdentifier.trim() || activateForm.reason.trim().length < 5) {
      toast.error("Candidate email/ID and mandatory audit reason (min 5 chars) are required.");
      return;
    }
    setActivating(true);
    try {
      await adminService.activateSubscription({
        user_email: activateForm.userIdentifier.trim(),
        plan_id: activateForm.planId,
        duration_days: activateForm.durationDays,
        reason: activateForm.reason.trim(),
      });
      toast.success("Pro subscription activated and audited.");
      setShowActivateModal(false);
      setActivateForm({ userIdentifier: "", planId: "PRO_99", durationDays: 30, reason: "" });
      await fetchSubscriptions();
    } catch (err: any) {
      toast.error(err?.message || "Failed to activate subscription");
    } finally {
      setActivating(false);
    }
  };

  const handleConfirmSubAction = async (reason: string) => {
    if (!subAction) return;
    const subId = subAction.sub.sub_id || subAction.sub.id;
    if (subAction.mode === "extend") {
      await adminService.extendSubscription(subId, 30, reason || "30-day Finance renewal");
      toast.success("Subscription extended by 30 days.");
    } else {
      await adminService.cancelSubscription(subId, reason || "Cancelled via Finance Desk");
      toast.success("Subscription cancelled.");
    }
    setSubAction(null);
    await fetchSubscriptions();
  };

  const activeCount = subscriptions.filter((s) => (s.status || "").toUpperCase() === "ACTIVE").length;

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="FINANCE OPERATIONS DESK"
        title="Subscription Activations & Roster"
        description="Activate Pro memberships after verified payment, manage renewal durations, or audit active billing cycles."
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowActivateModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] px-4 py-2 text-xs font-semibold text-white shadow-xs transition cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Activate Pro Membership
            </button>
            <button
              type="button"
              onClick={fetchSubscriptions}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[#5F4A8B] ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        }
      />

      {/* Quick KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#ECF5F0] text-[#287A55] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider">
              Active Paid Licenses
            </div>
            <div className="text-lg font-bold text-[#28252D] font-mono">
              {activeCount}
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider">
              Total Subscription Records
            </div>
            <div className="text-lg font-bold text-[#28252D] font-mono">
              {subscriptions.length}
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider">
              Plans Supported
            </div>
            <div className="text-sm font-bold text-[#28252D]">
              Pro Monthly (₹99) · Pro Annual (₹199)
            </div>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <ConsoleSearchBar
        value={search}
        onChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="Search by customer email, name, subscription ID, or plan..."
      >
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="h-10 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
        >
          <option value="ALL">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="CANCELLED">Cancelled</option>
          <option value="EXPIRED">Expired</option>
        </select>
      </ConsoleSearchBar>

      {/* Subscriptions Table */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12">
            <ConsoleLoadingState label="Loading subscription ledger..." />
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12">
            <ConsoleEmptyState
              title="No subscriptions found"
              description="No active or historical Pro memberships matched your filter criteria."
            />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FFFFFF] text-[11px] font-bold text-[#575163] uppercase tracking-wider border-b border-[#E6E1EC]">
                  <tr>
                    <th className="px-5 py-3.5">Sub ID</th>
                    <th className="px-5 py-3.5">Subscriber</th>
                    <th className="px-5 py-3.5">Plan Tier</th>
                    <th className="px-5 py-3.5">Amount</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Expires At</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E1EC]">
                  {paginated.map((s) => {
                    const isActive = (s.status || "").toUpperCase() === "ACTIVE";
                    const resolvedPrice =
                      s.amount ??
                      (String(s.plan_id || "").includes("199") ||
                      String(s.plan_id || "").toUpperCase().includes("ANNUAL")
                        ? 199
                        : 99);

                    return (
                      <tr key={s.sub_id || s.id} className="hover:bg-[#F7F5F2]/60 transition-colors">
                        <td className="px-5 py-3.5 font-mono font-semibold text-[#28252D]">
                          {s.sub_id || s.id}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-[#28252D]">
                            {s.user_name || "Subscriber"}
                          </div>
                          <div className="font-mono text-[11px] text-[#7E778B]">
                            {s.user_email}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-[#28252D]">
                          {s.plan_id || "PRO_99"}
                        </td>
                        <td className="px-5 py-3.5 font-mono font-bold text-[#28252D]">
                          ₹{Number(resolvedPrice).toLocaleString("en-IN")}
                        </td>
                        <td className="px-5 py-3.5">
                          <ConsoleStatusBadge
                            label={s.status || "ACTIVE"}
                            tone={isActive ? "emerald" : s.status === "CANCELLED" ? "rose" : "amber"}
                            dot
                          />
                        </td>
                        <td className="px-5 py-3.5 text-[#7E778B]">
                          {s.expires_at ? new Date(s.expires_at).toLocaleDateString() : "-"}
                        </td>
                        <td className="px-5 py-3.5 text-right space-x-1.5">
                          <button
                            type="button"
                            onClick={() => setSubAction({ mode: "extend", sub: s })}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#F7F5F2] px-2.5 py-1.5 text-[11px] font-semibold text-[#28252D] cursor-pointer"
                          >
                            <CalendarPlus className="w-3.5 h-3.5 text-[#287A55]" />
                            +30d
                          </button>
                          {isActive && (
                            <button
                              type="button"
                              onClick={() => setSubAction({ mode: "cancel", sub: s })}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#F2D2D2]/50 bg-[#FDF0F0] hover:bg-[#FDF0F0] px-2.5 py-1.5 text-[11px] font-semibold text-[#B74747] cursor-pointer"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              Cancel
                            </button>
                          )}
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
                totalItems={filtered.length}
                onPageChange={setPage}
              />
            </div>
          </>
        )}
      </div>

      {/* Activate Pro Membership Modal */}
      {showActivateModal && (
        <div
          onClick={() => !activating && setShowActivateModal(false)}
          className="fixed inset-0 z-50 bg-[#000000]/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleActivateSubmit}
            className="w-full max-w-md bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
              <div>
                <h3 className="text-sm font-bold text-[#28252D] m-0">
                  Activate Pro Membership
                </h3>
                <p className="text-[11px] text-[#7E778B] m-0 mt-0.5">
                  Issues an active license after manual payment/UTR clearance.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowActivateModal(false)}
                className="p-1 text-[#7E778B] hover:text-[#28252D] bg-transparent border-none cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#28252D] mb-1">
                  Candidate Email or User ID
                </label>
                <input
                  type="text"
                  required
                  value={activateForm.userIdentifier}
                  onChange={(e) =>
                    setActivateForm({ ...activateForm, userIdentifier: e.target.value })
                  }
                  placeholder="candidate@example.com"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs text-[#28252D] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#28252D] mb-1">Plan Tier</label>
                  <select
                    value={activateForm.planId}
                    onChange={(e) => {
                      const val = e.target.value as "PRO_99" | "PRO_950" | "PRO_199";
                      setActivateForm({
                        ...activateForm,
                        planId: val,
                        durationDays: val === "PRO_950" || val === "PRO_199" ? 365 : 30,
                      });
                    }}
                    className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#28252D]"
                  >
                    <option value="PRO_99">Pro Monthly (₹99)</option>
                    <option value="PRO_950">Pro Annual (₹950)</option>
                    <option value="PRO_199">Pro Annual Legacy (₹199)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#28252D] mb-1">Duration (Days)</label>
                  <input
                    type="number"
                    min={1}
                    max={730}
                    required
                    value={activateForm.durationDays}
                    onChange={(e) =>
                      setActivateForm({
                        ...activateForm,
                        durationDays: Math.max(1, Number(e.target.value) || 30),
                      })
                    }
                    className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 font-mono text-xs text-[#28252D]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#28252D] mb-1">
                  Mandatory Finance Audit Reason
                </label>
                <textarea
                  rows={2}
                  required
                  value={activateForm.reason}
                  onChange={(e) => setActivateForm({ ...activateForm, reason: e.target.value })}
                  placeholder="e.g. Verified offline UTR #419283712 receipt settlement"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 text-xs text-[#28252D] resize-none focus:bg-[#FFFFFF] focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
              <button
                type="button"
                onClick={() => setShowActivateModal(false)}
                className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#575163] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={activating}
                className="rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] px-4 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
              >
                {activating ? "Activating..." : "Confirm Activation"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Extend / Cancel Confirm Dialog */}
      <ConsoleConfirmDialog
        open={Boolean(subAction)}
        title={
          subAction?.mode === "extend"
            ? "Extend Subscription (+30 Days)"
            : "Cancel Active Subscription"
        }
        description={
          subAction?.mode === "extend"
            ? `Extend active license ${subAction?.sub?.sub_id || ""} for ${subAction?.sub?.user_email} by 30 days.`
            : `Cancel license ${subAction?.sub?.sub_id || ""} for ${subAction?.sub?.user_email}. Candidate will revert to Free tier.`
        }
        confirmLabel={subAction?.mode === "extend" ? "Extend +30 Days" : "Confirm Cancel"}
        variant={subAction?.mode === "cancel" ? "danger" : "primary"}
        requireReason={true}
        reasonPlaceholder="Enter mandatory finance audit reason..."
        onClose={() => setSubAction(null)}
        onConfirm={handleConfirmSubAction}
      />
    </div>
  );
}
