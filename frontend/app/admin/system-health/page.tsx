"use client";

import React, { useState, useEffect } from "react";
import {
  Activity,
  RefreshCw,
  Server,
  Database,
  ShieldCheck,
  Cpu,
  Briefcase,
  CreditCard,
  HardDrive,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleErrorState,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

interface ServiceHealthItem {
  name: string;
  category: string;
  status: "Operational" | "Degraded" | "Down";
  response_time_ms: number;
  error_rate: string;
  last_checked: string;
  active_providers?: string[];
}

export default function AdminSystemHealthPage() {
  const [healthData, setHealthData] = useState<{
    overall_status: string;
    uptime_percentage: number;
    last_checked: string;
    services: ServiceHealthItem[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminService.getSystemHealth();
      setHealthData({
        ...data,
        services: (data.services || []).map((s) => ({
          ...s,
          status: (["Operational", "Degraded", "Down"].includes(s.status)
            ? s.status
            : "Degraded") as ServiceHealthItem["status"],
        })),
      });
    } catch (err: any) {
      const msg = err?.message || "Failed to load system health telemetry";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const getCategoryIcon = (name: string) => {
    if (name.includes("API"))
      return <Server className="h-4 w-4 text-[#5F4A8B]" />;
    if (name.includes("Database"))
      return <Database className="h-4 w-4 text-[#5F4A8B]" />;
    if (name.includes("Authentication"))
      return <ShieldCheck className="h-4 w-4 text-emerald-600" />;
    if (name.includes("AI") || name.includes("Engine"))
      return <Cpu className="h-4 w-4 text-[#28252D]" />;
    if (name.includes("Job"))
      return <Briefcase className="h-4 w-4 text-amber-600" />;
    if (name.includes("Payment"))
      return <CreditCard className="h-4 w-4 text-[#5F4A8B]" />;
    return <HardDrive className="h-4 w-4 text-[#575163]" />;
  };

  if (loading && !healthData) {
    return <ConsoleLoadingState label="Checking system health telemetry..." />;
  }

  if (error && !healthData) {
    return (
      <ConsoleErrorState
        title="Unable to load system health"
        message={error}
        onRetry={fetchHealth}
      />
    );
  }

  const services = healthData?.services || [];
  const operationalCount = services.filter(
    (s) => s.status === "Operational"
  ).length;
  const avgLatency =
    services.length > 0
      ? Math.round(
          services.reduce((acc, s) => acc + (s.response_time_ms || 0), 0) /
            services.length
        )
      : null;

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="System & Governance"
        title="System Health & Infrastructure"
        description="Operational telemetry across core API gateways, database pools, inference pipelines, and payment endpoints."
        badge={
          <ConsoleStatusBadge
            label={healthData?.overall_status || "Operational"}
            tone={resolveStatusTone(
              healthData?.overall_status === "Operational" ? "ACTIVE" : "PENDING"
            )}
            dot
          />
        }
        actions={
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[11px] text-[#575163] sm:inline">
              Auto-refresh · 30s
            </span>
            <button
              type="button"
              onClick={fetchHealth}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#5F4A8B] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              Refresh Now
            </button>
          </div>
        }
      />

      {/* Summary Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#CBE3D6] bg-[#ECF5F0] text-emerald-600">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="m-0 text-base font-bold text-[#28252D]">
                {operationalCount === services.length && services.length > 0
                  ? "All Core Services Operational"
                  : `${operationalCount} of ${services.length} Services Operational`}
              </h2>
              {healthData?.uptime_percentage != null && (
                <ConsoleStatusBadge
                  label={`${healthData.uptime_percentage}% Uptime`}
                  tone="emerald"
                />
              )}
            </div>
            <p className="mt-1 m-0 text-xs text-[#575163]">
              Last verified:{" "}
              {healthData?.last_checked
                ? new Date(healthData.last_checked).toLocaleTimeString()
                : "Just now"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 border-t border-[#E6E1EC] pt-3 font-mono text-xs sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
          <div>
            <span className="block text-[10px] text-[#575163]">AVG LATENCY</span>
            <span className="font-bold text-[#28252D]">
              {avgLatency !== null ? `${avgLatency} ms` : "-"}
            </span>
          </div>
          <div>
            <span className="block text-[10px] text-[#575163]">SERVICES</span>
            <span className="font-bold text-[#28252D]">
              {operationalCount}/{services.length} OK
            </span>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {services.map((svc, idx) => (
          <div
            key={svc.name + idx}
            className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs space-y-3 transition-colors hover:border-[#5F4A8B]/40"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-2.5">
                  {getCategoryIcon(svc.name)}
                </div>
                <div>
                  <h3 className="m-0 text-sm font-bold text-[#28252D]">
                    {svc.name}
                  </h3>
                  <span className="font-mono text-[11px] text-[#575163]">
                    {svc.category}
                  </span>
                </div>
              </div>
              <ConsoleStatusBadge
                label={svc.status}
                tone={
                  svc.status === "Operational"
                    ? "emerald"
                    : svc.status === "Degraded"
                    ? "amber"
                    : "rose"
                }
                dot
              />
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-[#E6E1EC] pt-3 font-mono text-[11px]">
              <div>
                <span className="block text-[10px] text-[#575163]">
                  RESPONSE TIME
                </span>
                <span className="font-bold text-[#28252D]">
                  {svc.response_time_ms} ms
                </span>
              </div>
              <div>
                <span className="block text-[10px] text-[#575163]">
                  ERROR RATE
                </span>
                <span className="font-bold text-[#287A55]">
                  {svc.error_rate}
                </span>
              </div>
              <div>
                <span className="block text-[10px] text-[#575163]">CHECKED</span>
                <span className="text-[#575163]">
                  {svc.last_checked
                    ? new Date(svc.last_checked).toLocaleTimeString()
                    : "Just now"}
                </span>
              </div>
            </div>

            {svc.active_providers && svc.active_providers.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] text-[#575163]">Providers:</span>
                {svc.active_providers.map((p) => (
                  <span
                    key={p}
                    className="rounded-md border border-[#E6E1EC] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] text-[#28252D]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
