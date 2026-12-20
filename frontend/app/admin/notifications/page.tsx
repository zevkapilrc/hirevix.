"use client";

import React, { useState, useEffect } from "react";
import {
  Bell,
  Send,
  Activity,
  RefreshCw,
  AlertCircle,
  TrendingUp,
  Mail,
  Search,
} from "lucide-react";
import adminService from "@/src/lib/services/adminService";
import {
  NotificationAnalyticsSummary,
  NotificationCampaign,
} from "@/src/types/notifications";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleEmptyState,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function AdminNotificationsPage() {
  const [analytics, setAnalytics] =
    useState<NotificationAnalyticsSummary | null>(null);
  const [campaigns, setCampaigns] = useState<NotificationCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [runningBatch, setRunningBatch] = useState(false);

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [actionUrl, setActionUrl] = useState("/dashboard");
  const [targetAudience, setTargetAudience] = useState<string>("ALL");
  const [channels, setChannels] = useState<string[]>(["IN_APP", "PUSH"]);
  const [priority, setPriority] = useState<string>("NORMAL");
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [broadcasting, setBroadcasting] = useState(false);
  const [emailLogs, setEmailLogs] = useState<any[]>([]);
  const [emailSummary, setEmailSummary] = useState<Record<string, number>>({});
  const [emailConfigStatus, setEmailConfigStatus] = useState<{
    resend_configured: boolean;
    webhook_configured: boolean;
    email_from: string;
  } | null>(null);
  const [emailSearch, setEmailSearch] = useState("");
  const [emailStatusFilter, setEmailStatusFilter] = useState("ALL");
  const [emailTypeFilter, setEmailTypeFilter] = useState("ALL");
  const [loadingEmailLogs, setLoadingEmailLogs] = useState(false);

  const fetchEmailLogs = async () => {
    try {
      setLoadingEmailLogs(true);
      const res = await adminService.getEmailLogs({
        statusFilter: emailStatusFilter,
        emailType: emailTypeFilter,
        search: emailSearch,
        limit: 20,
      });
      setEmailLogs(res.logs || []);
      setEmailSummary(res.summary || {});
      setEmailConfigStatus(res.config_status || null);
    } catch {
      // Finance Admin or unauthenticated session cleanly skips Super Admin email log table
    } finally {
      setLoadingEmailLogs(false);
    }
  };

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/notifications");
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data.analytics || null);
        setCampaigns(data.campaigns || []);
      }
    } catch (err) {
      console.error("Failed to load admin notification data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
    void fetchEmailLogs();
  }, []);

  useEffect(() => {
    void fetchEmailLogs();
  }, [emailStatusFilter, emailTypeFilter]);

  const handleChannelToggle = (ch: string) => {
    setChannels((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch]
    );
  };

  const handleBroadcast = async () => {
    if (!title.trim() || !message.trim()) {
      toast.error("Please provide both title and message.");
      return;
    }

    setBroadcasting(true);
    try {
      const res = await fetch("/api/admin/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          message: message.trim(),
          actionUrl,
          targetAudience,
          channels,
          priority,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        toast.success(data.message || "Announcement broadcast dispatched.");
        setTitle("");
        setMessage("");
        setConfirmModalOpen(false);
        fetchAdminData();
      } else {
        toast.error("Failed to send broadcast announcement.");
      }
    } catch {
      toast.error("Network error during broadcast dispatch.");
    } finally {
      setBroadcasting(false);
    }
  };

  const handleRunReEngagementBatch = async () => {
    setRunningBatch(true);
    try {
      const res = await fetch("/api/notifications/cron/re-engagement", {
        method: "POST",
      });
      if (res.ok) {
        const data = await res.json();
        toast.success(
          `Evaluated ${data.evaluatedCount} users and dispatched ${data.dispatchedCount} re-engagement notices.`
        );
        fetchAdminData();
      } else {
        toast.error("Re-engagement batch returned an error.");
      }
    } catch {
      toast.error("Failed to execute re-engagement batch.");
    } finally {
      setRunningBatch(false);
    }
  };

  const fmtStat = (n?: number) =>
    typeof n === "number" ? n.toLocaleString() : "-";

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Operations & Finance"
        title="Broadcast Notices & Re-engagement"
        description="Dispatch platform announcements, monitor delivery telemetry, and schedule inactivity outreach."
        actions={
          <button
            type="button"
            onClick={handleRunReEngagementBatch}
            disabled={runningBatch}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#5F4A8B] ${
                runningBatch ? "animate-spin" : ""
              }`}
            />
            {runningBatch ? "Evaluating Batch..." : "Run Re-engagement Batch"}
          </button>
        }
      />

      {/* Delivery Metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        <ConsoleStatCard
          label="Total Sent"
          value={fmtStat(analytics?.totalSent)}
          icon={Send}
          tone="purple"
          subtext="Multi-channel"
        />
        <ConsoleStatCard
          label="Delivered"
          value={fmtStat(analytics?.delivered)}
          icon={Bell}
          tone="emerald"
          subtext={
            analytics?.deliveryRate != null
              ? `${analytics.deliveryRate}% delivery`
              : "Awaiting data"
          }
        />
        <ConsoleStatCard
          label="Opened"
          value={fmtStat(analytics?.opened)}
          icon={TrendingUp}
          tone="purple"
          subtext={
            analytics?.openRate != null
              ? `${analytics.openRate}% open rate`
              : "Awaiting data"
          }
        />
        <ConsoleStatCard
          label="Clicked"
          value={fmtStat(analytics?.clicked)}
          icon={Activity}
          tone="purple"
          subtext={
            analytics?.clickRate != null
              ? `${analytics.clickRate}% click rate`
              : "Awaiting data"
          }
        />
        <ConsoleStatCard
          label="Push Subscribers"
          value={fmtStat(analytics?.activePushSubscribers)}
          tone="purple"
          subtext={`${fmtStat(analytics?.activeDevicesCount)} endpoints`}
        />
        <ConsoleStatCard
          label="Re-Engaged"
          value={fmtStat(analytics?.inactivityBreakdown?.reEngagedThisMonth)}
          tone="emerald"
          subtext="Returned this month"
        />
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Broadcast Composer */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-5">
          <div>
            <h2 className="m-0 text-base font-bold text-[#28252D]">
              Create Platform Announcement
            </h2>
            <p className="mt-1 text-xs text-[#575163] m-0">
              Send product updates, maintenance notices, or cohort announcements.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-semibold text-[#28252D]">
                Announcement Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Scheduled Maintenance Notice or Interview Prep Release"
                className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2.5 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-[#28252D]">
                Message Body
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Clear, concise announcement details for your candidates..."
                className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2.5 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label className="font-semibold text-[#28252D]">
                  Action URL
                </label>
                <input
                  type="text"
                  value={actionUrl}
                  onChange={(e) => setActionUrl(e.target.value)}
                  placeholder="/dashboard"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#28252D]">
                  Target Segment
                </label>
                <select
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                >
                  <option value="ALL">All Registered Users</option>
                  <option value="FREE">Free Tier Users</option>
                  <option value="PRO">Hirevix Pro Members</option>
                  <option value="PRO_PLUS">Hirevix Pro+ Members</option>
                  <option value="INACTIVE_7D">Inactive 7+ Days</option>
                  <option value="INACTIVE_14D">Inactive 14+ Days</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#28252D]">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                >
                  <option value="NORMAL">Normal</option>
                  <option value="HIGH">High</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <label className="font-semibold text-[#28252D]">
                Delivery Channels
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "IN_APP", label: "In-App Center" },
                  { id: "PUSH", label: "Web Push" },
                  { id: "EMAIL", label: "Email Dispatch" },
                ].map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleChannelToggle(ch.id)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      channels.includes(ch.id)
                        ? "border-[#5F4A8B] bg-[#5F4A8B] text-white"
                        : "border-[#E6E1EC] bg-[#FFFFFF] text-[#575163] hover:text-[#28252D]"
                    }`}
                  >
                    {channels.includes(ch.id) ? "Selected: " : ""}
                    {ch.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end border-t border-[#E6E1EC] pt-4">
              <button
                type="button"
                onClick={() => setConfirmModalOpen(true)}
                disabled={!title.trim() || !message.trim() || channels.length === 0}
                className="inline-flex items-center gap-2 rounded-xl bg-[#5F4A8B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#49376F] disabled:opacity-40 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Preview & Broadcast
              </button>
            </div>
          </div>
        </div>

        {/* Right: Activity & Recent Campaigns */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
            <h3 className="m-0 text-base font-bold text-[#28252D]">
              Inactivity Breakdown
            </h3>
            <div className="space-y-2.5 text-xs">
              {[
                {
                  label: "Active (0-6 Days)",
                  count: analytics?.inactivityBreakdown?.activeUsers,
                  dot: "bg-emerald-500",
                },
                {
                  label: "At Risk (7-13 Days)",
                  count: analytics?.inactivityBreakdown?.atRisk7Days,
                  dot: "bg-amber-500",
                },
                {
                  label: "Inactive (14-29 Days)",
                  count: analytics?.inactivityBreakdown?.inactive14Days,
                  dot: "bg-orange-500",
                },
                {
                  label: "Dormant (30+ Days)",
                  count: analytics?.inactivityBreakdown?.dormant30Days,
                  dot: "bg-rose-500",
                },
              ].map((tier) => (
                <div
                  key={tier.label}
                  className="flex items-center justify-between rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3"
                >
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${tier.dot}`} />
                    <span className="font-semibold text-[#28252D]">
                      {tier.label}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-[#28252D]">
                    {fmtStat(tier.count)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
            <h3 className="m-0 text-base font-bold text-[#28252D]">
              Recent Broadcasts
            </h3>
            {loading && campaigns.length === 0 ? (
              <p className="text-xs text-[#575163]">Loading history...</p>
            ) : campaigns.length === 0 ? (
              <ConsoleEmptyState
                icon={Bell}
                title="No Recent Campaigns"
                description="Completed broadcast campaigns will appear here."
              />
            ) : (
              <div className="space-y-3">
                {campaigns.slice(0, 4).map((camp) => (
                  <div
                    key={camp.id}
                    className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3.5 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#28252D] truncate">
                        {camp.title}
                      </span>
                      <ConsoleStatusBadge
                        label={camp.status}
                        tone={resolveStatusTone(camp.status)}
                      />
                    </div>
                    <p className="m-0 truncate text-[11px] text-[#575163]">
                      {camp.message}
                    </p>
                    <div className="flex items-center justify-between border-t border-[#E6E1EC] pt-1.5 font-mono text-[10px] text-[#575163]">
                      <span>Recipients: {camp.recipientCount}</span>
                      <span>Opens: {camp.openedCount}</span>
                      <span>Clicks: {camp.clickedCount}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Resend Email Delivery Telemetry & Audit Logs */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E1EC] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#EAF2EF] text-[#174C3C] flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <h2 className="m-0 text-base font-bold text-[#28252D]">
                Resend Transactional Email Activity
              </h2>
              <p className="m-0 text-xs text-[#575163]">
                {emailConfigStatus
                  ? `Sender: ${emailConfigStatus.email_from} · Resend ${
                      emailConfigStatus.resend_configured ? "Configured" : "Not Set"
                    } · Webhook ${emailConfigStatus.webhook_configured ? "Verified" : "Pending Secret"}`
                  : "Centralized email delivery & webhook status monitor"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] font-mono">
              Sent: {emailSummary.SENT ?? 0}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#EAF2EF] text-[#174C3C] border border-[#C6DCD3] font-mono">
              Delivered: {emailSummary.DELIVERED ?? 0}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#FDF2F2] text-[#B74747] border border-[#F5C6CB] font-mono">
              Failed/Bounced: {(emailSummary.FAILED ?? 0) + (emailSummary.BOUNCED ?? 0)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#716A6D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={emailSearch}
              onChange={(e) => setEmailSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && void fetchEmailLogs()}
              placeholder="Search recipient, subject, Resend message ID..."
              className="w-full h-9 pl-8 pr-3 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] text-xs text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
            />
          </div>
          <select
            value={emailStatusFilter}
            onChange={(e) => setEmailStatusFilter(e.target.value)}
            className="h-9 px-2.5 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] text-xs text-[#28252D]"
          >
            <option value="ALL">All Statuses</option>
            <option value="QUEUED">Queued</option>
            <option value="SENT">Sent</option>
            <option value="DELIVERED">Delivered</option>
            <option value="DELAYED">Delayed</option>
            <option value="BOUNCED">Bounced</option>
            <option value="FAILED">Failed</option>
            <option value="COMPLAINED">Complained</option>
            <option value="SUPPRESSED">Suppressed</option>
          </select>
          <select
            value={emailTypeFilter}
            onChange={(e) => setEmailTypeFilter(e.target.value)}
            className="h-9 px-2.5 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] text-xs text-[#28252D]"
          >
            <option value="ALL">All Email Types</option>
            <option value="WELCOME">Welcome</option>
            <option value="OTP_VERIFICATION">OTP / Verification</option>
            <option value="PAYMENT_RECEIVED">Payment Received</option>
            <option value="ADMIN_PENDING_PAYMENT">Admin Payment Alert</option>
            <option value="PAYMENT_APPROVED">Payment Approved</option>
            <option value="PAYMENT_REJECTED">Payment Rejected</option>
            <option value="RESUME_DELIVERY">Resume Delivery</option>
            <option value="SUPPORT_CONFIRMATION">Support Confirmation</option>
          </select>
          <button
            type="button"
            onClick={() => void fetchEmailLogs()}
            disabled={loadingEmailLogs}
            className="h-9 px-3 rounded-xl border border-[#E6E1EC] bg-white hover:border-[#5F4A8B] text-xs font-semibold text-[#28252D] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingEmailLogs ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          {emailLogs.length === 0 ? (
            <p className="text-xs text-[#575163] py-6 text-center m-0">
              {loadingEmailLogs ? "Loading Resend delivery logs..." : "No matching email logs recorded yet."}
            </p>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E6E1EC] text-[10px] font-mono uppercase text-[#716A6D]">
                  <th className="py-2 pr-3">Type</th>
                  <th className="py-2 pr-3">Recipient</th>
                  <th className="py-2 pr-3">Subject</th>
                  <th className="py-2 pr-3">Message ID</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {emailLogs.map((log) => (
                  <tr key={log.id} className="border-b border-[#F1ECEE] last:border-0">
                    <td className="py-2.5 pr-3 font-mono text-[11px] text-[#5F4A8B] whitespace-nowrap">
                      {log.email_type}
                    </td>
                    <td className="py-2.5 pr-3 text-[#28252D]">{log.recipient_email}</td>
                    <td className="py-2.5 pr-3 text-[#575163] max-w-[240px] truncate">{log.subject}</td>
                    <td className="py-2.5 pr-3 font-mono text-[10.5px] text-[#716A6D]">
                      {log.provider_message_id || "—"}
                    </td>
                    <td className="py-2.5 pr-3">
                      <ConsoleStatusBadge
                        label={log.status}
                        tone={resolveStatusTone(log.status)}
                      />
                    </td>
                    <td className="py-2.5 text-right whitespace-nowrap">
                      {(log.status === "FAILED" || log.status === "DELAYED") && (
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await adminService.retryEmailLog(log.id);
                              toast.success("Email retry queued.");
                              void fetchEmailLogs();
                            } catch (err: any) {
                              toast.error(err?.message || "Retry failed.");
                            }
                          }}
                          className="text-[11px] font-semibold text-[#5F4A8B] hover:underline cursor-pointer"
                        >
                          Retry
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {confirmModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-2xl space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF8D4] text-amber-600">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="m-0 text-base font-bold text-[#28252D]">
                Confirm Platform Broadcast
              </h3>
              <p className="mt-1 text-xs text-[#575163]">
                Segment: <strong className="text-[#28252D]">{targetAudience}</strong> ·
                Channels:{" "}
                <strong className="text-[#28252D]">{channels.join(", ")}</strong>
              </p>
            </div>
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 text-xs space-y-1">
              <div className="font-bold text-[#28252D]">{title}</div>
              <div className="text-[11px] text-[#575163]">{message}</div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModalOpen(false)}
                className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#575163] hover:bg-[#F7F5F2]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleBroadcast}
                disabled={broadcasting}
                className="rounded-xl bg-[#5F4A8B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#49376F] disabled:opacity-50"
              >
                {broadcasting ? "Broadcasting..." : "Confirm & Send"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
