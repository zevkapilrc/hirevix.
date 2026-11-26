"use client";

import React, { useState, useEffect } from "react";
import {
  Bell,
  Send,
  Activity,
  RefreshCw,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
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
  }, []);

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
    typeof n === "number" ? n.toLocaleString() : "—";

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
            className="inline-flex items-center gap-2 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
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
        <div className="lg:col-span-7 rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-5">
          <div>
            <h2 className="m-0 text-base font-bold text-[#17143F]">
              Create Platform Announcement
            </h2>
            <p className="mt-1 text-xs text-[#51607A] m-0">
              Send product updates, maintenance notices, or cohort announcements.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-semibold text-[#17143F]">
                Announcement Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Scheduled Maintenance Notice or Interview Prep Release"
                className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2.5 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-[#17143F]">
                Message Body
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Clear, concise announcement details for your candidates..."
                className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2.5 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F]">
                  Action URL
                </label>
                <input
                  type="text"
                  value={actionUrl}
                  onChange={(e) => setActionUrl(e.target.value)}
                  placeholder="/dashboard"
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-2 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F]">
                  Target Segment
                </label>
                <select
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-2 text-xs font-medium text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                >
                  <option value="ALL">All Registered Users</option>
                  <option value="FREE">Free Tier Users</option>
                  <option value="PRO">Hyrevix Pro Members</option>
                  <option value="PRO_PLUS">Hyrevix Pro+ Members</option>
                  <option value="INACTIVE_7D">Inactive 7+ Days</option>
                  <option value="INACTIVE_14D">Inactive 14+ Days</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F]">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-2 text-xs font-medium text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                >
                  <option value="NORMAL">Normal</option>
                  <option value="HIGH">High</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <label className="font-semibold text-[#17143F]">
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
                        ? "border-[#6941F5] bg-[#6941F5] text-white"
                        : "border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A] hover:text-[#17143F]"
                    }`}
                  >
                    {channels.includes(ch.id) ? "Selected: " : ""}
                    {ch.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end border-t border-[#E9E2FF] pt-4">
              <button
                type="button"
                onClick={() => setConfirmModalOpen(true)}
                disabled={!title.trim() || !message.trim() || channels.length === 0}
                className="inline-flex items-center gap-2 rounded-xl bg-[#6941F5] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5427D9] disabled:opacity-40 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Preview & Broadcast
              </button>
            </div>
          </div>
        </div>

        {/* Right: Activity & Recent Campaigns */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
            <h3 className="m-0 text-base font-bold text-[#17143F]">
              Inactivity Breakdown
            </h3>
            <div className="space-y-2.5 text-xs">
              {[
                {
                  label: "Active (0–6 Days)",
                  count: analytics?.inactivityBreakdown?.activeUsers,
                  dot: "bg-emerald-500",
                },
                {
                  label: "At Risk (7–13 Days)",
                  count: analytics?.inactivityBreakdown?.atRisk7Days,
                  dot: "bg-amber-500",
                },
                {
                  label: "Inactive (14–29 Days)",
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
                  className="flex items-center justify-between rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3"
                >
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${tier.dot}`} />
                    <span className="font-semibold text-[#17143F]">
                      {tier.label}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-[#17143F]">
                    {fmtStat(tier.count)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
            <h3 className="m-0 text-base font-bold text-[#17143F]">
              Recent Broadcasts
            </h3>
            {loading && campaigns.length === 0 ? (
              <p className="text-xs text-[#51607A]">Loading history...</p>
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
                    className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3.5 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#17143F] truncate">
                        {camp.title}
                      </span>
                      <ConsoleStatusBadge
                        label={camp.status}
                        tone={resolveStatusTone(camp.status)}
                      />
                    </div>
                    <p className="m-0 truncate text-[11px] text-[#51607A]">
                      {camp.message}
                    </p>
                    <div className="flex items-center justify-between border-t border-[#E9E2FF] pt-1.5 font-mono text-[10px] text-[#51607A]">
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

      {confirmModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17143F]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-2xl space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="m-0 text-base font-bold text-[#17143F]">
                Confirm Platform Broadcast
              </h3>
              <p className="mt-1 text-xs text-[#51607A]">
                Segment: <strong className="text-[#17143F]">{targetAudience}</strong> ·
                Channels:{" "}
                <strong className="text-[#5427D9]">{channels.join(", ")}</strong>
              </p>
            </div>
            <div className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3 text-xs space-y-1">
              <div className="font-bold text-[#17143F]">{title}</div>
              <div className="text-[11px] text-[#51607A]">{message}</div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModalOpen(false)}
                className="rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#51607A] hover:bg-[#FAF8FF]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleBroadcast}
                disabled={broadcasting}
                className="rounded-xl bg-[#6941F5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#5427D9] disabled:opacity-50"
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
