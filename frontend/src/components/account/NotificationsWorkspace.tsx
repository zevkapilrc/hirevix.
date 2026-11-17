"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Bell,
  Check,
  CheckCircle2,
  Trash2,
  ExternalLink,
  RefreshCw,
  FileText,
  Briefcase,
  Compass,
  Mic,
  CreditCard,
  ShieldCheck,
  Smartphone,
  Laptop,
  Monitor,
  Sliders,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "./AccountHubNav";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { NotificationType } from "@/src/types/notifications";
import toast from "react-hot-toast";

type NotificationCategoryFilter =
  | "ALL"
  | "JOBS"
  | "RESUME"
  | "CAREER"
  | "INTERVIEW"
  | "BILLING";

function getCategoryMeta(type: NotificationType) {
  if (type.startsWith("JOB_") || type === "NEW_JOB_MATCH" || type === "URGENT_JOB_MATCH" || type === "DAILY_JOB_DIGEST") {
    return { label: "Jobs", icon: Briefcase, badgeClass: "bg-[#FAF8FF] text-[#10B981]" };
  }
  if (type.startsWith("RESUME_")) {
    return { label: "Resume", icon: FileText, badgeClass: "bg-[#F0ECFF] text-[#6941F5]" };
  }
  if (type.includes("CAREER") || type.includes("SKILL") || type.includes("GROWTH")) {
    return { label: "Career", icon: Compass, badgeClass: "bg-[#FAF8FF] text-[#6941F5]" };
  }
  if (type.startsWith("INTERVIEW_")) {
    return { label: "Interview", icon: Mic, badgeClass: "bg-[#F0ECFF] text-[#5427D9]" };
  }
  if (type.startsWith("PAYMENT_") || type.startsWith("SUBSCRIPTION_")) {
    return { label: "Billing", icon: CreditCard, badgeClass: "bg-[#FAF8FF] text-[#B45309]" };
  }
  return { label: "System", icon: Bell, badgeClass: "bg-[#FAF8FF] text-[#51607A]" };
}

function formatTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    const diffMins = Math.floor((Date.now() - date.getTime()) / 60000);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  } catch {
    return "Recently";
  }
}

