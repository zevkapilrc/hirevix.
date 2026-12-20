"use client";

import React, { useState, useEffect } from "react";
import {
  Cpu,
  AlertTriangle,
  RotateCw,
  DollarSign,
  Zap,
  Activity,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  CheckCircle2,
  Power,
  RefreshCcw,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import { Checkbox } from "@/src/components/ui/Checkbox";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import { AdminAreaChart } from "@/src/components/console/AdminCharts";
import toast from "react-hot-toast";

export default function AdminAiPage() {
  const [telemetry, setTelemetry] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryingId, setRetryingId] = useState<string | null>(null);
  const [savingControl, setSavingControl] = useState(false);

  const [defaultProvider, setDefaultProvider] = useState<string>("auto");
  const [dualEnabled, setDualEnabled] = useState<boolean>(true);
  const [consensusEnabled, setConsensusEnabled] = useState<boolean>(true);
  const [userDailyCap, setUserDailyCap] = useState<number>(250);
  const [geminiDailyCap, setGeminiDailyCap] = useState<number>(1500);
  const [groqDailyCap, setGroqDailyCap] = useState<number>(1500);

  const fetchTelemetry = async () => {
    try {
      setLoading(true);
      setError(null);
      const res: any = await adminService.getAiTelemetry();
      setTelemetry(res);
      if (res?.routing_policies) {
        setDefaultProvider(res.routing_policies.default_provider_override || "auto");
        setDualEnabled(Boolean(res.routing_policies.dual_verification_enabled));
        setConsensusEnabled(Boolean(res.routing_policies.consensus_enabled));
      }
      if (res?.quota) {
        setUserDailyCap(Number(res.quota.default_user_daily_request_cap || 250));
        setGeminiDailyCap(Number(res.quota.provider_daily_request_caps?.gemini || 1500));
        setGroqDailyCap(Number(res.quota.provider_daily_request_caps?.groq || 1500));
      }
    } catch (err: any) {
      const msg = err?.message || "Failed to load AI Control Center telemetry";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTelemetry();
  }, []);

  const handleToggleProvider = async (providerId: "gemini" | "groq", enabled: boolean) => {
    try {
      setSavingControl(true);
      await adminService.toggleAiProvider(providerId, enabled);
      toast.success(`Provider ${providerId.toUpperCase()} ${enabled ? "enabled" : "disabled"}.`);
      await fetchTelemetry();
    } catch (err: any) {
      toast.error(err?.message || "Failed to toggle provider");
    } finally {
      setSavingControl(false);
    }
  };

  const handleResetCircuit = async (providerId: "gemini" | "groq") => {
    try {
      setSavingControl(true);
      await adminService.resetAiCircuit(providerId);
      toast.success(`Circuit breaker reset for ${providerId.toUpperCase()}.`);
      await fetchTelemetry();
    } catch (err: any) {
      toast.error(err?.message || "Failed to reset circuit");
    } finally {
      setSavingControl(false);
    }
  };

  const handleSaveRouting = async () => {
    try {
      setSavingControl(true);
      const fallbackPriority =
        defaultProvider === "groq" ? ["groq", "gemini"] : ["gemini", "groq"];
      await adminService.updateAiRouting({
        default_provider: defaultProvider,
        fallback_priority: fallbackPriority,
        dual_verification_enabled: dualEnabled,
        consensus_enabled: consensusEnabled,
      });
      await adminService.updateAiLimits({
        user_daily_requests: userDailyCap,
        gemini_daily_requests: geminiDailyCap,
        groq_daily_requests: groqDailyCap,
      });
      toast.success("AI Core routing policies & safe quota limits saved.");
      await fetchTelemetry();
    } catch (err: any) {
      toast.error(err?.message || "Failed to save AI routing policies");
    } finally {
      setSavingControl(false);
    }
  };

  const handleRetryFailure = async (id: string) => {
    try {
      setRetryingId(id);
      await adminService.retryAiFailure(id);
      toast.success(`Pipeline retry resolved for event ${id}.`);
      fetchTelemetry();
    } catch (err: any) {
      toast.error(err?.message || "Failed to retry pipeline task");
    } finally {
      setRetryingId(null);
    }
  };

  if (loading && !telemetry) {
    return <ConsoleLoadingState label="Loading AI Core 2.0 Control Center..." />;
  }

  if (error && !telemetry) {
    return (
      <ConsoleErrorState
        title="Unable to load AI Control Center"
        message={error}
        onRetry={fetchTelemetry}
      />
    );
  }

  const live = telemetry?.live_telemetry || {};
  const providers = telemetry?.providers || {};
  const registeredTasks = telemetry?.registered_tasks || [];

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="HIREVIX AI CORE 2.0"
        title="AI Control Center-Gemini × Groq"
        description="Manage live AI providers, routing policies, dual verification, quality metrics, and safe free-tier quota ceilings."
        actions={
          <button
            type="button"
            onClick={fetchTelemetry}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer disabled:opacity-50"
          >
            <RotateCw
              className={`h-3.5 w-3.5 text-[#5F4A8B] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Telemetry
          </button>
        }
      />

      {/* Aggregate Usage & Quality KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Total AI Requests"
          value={(live?.total_requests ?? 0).toLocaleString()}
          icon={Cpu}
          tone="purple"
          subtext={`${(telemetry?.total_tokens_month ?? 0).toLocaleString()} tokens consumed`}
        />
        <ConsoleStatCard
          label="Validation Success"
          value={`${live?.validation_success_rate_pct ?? 100}%`}
          icon={ShieldCheck}
          tone="emerald"
          subtext={`Dual/Consensus verify: ${live?.verification_pass_rate_pct ?? 100}% pass`}
        />
        <ConsoleStatCard
          label="Estimated Expenditure"
          value={`$${(telemetry?.total_cost_usd ?? 0).toFixed(4)}`}
          icon={DollarSign}
          tone="emerald"
          subtext={`₹${(telemetry?.total_cost_inr ?? 0).toFixed(2)} dev telemetry (free-tier tracked)`}
        />
        <ConsoleStatCard
          label="Fallbacks & Rate Limits"
          value={`${live?.fallback_count ?? 0} / ${telemetry?.rate_limit_hits ?? 0}`}
          icon={Zap}
          tone={(telemetry?.rate_limit_hits ?? 0) > 0 ? "amber" : "neutral"}
          subtext={`Avg latency: ${live?.avg_latency_ms ?? 0}ms · Error: ${live?.error_rate_pct ?? 0}%`}
        />
      </div>

      {/* Live Provider Management (Gemini & Groq) */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1EC] pb-3.5">
          <div className="flex items-center gap-2">
            <Server className="h-4 w-4 text-[#5F4A8B]" />
            <h2 className="m-0 text-base font-bold text-[#28252D]">
              Provider Health & Circuit Breakers
            </h2>
          </div>
          <span className="text-xs text-[#575163]">API keys locked server-side</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {(["gemini", "groq"] as const).map((pKey) => {
            const p = providers[pKey] || {};
            const liveStats = (live?.provider_breakdown || {})[pKey] || {};
            return (
              <div
                key={pKey}
                className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#28252D]">
                      {p.provider || pKey.toUpperCase()}
                    </div>
                    <div className="text-xs font-mono text-[#7E778B]">
                      Default: {p.default_model || "-"}
                    </div>
                  </div>
                  <ConsoleStatusBadge
                    label={p.available ? "ONLINE" : p.enabled === false ? "DISABLED" : "DEGRADED"}
                    tone={p.available ? "emerald" : p.enabled === false ? "amber" : "rose"}
                    dot
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-[#E6E1EC] pt-3 text-xs">
                  <div>
                    <span className="block text-[10px] text-[#7E778B]">Requests</span>
                    <span className="font-mono font-bold text-[#28252D]">
                      {liveStats.requests ?? 0}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#7E778B]">Avg Latency</span>
                    <span className="font-mono font-bold text-[#28252D]">
                      {liveStats.avg_latency_ms ?? 0}ms
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#7E778B]">Circuit Failures</span>
                    <span className="font-mono font-bold text-[#28252D]">
                      {p.failures ?? 0} {p.circuit_open ? "(OPEN)" : ""}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={savingControl}
                    onClick={() => handleToggleProvider(pKey, !p.enabled)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      p.enabled
                        ? "border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] hover:bg-[#E8DFF0]"
                        : "border-transparent bg-[#5F4A8B] text-white hover:bg-[#392A59]"
                    }`}
                  >
                    <Power className="h-3.5 w-3.5" />
                    {p.enabled ? "Disable Provider" : "Enable Provider"}
                  </button>
                  <button
                    type="button"
                    disabled={savingControl}
                    onClick={() => handleResetCircuit(pKey)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#575163] hover:bg-[#E6E1EC]/40 cursor-pointer"
                  >
                    <RefreshCcw className="h-3.5 w-3.5" />
                    Reset Circuit
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Database AI Telemetry 14-Day Trend */}
      {telemetry?.db_telemetry?.daily_trend?.length > 0 && (
        <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1EC] pb-3.5">
            <div>
              <h2 className="m-0 text-base font-bold text-[#28252D]">
                14-Day Gemini vs Groq Volume
              </h2>
              <p className="m-0 mt-0.5 text-xs text-[#7E778B]">
                Persisted daily provider invocation split across AI Core pipelines (
                {(telemetry.db_telemetry?.total_requests ?? 0).toLocaleString()} persisted requests).
              </p>
            </div>
            <ConsoleStatusBadge label="Live DB Telemetry" tone="emerald" dot />
          </div>
          <AdminAreaChart
            data={(telemetry.db_telemetry.daily_trend || []).map((pt: any) => ({
              label: String(pt.date || "").slice(5),
              value: Number(pt.gemini ?? 0),
              secondary: Number(pt.groq ?? 0),
            }))}
            primaryLabel="Gemini Calls"
            secondaryLabel="Groq Calls"
            primaryColor="#5F4A8B"
            secondaryColor="#2B5B84"
            height={210}
          />
        </div>
      )}

      {/* Global Routing, Verification & Quota Policy Controls */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1EC] pb-3.5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#5F4A8B]" />
            <h2 className="m-0 text-base font-bold text-[#28252D]">
              Routing Policy, Verification & Quota Ceilings
            </h2>
          </div>
          <button
            type="button"
            disabled={savingControl}
            onClick={handleSaveRouting}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] px-4 py-2 text-xs font-semibold text-white border-none cursor-pointer disabled:opacity-50"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Save Policies
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
          <div className="space-y-1.5">
            <label className="block font-semibold text-[#28252D]">Default Routing Override</label>
            <select
              value={defaultProvider}
              onChange={(e) => setDefaultProvider(e.target.value)}
              className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#28252D]"
            >
              <option value="auto">Auto (Intelligent Task Router)</option>
              <option value="gemini">Prefer Google Gemini</option>
              <option value="groq">Prefer Groq LPUs</option>
            </select>
          </div>

          <div className="space-y-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-3">
            <div className="flex items-center justify-between font-semibold text-[#28252D]">
              <span>Dual Verification Mode</span>
              <Checkbox
                checked={dualEnabled}
                onChange={(e) => setDualEnabled(e.target.checked)}
                aria-label="Dual Verification Mode"
              />
            </div>
            <div className="flex items-center justify-between font-semibold text-[#28252D]">
              <span>Consensus Mode (Critical Tasks)</span>
              <Checkbox
                checked={consensusEnabled}
                onChange={(e) => setConsensusEnabled(e.target.checked)}
                aria-label="Consensus Mode (Critical Tasks)"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] font-semibold text-[#7E778B] mb-1">
                User Cap/Day
              </label>
              <input
                type="number"
                value={userDailyCap}
                onChange={(e) => setUserDailyCap(Number(e.target.value) || 250)}
                className="w-full rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2.5 py-2 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-[#7E778B] mb-1">
                Gemini Req/Day
              </label>
              <input
                type="number"
                value={geminiDailyCap}
                onChange={(e) => setGeminiDailyCap(Number(e.target.value) || 1500)}
                className="w-full rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2.5 py-2 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-[#7E778B] mb-1">
                Groq Req/Day
              </label>
              <input
                type="number"
                value={groqDailyCap}
                onChange={(e) => setGroqDailyCap(Number(e.target.value) || 1500)}
                className="w-full rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2.5 py-2 font-mono text-xs"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Registered Tasks Matrix */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1EC] pb-3.5">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#5F4A8B]" />
            <h2 className="m-0 text-base font-bold text-[#28252D]">
              Registered AI Core Tasks ({registeredTasks.length})
            </h2>
          </div>
          <span className="text-xs text-[#7E778B]">Task-based routing & operating modes</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E6E1EC] text-[10px] font-mono uppercase text-[#7E778B]">
                <th className="py-2.5 pr-4">Task ID</th>
                <th className="py-2.5 pr-4">Mode</th>
                <th className="py-2.5 pr-4">Primary</th>
                <th className="py-2.5 pr-4">Gemini Model</th>
                <th className="py-2.5 pr-4">Groq Model</th>
                <th className="py-2.5">Grounding</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E1EC]/60">
              {registeredTasks.map((t: any) => (
                <tr key={t.task_id} className="hover:bg-[#F7F5F2]">
                  <td className="py-2.5 pr-4 font-mono font-semibold text-[#28252D]">
                    {t.task_id}
                  </td>
                  <td className="py-2.5 pr-4">
                    <ConsoleStatusBadge label={t.default_mode} tone={resolveStatusTone(t.default_mode)} />
                  </td>
                  <td className="py-2.5 pr-4 font-semibold uppercase text-[#5F4A8B]">
                    {t.preferred_provider}
                  </td>
                  <td className="py-2.5 pr-4 font-mono text-[#575163]">{t.gemini_model}</td>
                  <td className="py-2.5 pr-4 font-mono text-[#575163]">{t.groq_model}</td>
                  <td className="py-2.5">
                    {t.require_evidence_grounding ? "Strict Evidence" : "Standard"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Failure Retry Desk */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1EC] pb-3.5">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <h2 className="m-0 text-base font-bold text-[#28252D]">
              Recent Failures & Degraded Traces
            </h2>
          </div>
          <span className="text-xs text-[#575163]">Audit Logged</span>
        </div>

        {!telemetry?.failures?.length ? (
          <ConsoleEmptyState
            icon={Cpu}
            title="Zero Pending Failures"
            description="All AI Core 2.0 requests are resolving cleanly through Gemini & Groq."
          />
        ) : (
          <div className="space-y-3">
            {telemetry.failures.map((f: any) => (
              <div
                key={f.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 text-xs sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#28252D]">{f.pipeline}</span>
                    <ConsoleStatusBadge label={f.provider} tone="amber" />
                    <ConsoleStatusBadge
                      label={f.status}
                      tone={resolveStatusTone(f.status)}
                    />
                  </div>
                  <p className="m-0 font-mono text-[11px] text-[#B74747]">{f.error}</p>
                  <div className="font-mono text-[10px] text-[#575163]">
                    User: {f.user_email} · Task: {f.resume_name} ·{" "}
                    {new Date(f.timestamp).toLocaleString()}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRetryFailure(f.id)}
                  disabled={retryingId === f.id}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#5F4A8B] hover:bg-[#E8DFF0] cursor-pointer disabled:opacity-50"
                >
                  <RotateCw
                    className={`h-3.5 w-3.5 ${
                      retryingId === f.id ? "animate-spin" : ""
                    }`}
                  />
                  {retryingId === f.id ? "Resolving..." : "Mark Resolved"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
