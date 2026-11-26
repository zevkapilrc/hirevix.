"use client";

import React, { useState, useEffect } from "react";
import {
  Bell,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  Laptop,
  Monitor,
  Trash2,
  Clock,
  Globe,
  Sliders,
  Sparkles,
  Zap,
  Target,
  FileText,
  Compass,
  Mic,
} from "lucide-react";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import toast from "react-hot-toast";

export function NotificationSettingsPanel() {
  const {
    preferences,
    registeredDevices,
    permissionState,
    fetchPreferences,
    updatePreferences,
    fetchRegisteredDevices,
    enablePushNotifications,
    disablePushNotifications,
    revokeDevice,
  } = useNotificationStore();

  const authCtx = useFirebaseAuth();
  const userId = authCtx?.user?.uid || "default_user";

  const [togglingPush, setTogglingPush] = useState(false);

  useEffect(() => {
    fetchPreferences(userId);
    fetchRegisteredDevices(userId);
  }, [userId, fetchPreferences, fetchRegisteredDevices]);

  const handleMasterToggle = async () => {
    setTogglingPush(true);
    try {
      if (preferences?.pushEnabled) {
        await disablePushNotifications(userId);
        toast.success("Browser push notifications turned OFF");
      } else {
        const res = await enablePushNotifications(userId);
        if (res.success) {
          toast.success("Browser push notifications turned ON");
        } else {
          toast.error(res.error || "Please allow notification permission in your browser.");
        }
      }
    } catch {
      toast.error("Failed to update push preference.");
    } finally {
      setTogglingPush(false);
    }
  };

  const handleCategoryToggle = async (key: string, currentVal: boolean) => {
    if (!preferences) return;
    try {
      await updatePreferences(userId, { [key]: !currentVal } as any);
      toast.success("Preference updated");
    } catch {
      toast.error("Failed to update setting");
    }
  };

  const handleSaveQuietHours = async (start: string, end: string) => {
    try {
      await updatePreferences(userId, { quietHoursStart: start, quietHoursEnd: end });
      toast.success("Quiet hours updated");
    } catch {
      toast.error("Failed to save quiet hours");
    }
  };

  const getDeviceIcon = (type: string) => {
    if (type === "Mobile" || type === "Tablet") return <Smartphone size={16} className="text-[#17143F]" />;
    if (type === "Laptop") return <Laptop size={16} className="text-[#17143F]" />;
    return <Monitor size={16} className="text-[#17143F]" />;
  };

  return (
    <div className="space-y-8 font-sans">
      {/* ── 1. MASTER PUSH SWITCH CARD ── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#6941F5]/10 text-[#17143F] flex items-center justify-center font-black shrink-0">
              <Bell size={22} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-slate-900 m-0">
                  Web Push Notifications
                </h3>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${
                    preferences?.pushEnabled
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                      : "bg-slate-100 text-slate-600 border-slate-200"
                  }`}
                >
                  {preferences?.pushEnabled ? "ACTIVATED" : "DISABLED"}
                </span>
              </div>
              <p className="text-xs text-slate-500 m-0">
                Receive instant browser alerts when jobs match your stack, ATS analyses finish, or mock interviews are ready.
              </p>
            </div>
          </div>

          <button
            onClick={handleMasterToggle}
            disabled={togglingPush}
            className={`px-6 py-2.5 rounded-2xl font-bold text-xs transition-all cursor-pointer border-none shadow-xs ${
              preferences?.pushEnabled
                ? "bg-rose-50 hover:bg-rose-100 text-rose-700"
                : "bg-[#6941F5] hover:bg-[#601830] text-white shadow-md shadow-[#6941F5]/10/20"
            }`}
          >
            {togglingPush
              ? "Updating..."
              : preferences?.pushEnabled
              ? "Disable All Push"
              : "Enable Push"}
          </button>
        </div>

        {permissionState === "denied" && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
            ⚠️ Notifications are currently blocked in your browser settings. To enable, click the padlock/settings icon in your browser address bar and allow Notifications.
          </div>
        )}
      </div>

      {/* ── 2. GRANULAR CATEGORY PREFERENCES ── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="space-y-1">
          <h3 className="text-base font-black text-slate-900 m-0">
            Notification Categories & Career Alerts
          </h3>
          <p className="text-xs text-slate-500 m-0">
            Customize which career signals are delivered to your devices:
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {[
            {
              key: "jobAlerts" as const,
              title: "Verified Job Radar Matches",
              desc: "Immediate alerts for high-compatibility job openings tailored to your verified skills.",
              icon: Target,
              color: "text-emerald-600",
              bg: "bg-emerald-50",
            },
            {
              key: "jobDigest" as const,
              title: "Daily Opportunity Digest",
              desc: "A single consolidated morning summary of new employer openings matching your profile.",
              icon: Sparkles,
              color: "text-navy-900",
              bg: "bg-navy-50",
            },
            {
              key: "resumeUpdates" as const,
              title: "Resume Forge & ATS Results",
              desc: "Instant notifications when your 28-point compliance audits and STAR bullet rewrites finish.",
              icon: FileText,
              color: "text-[#17143F]",
              bg: "bg-[#6941F5]/10",
            },
            {
              key: "careerUpdates" as const,
              title: "Career Radar & Skill Gap Alerts",
              desc: "Actionable roadmap notifications when high-impact skill competencies are detected.",
              icon: Compass,
              color: "text-amber-600",
              bg: "bg-amber-50",
            },
            {
              key: "interviewReminders" as const,
              title: "Interview Arena & Mock Simulations",
              desc: "Reminders to practice role-specific technical and behavioral mock sessions.",
              icon: Mic,
              color: "text-purple-600",
              bg: "bg-purple-50",
            },
            {
              key: "subscriptionUpdates" as const,
              title: "Plan & Payment Confirmations",
              desc: "Receipts, Pro upgrades, and renewal milestone alerts.",
              icon: ShieldCheck,
              color: "text-indigo-600",
              bg: "bg-indigo-50",
            },
            {
              key: "reEngagement" as const,
              title: "Smart Inactivity Re-engagement",
              desc: "Helpful, non-manipulative career check-ins if you haven't visited in a while.",
              icon: Zap,
              color: "text-rose-600",
              bg: "bg-rose-50",
            },
          ].map((item) => {
            const isEnabled = preferences ? Boolean(preferences[item.key]) : true;
            const Icon = item.icon;
            return (
              <div key={item.key} className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className={`p-2 rounded-xl ${item.bg} ${item.color} shrink-0 mt-0.5`}>
                    <Icon size={16} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-slate-900 m-0">{item.title}</p>
                    <p className="text-[11px] text-slate-500 m-0 leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={isEnabled}
                    onChange={() => handleCategoryToggle(item.key, isEnabled)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6941F5]"></div>
                </label>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── 3. QUIET HOURS & TIMEZONE ── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="space-y-1">
          <h3 className="text-base font-black text-slate-900 m-0 flex items-center gap-2">
            <Clock size={17} className="text-[#17143F]" />
            <span>Quiet Hours & Smart Timing</span>
          </h3>
          <p className="text-xs text-slate-500 m-0">
            Hyrevix pauses non-critical notifications during your rest hours:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-900">Quiet Hours Start</label>
            <input
              type="time"
              defaultValue={preferences?.quietHoursStart || "22:00"}
              onChange={(e) =>
                handleSaveQuietHours(e.target.value, preferences?.quietHoursEnd || "07:00")
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-900">Quiet Hours End</label>
            <input
              type="time"
              defaultValue={preferences?.quietHoursEnd || "07:00"}
              onChange={(e) =>
                handleSaveQuietHours(preferences?.quietHoursStart || "22:00", e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ── 4. REGISTERED DEVICES (MULTI-DEVICE MANAGER) ── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="space-y-1">
          <h3 className="text-base font-black text-slate-900 m-0">
            Registered Devices & Browsers ({registeredDevices.length})
          </h3>
          <p className="text-xs text-slate-500 m-0">
            Manage browser push tokens associated with your account:
          </p>
        </div>

        {registeredDevices.length === 0 ? (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
            No active browser devices currently registered for Web Push.
          </div>
        ) : (
          <div className="space-y-2.5">
            {registeredDevices.map((dev) => (
              <div
                key={dev.id}
                className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-200 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-2xs">
                    {getDeviceIcon(dev.deviceType)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">
                      {dev.browser} on {dev.os} ({dev.deviceType})
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">
                      Last active: {new Date(dev.lastActiveAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    revokeDevice(dev.endpoint, userId);
                    toast.success("Device revoked");
                  }}
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold transition cursor-pointer flex items-center gap-1.5"
                >
                  <Trash2 size={12} />
                  <span>Revoke</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
