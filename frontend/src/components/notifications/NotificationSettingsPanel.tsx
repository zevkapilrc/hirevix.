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
    if (type === "Mobile" || type === "Tablet") return <Smartphone size={16} className="text-[#28252D]" />;
    if (type === "Laptop") return <Laptop size={16} className="text-[#28252D]" />;
    return <Monitor size={16} className="text-[#28252D]" />;
  };

  return (
    <div className="space-y-8 font-sans">
      {/* ── 1. MASTER PUSH SWITCH CARD ── */}
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#5F4A8B]/10 text-white flex items-center justify-center font-black shrink-0">
              <Bell size={22} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-[#28252D] m-0">
                  Web Push Notifications
                </h3>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${
                    preferences?.pushEnabled
                      ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                      : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]"
                  }`}
                >
                  {preferences?.pushEnabled ? "ACTIVATED" : "DISABLED"}
                </span>
              </div>
              <p className="text-xs text-[#7E778B] m-0">
                Receive instant browser alerts when jobs match your stack, ATS analyses finish, or mock interviews are ready.
              </p>
            </div>
          </div>

          <button
            onClick={handleMasterToggle}
            disabled={togglingPush}
            className={`px-6 py-2.5 rounded-2xl font-bold text-xs transition-all cursor-pointer border-none shadow-xs ${
              preferences?.pushEnabled
                ? "bg-[#FDF0F0] hover:bg-[#FDF0F0] text-[#B74747]"
                : "bg-[#5F4A8B] hover:bg-[#601830] text-white shadow-md shadow-[#5F4A8B]/10/20"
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
          <div className="p-3.5 rounded-2xl bg-[#FEF8D4] border border-[#E6E1EC]/35 text-xs text-[#5F4A8B] font-medium">
            ⚠️ Notifications are currently blocked in your browser settings. To enable, click the padlock/settings icon in your browser address bar and allow Notifications.
          </div>
        )}
      </div>

      {/* ── 2. GRANULAR CATEGORY PREFERENCES ── */}
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-5">
        <div className="space-y-1">
          <h3 className="text-base font-black text-[#28252D] m-0">
            Notification Categories & Career Alerts
          </h3>
          <p className="text-xs text-[#7E778B] m-0">
            Customize which career signals are delivered to your devices:
          </p>
        </div>

        <div className="divide-y divide-[#E6E1EC]">
          {[
            {
              key: "jobAlerts" as const,
              title: "Verified Job Radar Matches",
              desc: "Immediate alerts for high-compatibility job openings tailored to your verified skills.",
              icon: Target,
              color: "text-emerald-600",
              bg: "bg-[#ECF5F0]",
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
              color: "text-[#28252D]",
              bg: "bg-[#5F4A8B]/10",
            },
            {
              key: "careerUpdates" as const,
              title: "Career Radar & Skill Gap Alerts",
              desc: "Actionable roadmap notifications when high-impact skill competencies are detected.",
              icon: Compass,
              color: "text-amber-600",
              bg: "bg-[#FEF8D4]",
            },
            {
              key: "interviewReminders" as const,
              title: "Interview Arena & Mock Simulations",
              desc: "Reminders to practice role-specific technical and behavioral mock sessions.",
              icon: Mic,
              color: "text-forest-600",
              bg: "bg-[#E8DFF0]",
            },
            {
              key: "subscriptionUpdates" as const,
              title: "Plan & Payment Confirmations",
              desc: "Receipts, Pro upgrades, and renewal milestone alerts.",
              icon: ShieldCheck,
              color: "text-[#5F4A8B]",
              bg: "bg-[#E8DFF0]",
            },
            {
              key: "reEngagement" as const,
              title: "Smart Inactivity Re-engagement",
              desc: "Helpful, non-manipulative career check-ins if you haven't visited in a while.",
              icon: Zap,
              color: "text-[#B74747]",
              bg: "bg-[#FDF0F0]",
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
                    <p className="text-xs font-bold text-[#28252D] m-0">{item.title}</p>
                    <p className="text-[11px] text-[#7E778B] m-0 leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={isEnabled}
                    onChange={() => handleCategoryToggle(item.key, isEnabled)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#E6E1EC] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#FFFFFF] after:border-[#E6E1EC] after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#5F4A8B]"></div>
                </label>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── 3. QUIET HOURS & TIMEZONE ── */}
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-5">
        <div className="space-y-1">
          <h3 className="text-base font-black text-[#28252D] m-0 flex items-center gap-2">
            <Clock size={17} className="text-[#28252D]" />
            <span>Quiet Hours & Smart Timing</span>
          </h3>
          <p className="text-xs text-[#7E778B] m-0">
            Hirevix. pauses non-critical notifications during your rest hours:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-[#28252D]">Quiet Hours Start</label>
            <input
              type="time"
              defaultValue={preferences?.quietHoursStart || "22:00"}
              onChange={(e) =>
                handleSaveQuietHours(e.target.value, preferences?.quietHoursEnd || "07:00")
              }
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#28252D]">Quiet Hours End</label>
            <input
              type="time"
              defaultValue={preferences?.quietHoursEnd || "07:00"}
              onChange={(e) =>
                handleSaveQuietHours(preferences?.quietHoursStart || "22:00", e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ── 4. REGISTERED DEVICES (MULTI-DEVICE MANAGER) ── */}
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-4">
        <div className="space-y-1">
          <h3 className="text-base font-black text-[#28252D] m-0">
            Registered Devices & Browsers ({registeredDevices.length})
          </h3>
          <p className="text-xs text-[#7E778B] m-0">
            Manage browser push tokens associated with your account:
          </p>
        </div>

        {registeredDevices.length === 0 ? (
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-center text-xs text-[#7E778B]">
            No active browser devices currently registered for Web Push.
          </div>
        ) : (
          <div className="space-y-2.5">
            {registeredDevices.map((dev) => (
              <div
                key={dev.id}
                className="p-3.5 rounded-2xl bg-slate-50/70 border border-[#E6E1EC] flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
                    {getDeviceIcon(dev.deviceType)}
                  </div>
                  <div>
                    <div className="font-bold text-[#28252D]">
                      {dev.browser} on {dev.os} ({dev.deviceType})
                    </div>
                    <div className="text-[11px] text-[#7E778B] font-mono">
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
                  className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50 text-xs font-bold transition cursor-pointer flex items-center gap-1.5"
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
