"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  UserPlus,
  Clock,
  RefreshCw,
  X,
  Eye,
  Terminal,
  UserCheck,
  UserX,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleSearchBar,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleConfirmDialog,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function AdminSecurityPage() {
  const [admins, setAdmins] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionFilter, setActionFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteForm, setInviteForm] = useState({
    email: "",
    name: "",
    role: "ADMIN",
  });
  const [inviting, setInviting] = useState(false);
  const [selectedLog, setSelectedLog] = useState<any | null>(null);
  const [statusTarget, setStatusTarget] = useState<any | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [adminList, logs] = await Promise.all([
        adminService.getAdmins().catch(() => []),
        adminService
          .getAuditLogs(100, actionFilter || undefined)
          .catch(() => []),
      ]);
      setAdmins(adminList);
      setAuditLogs(logs);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load security data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [actionFilter]);

  const handleInviteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteForm.email || !inviteForm.name) {
      toast.error("Please enter email and name");
      return;
    }
    try {
      setInviting(true);
      const res = await adminService.inviteAdmin(
        inviteForm.email,
        inviteForm.name,
        inviteForm.role
      );
      toast.success(`Admin privileges granted to ${inviteForm.email}.`);
      if (res.temporary_password) {
        toast(
          () => (
            <div className="text-xs">
              <span className="font-bold block">Temporary Password:</span>
              <code className="mt-1 block rounded bg-slate-100 p-1 font-mono text-[11px]">
                {res.temporary_password}
              </code>
            </div>
          ),
          { duration: 10000 }
        );
      }
      setShowInviteModal(false);
      setInviteForm({ email: "", name: "", role: "ADMIN" });
      fetchData();
    } catch (err: any) {
      toast.error(err?.message || "Failed to invite admin");
    } finally {
      setInviting(false);
    }
  };

  const handleConfirmToggleStatus = async (reason: string) => {
    if (!statusTarget) return;
    const newStatus = statusTarget.is_active ? "SUSPENDED" : "ACTIVE";
    await adminService.toggleAdminStatus(statusTarget.id, newStatus, reason);
    toast.success(`Operator ${statusTarget.email} marked as ${newStatus}.`);
    fetchData();
  };

  const filteredLogs = auditLogs.filter((log) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      log.admin?.toLowerCase().includes(q) ||
      log.action?.toLowerCase().includes(q) ||
      log.target_type?.toLowerCase().includes(q) ||
      log.target_id?.toLowerCase().includes(q) ||
      log.details?.toLowerCase().includes(q)
    );
  });

  if (loading && admins.length === 0 && auditLogs.length === 0) {
    return (
      <ConsoleLoadingState label="Loading security operators and audit log..." />
    );
  }

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="System & Governance"
        title="Security Operations & Audit Log"
        description="Manage authorized operator RBAC accounts and inspect immutable before/after mutation records."
        actions={
          <>
            <button
              type="button"
              onClick={fetchData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#6941F5] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => setShowInviteModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#6941F5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5427D9] cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Provision Administrator
            </button>
          </>
        }
      />

      {/* Authorized Operators */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E2FF] pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#6941F5]" />
            <h2 className="m-0 text-base font-bold text-[#17143F]">
              Authorized Platform Operators
            </h2>
          </div>
          <ConsoleStatusBadge label="Strict RBAC Enforced" tone="emerald" />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {admins.map((adm) => (
            <div
              key={adm.id}
              className="flex flex-col justify-between space-y-3 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] p-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <ConsoleStatusBadge label={adm.role} tone="purple" />
                  <ConsoleStatusBadge
                    label={adm.is_active ? "Active" : "Suspended"}
                    tone={adm.is_active ? "emerald" : "rose"}
                    dot
                  />
                </div>
                <div>
                  <h4 className="m-0 text-xs font-bold text-[#17143F]">
                    {adm.name}
                  </h4>
                  <p className="m-0 mt-0.5 font-mono text-[11px] text-[#51607A]">
                    {adm.email}
                  </p>
                </div>
                <div className="text-[11px] text-[#51607A]">
                  Last login:{" "}
                  {adm.last_login_at
                    ? new Date(adm.last_login_at).toLocaleString()
                    : "Never"}
                </div>
              </div>

              <div className="flex justify-end border-t border-[#E9E2FF] pt-2.5">
                <button
                  type="button"
                  onClick={() => setStatusTarget(adm)}
                  className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                    adm.is_active
                      ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  }`}
                >
                  {adm.is_active ? (
                    <UserX className="h-3 w-3" />
                  ) : (
                    <UserCheck className="h-3 w-3" />
                  )}
                  {adm.is_active ? "Deactivate" : "Reactivate"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Audit Log Stream */}
      <ConsoleSearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search audit logs by operator, action, target, or note..."
      >
        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          aria-label="Filter action type"
          className="h-10 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 text-xs font-semibold text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
        >
          <option value="">All Action Types</option>
          <option value="ADMIN_LOGIN_SUCCESS">Admin Login Success</option>
          <option value="ADMIN_LOGIN_FAILED">Admin Login Failed</option>
          <option value="VERIFY_PAYMENT">Verify Payment</option>
          <option value="REJECT_PAYMENT">Reject Payment</option>
          <option value="EXTEND_SUBSCRIPTION">Extend Subscription</option>
          <option value="CANCEL_SUBSCRIPTION">Cancel Subscription</option>
          <option value="RESET_USER_PASSWORD">Reset User Password</option>
          <option value="VIEW_RESUME_CONTENT">View Resume Content</option>
          <option value="TOGGLE_JOB_PROVIDER">Toggle Job Provider</option>
          <option value="DISABLE_JOB_LISTING">Disable Job Listing</option>
          <option value="UPDATE_SYSTEM_SETTINGS">Update Settings</option>
          <option value="CREATE_ADMIN_ACCOUNT">Create Admin Account</option>
          <option value="TOGGLE_ADMIN_STATUS">Toggle Admin Status</option>
        </select>
      </ConsoleSearchBar>

      <div className="overflow-hidden rounded-2xl border border-[#E9E2FF] bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-[#E9E2FF] px-5 py-3.5">
          <Clock className="h-4 w-4 text-[#6941F5]" />
          <h3 className="m-0 text-sm font-bold text-[#17143F]">
            Immutable Administrative Audit Trail
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A]">
                <th className="py-3 px-4 font-semibold">Timestamp</th>
                <th className="py-3 px-4 font-semibold">Operator</th>
                <th className="py-3 px-4 font-semibold">Event</th>
                <th className="py-3 px-4 font-semibold">Target</th>
                <th className="py-3 px-4 font-semibold">Outcome</th>
                <th className="py-3 px-4 font-semibold">Details</th>
                <th className="py-3 px-4 font-semibold text-right">State Diff</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF8FF]">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8">
                    <ConsoleEmptyState
                      icon={ShieldCheck}
                      title="No audit events match your search"
                      description="Clear your search filter or select All Action Types."
                    />
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr
                    key={log.id}
                    className="transition-colors hover:bg-[#FAF8FF]"
                  >
                    <td className="py-3 px-4 whitespace-nowrap font-mono text-[11px] text-[#51607A]">
                      {log.timestamp
                        ? new Date(log.timestamp).toLocaleString()
                        : "—"}
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] font-semibold text-[#17143F]">
                      {log.admin}
                    </td>
                    <td className="py-3 px-4">
                      <ConsoleStatusBadge
                        label={log.action}
                        tone="purple"
                      />
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap font-semibold text-[#17143F]">
                      {log.target_type}{" "}
                      {log.target_id ? `(${log.target_id})` : ""}
                    </td>
                    <td className="py-3 px-4">
                      <ConsoleStatusBadge
                        label={log.status || "SUCCESS"}
                        tone={resolveStatusTone(log.status || "ACTIVE")}
                      />
                    </td>
                    <td
                      className="py-3 px-4 max-w-xs truncate text-[#51607A]"
                      title={log.details}
                    >
                      {log.details || "—"}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {log.before_state || log.after_state ? (
                        <button
                          type="button"
                          onClick={() => setSelectedLog(log)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E9E2FF] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#6941F5] hover:bg-[#F0ECFF] cursor-pointer"
                        >
                          <Eye className="h-3 w-3" />
                          Diff
                        </button>
                      ) : (
                        <span className="font-mono text-[10px] text-[#51607A]/60">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* State Diff Inspector */}
      {selectedLog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17143F]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 text-[#6941F5]" />
                <div>
                  <h3 className="m-0 text-base font-bold text-[#17143F]">
                    Audit Payload & State Delta
                  </h3>
                  <p className="m-0 font-mono text-xs text-[#51607A]">
                    Event ID: {selectedLog.id} · {selectedLog.action}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="rounded-lg p-1.5 text-[#51607A] hover:bg-[#FAF8FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3.5 text-xs">
              <div>
                <span className="text-[#51607A]">Operator:</span>{" "}
                <strong className="font-mono text-[#17143F]">
                  {selectedLog.admin}
                </strong>
              </div>
              <div>
                <span className="text-[#51607A]">Client IP:</span>{" "}
                <strong className="font-mono text-[#17143F]">
                  {selectedLog.ip_address || "unknown"}
                </strong>
              </div>
              <div>
                <span className="text-[#51607A]">Target:</span>{" "}
                <strong className="text-[#17143F]">
                  {selectedLog.target_type} ({selectedLog.target_id || "GLOBAL"})
                </strong>
              </div>
              <div>
                <span className="text-[#51607A]">Timestamp:</span>{" "}
                <strong className="text-[#17143F]">
                  {selectedLog.timestamp
                    ? new Date(selectedLog.timestamp).toLocaleString()
                    : "—"}
                </strong>
              </div>
              <div className="col-span-2">
                <span className="text-[#51607A]">Audit Note:</span>{" "}
                <strong className="text-[#17143F]">
                  {selectedLog.details || "—"}
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-rose-700">
                  State Before Mutation
                </span>
                <pre className="max-h-60 overflow-x-auto rounded-xl border border-[#E9E2FF] bg-[#17143F] p-3 font-mono text-[11px] text-rose-200">
                  {selectedLog.before_state
                    ? JSON.stringify(selectedLog.before_state, null, 2)
                    : "None (New Resource)"}
                </pre>
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-emerald-700">
                  State After Mutation
                </span>
                <pre className="max-h-60 overflow-x-auto rounded-xl border border-[#E9E2FF] bg-[#17143F] p-3 font-mono text-[11px] text-emerald-200">
                  {selectedLog.after_state
                    ? JSON.stringify(selectedLog.after_state, null, 2)
                    : "None (Removed)"}
                </pre>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="rounded-xl bg-[#6941F5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#5427D9]"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}

      <ConsoleConfirmDialog
        open={Boolean(statusTarget)}
        onClose={() => setStatusTarget(null)}
        onConfirm={handleConfirmToggleStatus}
        variant={statusTarget?.is_active ? "danger" : "primary"}
        requireReason
        title={
          statusTarget?.is_active
            ? "Deactivate Operator Account"
            : "Reactivate Operator Account"
        }
        description={
          statusTarget
            ? `Change operational console access for ${statusTarget.email} (${statusTarget.role}).`
            : ""
        }
        confirmLabel="Confirm Status Change"
        reasonLabel="Documented Audit Reason"
        reasonPlaceholder="e.g. Role rotation or offboarding..."
      />

      {showInviteModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17143F]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleInviteSubmit}
            className="w-full max-w-md rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
              <div className="flex items-center gap-2">
                <UserPlus className="h-4 w-4 text-[#6941F5]" />
                <h3 className="m-0 text-base font-bold text-[#17143F]">
                  Provision Platform Administrator
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="rounded-lg p-1.5 text-[#51607A] hover:bg-[#FAF8FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-[#17143F]">
                  Operator Full Name
                </label>
                <input
                  type="text"
                  required
                  value={inviteForm.name}
                  onChange={(e) =>
                    setInviteForm({ ...inviteForm, name: e.target.value })
                  }
                  placeholder="e.g. Finance Operations Officer"
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-2 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#17143F]">
                  Official Email
                </label>
                <input
                  type="email"
                  required
                  value={inviteForm.email}
                  onChange={(e) =>
                    setInviteForm({ ...inviteForm, email: e.target.value })
                  }
                  placeholder="ops@hirevix.com"
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-2 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#17143F]">
                  RBAC Access Tier
                </label>
                <select
                  value={inviteForm.role}
                  onChange={(e) =>
                    setInviteForm({ ...inviteForm, role: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-2 text-xs font-semibold text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                >
                  <option value="ADMIN">ADMIN - Full Platform Operations</option>
                  <option value="SUPER_ADMIN">
                    SUPER_ADMIN - Root Access & Admin Lifecycle
                  </option>
                  <option value="INSTITUTION_ADMIN">
                    INSTITUTION_ADMIN - University Cohort View
                  </option>
                  <option value="FINANCE_ADMIN">
                    FINANCE_ADMIN - Payment Verification & Ledger
                  </option>
                  <option value="SUPPORT_ADMIN">
                    SUPPORT_ADMIN - Candidate Support Desk
                  </option>
                  <option value="CONTENT_ADMIN">
                    CONTENT_ADMIN - Career Pathways & Taxonomy
                  </option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#51607A] hover:bg-[#FAF8FF]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={inviting}
                className="rounded-xl bg-[#6941F5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#5427D9] disabled:opacity-50"
              >
                {inviting ? "Provisioning..." : "Provision Account"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
