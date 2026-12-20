"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sliders,
  MapPin,
  Briefcase,
  Bell,
  Save,
  Plus,
  X,
  CheckCircle2,
  Clock,
  RefreshCw,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "./AccountHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { Checkbox } from "@/src/components/ui/Checkbox";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import toast from "react-hot-toast";

export function PreferencesWorkspace() {
  const { user } = useFirebaseAuth();
  const userId = user?.uid || "default_user";

  const { profile, updateProfileSection, setActiveTargetRole } =
    useCareerProfileStore();
  const { preferences, fetchPreferences, updatePreferences } =
    useNotificationStore();

  // Career & Work Preferences State (strictly backed by CareerProfile)
  const [targetRoles, setTargetRoles] = useState<string[]>(
    profile.targetRoles || []
  );
  const [newRole, setNewRole] = useState("");

  const [industries, setIndustries] = useState<string[]>(
    profile.industries || profile.detailedPreferences?.preferredIndustries || []
  );
  const [newIndustry, setNewIndustry] = useState("");

  const [preferredWorkMode, setPreferredWorkMode] = useState<
    "Remote" | "Hybrid" | "Onsite" | "Flexible"
  >(profile.preferredWorkMode || "Hybrid");

  const [preferredLocations, setPreferredLocations] = useState<string[]>(
    profile.preferredLocations || []
  );
  const [newLocation, setNewLocation] = useState("");

  const [openToRelocation, setOpenToRelocation] = useState<boolean>(
    Boolean(profile.detailedPreferences?.openToRelocation)
  );

  const [targetSalary, setTargetSalary] = useState<string>(
    profile.salaryExpectation?.target || ""
  );
  const [salaryCurrency, setSalaryCurrency] = useState<string>(
    profile.salaryExpectation?.currency || "INR"
  );

  // Notification Delivery Calibration (strictly backed by NotificationPreferences API)
  const [digestFreq, setDigestFreq] = useState<
    "Instant" | "Daily" | "Weekly" | "Off"
  >("Daily");
  const [minMatchThreshold, setMinMatchThreshold] = useState<number>(80);
  const [maxDailyAlerts, setMaxDailyAlerts] = useState<number>(3);
  const [quietStart, setQuietStart] = useState<string>("22:00");
  const [quietEnd, setQuietEnd] = useState<string>("07:00");
  const [timezone, setTimezone] = useState<string>("Asia/Kolkata");

  const [savingWork, setSavingWork] = useState(false);
  const [savingNotifPrefs, setSavingNotifPrefs] = useState(false);

  useEffect(() => {
    fetchPreferences(userId);
  }, [userId, fetchPreferences]);

  useEffect(() => {
    if (preferences) {
      setDigestFreq(preferences.jobDigestFrequency || "Daily");
      setMinMatchThreshold(preferences.minMatchScoreThreshold ?? 80);
      setMaxDailyAlerts(preferences.maxDailyJobAlerts ?? 3);
      setQuietStart(preferences.quietHoursStart || "22:00");
      setQuietEnd(preferences.quietHoursEnd || "07:00");
      setTimezone(preferences.timezone || "Asia/Kolkata");
    }
  }, [preferences]);

  const addItem = (
    val: string,
    list: string[],
    setter: (v: string[]) => void,
    clearInput: () => void
  ) => {
    const clean = val.trim();
    if (!clean) return;
    if (list.some((x) => x.toLowerCase() === clean.toLowerCase())) {
      toast.error(`"${clean}" is already added`);
      return;
    }
    setter([...list, clean]);
    clearInput();
  };

  const removeItem = (
    val: string,
    list: string[],
    setter: (v: string[]) => void
  ) => {
    setter(list.filter((item) => item !== val));
  };

  const handleSaveCareerPreferences = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingWork(true);
      updateProfileSection("career", {
        targetRoles,
        industries,
      });
      if (targetRoles.length > 0) {
        setActiveTargetRole(targetRoles[0]);
      }
      updateProfileSection("preferences", {
        preferredLocations,
        preferredWorkMode,
        salaryExpectation: {
          ...profile.salaryExpectation,
          target: targetSalary.trim(),
          currency: salaryCurrency,
        },
        detailedPreferences: {
          ...profile.detailedPreferences,
          locations: preferredLocations,
          workModes: [preferredWorkMode],
          preferredIndustries: industries,
          openToRelocation,
          salaryRange: targetSalary.trim(),
        },
      });
      toast.success("Career and work preferences saved");
    } catch (err: any) {
      toast.error(err?.message || "Failed to save work preferences");
    } finally {
      setSavingWork(false);
    }
  };

  const handleSaveDeliveryPreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingNotifPrefs(true);
      await updatePreferences(userId, {
        jobDigestFrequency: digestFreq,
        minMatchScoreThreshold: minMatchThreshold,
        maxDailyJobAlerts: maxDailyAlerts,
        quietHoursStart: quietStart,
        quietHoursEnd: quietEnd,
        timezone,
      });
      toast.success("Alert calibration preferences updated");
    } catch (err: any) {
      toast.error(err?.message || "Failed to update alert preferences");
    } finally {
      setSavingNotifPrefs(false);
    }
  };

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-20 text-left">
        <AccountHubNav activeTab="preferences" />

        <div className="space-y-8">
          {/* Header */}
          <section className="relative isolate overflow-hidden rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-8 shadow-2xs">
            <HomeHeroBackdrop />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#28252D] tracking-tight m-0">
                  Career &amp; Job Search Preferences
                </h1>
                <p className="text-xs sm:text-sm text-[#575163] mt-1 m-0 max-w-2xl">
                  Calibrate your target roles, preferred locations, work mode, and alert frequency across Hirevix. matching engines.
                </p>
              </div>
              <Link
                href="/notifications"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-semibold text-[#28252D] hover:text-[#5F4A8B] no-underline shrink-0"
              >
                <Bell className="w-3.5 h-3.5 text-[#5F4A8B]" />
                <span>Notification Channels</span>
              </Link>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Form (7 cols): Career & Workplace Targeting */}
            <form
              onSubmit={handleSaveCareerPreferences}
              className="lg:col-span-7 p-6 sm:p-8 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-6 text-xs"
            >
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#E8DFF0]">
                <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#28252D] m-0">
                    Role, Industry &amp; Workplace Preferences
                  </h2>
                  <p className="text-[11px] text-[#575163] m-0">
                    Stored in your career profile to rank job openings and roadmaps.
                  </p>
                </div>
              </div>

              {/* Target Roles */}
              <div className="space-y-2">
                <label className="font-semibold text-[#28252D] block">
                  Target Roles
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem(newRole, targetRoles, setTargetRoles, () =>
                          setNewRole("")
                        );
                      }
                    }}
                    placeholder="e.g. Full-Stack Engineer, Platform Architect"
                    className="flex-1 p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      addItem(newRole, targetRoles, setTargetRoles, () =>
                        setNewRole("")
                      )
                    }
                    className="px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {targetRoles.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {targetRoles.map((r) => (
                      <span
                        key={r}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] font-medium"
                      >
                        <span>{r}</span>
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(r, targetRoles, setTargetRoles)
                          }
                          className="text-[#575163] hover:text-[#DC2626] bg-transparent border-none cursor-pointer p-0"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Preferred Industries */}
              <div className="space-y-2">
                <label className="font-semibold text-[#28252D] block">
                  Preferred Industries
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newIndustry}
                    onChange={(e) => setNewIndustry(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem(newIndustry, industries, setIndustries, () =>
                          setNewIndustry("")
                        );
                      }
                    }}
                    placeholder="e.g. FinTech, Cloud Infrastructure, Healthcare Tech"
                    className="flex-1 p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      addItem(newIndustry, industries, setIndustries, () =>
                        setNewIndustry("")
                      )
                    }
                    className="px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {industries.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {industries.map((ind) => (
                      <span
                        key={ind}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] font-medium"
                      >
                        <span>{ind}</span>
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(ind, industries, setIndustries)
                          }
                          className="text-[#575163] hover:text-[#DC2626] bg-transparent border-none cursor-pointer p-0"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Work Mode */}
              <div className="space-y-2">
                <label className="font-semibold text-[#28252D] block">
                  Preferred Work Arrangement
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(["Remote", "Hybrid", "Onsite", "Flexible"] as const).map(
                    (mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setPreferredWorkMode(mode)}
                        className={`py-2.5 px-3 rounded-xl font-semibold transition-all cursor-pointer ${
                          preferredWorkMode === mode
                            ? "bg-[#5F4A8B] text-white border border-[#5F4A8B] shadow-xs"
                            : "bg-[#FFFFFF] text-[#575163] hover:text-[#28252D] border border-[#E6E1EC]"
                        }`}
                      >
                        {mode}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Preferred Locations */}
              <div className="space-y-2">
                <label className="font-semibold text-[#28252D] block">
                  Preferred Job Locations
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem(
                          newLocation,
                          preferredLocations,
                          setPreferredLocations,
                          () => setNewLocation("")
                        );
                      }
                    }}
                    placeholder="e.g. Bengaluru, Mumbai, Remote"
                    className="flex-1 p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      addItem(
                        newLocation,
                        preferredLocations,
                        setPreferredLocations,
                        () => setNewLocation("")
                      )
                    }
                    className="px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {preferredLocations.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {preferredLocations.map((loc) => (
                      <span
                        key={loc}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] font-medium"
                      >
                        <MapPin className="w-3 h-3 text-[#5F4A8B]" />
                        <span>{loc}</span>
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(
                              loc,
                              preferredLocations,
                              setPreferredLocations
                            )
                          }
                          className="text-[#575163] hover:text-[#DC2626] bg-transparent border-none cursor-pointer p-0"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Target Compensation & Relocation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#28252D] block">
                    Target Compensation Range
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={salaryCurrency}
                      onChange={(e) => setSalaryCurrency(e.target.value)}
                      className="p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D]"
                    >
                      <option value="INR">INR (₹)</option>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                    </select>
                    <input
                      type="text"
                      value={targetSalary}
                      onChange={(e) => setTargetSalary(e.target.value)}
                      placeholder="e.g. 18 – 24 LPA or 140k"
                      className="flex-1 p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D]"
                    />
                  </div>
                </div>

                <div className="flex items-end">
                  <div className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                    <span className="font-semibold text-[#28252D]">
                      Open to Relocation
                    </span>
                    <Checkbox
                      checked={openToRelocation}
                      onChange={(e) => setOpenToRelocation(e.target.checked)}
                      aria-label="Open to Relocation"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-end border-t border-[#E8DFF0]">
                <button
                  type="submit"
                  disabled={savingWork}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-semibold shadow-xs cursor-pointer border-none disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>
                    {savingWork ? "Saving..." : "Save Career Preferences"}
                  </span>
                </button>
              </div>
            </form>

            {/* Right Form (5 cols): Alert & Delivery Thresholds */}
            <form
              onSubmit={handleSaveDeliveryPreferences}
              className="lg:col-span-5 p-6 sm:p-8 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-5 text-xs"
            >
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#E8DFF0]">
                <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#28252D] m-0">
                    Alert Thresholds &amp; Quiet Hours
                  </h2>
                  <p className="text-[11px] text-[#575163] m-0">
                    Controls how job digests and alerts are dispatched.
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#28252D] block">
                  Job Digest Cadence
                </label>
                <select
                  value={digestFreq}
                  onChange={(e) => setDigestFreq(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D]"
                >
                  <option value="Instant">Instant (As matches appear)</option>
                  <option value="Daily">Daily Summary</option>
                  <option value="Weekly">Weekly Digest</option>
                  <option value="Off">Off (Check manually)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#28252D] flex justify-between">
                  <span>Minimum Match Threshold</span>
                  <span className="font-mono text-[#5F4A8B]">
                    {minMatchThreshold}%
                  </span>
                </label>
                <input
                  type="range"
                  min={50}
                  max={95}
                  step={5}
                  value={minMatchThreshold}
                  onChange={(e) =>
                    setMinMatchThreshold(Number(e.target.value))
                  }
                  className="w-full accent-[#5F4A8B] cursor-pointer"
                />
                <span className="text-[11px] text-[#575163] block">
                  Only notify when role overlap exceeds {minMatchThreshold}%.
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#28252D] block">
                  Maximum Daily Job Alerts
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={maxDailyAlerts}
                  onChange={(e) => setMaxDailyAlerts(Number(e.target.value) || 1)}
                  className="w-full p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-[#28252D] block">
                    Quiet Hours Start
                  </label>
                  <input
                    type="time"
                    value={quietStart}
                    onChange={(e) => setQuietStart(e.target.value)}
                    className="w-full p-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-[#28252D] block">
                    Quiet Hours End
                  </label>
                  <input
                    type="time"
                    value={quietEnd}
                    onChange={(e) => setQuietEnd(e.target.value)}
                    className="w-full p-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#28252D] block">
                  Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D]"
                >
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="America/New_York">America/New_York (EST/EDT)</option>
                  <option value="America/Los_Angeles">America/Los_Angeles (PST/PDT)</option>
                  <option value="Europe/London">Europe/London (GMT/BST)</option>
                  <option value="UTC">UTC</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end border-t border-[#E8DFF0]">
                <button
                  type="submit"
                  disabled={savingNotifPrefs}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-semibold shadow-xs cursor-pointer border-none disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>
                    {savingNotifPrefs ? "Saving..." : "Save Alert Rules"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </HirevixAppShell>
  );
}

export default PreferencesWorkspace;

