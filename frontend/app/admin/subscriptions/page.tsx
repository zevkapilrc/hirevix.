"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  CheckCircle2,
  Calendar,
  CreditCard,
  RefreshCw,
  Clock,
} from "lucide-react";
import {
  adminService,
  AdminSubscription,
} from "@/src/lib/services/adminService";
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

export default function AdminSubscriptionsPage() {
  const [subs, setSubs] = useState<AdminSubscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const pageSize = 15;

  const [pendingAction, setPendingAction] = useState<{
    mode: "extend" | "cancel";
    sub: AdminSubscription;
  } | null>(null);

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await adminService.getSubscriptions();
      setSubs(res);
      setPage(1);
    } catch (err: any) {
      const msg = err?.message || "Failed to load subscriptions";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const handleConfirmAction = async (reason: string) => {
    if (!pendingAction) return;
    if (pendingAction.mode === "extend") {
      await adminService.extendSubscription(pendingAction.sub.id, 30, reason);
      toast.success("Subscription extended by +30 days.");
    } else {
      await adminService.cancelSubscription(pendingAction.sub.id, reason);
      toast.success("Subscription cancelled.");
    }
    await fetchSubscriptions();
  };

  const filteredSubs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return subs.filter((s) => {
      if (statusFilter !== "ALL" && (s.status || "").toUpperCase() !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        (s.id || "").toLowerCase().includes(q) ||
        (s.user_name || "").toLowerCase().includes(q) ||
        (s.user_email || "").toLowerCase().includes(q) ||
        (s.plan || "").toLowerCase().includes(q)
      );
    });
  }, [subs, search, statusFilter]);

  const paginatedSubs = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredSubs.slice(start, start + pageSize);
  }, [filteredSubs, page]);

  const activeCount = subs.filter(
    (s) => (s.status || "").toUpperCase() === "ACTIVE"
  ).length;
  const totalRevenue = subs
    .filter((s) => (s.status || "").toUpperCase() === "ACTIVE")
    .reduce((sum, s) => sum + (s.amount || 0), 0);

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Operations & Finance"
        title="Subscription & License Management"
        description="Monitor active candidate Pro and Pro+ entitlements, extend validity windows, and revoke cancelled subscriptions."
        actions={
          <button
            type="button"
            onClick={fetchSubscriptions}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#5F4A8B] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Licenses
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ConsoleStatCard
          label="Total Subscriptions"
          value={subs.length.toLocaleString()}
          icon={CreditCard}
          tone="purple"
          subtext="Provisioned license records"
        />
        <ConsoleStatCard
          label="Active Entitlements"
          value={activeCount.toLocaleString()}
          icon={CheckCircle2}
          tone="emerald"
          subtext="Currently in valid billing window"
        />
        <ConsoleStatCard
          label="Active Subscription Value"
          value={`₹${totalRevenue.toLocaleString("en-IN")}`}
          icon={Calendar}
          tone="purple"
          subtext="Sum of active subscription orders"
        />
      </div>

      <ConsoleSearchBar
        value={search}
        onChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="Search by Subscription ID, candidate name, email, or plan..."
      >
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          aria-label="Filter subscription status"
          className="h-10 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
        >
          <option value="ALL">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="CANCELLED">Cancelled</option>
          <option value="EXPIRED">Expired</option>
        </select>
      </ConsoleSearchBar>

      {loading && subs.length === 0 ? (
        <ConsoleLoadingState label="Loading subscription records..." />
      ) : error && subs.length === 0 ? (
        <ConsoleErrorState
          title="Unable to load subscriptions"
          message={error}
          onRetry={fetchSubscriptions}
        />
      ) : filteredSubs.length === 0 ? (
        <ConsoleEmptyState
          icon={Clock}
          title="No subscriptions found"
          description="No subscription licenses match your active search or status filter."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E6E1EC] bg-[#FFFFFF] text-[#575163]">
                  <th className="py-3.5 px-4 font-semibold">Subscription ID</th>
                  <th className="py-3.5 px-4 font-semibold">Candidate</th>
                  <th className="py-3.5 px-4 font-semibold">Plan</th>
                  <th className="py-3.5 px-4 font-semibold">Start Date</th>
                  <th className="py-3.5 px-4 font-semibold">Expiry Date</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7F5F2]">
                {paginatedSubs.map((s) => (
                  <tr
                    key={s.id}
                    className="transition-colors hover:bg-[#F7F5F2]"
                  >
                    <td className="py-3.5 px-4 font-mono font-semibold text-[#28252D]">
                      {s.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#28252D]">
                        {s.user_name}
                      </div>
                      <div className="font-mono text-[11px] text-[#575163]">
                        {s.user_email}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <ConsoleStatusBadge
                        label={`${s.plan} (₹${s.amount})`}
                        tone={resolveStatusTone(s.plan)}
                      />
                    </td>
                    <td className="py-3.5 px-4 text-[#575163]">
                      {new Date(s.start_date).toLocaleDateString("en-IN")}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#28252D]">
                      {new Date(s.end_date).toLocaleDateString("en-IN")}
                    </td>
                    <td className="py-3.5 px-4">
                      <ConsoleStatusBadge
                        label={s.status}
                        tone={resolveStatusTone(s.status)}
                        dot
                      />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({ mode: "extend", sub: s })
                          }
                          className="rounded-lg border border-[#CBE3D6] bg-[#ECF5F0] px-2.5 py-1 text-xs font-semibold text-[#287A55] hover:bg-[#ECF5F0] cursor-pointer"
                        >
                          +30 Days
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({ mode: "cancel", sub: s })
                          }
                          className="rounded-lg border border-[#F2D2D2]/50 bg-[#FDF0F0] px-2.5 py-1 text-xs font-semibold text-[#B74747] hover:bg-[#FDF0F0] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ConsolePagination
            page={page}
            pageSize={pageSize}
            totalItems={filteredSubs.length}
            onPageChange={setPage}
          />
        </div>
      )}

      <ConsoleConfirmDialog
        open={Boolean(pendingAction)}
        onClose={() => setPendingAction(null)}
        onConfirm={handleConfirmAction}
        variant={pendingAction?.mode === "cancel" ? "danger" : "primary"}
        requireReason
        title={
          pendingAction?.mode === "extend"
            ? "Extend Subscription by 30 Days"
            : "Cancel Active Subscription"
        }
        description={
          pendingAction
            ? pendingAction.mode === "extend"
              ? `Extend ${pendingAction.sub.user_name}'s ${pendingAction.sub.plan} license by +30 calendar days.`
              : `Immediately cancel subscription ${pendingAction.sub.id} for ${pendingAction.sub.user_name}.`
            : ""
        }
        confirmLabel={
          pendingAction?.mode === "extend"
            ? "Extend +30 Days"
            : "Cancel Subscription"
        }
        defaultReason={
          pendingAction?.mode === "extend"
            ? "Placement season extension"
            : "Customer request"
        }
      />
    </div>
  );
}