export function NotificationsWorkspace() {
  const { user } = useFirebaseAuth();
  const userId = user?.uid || "default_user";

  const {
    notifications,
    unreadCount,
    preferences,
    registeredDevices,
    permissionState,
    loading,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    fetchPreferences,
    updatePreferences,
    fetchRegisteredDevices,
    enablePushNotifications,
    disablePushNotifications,
    revokeDevice,
  } = useNotificationStore();

  const [readFilter, setReadFilter] = useState<"ALL" | "UNREAD">("ALL");
  const [categoryFilter, setCategoryFilter] =
    useState<NotificationCategoryFilter>("ALL");
  const [togglingPush, setTogglingPush] = useState(false);

  useEffect(() => {
    fetchNotifications(userId);
    fetchPreferences(userId);
    fetchRegisteredDevices(userId);
  }, [userId, fetchNotifications, fetchPreferences, fetchRegisteredDevices]);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      if (readFilter === "UNREAD" && n.isRead) return false;
      const meta = getCategoryMeta(n.type);
      if (categoryFilter === "JOBS" && meta.label !== "Jobs") return false;
      if (categoryFilter === "RESUME" && meta.label !== "Resume") return false;
      if (categoryFilter === "CAREER" && meta.label !== "Career") return false;
      if (categoryFilter === "INTERVIEW" && meta.label !== "Interview") return false;
      if (categoryFilter === "BILLING" && meta.label !== "Billing") return false;
      return true;
    });
  }, [notifications, readFilter, categoryFilter]);

  const handleMarkAllRead = async () => {
    await markAllAsRead(userId);
    toast.success("All notifications marked as read");
  };

  const handleTogglePush = async () => {
    setTogglingPush(true);
    try {
      if (preferences?.pushEnabled) {
        await disablePushNotifications(userId);
        toast.success("Browser push alerts disabled");
      } else {
        const res = await enablePushNotifications(userId);
        if (res.success) {
          toast.success("Browser push alerts enabled");
        } else {
          toast.error(res.error || "Please allow browser notifications in site settings.");
        }
      }
    } catch {
      toast.error("Failed to update push notification status");
    } finally {
      setTogglingPush(false);
    }
  };

  const handleTogglePref = async (key: string, currentVal: boolean) => {
    try {
      await updatePreferences(userId, { [key]: !currentVal } as any);
      toast.success("Notification setting saved");
    } catch {
      toast.error("Failed to save preference");
    }
  };

  const getDeviceIcon = (type: string) => {
    if (type === "Mobile" || type === "Tablet") return Smartphone;
    if (type === "Laptop") return Laptop;
    return Monitor;
  };

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-20 text-left">
        <AccountHubNav activeTab="notifications" />

        <div className="space-y-8">
          {/* Header */}
          <div className="pb-4 border-b border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-bold text-[#17143F] tracking-tight m-0">
                  Notification Center
                </h1>
                {unreadCount > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F0ECFF] text-[#6941F5] text-xs font-bold">
                    {unreadCount} unread
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-[#51607A] mt-1 m-0 max-w-2xl">
                Review alerts from resume analyses, matched jobs, payment verifications, and interview schedules.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => fetchNotifications(userId)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#17143F] cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-[#6941F5]" : "text-[#51607A]"}`} />
                <span>Refresh</span>
              </button>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold border-none cursor-pointer shadow-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark all read</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Feed (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              {/* Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF]">
                  {(["ALL", "UNREAD"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setReadFilter(tab)}
                      className={`px-3.5 py-1 rounded-full text-xs font-semibold cursor-pointer border-none transition-all ${
                        readFilter === tab
                          ? "bg-[#6941F5] text-white shadow-xs"
                          : "bg-transparent text-[#51607A] hover:text-[#17143F]"
                      }`}
                    >
                      {tab === "ALL" ? `All (${notifications.length})` : `Unread (${unreadCount})`}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "ALL", label: "All Topics" },
                      { id: "JOBS", label: "Jobs" },
                      { id: "RESUME", label: "Resume" },
                      { id: "CAREER", label: "Career" },
                      { id: "INTERVIEW", label: "Interview" },
                      { id: "BILLING", label: "Billing" },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryFilter(cat.id)}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-all ${
                        categoryFilter === cat.id
                          ? "bg-[#F0ECFF] text-[#6941F5] border border-[#6941F5]/30"
                          : "bg-white text-[#51607A] hover:text-[#17143F] border border-[#E9E2FF]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Feed List */}
              {loading && notifications.length === 0 ? (
                <div className="space-y-3 animate-pulse">
                  <div className="h-20 bg-[#FAF8FF] rounded-2xl border border-[#E9E2FF]" />
                  <div className="h-20 bg-[#FAF8FF] rounded-2xl border border-[#E9E2FF]" />
                </div>
              ) : filteredNotifications.length === 0 ? (
                <div className="p-8 rounded-[20px] bg-[#FAF8FF] border border-[#E9E2FF] text-center space-y-2.5">
                  <Bell className="w-8 h-8 text-[#6941F5] mx-auto opacity-70" />
                  <h3 className="text-sm font-bold text-[#17143F] m-0">
                    {readFilter === "UNREAD"
                      ? "You are all caught up"
                      : "No notifications match this view"}
                  </h3>
                  <p className="text-xs text-[#51607A] max-w-sm mx-auto m-0 leading-relaxed">
                    Notifications appear here automatically when resume audits complete, job alerts trigger, or payments are reviewed.
                  </p>
                  {categoryFilter !== "ALL" || readFilter !== "ALL" ? (
                    <button
                      type="button"
                      onClick={() => {
                        setReadFilter("ALL");
                        setCategoryFilter("ALL");
                      }}
                      className="mt-1 px-4 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-xs font-semibold text-[#6941F5] cursor-pointer"
                    >
                      Show all notifications
                    </button>
                  ) : null}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredNotifications.map((notif) => {
                    const meta = getCategoryMeta(notif.type);
                    const CatIcon = meta.icon;
                    return (
                      <div
                        key={notif.id}
                        className={`p-4 sm:p-5 rounded-[18px] border transition-all flex items-start justify-between gap-4 ${
                          notif.isRead
                            ? "bg-white border-[#E9E2FF]"
                            : "bg-[#FAF8FF] border-[#6941F5]/35 shadow-2xs"
                        }`}
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-white border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center shrink-0 mt-0.5">
                            <CatIcon className="w-4 h-4" />
                          </div>

                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`px-2 py-0.2 rounded-full text-[10px] font-semibold ${meta.badgeClass}`}
                              >
                                {meta.label}
                              </span>
                              <span className="text-[11px] text-[#51607A]">
                                {formatTime(notif.createdAt)}
                              </span>
                              {!notif.isRead && (
                                <span className="w-2 h-2 rounded-full bg-[#6941F5]" />
                              )}
                            </div>

                            <h3 className="text-sm font-bold text-[#17143F] m-0">
                              {notif.title}
                            </h3>
                            <p className="text-xs text-[#51607A] m-0 leading-relaxed">
                              {notif.message}
                            </p>

                            {notif.actionUrl && (
                              <div className="pt-1.5">
                                <Link
                                  href={notif.actionUrl}
                                  onClick={() => {
                                    if (!notif.isRead) markAsRead(notif.id, userId);
                                  }}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#6941F5] hover:underline no-underline"
                                >
                                  <span>Open details</span>
                                  <ExternalLink className="w-3 h-3" />
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {!notif.isRead && (
                            <button
                              type="button"
                              onClick={() => markAsRead(notif.id, userId)}
                              className="p-1.5 rounded-lg text-[#6941F5] hover:bg-[#F0ECFF] bg-transparent border-none cursor-pointer"
                              title="Mark as read"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => deleteNotification(notif.id, userId)}
                            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#DC2626] hover:bg-[#FEF2F2] bg-transparent border-none cursor-pointer"
                            title="Delete notification"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Controls (5 cols): Channels & Devices */}
            <div className="lg:col-span-5 space-y-6">
              {/* Delivery Channels */}
              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4 text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#F0ECFF]">
                  <div>
                    <h2 className="text-base font-bold text-[#17143F] m-0">
                      Delivery Channels
                    </h2>
                    <p className="text-[11px] text-[#51607A] m-0 mt-0.5">
                      Control push alerts, email digests, and topic subscriptions.
                    </p>
                  </div>
                  <Link
                    href="/preferences"
                    className="text-xs font-semibold text-[#6941F5] hover:underline no-underline flex items-center gap-1"
                  >
                    <Sliders className="w-3 h-3" />
                    <span>Quiet hours</span>
                  </Link>
                </div>

                {/* Browser Push Master Card */}
                <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-[#17143F]">
                      Browser Push Notifications
                    </div>
                    <div className="text-[11px] text-[#51607A] mt-0.5">
                      Status:{" "}
                      <strong className="text-[#17143F]">
                        {preferences?.pushEnabled ? "Active" : "Off"}
                      </strong>{" "}
                      ({permissionState})
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={togglingPush}
                    onClick={handleTogglePush}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer border-none transition-colors ${
                      preferences?.pushEnabled
                        ? "bg-white text-[#51607A] border border-[#E9E2FF] hover:text-[#17143F]"
                        : "bg-[#6941F5] text-white hover:bg-[#5427D9]"
                    }`}
                  >
                    {togglingPush
                      ? "Updating..."
                      : preferences?.pushEnabled
                      ? "Disable"
                      : "Enable"}
                  </button>
                </div>

                {/* Topic Checkboxes */}
                {preferences ? (
                  <div className="space-y-2.5 pt-1">
                    {[
                      {
                        key: "emailEnabled",
                        label: "Email Notifications",
                        desc: "Important alerts and account activity sent to your email.",
                        val: Boolean(preferences.emailEnabled),
                      },
                      {
                        key: "jobAlerts",
                        label: "Matched Job Alerts",
                        desc: "New roles matching your saved preferences and skills.",
                        val: Boolean(preferences.jobAlerts),
                      },
                      {
                        key: "resumeUpdates",
                        label: "Resume Analysis Updates",
                        desc: "Completion notices when ATS scans finish processing.",
                        val: Boolean(preferences.resumeUpdates),
                      },
                      {
                        key: "interviewReminders",
                        label: "Interview Preparation Reminders",
                        desc: "Practice schedules and session score summaries.",
                        val: Boolean(preferences.interviewReminders),
                      },
                      {
                        key: "subscriptionUpdates",
                        label: "Billing & Payment Verification",
                        desc: "Receipts, UTR status updates, and plan renewals.",
                        val: Boolean(preferences.subscriptionUpdates),
                      },
                    ].map((pref) => (
                      <label
                        key={pref.key}
                        className="p-3 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-between gap-3 cursor-pointer hover:border-[#6941F5]/30 transition-colors"
                      >
                        <div>
                          <div className="font-semibold text-[#17143F]">
                            {pref.label}
                          </div>
                          <div className="text-[11px] text-[#51607A]">
                            {pref.desc}
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={pref.val}
                          onChange={() => handleTogglePref(pref.key, pref.val)}
                          className="w-4 h-4 accent-[#6941F5] cursor-pointer shrink-0"
                        />
                      </label>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[11px] text-[#51607A]">
                    Sign in to load and persist notification topic preferences.
                  </div>
                )}
              </div>

              {/* Registered Push Devices */}
              <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-3 text-xs">
                <div className="pb-2 border-b border-[#F0ECFF]">
                  <h3 className="text-sm font-bold text-[#17143F] m-0">
                    Registered Push Devices ({registeredDevices.length})
                  </h3>
                  <p className="text-[11px] text-[#51607A] m-0 mt-0.5">
                    Browsers actively subscribed to web push notifications.
                  </p>
                </div>

                {registeredDevices.length === 0 ? (
                  <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[11px] text-[#51607A]">
                    No browser push endpoints registered for this account yet.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {registeredDevices.map((dev) => {
                      const DevIcon = getDeviceIcon(dev.deviceType);
                      return (
                        <div
                          key={dev.id || dev.endpoint}
                          className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <DevIcon className="w-4 h-4 text-[#6941F5] shrink-0" />
                            <div className="min-w-0">
                              <div className="font-semibold text-[#17143F] truncate">
                                {dev.browser} on {dev.os}
                              </div>
                              <div className="text-[10px] text-[#51607A]">
                                {dev.deviceType} · Active{" "}
                                {formatTime(dev.lastActiveAt)}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => revokeDevice(dev.endpoint, userId)}
                            className="text-[11px] font-semibold text-[#DC2626] hover:underline bg-transparent border-none cursor-pointer shrink-0"
                          >
                            Revoke
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </HirevixAppShell>
  );
}

export default NotificationsWorkspace;

