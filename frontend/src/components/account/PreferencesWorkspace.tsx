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
          <section className="relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E9E2FF] p-6 sm:p-8 shadow-2xs">
            <HomeHeroBackdrop />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#17143F] tracking-tight m-0">
                  Career &amp; Job Search Preferences
                </h1>
                <p className="text-xs sm:text-sm text-[#51607A] mt-1 m-0 max-w-2xl">
                  Calibrate your target roles, preferred locations, work mode, and alert frequency across Hyrevix matching engines.
                </p>
              </div>
              <Link
                href="/notifications"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#17143F] hover:text-[#6941F5] no-underline shrink-0"
              >
                <Bell className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Notification Channels</span>
              </Link>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Form (7 cols): Career & Workplace Targeting */}
            <form
              onSubmit={handleSaveCareerPreferences}
              className="lg:col-span-7 p-6 sm:p-8 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-6 text-xs"
            >
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#F0ECFF]">
                <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#17143F] m-0">
                    Role, Industry &amp; Workplace Preferences
                  </h2>
                  <p className="text-[11px] text-[#51607A] m-0">
                    Stored in your career profile to rank job openings and roadmaps.
                  </p>
                </div>
              </div>

              {/* Target Roles */}
              <div className="space-y-2">
                <label className="font-semibold text-[#17143F] block">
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
                    className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      addItem(newRole, targetRoles, setTargetRoles, () =>
                        setNewRole("")
                      )
                    }
                    className="px-4 py-2 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {targetRoles.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {targetRoles.map((r) => (
                      <span
                        key={r}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] font-medium"
                      >
                        <span>{r}</span>
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(r, targetRoles, setTargetRoles)
                          }
                          className="text-[#51607A] hover:text-[#DC2626] bg-transparent border-none cursor-pointer p-0"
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
                <label className="font-semibold text-[#17143F] block">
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
                    className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      addItem(newIndustry, industries, setIndustries, () =>
                        setNewIndustry("")
                      )
                    }
                    className="px-4 py-2 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {industries.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {industries.map((ind) => (
                      <span
                        key={ind}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] font-medium"
                      >
                        <span>{ind}</span>
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(ind, industries, setIndustries)
                          }
                          className="text-[#51607A] hover:text-[#DC2626] bg-transparent border-none cursor-pointer p-0"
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
                <label className="font-semibold text-[#17143F] block">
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
                            ? "bg-[#6941F5] text-white border border-[#6941F5] shadow-xs"
                            : "bg-[#FAF8FF] text-[#51607A] hover:text-[#17143F] border border-[#E9E2FF]"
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
                <label className="font-semibold text-[#17143F] block">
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
                    className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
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
                    className="px-4 py-2 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {preferredLocations.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {preferredLocations.map((loc) => (
                      <span
                        key={loc}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] font-medium"
                      >
                        <MapPin className="w-3 h-3 text-[#6941F5]" />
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
                          className="text-[#51607A] hover:text-[#DC2626] bg-transparent border-none cursor-pointer p-0"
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
                  <label className="font-semibold text-[#17143F] block">
                    Target Compensation Range
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={salaryCurrency}
                      onChange={(e) => setSalaryCurrency(e.target.value)}
                      className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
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
                      className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                    />
                  </div>
                </div>

                <div className="flex items-end">
                  <label className="w-full p-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between cursor-pointer">
                    <span className="font-semibold text-[#17143F]">
                      Open to Relocation
                    </span>
                    <input
                      type="checkbox"
                      checked={openToRelocation}
                      onChange={(e) => setOpenToRelocation(e.target.checked)}
                      className="w-4 h-4 accent-[#6941F5] cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              <div className="pt-2 flex justify-end border-t border-[#F0ECFF]">
                <button
                  type="submit"
                  disabled={savingWork}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold shadow-xs cursor-pointer border-none disabled:opacity-50"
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
              className="lg:col-span-5 p-6 sm:p-8 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-5 text-xs"
            >
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#F0ECFF]">
                <div className="w-8 h-8 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#17143F] m-0">
                    Alert Thresholds &amp; Quiet Hours
                  </h2>
                  <p className="text-[11px] text-[#51607A] m-0">
                    Controls how job digests and alerts are dispatched.
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] block">
                  Job Digest Cadence
                </label>
                <select
                  value={digestFreq}
                  onChange={(e) => setDigestFreq(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                >
                  <option value="Instant">Instant (As matches appear)</option>
                  <option value="Daily">Daily Summary</option>
                  <option value="Weekly">Weekly Digest</option>
                  <option value="Off">Off (Check manually)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] flex justify-between">
                  <span>Minimum Match Threshold</span>
                  <span className="font-mono text-[#6941F5]">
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
                  className="w-full accent-[#6941F5] cursor-pointer"
                />
                <span className="text-[11px] text-[#51607A] block">
                  Only notify when role overlap exceeds {minMatchThreshold}%.
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] block">
                  Maximum Daily Job Alerts
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={maxDailyAlerts}
                  onChange={(e) => setMaxDailyAlerts(Number(e.target.value) || 1)}
                  className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-[#17143F] block">
                    Quiet Hours Start
                  </label>
                  <input
                    type="time"
                    value={quietStart}
                    onChange={(e) => setQuietStart(e.target.value)}
                    className="w-full p-2 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-[#17143F] block">
                    Quiet Hours End
                  </label>
                  <input
                    type="time"
                    value={quietEnd}
                    onChange={(e) => setQuietEnd(e.target.value)}
                    className="w-full p-2 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] block">
                  Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                >
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="America/New_York">America/New_York (EST/EDT)</option>
                  <option value="America/Los_Angeles">America/Los_Angeles (PST/PDT)</option>
                  <option value="Europe/London">Europe/London (GMT/BST)</option>
                  <option value="UTC">UTC</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end border-t border-[#F0ECFF]">
                <button
                  type="submit"
                  disabled={savingNotifPrefs}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold shadow-xs cursor-pointer border-none disabled:opacity-50"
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

