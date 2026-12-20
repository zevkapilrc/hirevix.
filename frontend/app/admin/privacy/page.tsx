"use client";

import React, { useEffect, useState } from "react";
import {
  Cookie,
  ShieldCheck,
  Save,
  RefreshCw,
  Clock,
  Lock,
  CheckCircle2,
  BarChart3,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleLoadingState,
  ConsoleErrorState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function AdminPrivacyGovernancePage() {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [policyVersion, setPolicyVersion] = useState("2026.11.1");
  const [expirationDays, setExpirationDays] = useState(180);
  const [categories, setCategories] = useState<any[]>([]);
  const [reason, setReason] = useState("");

  const loadOverview = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await adminService.getPrivacyGovernance(25);
      setData(res);
      setPolicyVersion(res.config.policy_version || "2026.11.1");
      setExpirationDays(Number(res.config.expiration_days || 180));
      setCategories(Array.isArray(res.config.categories) ? res.config.categories : []);
    } catch (err: any) {
      const msg = err?.message || "Failed to load cookie governance data";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleBumpVersion = () => {
    const parts = policyVersion.split(".");
    const lastNum = parseInt(parts[parts.length - 1] || "1", 10);
    if (!Number.isNaN(lastNum)) {
      parts[parts.length - 1] = String(lastNum + 1);
      setPolicyVersion(parts.join("."));
    } else {
      setPolicyVersion(`${policyVersion}.1`);
    }
  };

  const handleCategoryChange = (id: string, field: "description" | "purpose", val: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: val } : c))
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await adminService.updatePrivacyGovernance({
        policy_version: policyVersion.trim(),
        expiration_days: expirationDays,
        categories_config: categories,
        reason: reason.trim() || `Updated cookie policy governance (v${policyVersion.trim()})`,
      });
      toast.success(`Saved cookie governance v${policyVersion.trim()}`);
      setReason("");
      await loadOverview();
    } catch (err: any) {
      toast.error(err?.message || "Failed to save privacy configuration");
    } finally {
      setSaving(false);
    }
  };

  if (loading && !data) {
    return <ConsoleLoadingState label="Loading cookie & privacy governance..." />;
  }

  if (error && !data) {
    return (
      <ConsoleErrorState
        title="Unable to load Privacy Governance"
        message={error}
        onRetry={loadOverview}
      />
    );
  }

  const stats = data?.statistics || {};
  const rates = stats?.opt_in_rates || {};

  return (
    <div className="max-w-5xl space-y-6">
      <ConsolePageHeader
        eyebrow="Security & Compliance Governance"
        title="Cookie Consent & Privacy Controls"
        description="Inspect aggregate consent telemetry, manage active category disclosures, and issue policy version renewals safely. Individual user choices cannot be overridden silently."
        actions={
          <button
            type="button"
            onClick={loadOverview}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh Telemetry</span>
          </button>
        }
      />

      {/* Aggregate KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 space-y-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#7E778B]">
            Total Consent Records
          </div>
          <div className="text-2xl font-bold text-[#28252D] tabular-nums">
            {stats.total_records ?? 0}
          </div>
          <div className="text-[11px] text-[#7E778B]">Anonymized ledger entries</div>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 space-y-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#7E778B]">
            Accepted All
          </div>
          <div className="text-2xl font-bold text-[#287A55] tabular-nums">
            {stats.accepted_all_count ?? 0}
          </div>
          <div className="text-[11px] text-[#7E778B]">Full optional opt-in</div>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 space-y-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#7E778B]">
            Rejected / Withdrawn
          </div>
          <div className="text-2xl font-bold text-[#28252D] tabular-nums">
            {stats.rejected_optional_count ?? 0}
          </div>
          <div className="text-[11px] text-[#7E778B]">Essential cookies only</div>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 space-y-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#7E778B]">
            Granular Custom
          </div>
          <div className="text-2xl font-bold text-[#5F4A8B] tabular-nums">
            {stats.custom_count ?? 0}
          </div>
          <div className="text-[11px] text-[#7E778B]">Selective category picks</div>
        </div>
      </div>

      {/* Category Opt-In Rates */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-[#E6E1EC] pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-[#5F4A8B]" />
            <h2 className="text-sm font-bold text-[#28252D] m-0">
              Category Opt-In Rates
            </h2>
          </div>
          <span className="text-[11px] text-[#7E778B]">
            Pseudonymous aggregates only (no email/IP PII exposed)
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {[
            { id: "necessary", label: "Necessary", color: "bg-[#059669]" },
            { id: "functional", label: "Functional", color: "bg-[#5F4A8B]" },
            { id: "analytics", label: "Analytics", color: "bg-[#5F4A8B]" },
            { id: "performance", label: "Performance", color: "bg-[#0D9488]" },
            { id: "marketing", label: "Marketing", color: "bg-[#D97706]" },
          ].map((item) => {
            const pct = Number(rates[item.id] ?? (item.id === "necessary" ? 100 : 0));
            return (
              <div key={item.id} className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[#28252D]">
                  <span>{item.label}</span>
                  <span className="font-mono tabular-nums">{pct}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#E8DFF0] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Policy Version & Category Disclosure Editor */}
      <form onSubmit={handleSave} className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E1EC] pb-4">
          <div className="flex items-center gap-2.5">
            <Cookie className="h-[18px] w-[18px] text-[#5F4A8B]" />
            <div>
              <h2 className="text-sm font-bold text-[#28252D] m-0">
                Active Policy Configuration &amp; Category Disclosures
              </h2>
              <p className="text-[11px] text-[#7E778B] m-0">
                Bumping Policy Version prompts existing visitors for fresh re-consent on next page load.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] px-4 py-2 text-xs font-semibold text-white cursor-pointer border-none disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Publish Privacy Config"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#575163] block">
              Policy Version
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={policyVersion}
                onChange={(e) => setPolicyVersion(e.target.value)}
                className="flex-1 rounded-xl border border-[#E6E1EC] px-3 py-2 text-xs font-mono font-semibold text-[#28252D]"
              />
              <button
                type="button"
                onClick={handleBumpVersion}
                className="px-3 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[11px] font-semibold text-[#28252D] cursor-pointer whitespace-nowrap"
              >
                Bump Version
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#575163] block">
              Consent Expiration (Days)
            </label>
            <input
              type="number"
              min={30}
              max={365}
              value={expirationDays}
              onChange={(e) => setExpirationDays(parseInt(e.target.value, 10) || 180)}
              className="w-full rounded-xl border border-[#E6E1EC] px-3 py-2 text-xs font-mono font-semibold text-[#28252D]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#575163] block">
              Audit Change Reason
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Updated Analytics disclosure"
              className="w-full rounded-xl border border-[#E6E1EC] px-3 py-2 text-xs text-[#28252D]"
            />
          </div>
        </div>

        <div className="space-y-3 pt-2">
          {categories.map((cat) => (
            <div key={cat.id} className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#28252D]">{cat.name}</span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#7E778B]">
                    {cat.id}
                  </span>
                </div>
                {cat.required ? (
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#287A55]">
                    <Lock className="h-3 w-3" /> Locked Necessary
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#7E778B]">
                    <Clock className="h-3 w-3" /> {cat.duration_summary}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10.5px] font-semibold text-[#7E778B] block mb-1">
                    User-Facing Description
                  </label>
                  <textarea
                    rows={2}
                    value={cat.description || ""}
                    onChange={(e) => handleCategoryChange(cat.id, "description", e.target.value)}
                    className="w-full rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] p-2 text-xs text-[#28252D]"
                  />
                </div>
                <div>
                  <label className="text-[10.5px] font-semibold text-[#7E778B] block mb-1">
                    Purpose &amp; Providers ({Array.isArray(cat.providers) ? cat.providers.length : 0})
                  </label>
                  <textarea
                    rows={2}
                    value={cat.purpose || ""}
                    onChange={(e) => handleCategoryChange(cat.id, "purpose", e.target.value)}
                    className="w-full rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] p-2 text-xs text-[#28252D]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </form>

      {/* Sanitized Recent Consent Ledger + Config Audit Log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#28252D] m-0 flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#287A55]" />
              <span>Recent Consent Events (Anonymized)</span>
            </h3>
            <span className="text-[11px] text-[#7E778B]">No PII stored</span>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {(data?.recent_records || []).length === 0 ? (
              <p className="text-xs text-[#7E778B] m-0">No consent records submitted yet.</p>
            ) : (
              data.recent_records.map((rec: any) => (
                <div key={rec.id} className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] flex items-center justify-between gap-2">
                  <div>
                    <span className="font-mono font-semibold text-[#28252D]">
                      {rec.consent_id_prefix}
                    </span>
                    <span className="ml-2 px-1.5 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] font-semibold capitalize text-[#575163]">
                      {rec.status.replace(/_/g, " ")}
                    </span>
                    <div className="text-[10px] text-[#7E778B] mt-0.5">
                      v{rec.policy_version} &middot; {rec.source} &middot; F:{rec.functional ? "1" : "0"} A:{rec.analytics ? "1" : "0"} P:{rec.performance ? "1" : "0"} M:{rec.marketing ? "1" : "0"}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#7E778B] shrink-0">
                    {rec.created_at ? new Date(rec.created_at).toLocaleDateString() : ""}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#28252D] m-0 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#5F4A8B]" />
              <span>Policy Configuration Audit Trail</span>
            </h3>
            <span className="text-[11px] text-[#7E778B]">Immutable</span>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {(data?.audit_logs || []).length === 0 ? (
              <p className="text-xs text-[#7E778B] m-0">No administrative policy changes recorded yet.</p>
            ) : (
              data.audit_logs.map((entry: any) => (
                <div key={entry.id} className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#28252D]">{entry.admin_email}</span>
                    <span className="font-mono text-[10px] text-[#7E778B]">
                      v{entry.previous_version} &rarr; v{entry.new_version}
                    </span>
                  </div>
                  <p className="text-[#575163] m-0">{entry.details}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
