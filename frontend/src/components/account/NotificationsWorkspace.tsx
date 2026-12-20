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
  GraduationCap,
  Sliders,
  Settings,
  Sparkles,
  Smartphone,
  Laptop,
  Monitor,
  Flame,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "./AccountHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { NotificationSettingsPanel } from "@/src/components/notifications/NotificationSettingsPanel";
import { Checkbox } from "@/src/components/ui/Checkbox";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { AppNotification, NotificationType } from "@/src/types/notifications";
import toast from "react-hot-toast";

type TabType = "ALL" | "UNREAD" | "IMPORTANT" | "PREFERENCES";

type NotificationCategoryFilter =
  | "ALL"
  | "JOBS"
  | "RESUME"
  | "CAREER"
  | "INTERVIEW"
  | "LEARNING"
  | "BILLING"
  | "SYSTEM";

function getCategoryMeta(type: NotificationType) {
  if (type.startsWith("JOB_") || type === "NEW_JOB_MATCH" || type === "URGENT_JOB_MATCH" || type === "DAILY_JOB_DIGEST") {
    return { label: "Jobs", icon: Briefcase, badgeClass: "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]" };
  }
  if (type.startsWith("RESUME_")) {
    return { label: "Resume", icon: FileText, badgeClass: "bg-[#E8DFF0] text-forest-700 border-sage-200" };
  }
  if (type.includes("CAREER") || type.includes("GROWTH")) {
    return { label: "Career", icon: Compass, badgeClass: "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]/35" };
  }
  if (type.includes("LEARNING") || type.includes("SKILL")) {
    return { label: "Learning", icon: GraduationCap, badgeClass: "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]" };
  }
  if (type.startsWith("INTERVIEW_")) {
    return { label: "Interview", icon: Mic, badgeClass: "bg-[#E8DFF0] text-forest-700 border-sage-200" };
  }
  if (type.startsWith("PAYMENT_") || type.startsWith("SUBSCRIPTION_")) {
    return { label: "Billing", icon: CreditCard, badgeClass: "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]" };
  }
  return { label: "System", icon: Bell, badgeClass: "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]" };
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

function groupNotificationsByPeriod(notifs: AppNotification[]): [string, AppNotification[]][] {
  const groups: { [key: string]: AppNotification[] } = {
    Today: [],
    Yesterday: [],
    "Earlier this week": [],
    Older: [],
  };

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - 86400000;
  const startOfWeek = startOfToday - 6 * 86400000;

  for (const notif of notifs) {
    const t = new Date(notif.createdAt || notif.sentAt).getTime();
    if (t >= startOfToday) {
      groups.Today.push(notif);
    } else if (t >= startOfYesterday) {
      groups.Yesterday.push(notif);
    } else if (t >= startOfWeek) {
      groups["Earlier this week"].push(notif);
    } else {
      groups.Older.push(notif);
    }
  }

  return (Object.entries(groups) as [string, AppNotification[]][]).filter(
    ([_, items]) => items.length > 0
  );
}

export function NotificationsWorkspace() {
  const { user } = useFirebaseAuth();
  const userId = user?.uid || "";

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

  const [activeTab, setActiveTab] = useState<TabType>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<NotificationCategoryFilter>("ALL");
  const [togglingPush, setTogglingPush] = useState(false);

  useEffect(() => {
    fetchNotifications(userId);
    fetchPreferences(userId);
    fetchRegisteredDevices(userId);
  }, [userId, fetchNotifications, fetchPreferences, fetchRegisteredDevices]);

  const importantCount = useMemo(() => {
    return notifications.filter((n) => n.priority === "HIGH" || n.priority === "CRITICAL").length;
  }, [notifications]);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      // Tab filter
      if (activeTab === "UNREAD" && n.isRead) return false;
      if (activeTab === "IMPORTANT" && n.priority !== "HIGH" && n.priority !== "CRITICAL") return false;

      // Category filter
      const meta = getCategoryMeta(n.type);
      if (categoryFilter === "JOBS" && meta.label !== "Jobs") return false;
      if (categoryFilter === "RESUME" && meta.label !== "Resume") return false;
      if (categoryFilter === "CAREER" && meta.label !== "Career") return false;
      if (categoryFilter === "INTERVIEW" && meta.label !== "Interview") return false;
      if (categoryFilter === "LEARNING" && meta.label !== "Learning") return false;
      if (categoryFilter === "BILLING" && meta.label !== "Billing") return false;
      if (categoryFilter === "SYSTEM" && meta.label !== "System") return false;
      return true;
    });
  }, [notifications, activeTab, categoryFilter]);

  const groupedNotifications = useMemo(() => {
    return groupNotificationsByPeriod(filteredNotifications);
  }, [filteredNotifications]);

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
          <section className="relative isolate overflow-hidden rounded-[24px] bg-surface border border-line p-6 sm:p-8 shadow-level-1">
            <HomeHeroBackdrop />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
                    Notification Center
                  </h1>
                  {unreadCount > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-xs font-bold tabular-nums">
                      {unreadCount} unread
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-ink-600 mt-1 m-0 max-w-2xl">
                  Unified career intelligence: resume audits, matched jobs, mock interview feedback, and milestone reminders.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => fetchNotifications(userId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface hover:bg-subtle border border-line text-xs font-semibold text-ink-950 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-primary-600" : "text-ink-500"}`} />
                  <span>Refresh</span>
                </button>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold border-none cursor-pointer shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark all read</span>
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Master View Tabs: All, Unread, Important, Preferences & Devices */}
          <div className="flex items-center gap-2 border-b border-line pb-2 overflow-x-auto scrollbar-none">
            {[
              { id: "ALL" as const, label: `All (${notifications.length})`, icon: Bell },
              { id: "UNREAD" as const, label: `Unread (${unreadCount})`, icon: Sparkles },
              { id: "IMPORTANT" as const, label: `Important (${importantCount})`, icon: Flame },
              { id: "PREFERENCES" as const, label: "Preferences & Devices", icon: Sliders },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all border-none ${
                    isActive
                      ? "bg-primary-600 text-white shadow-xs"
                      : "bg-subtle text-ink-600 hover:text-ink-950 hover:bg-primary-50"
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === "PREFERENCES" ? (
            /* Dedicated Full Settings & Devices Workspace */
            <NotificationSettingsPanel />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Feed (7 cols) */}
              <div className="lg:col-span-7 space-y-5">
                {/* Category Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "ALL", label: "All Topics" },
                      { id: "JOBS", label: "Jobs" },
                      { id: "RESUME", label: "Resume" },
                      { id: "CAREER", label: "Career" },
                      { id: "INTERVIEW", label: "Interview" },
                      { id: "LEARNING", label: "Learning" },
                      { id: "BILLING", label: "Billing" },
                      { id: "SYSTEM", label: "System" },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryFilter(cat.id)}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-all ${
                        categoryFilter === cat.id
                          ? "bg-[#E8DFF0] text-[#5F4A8B] border border-[#5F4A8B]/40"
                          : "bg-[#FFFFFF] text-[#575163] hover:text-[#28252D] border border-[#E6E1EC]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Feed Content */}
                {loading && notifications.length === 0 ? (
                  <div className="space-y-3 animate-pulse">
                    <div className="h-20 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC]" />
                    <div className="h-20 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC]" />
                  </div>
                ) : groupedNotifications.length === 0 ? (
                  <div className="p-8 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] text-center space-y-2.5">
                    <Bell className="w-8 h-8 text-[#5F4A8B] mx-auto opacity-70" />
                    <h3 className="text-sm font-bold text-[#28252D] m-0">
                      {activeTab === "UNREAD"
                        ? "You are all caught up"
                        : "No notifications match this filter"}
                    </h3>
                    <p className="text-xs text-[#575163] max-w-sm mx-auto m-0 leading-relaxed">
                      Notifications appear here automatically when resume audits finish, high-match jobs open, or milestone goals advance.
                    </p>
                    {categoryFilter !== "ALL" || activeTab !== "ALL" ? (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab("ALL");
                          setCategoryFilter("ALL");
                        }}
                        className="mt-1 px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] cursor-pointer"
                      >
                        Reset filters
                      </button>
                    ) : null}
                  </div>
                ) : (
                  <div className="space-y-6">
                    {groupedNotifications.map(([period, items]) => (
                      <div key={period} className="space-y-2.5">
                        <div className="text-[11px] font-bold text-[#575163] tracking-wider uppercase px-1">
                          {period} ({items.length})
                        </div>

                        <div className="space-y-3">
                          {items.map((notif) => {
                            const meta = getCategoryMeta(notif.type);
                            const CatIcon = meta.icon;
                            const isImportant = notif.priority === "HIGH" || notif.priority === "CRITICAL";

                            return (
                              <div
                                key={notif.id}
                                className={`p-4 sm:p-5 rounded-[18px] border transition-all flex items-start justify-between gap-4 ${
                                  notif.isRead
                                    ? "bg-[#FFFFFF] border-[#E6E1EC]"
                                    : "bg-[#FFFFFF] border-[#5F4A8B]/35 shadow-2xs"
                                }`}
                              >
                                <div className="flex items-start gap-3.5 min-w-0">
                                  <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5">
                                    <CatIcon className="w-4 h-4" />
                                  </div>

                                  <div className="min-w-0 space-y-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span
                                        className={`px-2 py-0.2 rounded-full text-[10px] font-semibold border ${meta.badgeClass}`}
                                      >
                                        {meta.label}
                                      </span>
                                      {isImportant && (
                                        <span className="px-2 py-0.2 rounded-full text-[10px] font-bold bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50">
                                          Priority
                                        </span>
                                      )}
                                      <span className="text-[11px] text-[#575163]">
                                        {formatTime(notif.createdAt)}
                                      </span>
                                      {!notif.isRead && (
                                        <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
                                      )}
                                    </div>

                                    <h3 className="text-sm font-bold text-[#28252D] m-0">
                                      {notif.title}
                                    </h3>
                                    <p className="text-xs text-[#575163] m-0 leading-relaxed">
                                      {notif.message}
                                    </p>

                                    {notif.actionUrl && (
                                      <div className="pt-1.5">
                                        <Link
                                          href={notif.actionUrl}
                                          onClick={() => {
                                            if (!notif.isRead) markAsRead(notif.id, userId);
                                          }}
                                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#5F4A8B] hover:underline no-underline"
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
                                      className="p-1.5 rounded-lg text-[#5F4A8B] hover:bg-[#E8DFF0] bg-transparent border-none cursor-pointer"
                                      title="Mark as read"
                                    >
                                      <Check className="w-4 h-4" />
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => deleteNotification(notif.id, userId)}
                                    className="p-1.5 rounded-lg text-[#575163] hover:text-[#DC2626] hover:bg-[#FEF2F2] bg-transparent border-none cursor-pointer"
                                    title="Delete notification"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Controls (5 cols): Channels & Devices Quick Card */}
              <div className="lg:col-span-5 space-y-6">
                {/* Delivery Channels Quick Card */}
                <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4 text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E8DFF0]">
                    <div>
                      <h2 className="text-base font-bold text-[#28252D] m-0">
                        Delivery Channels
                      </h2>
                      <p className="text-[11px] text-[#575163] m-0 mt-0.5">
                        Control push alerts, email digests, and preferences.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("PREFERENCES")}
                      className="text-xs font-semibold text-[#5F4A8B] hover:underline no-underline flex items-center gap-1 bg-transparent border-none cursor-pointer"
                    >
                      <Settings className="w-3 h-3" />
                      <span>Full Settings</span>
                    </button>
                  </div>

                  {/* Browser Push Master Switch */}
                  <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-[#28252D]">
                        Browser Push Notifications
                      </div>
                      <div className="text-[11px] text-[#575163] mt-0.5">
                        Status:{" "}
                        <strong className="text-[#28252D]">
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
                          ? "bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC] hover:text-[#28252D]"
                          : "bg-[#5F4A8B] text-white hover:bg-[#49376F]"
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
                        <div
                          key={pref.key}
                          className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-3 hover:border-[#5F4A8B]/30 transition-colors"
                        >
                          <div>
                            <div className="font-semibold text-[#28252D]">
                              {pref.label}
                            </div>
                            <div className="text-[11px] text-[#575163]">
                              {pref.desc}
                            </div>
                          </div>
                          <Checkbox
                            checked={pref.val}
                            onChange={() => handleTogglePref(pref.key, pref.val)}
                            aria-label={pref.label}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] text-[#575163]">
                      Sign in to load and persist notification topic preferences.
                    </div>
                  )}
                </div>

                {/* Registered Push Devices */}
                <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3 text-xs">
                  <div className="pb-2 border-b border-[#E8DFF0]">
                    <h3 className="text-sm font-bold text-[#28252D] m-0">
                      Registered Push Devices ({registeredDevices.length})
                    </h3>
                    <p className="text-[11px] text-[#575163] m-0 mt-0.5">
                      Browsers actively subscribed to web push notifications.
                    </p>
                  </div>

                  {registeredDevices.length === 0 ? (
                    <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] text-[#575163]">
                      No browser push endpoints registered for this account yet. Click &quot;Enable&quot; above to connect this device.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {registeredDevices.map((dev) => {
                        const DevIcon = getDeviceIcon(dev.deviceType);
                        return (
                          <div
                            key={dev.id || dev.endpoint}
                            className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <DevIcon className="w-4 h-4 text-[#5F4A8B] shrink-0" />
                              <div className="min-w-0">
                                <div className="font-semibold text-[#28252D] truncate">
                                  {dev.browser} on {dev.os}
                                </div>
                                <div className="text-[10px] text-[#575163]">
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
          )}
        </div>
      </div>
    </HirevixAppShell>
  );
}

export default NotificationsWorkspace;
