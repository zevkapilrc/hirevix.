"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Users,
  RefreshCw,
  X,
  FileText,
  ArrowUpDown,
  ShieldAlert,
  Trash2,
  UserCheck,
  UserX,
} from "lucide-react";
import { adminService, AdminUser } from "@/src/lib/services/adminService";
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

type PendingUserAction =
  | {
      type: "plan";
      userId: string;
      userName: string;
      newPlan: "FREE" | "PRO" | "PRO_PLUS";
    }
  | {
      type: "status";
      userId: string;
      userName: string;
      nextStatus: "ACTIVE" | "SUSPENDED";
    }
  | {
      type: "reset_password";
      userId: string;
      userName: string;
    }
  | {
      type: "delete";
      userId: string;
      userName: string;
    };

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [sortBy, setSortBy] = useState<"name" | "ats_desc" | "plan">("name");
  const [page, setPage] = useState(1);
  const pageSize = 15;

  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [loading360, setLoading360] = useState(false);

  const [pendingAction, setPendingAction] =
    useState<PendingUserAction | null>(null);

  const [resumeInspection, setResumeInspection] = useState<{
    userName: string;
    content: string;
    metadata: any;
  } | null>(null);
  const [inspectingResume, setInspectingResume] = useState(false);

  const fetchUsers = async (overrideSearch?: string) => {
    try {
      setLoading(true);
      setError(null);
      const q = overrideSearch !== undefined ? overrideSearch : search;
      const res = await adminService.getUsers(q, planFilter || undefined);
      setUsers(res);
      setPage(1);
    } catch (err: any) {
      const msg = err?.message || "Failed to load users";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [planFilter]);

  const handleOpen360 = async (userId: string) => {
    try {
      setLoading360(true);
      const res = await adminService.getUser360(userId);
      setSelectedUser(res);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load candidate 360 view");
    } finally {
      setLoading360(false);
    }
  };

  const handleInspectResume = async (userId: string, userName: string) => {
    try {
      setInspectingResume(true);
      const res = await adminService.viewResumeContent(userId);
      toast.success("Resume inspection authorized and logged to audit trail.");
      setResumeInspection({
        userName,
        content: res.content || "No parsed resume text stored for this candidate.",
        metadata: res.metadata || {},
      });
    } catch (err: any) {
      toast.error(err?.message || "Failed to inspect resume");
    } finally {
      setInspectingResume(false);
    }
  };

  const executePendingAction = async (reason: string) => {
    if (!pendingAction) return;

    if (pendingAction.type === "plan") {
      await adminService.updateUserPlan(
        pendingAction.userId,
        pendingAction.newPlan,
        reason || "Administrative tier adjustment"
      );
      toast.success(`User plan updated to ${pendingAction.newPlan}.`);
      if (selectedUser?.user?.id === pendingAction.userId) {
        setSelectedUser((prev: any) => ({
          ...prev,
          user: { ...prev.user, plan: pendingAction.newPlan },
        }));
      }
      await fetchUsers();
    } else if (pendingAction.type === "status") {
      await adminService.updateUserStatus(
        pendingAction.userId,
        pendingAction.nextStatus,
        reason || "Administrative review"
      );
      toast.success(`User status updated to ${pendingAction.nextStatus}.`);
      if (selectedUser?.user?.id === pendingAction.userId) {
        setSelectedUser((prev: any) => ({
          ...prev,
          user: { ...prev.user, status: pendingAction.nextStatus },
        }));
      }
      await fetchUsers();
    } else if (pendingAction.type === "reset_password") {
      const res = await adminService.resetUserPassword(
        pendingAction.userId,
        reason || "User account recovery assistance"
      );
      toast.success(res.message || "Password reset dispatched.");
    } else if (pendingAction.type === "delete") {
      await adminService.deleteUser(pendingAction.userId, reason);
      toast.success("User account permanently deleted.");
      setSelectedUser(null);
      await fetchUsers();
    }
  };

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = users.filter((u) => {
      if (statusFilter && u.status !== statusFilter) return false;
      if (!q) return true;
      return (
        (u.name || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        (u.domain || "").toLowerCase().includes(q) ||
        (u.institution || "").toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "ats_desc") {
        return (b.ats_score || 0) - (a.ats_score || 0);
      }
      if (sortBy === "plan") {
        const order: Record<string, number> = { PRO_PLUS: 3, PRO: 2, FREE: 1 };
        return (order[b.plan] || 0) - (order[a.plan] || 0);
      }
      return (a.name || "").localeCompare(b.name || "");
    });
  }, [users, search, statusFilter, sortBy]);

  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, page]);

  const activeCount = users.filter((u) => u.status === "ACTIVE").length;
  const paidCount = users.filter(
    (u) => u.plan === "PRO" || u.plan === "PRO_PLUS"
  ).length;
  const suspendedCount = users.filter((u) => u.status !== "ACTIVE").length;

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Platform Management"
        title="User Management & 360° Directory"
        description="Audit candidate profiles, adjust subscription tiers, review parsed resumes, and govern account access."
        actions={
          <button
            type="button"
            onClick={() => fetchUsers()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#5F4A8B] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Directory
          </button>
        }
      />

      {/* Summary Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ConsoleStatCard
          label="Total Accounts Loaded"
          value={users.length.toLocaleString()}
          icon={Users}
          tone="purple"
          subtext={`${activeCount.toLocaleString()} active status`}
        />
        <ConsoleStatCard
          label="Paid Tier Accounts"
          value={paidCount.toLocaleString()}
          icon={UserCheck}
          tone="emerald"
          subtext="Pro & Pro+ active plans"
        />
        <ConsoleStatCard
          label="Suspended Accounts"
          value={suspendedCount.toLocaleString()}
          icon={UserX}
          tone={suspendedCount > 0 ? "rose" : "neutral"}
          subtext="Restricted from workspace login"
        />
      </div>

      {/* Search, Filter & Sort Toolbar */}
      <ConsoleSearchBar
        value={search}
        onChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        placeholder="Filter by candidate name, email, stream, or institution..."
      >
        <select
          value={planFilter}
          onChange={(e) => setPlanFilter(e.target.value)}
          aria-label="Filter by plan"
          className="h-10 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
        >
          <option value="">All Plans</option>
          <option value="FREE">Free</option>
          <option value="PRO">Pro (₹99)</option>
          <option value="PRO_PLUS">Pro+ (₹199)</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by status"
          className="h-10 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
        >
          <option value="">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="SUSPENDED">Suspended</option>
        </select>

        <div className="flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 h-10">
          <ArrowUpDown className="h-3.5 w-3.5 text-[#575163]" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            aria-label="Sort candidates"
            className="bg-transparent text-xs font-semibold text-[#28252D] focus:outline-none"
          >
            <option value="name">Sort: Name</option>
            <option value="ats_desc">Sort: ATS Score</option>
            <option value="plan">Sort: Plan Tier</option>
          </select>
        </div>
      </ConsoleSearchBar>

      {/* Main Directory Table */}
      {loading && users.length === 0 ? (
        <ConsoleLoadingState label="Loading candidate directory..." />
      ) : error && users.length === 0 ? (
        <ConsoleErrorState
          title="Unable to load candidate accounts"
          message={error}
          onRetry={() => fetchUsers()}
        />
      ) : filteredAndSorted.length === 0 ? (
        <ConsoleEmptyState
          icon={Users}
          title="No candidates match your filters"
          description="Try clearing the search query or selecting a broader plan or account status filter."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E6E1EC] bg-[#FFFFFF] text-[#575163]">
                  <th className="py-3.5 px-4 font-semibold">Candidate</th>
                  <th className="py-3.5 px-4 font-semibold">Academic Stream</th>
                  <th className="py-3.5 px-4 font-semibold">Degree / Institution</th>
                  <th className="py-3.5 px-4 font-semibold">Plan</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold">ATS Score</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7F5F2]">
                {paginatedUsers.map((u) => (
                  <tr
                    key={u.id}
                    className="transition-colors hover:bg-[#F7F5F2]"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#28252D]">
                        {u.name}
                      </div>
                      <div className="font-mono text-[11px] text-[#575163]">
                        {u.email}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <ConsoleStatusBadge
                        label={u.domain || "Unassigned"}
                        tone="purple"
                      />
                    </td>
                    <td className="py-3.5 px-4 text-[#575163]">
                      <div className="font-medium text-[#28252D]">
                        {u.degree || "-"}
                      </div>
                      <div className="text-[11px] text-[#575163]">
                        {u.institution || "-"}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <ConsoleStatusBadge
                        label={u.plan}
                        tone={resolveStatusTone(u.plan)}
                      />
                    </td>
                    <td className="py-3.5 px-4">
                      <ConsoleStatusBadge
                        label={u.status}
                        tone={resolveStatusTone(u.status)}
                        dot
                      />
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#28252D]">
                      {u.ats_score ? `${u.ats_score}/100` : "-"}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleOpen360(u.id)}
                        disabled={loading360}
                        className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#5F4A8B] transition hover:border-[#5F4A8B]/40 hover:bg-[#E8DFF0] cursor-pointer"
                      >
                        Inspect 360°
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ConsolePagination
            page={page}
            pageSize={pageSize}
            totalItems={filteredAndSorted.length}
            onPageChange={setPage}
          />
        </div>
      )}

      {/* User 360 Inspection Modal */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#000000]/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8DFF0] text-[#5F4A8B]">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#28252D] m-0">
                    Candidate 360° Profile
                  </h3>
                  <p className="text-xs text-[#575163] m-0">
                    Account state, subscription controls, and audited payment records.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#575163] hover:bg-[#F7F5F2] hover:text-[#28252D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-[#28252D] m-0">
                    {selectedUser.user.name}
                  </h4>
                  <div className="text-xs text-[#575163]">
                    {selectedUser.user.email} ·{" "}
                    {selectedUser.user.phone || "No phone on file"}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ConsoleStatusBadge
                    label={selectedUser.user.plan}
                    tone={resolveStatusTone(selectedUser.user.plan)}
                  />
                  <ConsoleStatusBadge
                    label={selectedUser.user.status}
                    tone={resolveStatusTone(selectedUser.user.status)}
                    dot
                  />
                </div>
              </div>
              <div className="pt-1 text-xs text-[#575163]">
                <strong className="text-[#28252D]">Education:</strong>{" "}
                {selectedUser.user.degree || "-"} (
                {selectedUser.user.institution || "-"})
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#575163]">
                Administrative Actions (Audit Logged)
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setPendingAction({
                      type: "plan",
                      userId: selectedUser.user.id,
                      userName: selectedUser.user.name,
                      newPlan: "FREE",
                    })
                  }
                  className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer"
                >
                  Set Plan: Free
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPendingAction({
                      type: "plan",
                      userId: selectedUser.user.id,
                      userName: selectedUser.user.name,
                      newPlan: "PRO",
                    })
                  }
                  className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#28252D] hover:bg-[#E8DFF0] cursor-pointer"
                >
                  Set Plan: Pro (₹99)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPendingAction({
                      type: "plan",
                      userId: selectedUser.user.id,
                      userName: selectedUser.user.name,
                      newPlan: "PRO_PLUS",
                    })
                  }
                  className="rounded-xl border border-[#5F4A8B]/30 bg-[#E8DFF0] px-3 py-1.5 text-xs font-semibold text-[#28252D] hover:bg-[#E8DFF0] cursor-pointer"
                >
                  Set Plan: Pro+ (₹199)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPendingAction({
                      type: "status",
                      userId: selectedUser.user.id,
                      userName: selectedUser.user.name,
                      nextStatus:
                        selectedUser.user.status === "ACTIVE"
                          ? "SUSPENDED"
                          : "ACTIVE",
                    })
                  }
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    selectedUser.user.status === "ACTIVE"
                      ? "border-[#E6E1EC]/35 bg-[#FEF8D4] text-[#5F4A8B] hover:bg-[#FEF8D4]"
                      : "border-[#CBE3D6] bg-[#ECF5F0] text-[#287A55] hover:bg-[#ECF5F0]"
                  }`}
                >
                  {selectedUser.user.status === "ACTIVE"
                    ? "Suspend Account"
                    : "Reactivate Account"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPendingAction({
                      type: "reset_password",
                      userId: selectedUser.user.id,
                      userName: selectedUser.user.name,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3 text-[#5F4A8B]" />
                  Trigger Password Reset
                </button>
                <button
                  type="button"
                  disabled={inspectingResume}
                  onClick={() =>
                    handleInspectResume(
                      selectedUser.user.id,
                      selectedUser.user.name
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC]/35 bg-[#FEF8D4] px-3 py-1.5 text-xs font-semibold text-[#5F4A8B] hover:bg-[#FEF8D4] cursor-pointer disabled:opacity-50"
                >
                  <FileText className="h-3 w-3" />
                  Inspect Resume (Logged)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPendingAction({
                      type: "delete",
                      userId: selectedUser.user.id,
                      userName: selectedUser.user.name,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#F2D2D2]/50 bg-[#FDF0F0] px-3 py-1.5 text-xs font-semibold text-[#B74747] hover:bg-[#FDF0F0] cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                  Delete Account
                </button>
              </div>
            </div>

            {/* Payment History */}
            <div className="space-y-2 border-t border-[#E6E1EC] pt-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#575163]">
                Payment History
              </div>
              {!selectedUser.payments || selectedUser.payments.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#E6E1EC] bg-[#FFFFFF] p-4 text-center text-xs text-[#575163]">
                  No payment records found for this candidate.
                </div>
              ) : (
                <div className="space-y-2">
                  {selectedUser.payments.map((p: any) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-[#28252D]">
                          {p.id} ({p.plan})
                        </span>
                        <div className="font-mono text-[11px] text-[#575163]">
                          UTR: {p.utr || "-"}
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <div className="font-mono font-bold text-[#28252D]">
                          ₹{p.amount}
                        </div>
                        <ConsoleStatusBadge
                          label={p.status}
                          tone={resolveStatusTone(p.status)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Audited Resume Inspection Modal (replaces window.alert) */}
      {resumeInspection && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-2xl flex flex-col rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-amber-600" />
                  <h3 className="text-base font-bold text-[#28252D] m-0">
                    Audit-Logged Resume Inspection
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[#575163] m-0">
                  Candidate: {resumeInspection.userName} · Document:{" "}
                  {resumeInspection.metadata?.name || "Candidate Resume"} · ATS
                  Score: {resumeInspection.metadata?.ats_score ?? "N/A"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResumeInspection(null)}
                className="rounded-lg p-1.5 text-[#575163] hover:bg-[#F7F5F2] hover:text-[#28252D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex-1 overflow-y-auto rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 font-mono text-xs leading-relaxed text-[#28252D] whitespace-pre-wrap">
              {resumeInspection.content}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setResumeInspection(null)}
                className="rounded-xl bg-[#5F4A8B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#49376F]"
              >
                Close Inspection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation & Audit Reason Modal (replaces window.prompt) */}
      <ConsoleConfirmDialog
        open={Boolean(pendingAction)}
        onClose={() => setPendingAction(null)}
        onConfirm={executePendingAction}
        variant={pendingAction?.type === "delete" ? "danger" : "primary"}
        requireReason={pendingAction?.type === "delete"}
        title={
          pendingAction?.type === "plan"
            ? `Override Plan to ${pendingAction.newPlan}`
            : pendingAction?.type === "status"
            ? `${
                pendingAction.nextStatus === "SUSPENDED"
                  ? "Suspend"
                  : "Reactivate"
              } Candidate Account`
            : pendingAction?.type === "reset_password"
            ? "Dispatch Password Reset"
            : "Delete Candidate Account Permanently"
        }
        description={
          pendingAction?.type === "plan"
            ? `Update subscription tier for ${pendingAction.userName} to ${pendingAction.newPlan}. This override is recorded in the audit log.`
            : pendingAction?.type === "status"
            ? `Set account access state for ${pendingAction.userName} to ${pendingAction.nextStatus}.`
            : pendingAction?.type === "reset_password"
            ? `Send a recovery password reset trigger for ${pendingAction.userName}.`
            : pendingAction
            ? `Permanently delete ${pendingAction.userName} and revoke all sessions. This action cannot be undone.`
            : ""
        }
        confirmLabel={
          pendingAction?.type === "delete"
            ? "Delete Account"
            : "Confirm & Log Action"
        }
        defaultReason={
          pendingAction?.type === "plan"
            ? "Administrative tier adjustment"
            : pendingAction?.type === "status"
            ? "Administrative review"
            : pendingAction?.type === "reset_password"
            ? "User account recovery assistance"
            : ""
        }
      />
    </div>
  );
}
