"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Users,
  CreditCard,
  FileText,
  Briefcase,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  ShieldAlert,
  Activity,
  Cpu,
  Building2,
  BarChart3,
} from "lucide-react";
import {
  adminService,
  AdminDashboardData,
  AdminPayment,
} from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  ConsoleConfirmDialog,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [pendingPaymentToApprove, setPendingPaymentToApprove] =
    useState<AdminPayment | null>(null);

  const fetchDashboard = async () => {
    try {
      setRefreshing(true);
      setError(null);
      const res = await adminService.getDashboard();
      setData(res);
    } catch (err: any) {
      const msg = err?.message || "Failed to load dashboard metrics";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleConfirmVerify = async (note: string) => {
    if (!pendingPaymentToApprove) return;
    await adminService.verifyPayment(
      pendingPaymentToApprove.id,
      note || "Approved via Console Overview"
    );
    toast.success("Payment verified and subscription activated.");
    await fetchDashboard();
  };

  const handleToggleJobProvider = async (
    providerId: string,
    currentEnabled: boolean
  ) => {
    try {
      await adminService.toggleJobProvider(providerId, !currentEnabled);
      toast.success(`Job provider '${providerId}' updated.`);
      await fetchDashboard();
    } catch (err: any) {
      toast.error(err?.message || "Failed to toggle job provider");
    }
  };

  if (loading && !data) {
    return (
      <ConsoleLoadingState label="Aggregating platform telemetry & metrics..." />
    );
  }

  if (error && !data) {
    return (
      <ConsoleErrorState
        title="Unable to load platform overview"
        message={error}
        onRetry={fetchDashboard}
      />
    );
  }

  const metrics = data?.metrics || {
    total_users: 0,
    active_users: 0,
    pro_users: 0,
    pro_plus_users: 0,
    resumes_analyzed: 0,
    pending_payments: 0,
    verified_payments_count: 0,
    total_revenue_inr: 0,
    today_revenue_inr: 0,
    jobs_indexed: 0,
    open_support_tickets: 0,
  };

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Platform Operations"
        title="Operations & Health Overview"
        description="Live platform telemetry, candidate traffic, manual payment verification queue, and infrastructure feeds."
        badge={
          data?.maintenance_mode ? (
            <ConsoleStatusBadge
              label="Maintenance Mode Active"
              tone="rose"
              dot
            />
          ) : (
            <ConsoleStatusBadge label="Systems Operational" tone="emerald" dot />
          )
        }
        actions={
          <button
            type="button"
            onClick={fetchDashboard}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] shadow-xs transition-colors hover:border-[#6941F5]/40 hover:bg-[#FAF8FF] disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
                refreshing ? "animate-spin" : ""
              }`}
            />
            <span>Refresh Telemetry</span>
          </button>
        }
      />

      {data?.maintenance_mode && (
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3.5 text-xs text-rose-800">
          <div className="flex items-center gap-2.5 font-medium">
            <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0" />
            <span>
              Maintenance mode is currently enabled across candidate-facing routes.
            </span>
          </div>
          <Link
            href="/admin/settings"
            className="font-semibold text-rose-700 hover:underline shrink-0"
          >
            Manage Settings →
          </Link>
        </div>
      )}

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Total Candidates"
          value={metrics.total_users.toLocaleString()}
          icon={Users}
          tone="purple"
          badgeText={`${metrics.pro_users + metrics.pro_plus_users} Paid`}
          subtext={`${metrics.active_users.toLocaleString()} active within the last 7 days`}
        />
        <ConsoleStatCard
          label="Verified Revenue"
          value={`₹${metrics.total_revenue_inr.toLocaleString()}`}
          icon={CreditCard}
          tone="emerald"
          badgeText={`+₹${metrics.today_revenue_inr.toLocaleString()} today`}
          subtext={`${metrics.verified_payments_count.toLocaleString()} verified payment transactions`}
        />
        <ConsoleStatCard
          label="Resume Audits"
          value={metrics.resumes_analyzed.toLocaleString()}
          icon={FileText}
          tone="purple"
          subtext="Structured deterministic evaluations completed"
        />
        <ConsoleStatCard
          label="Pending Payment Reviews"
          value={metrics.pending_payments.toLocaleString()}
          icon={Clock}
          tone={metrics.pending_payments > 0 ? "amber" : "neutral"}
          badgeText={metrics.pending_payments > 0 ? "Action Required" : "Clear"}
          subtext="Manual UPI proof approvals awaiting review"
        />
      </div>

      {/* Secondary Telemetry Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          href="/admin/jobs"
          className="flex items-center justify-between rounded-2xl border border-[#E9E2FF] bg-white p-4 no-underline shadow-xs transition-all hover:border-[#6941F5]/40 hover:shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-[#6941F5]">
              <Briefcase className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[#51607A]">
                Live Jobs Indexed
              </div>
              <div className="text-base font-bold text-[#17143F]">
                {metrics.jobs_indexed.toLocaleString()}
              </div>
            </div>
          </div>
          <ConsoleStatusBadge label="Providers" tone="emerald" />
        </Link>

        <Link
          href="/admin/ai"
          className="flex items-center justify-between rounded-2xl border border-[#E9E2FF] bg-white p-4 no-underline shadow-xs transition-all hover:border-[#6941F5]/40 hover:shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-[#6941F5]">
              <Cpu className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[#51607A]">
                Engine Telemetry
              </div>
              <div className="text-base font-bold text-[#17143F]">Healthy</div>
            </div>
          </div>
          <ConsoleStatusBadge label="Inspect Logs" tone="purple" />
        </Link>

        <Link
          href="/admin/support"
          className="flex items-center justify-between rounded-2xl border border-[#E9E2FF] bg-white p-4 no-underline shadow-xs transition-all hover:border-[#6941F5]/40 hover:shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-[#6941F5]">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[#51607A]">
                Support Tickets
              </div>
              <div className="text-base font-bold text-[#17143F]">
                {metrics.open_support_tickets} Open
              </div>
            </div>
          </div>
          <span className="text-xs font-semibold text-[#6941F5]">
            Manage Desk →
          </span>
        </Link>
      </div>

      {/* Quick Operations Shortcuts */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Link
          href="/admin/users"
          className="flex items-center justify-between rounded-xl border border-[#E9E2FF] bg-white px-4 py-3 text-xs font-semibold text-[#17143F] no-underline transition-colors hover:border-[#6941F5]/40 hover:bg-[#FAF8FF]"
        >
          <span className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-[#6941F5]" />
            Manage Users
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-[#51607A]" />
        </Link>
        <Link
          href="/admin/payments"
          className="flex items-center justify-between rounded-xl border border-[#E9E2FF] bg-white px-4 py-3 text-xs font-semibold text-[#17143F] no-underline transition-colors hover:border-[#6941F5]/40 hover:bg-[#FAF8FF]"
        >
          <span className="flex items-center gap-2">
            <CreditCard className="h-3.5 w-3.5 text-[#6941F5]" />
            UPI Verification
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-[#51607A]" />
        </Link>
        <Link
          href="/admin/organizations"
          className="flex items-center justify-between rounded-xl border border-[#E9E2FF] bg-white px-4 py-3 text-xs font-semibold text-[#17143F] no-underline transition-colors hover:border-[#6941F5]/40 hover:bg-[#FAF8FF]"
        >
          <span className="flex items-center gap-2">
            <Building2 className="h-3.5 w-3.5 text-[#6941F5]" />
            Organizations
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-[#51607A]" />
        </Link>
        <Link
          href="/admin/analytics"
          className="flex items-center justify-between rounded-xl border border-[#E9E2FF] bg-white px-4 py-3 text-xs font-semibold text-[#17143F] no-underline transition-colors hover:border-[#6941F5]/40 hover:bg-[#FAF8FF]"
        >
          <span className="flex items-center gap-2">
            <BarChart3 className="h-3.5 w-3.5 text-[#6941F5]" />
            Reports & Metrics
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-[#51607A]" />
        </Link>
      </div>

      {/* Operational Queues & Job Providers */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#6941F5]">
                <CreditCard className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#17143F] m-0">
                  Pending UPI Verification Queue
                </h2>
                <p className="text-xs text-[#51607A] m-0">
                  Inspect UTR details before confirming subscription activation.
                </p>
              </div>
            </div>
            <Link
              href="/admin/payments"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#6941F5] hover:underline no-underline"
            >
              Open Full Queue
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {!data?.recent_payments || data.recent_payments.length === 0 ? (
            <ConsoleEmptyState
              icon={CheckCircle2}
              title="Verification Queue Clear"
              description="No pending candidate payments currently require operator approval."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E9E2FF] text-[#51607A] font-semibold">
                    <th className="py-2.5 px-3">Candidate</th>
                    <th className="py-2.5 px-3">Plan</th>
                    <th className="py-2.5 px-3">UTR / Reference</th>
                    <th className="py-2.5 px-3">Amount</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FAF8FF]">
                  {data.recent_payments.slice(0, 5).map((payment: AdminPayment) => (
                    <tr
                      key={payment.id}
                      className="transition-colors hover:bg-[#FAF8FF]"
                    >
                      <td className="py-3 px-3">
                        <div className="font-semibold text-[#17143F]">
                          {payment.user_name || "Candidate"}
                        </div>
                        <div className="font-mono text-[11px] text-[#51607A]">
                          {payment.user_email}
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <ConsoleStatusBadge
                          label={payment.plan || payment.selected_plan || "PRO"}
                          tone="purple"
                        />
                      </td>
                      <td className="py-3 px-3 font-mono text-[11px] text-[#17143F]">
                        {payment.transaction_reference || payment.utr || "N/A"}
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-[#17143F]">
                        ₹{payment.amount}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href="/admin/payments"
                            className="rounded-lg border border-[#E9E2FF] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#51607A] no-underline hover:bg-[#FAF8FF] hover:text-[#17143F]"
                          >
                            Proof
                          </Link>
                          <button
                            type="button"
                            onClick={() => setPendingPaymentToApprove(payment)}
                            className="rounded-lg bg-[#6941F5] px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-[#5427D9] cursor-pointer"
                          >
                            Verify
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Real-time Job Providers */}
        <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#6941F5]">
                <Briefcase className="h-4 w-4" />
              </div>
              <h2 className="text-base font-bold text-[#17143F] m-0">
                Job Market Feeds
              </h2>
            </div>
            <Link
              href="/admin/jobs"
              className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
            >
              Configure →
            </Link>
          </div>

          <p className="text-xs text-[#51607A] m-0">
            Enable or pause upstream job search aggregators feeding the candidate index.
          </p>

          <div className="space-y-3 pt-1">
            {data?.job_providers &&
              Object.entries(data.job_providers).map(([key, provider]) => (
                <div
                  key={key}
                  className="flex items-center justify-between rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3.5"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#17143F]">
                      {provider.name}
                    </div>
                    <div className="text-[11px] text-[#51607A]">
                      {provider.jobs_count.toLocaleString()} indexed jobs
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleToggleJobProvider(key, provider.enabled)
                    }
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      provider.enabled
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        : "border-[#E9E2FF] bg-white text-[#51607A] hover:bg-[#F0ECFF]"
                    }`}
                  >
                    {provider.enabled ? "Active" : "Paused"}
                  </button>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Recent Audit Trail */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#6941F5]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h2 className="text-base font-bold text-[#17143F] m-0">
              Recent Administrative Audit Trail
            </h2>
          </div>
          <Link
            href="/admin/security"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#6941F5] hover:underline no-underline"
          >
            Audit Log Console
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {!data?.recent_audit_logs || data.recent_audit_logs.length === 0 ? (
          <ConsoleEmptyState
            icon={ShieldCheck}
            title="No Recent Audit Events"
            description="Administrative operations will appear here as actions are recorded."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E9E2FF] text-[#51607A] font-semibold">
                  <th className="py-2.5 px-3">Timestamp</th>
                  <th className="py-2.5 px-3">Operator</th>
                  <th className="py-2.5 px-3">Action</th>
                  <th className="py-2.5 px-3">Target</th>
                  <th className="py-2.5 px-3">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF8FF]">
                {data.recent_audit_logs.slice(0, 6).map((log) => (
                  <tr
                    key={log.id}
                    className="transition-colors hover:bg-[#FAF8FF]"
                  >
                    <td className="py-2.5 px-3 whitespace-nowrap font-mono text-[11px] text-[#51607A]">
                      {log.timestamp
                        ? new Date(log.timestamp).toLocaleTimeString()
                        : "Recent"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-[#17143F]">
                      {log.admin}
                    </td>
                    <td className="py-2.5 px-3">
                      <ConsoleStatusBadge
                        label={log.action}
                        tone={resolveStatusTone(log.action)}
                      />
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px] text-[#51607A]">
                      {log.target_type} {log.target_id ? `(${log.target_id})` : ""}
                    </td>
                    <td className="py-2.5 px-3 max-w-xs truncate text-[#51607A]">
                      {log.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConsoleConfirmDialog
        open={Boolean(pendingPaymentToApprove)}
        onClose={() => setPendingPaymentToApprove(null)}
        onConfirm={handleConfirmVerify}
        title="Confirm Manual Payment Verification"
        description={
          pendingPaymentToApprove
            ? `Approve ₹${pendingPaymentToApprove.amount} (${pendingPaymentToApprove.plan || pendingPaymentToApprove.selected_plan || "PRO"}) for ${pendingPaymentToApprove.user_email} (UTR: ${pendingPaymentToApprove.transaction_reference || pendingPaymentToApprove.utr || "N/A"})?`
            : ""
        }
        confirmLabel="Approve & Activate Plan"
        reasonLabel="Verification Note"
        reasonPlaceholder="Confirm UTR match or reference verification note..."
        defaultReason="Verified via Operations Overview"
      />
    </div>
  );
}
