"use client";

import React, { useState, useEffect } from "react";
import { ShieldAlert, CreditCard, Sliders, Save } from "lucide-react";
import { BackNavButton } from "@/src/components/ui/BackNavButton";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleErrorState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await adminService.getSettings();
      setSettings(res);
    } catch (err: any) {
      const msg = err?.message || "Failed to load settings";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await adminService.updateSettings(settings);
      toast.success("Platform configuration updated live.");
    } catch (err: any) {
      toast.error(err?.message || "Failed to update settings");
    } finally {
      setSaving(false);
    }
  };

  const toggleFeature = (key: string) => {
    setSettings((prev: any) => ({
      ...prev,
      feature_flags: {
        ...prev.feature_flags,
        [key]: !prev.feature_flags[key],
      },
    }));
  };

  if (loading && !settings) {
    return <ConsoleLoadingState label="Loading platform configuration..." />;
  }

  if (error && !settings) {
    return (
      <ConsoleErrorState
        title="Unable to load system settings"
        message={error}
        onRetry={fetchSettings}
      />
    );
  }

  return (
    <form onSubmit={handleSave} className="max-w-4xl space-y-6">
      <BackNavButton fallbackHref="/admin" label="Back to Admin" />
      <ConsolePageHeader
        eyebrow="System & Governance"
        title="Platform Settings & Feature Controls"
        description="Configure subscription pricing tiers, tier usage quotas, UPI settlement defaults, and live module feature flags."
        actions={
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#49376F] cursor-pointer disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving Changes..." : "Save Configuration"}
          </button>
        }
      />

      {/* Maintenance Mode */}
      <div
        className={`rounded-2xl border p-5 shadow-xs space-y-3 ${
          settings?.maintenance_mode
            ? "border-[#F2D2D2]/50 bg-[#FDF0F0] text-rose-900"
            : "border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D]"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                settings?.maintenance_mode
                  ? "bg-[#FDF0F0] text-[#B74747]"
                  : "bg-[#FFFFFF] text-[#5F4A8B]"
              }`}
            >
              <ShieldAlert className="h-4 w-4" />
            </div>
            <div>
              <h3 className="m-0 text-sm font-bold">
                Platform Emergency Maintenance Mode
              </h3>
              <p className="m-0 text-xs text-[#575163]">
                When active, candidate routes display a maintenance notice while
                operators retain console access.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              setSettings((s: any) => ({
                ...s,
                maintenance_mode: !s.maintenance_mode,
              }))
            }
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              settings?.maintenance_mode
                ? "border-rose-700 bg-rose-700 text-white hover:bg-rose-800"
                : "border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] hover:bg-[#E8DFF0]"
            }`}
          >
            {settings?.maintenance_mode
              ? "Maintenance ACTIVE (Disable)"
              : "Enable Maintenance Mode"}
          </button>
        </div>
      </div>

      {/* Pricing & Quotas */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1EC] pb-3.5">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-[#5F4A8B]" />
            <h2 className="m-0 text-base font-bold text-[#28252D]">
              Subscription Pricing & Quota Limits
            </h2>
          </div>
          <ConsoleStatusBadge label="Live Runtime Config" tone="purple" />
        </div>

        <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="font-semibold text-[#28252D]">
              Receiving Merchant UPI ID
            </label>
            <input
              type="text"
              value={settings?.upi_id || ""}
              onChange={(e) =>
                setSettings({ ...settings, upi_id: e.target.value })
              }
              className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs font-bold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
              placeholder="e.g. hirevix@upi"
            />
            <span className="text-[11px] text-[#575163]">
              Destination VPA for manual candidate transfers.
            </span>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-[#28252D]">
              Subscription Duration (Days)
            </label>
            <input
              type="number"
              value={settings?.subscription_duration_days || 30}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  subscription_duration_days: parseInt(e.target.value) || 30,
                })
              }
              className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
            />
            <span className="text-[11px] text-[#575163]">
              Validity period granted upon payment verification.
            </span>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-[#28252D]">
              Pro Plan Price (₹ INR)
            </label>
            <input
              type="number"
              value={settings?.pro_price_inr || 99}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  pro_price_inr: parseInt(e.target.value) || 99,
                })
              }
              className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-sm font-bold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
            />
            <span className="text-[11px] text-[#575163]">
              Standard Pro tier 30-day fee.
            </span>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-[#28252D]">
              Pro+ Plan Price (₹ INR)
            </label>
            <input
              type="number"
              value={settings?.pro_plus_price_inr || 199}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  pro_plus_price_inr: parseInt(e.target.value) || 199,
                })
              }
              className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-sm font-bold text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
            />
            <span className="text-[11px] text-[#575163]">
              Pro+ tier including unlimited interview practice.
            </span>
          </div>
        </div>

        <div className="border-t border-[#E6E1EC] pt-4 space-y-3">
          <h3 className="m-0 text-xs font-bold uppercase tracking-wider text-[#575163]">
            Tier Usage Quota Limits (Free vs Pro)
          </h3>
          <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-4">
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 space-y-1.5">
              <label className="text-[10px] font-semibold uppercase text-[#575163]">
                Free ATS Scans
              </label>
              <input
                type="number"
                value={settings?.free_ats_scans_limit || 3}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    free_ats_scans_limit: parseInt(e.target.value) || 0,
                  })
                }
                className="w-full rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-bold text-[#28252D]"
              />
            </div>
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 space-y-1.5">
              <label className="text-[10px] font-semibold uppercase text-[#575163]">
                Pro ATS Scans
              </label>
              <input
                type="number"
                value={settings?.pro_ats_scans_limit || 50}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    pro_ats_scans_limit: parseInt(e.target.value) || 0,
                  })
                }
                className="w-full rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-bold text-[#28252D]"
              />
            </div>
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 space-y-1.5">
              <label className="text-[10px] font-semibold uppercase text-[#575163]">
                Free Interviews
              </label>
              <input
                type="number"
                value={settings?.free_interview_limit || 2}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    free_interview_limit: parseInt(e.target.value) || 0,
                  })
                }
                className="w-full rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-bold text-[#28252D]"
              />
            </div>
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 space-y-1.5">
              <label className="text-[10px] font-semibold uppercase text-[#575163]">
                Pro Interviews
              </label>
              <input
                type="number"
                value={settings?.pro_interview_limit || 25}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    pro_interview_limit: parseInt(e.target.value) || 0,
                  })
                }
                className="w-full rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-bold text-[#28252D]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Feature Flags */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1EC] pb-3.5">
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4 text-[#5F4A8B]" />
            <h2 className="m-0 text-base font-bold text-[#28252D]">
              Platform Feature Flags
            </h2>
          </div>
          <span className="text-xs text-[#575163]">
            Toggle candidate workspace modules cleanly
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
          {Object.entries(settings?.feature_flags || {}).map(
            ([key, enabled]) => (
              <div
                key={key}
                className="flex items-center justify-between rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3.5"
              >
                <div>
                  <span className="block font-bold capitalize text-[#28252D]">
                    {key.replace(/_/g, " ")}
                  </span>
                  <span className="text-[11px] text-[#575163]">
                    {enabled
                      ? "Available in candidate workspace"
                      : "Disabled platform-wide"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFeature(key)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    enabled
                      ? "border-[#CBE3D6] bg-[#ECF5F0] text-[#287A55] hover:bg-[#ECF5F0]"
                      : "border-[#F2D2D2]/50 bg-[#FDF0F0] text-[#B74747] hover:bg-[#FDF0F0]"
                  }`}
                >
                  {enabled ? "ENABLED" : "DISABLED"}
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </form>
  );
}
