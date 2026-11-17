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
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function AdminAiPage() {
  const [telemetry, setTelemetry] = useState<{
    models: any[];
    call_types: any[];
    rate_limit_hits: number;
    fallback_model_trigger_counts: number;
    total_tokens_month: number;
    total_cost_usd: number;
    total_cost_inr: number;
    failures: any[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryingId, setRetryingId] = useState<string | null>(null);

  const fetchTelemetry = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await adminService.getAiTelemetry();
      setTelemetry(res);
    } catch (err: any) {
      const msg = err?.message || "Failed to load engine telemetry";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTelemetry();
  }, []);

  const handleRetryFailure = async (id: string) => {
    try {
      setRetryingId(id);
      await adminService.retryAiFailure(id);
      toast.success(`Pipeline retry dispatched for event ${id}.`);
      fetchTelemetry();
    } catch (err: any) {
      toast.error(err?.message || "Failed to retry pipeline task");
    } finally {
      setRetryingId(null);
    }
  };

  if (loading && !telemetry) {
    return <ConsoleLoadingState label="Loading engine telemetry and token ledger..." />;
  }

  if (error && !telemetry) {
    return (
      <ConsoleErrorState
        title="Unable to load engine telemetry"
        message={error}
        onRetry={fetchTelemetry}
      />
    );
  }

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="System & Governance"
        title="Engine Telemetry, Usage & Reliability"
        description="Track runtime token usage, expenditure across providers, error rates by workflow type, and manual retry queues."
        actions={
          <button
            type="button"
            onClick={fetchTelemetry}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
          >
            <RotateCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Metrics
          </button>
        }
      />

      {/* Aggregate Cost & Usage */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Tokens Consumed (MTD)"
          value={
            telemetry?.total_tokens_month != null
              ? `${(telemetry.total_tokens_month / 1000000).toFixed(2)}M`
              : "—"
          }
          icon={Cpu}
          tone="purple"
          subtext="Monthly runtime token ledger"
        />
        <ConsoleStatCard
          label="Estimated Spend"
          value={
            telemetry?.total_cost_usd != null
              ? `$${telemetry.total_cost_usd.toFixed(2)}`
              : "—"
          }
          icon={DollarSign}
          tone="emerald"
          subtext={
            telemetry?.total_cost_inr != null
              ? `₹${telemetry.total_cost_inr.toFixed(2)} equivalent spend`
              : "No spend recorded"
          }
        />
        <ConsoleStatCard
          label="Rate-Limit Events (429)"
          value={(telemetry?.rate_limit_hits ?? 0).toLocaleString()}
          icon={AlertTriangle}
          tone={(telemetry?.rate_limit_hits ?? 0) > 0 ? "amber" : "neutral"}
          subtext="Handled via automated backoff"
        />
        <ConsoleStatCard
          label="Fallback Failovers"
          value={(telemetry?.fallback_model_trigger_counts ?? 0).toLocaleString()}
          icon={Zap}
          tone="purple"
          subtext="Secondary route activations"
        />
      </div>

      {/* Model Breakdown */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E2FF] pb-3.5">
          <div className="flex items-center gap-2">
            <Server className="h-4 w-4 text-[#6941F5]" />
            <h2 className="m-0 text-base font-bold text-[#17143F]">
              Provider & Model Utilization
            </h2>
          </div>
          <span className="text-xs text-[#51607A]">Runtime Telemetry</span>
        </div>

        {!telemetry?.models?.length ? (
          <ConsoleEmptyState
            icon={Server}
            title="No provider metrics available"
            description="Provider utilization will appear once runtime calls are logged."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {telemetry.models.map((model) => (
              <div
                key={model.name}
                className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#17143F]">
                    {model.name}
                  </span>
                  <ConsoleStatusBadge
                    label={model.status}
                    tone={resolveStatusTone(model.status)}
                    dot
                  />
                </div>

                <div className="text-[11px] text-[#51607A]">
                  {model.provider} ·{" "}
                  <span className="font-semibold text-[#17143F]">
                    {model.role}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-[#E9E2FF] pt-2.5 text-xs">
                  <div>
                    <span className="block text-[10px] text-[#51607A]">
                      Tokens
                    </span>
                    <span className="font-mono font-bold text-[#17143F]">
                      {((model.tokens_consumed || 0) / 1000).toLocaleString()}k
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#51607A]">
                      Est. Cost
                    </span>
                    <span className="font-mono font-bold text-emerald-700">
                      ${model.estimated_cost_usd} (₹{model.estimated_cost_inr})
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#51607A]">
                      Success Rate
                    </span>
                    <span className="font-mono font-bold text-[#17143F]">
                      {model.success_rate}%
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#51607A]">
                      Avg Latency
                    </span>
                    <span className="font-mono font-bold text-[#17143F]">
                      {model.avg_latency_s}s
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Call Types */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E2FF] pb-3.5">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#6941F5]" />
            <h2 className="m-0 text-base font-bold text-[#17143F]">
              Performance by Processing Workflow
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(telemetry?.call_types || []).map((ct) => (
            <div
              key={ct.type}
              className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 space-y-2 text-xs"
            >
              <div className="font-bold text-[#17143F]">{ct.type}</div>
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[#51607A]">
                  <span>Total Runs:</span>
                  <span className="font-mono font-bold text-[#17143F]">
                    {(ct.calls_count || 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[#51607A]">
                  <span>Error Rate:</span>
                  <span
                    className={`font-mono font-bold ${
                      ct.error_rate_pct < 1
                        ? "text-emerald-700"
                        : "text-amber-700"
                    }`}
                  >
                    {ct.error_rate_pct}%
                  </span>
                </div>
                <div className="flex justify-between text-[#51607A]">
                  <span>Avg Duration:</span>
                  <span className="font-mono font-bold text-[#17143F]">
                    {ct.avg_duration_ms}ms
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Failure Retry Desk */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E2FF] pb-3.5">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <h2 className="m-0 text-base font-bold text-[#17143F]">
              Pipeline Error Logs & Manual Retry Queue
            </h2>
          </div>
          <span className="text-xs text-[#51607A]">Audit Logged</span>
        </div>

        {!telemetry?.failures?.length ? (
          <ConsoleEmptyState
            icon={Cpu}
            title="Zero Pending Failures"
            description="No failed background processing events require manual retry."
          />
        ) : (
          <div className="space-y-3">
            {telemetry.failures.map((f) => (
              <div
                key={f.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 text-xs sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#17143F]">
                      {f.pipeline}
                    </span>
                    <ConsoleStatusBadge label={f.provider} tone="amber" />
                    <ConsoleStatusBadge
                      label={f.status}
                      tone={resolveStatusTone(f.status)}
                    />
                  </div>
                  <p className="m-0 font-mono text-[11px] text-rose-700">
                    {f.error}
                  </p>
                  <div className="font-mono text-[10px] text-[#51607A]">
                    Candidate: {f.user_email} · File: {f.resume_name} ·{" "}
                    {new Date(f.timestamp).toLocaleString()}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRetryFailure(f.id)}
                  disabled={retryingId === f.id}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-3.5 py-2 text-xs font-semibold text-[#6941F5] hover:bg-[#F0ECFF] cursor-pointer disabled:opacity-50"
                >
                  <RotateCw
                    className={`h-3.5 w-3.5 ${
                      retryingId === f.id ? "animate-spin" : ""
                    }`}
                  />
                  {retryingId === f.id ? "Retrying..." : "Retry Pipeline"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
