"use client";

import React, { useState, useEffect } from "react";
import {
  Briefcase,
  RefreshCw,
  AlertTriangle,
  Ban,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleSearchBar,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  ConsoleConfirmDialog,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function AdminJobsPage() {
  const [telemetry, setTelemetry] = useState<{
    providers: Record<string, any>;
    failed_sync_logs: any[];
    curated_jobs: any[];
    total_indexed: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [disableTarget, setDisableTarget] = useState<any | null>(null);

  const fetchTelemetry = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await adminService.getJobsTelemetry();
      setTelemetry(res);
    } catch (err: any) {
      const msg = err?.message || "Failed to load job telemetry";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTelemetry();
  }, []);

  const handleToggle = async (providerId: string, currentEnabled: boolean) => {
    try {
      await adminService.toggleJobProvider(
        providerId,
        !currentEnabled,
        `Operator toggled source ${providerId}`
      );
      toast.success(`${providerId} provider updated.`);
      fetchTelemetry();
    } catch (err: any) {
      toast.error(err?.message || "Failed to toggle provider");
    }
  };

  const handleConfirmDisable = async (reason: string) => {
    if (!disableTarget) return;
    await adminService.disableJobListing(disableTarget.id, reason);
    toast.success(`Job listing ${disableTarget.id} disabled and delisted.`);
    fetchTelemetry();
  };

  const filteredJobs = (telemetry?.curated_jobs || []).filter((job) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      job.title?.toLowerCase().includes(q) ||
      job.company?.toLowerCase().includes(q) ||
      job.location?.toLowerCase().includes(q) ||
      job.id?.toLowerCase().includes(q)
    );
  });

  if (loading && !telemetry) {
    return <ConsoleLoadingState label="Loading job aggregator telemetry..." />;
  }

  if (error && !telemetry) {
    return (
      <ConsoleErrorState
        title="Unable to load job engine telemetry"
        message={error}
        onRetry={fetchTelemetry}
      />
    );
  }

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Platform Management"
        title="Job Market Engine & Feed Governance"
        description="Control upstream job aggregation providers, monitor API sync logs, and delist expired or non-compliant postings."
        actions={
          <button
            type="button"
            onClick={fetchTelemetry}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Sync Status
          </button>
        }
      />

      {/* Provider Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Object.entries(telemetry?.providers || {}).map(([key, prov]: [string, any]) => (
          <div
            key={key}
            className="flex flex-col justify-between rounded-2xl border border-[#E9E2FF] bg-white p-5 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between">
              <ConsoleStatusBadge
                label={prov.enabled ? "Up & Ingesting" : "Paused"}
                tone={prov.enabled ? "emerald" : "slate"}
                dot
              />
              <span className="font-mono text-xs font-bold text-[#17143F]">
                {(prov.jobs_count || 0).toLocaleString()} indexed
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#17143F] m-0">
                {prov.name}
              </h3>
              <p className="mt-0.5 text-xs text-[#51607A] m-0">
                {prov.type} · Synced {prov.last_synced}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#E9E2FF] pt-3">
              <span className="text-xs text-[#51607A]">Feed Status</span>
              <button
                type="button"
                onClick={() => handleToggle(key, prov.enabled)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  prov.enabled
                    ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                {prov.enabled ? "Pause Ingestion" : "Enable Ingestion"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Sync Exception Logs */}
      <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-3">
        <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <h2 className="text-sm font-bold text-[#17143F] m-0">
              Upstream Sync Exception Logs
            </h2>
          </div>
          <span className="text-xs text-[#51607A]">Last 24 Hours</span>
        </div>

        {!telemetry?.failed_sync_logs?.length ? (
          <ConsoleEmptyState
            icon={Briefcase}
            title="Zero Sync Exceptions"
            description="All enabled job providers synced cleanly in the last 24 hours."
          />
        ) : (
          <div className="space-y-2">
            {telemetry.failed_sync_logs.map((errLog) => (
              <div
                key={errLog.id}
                className="flex flex-col justify-between gap-2 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3.5 text-xs sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#17143F]">
                      {errLog.provider}
                    </span>
                    <ConsoleStatusBadge
                      label={`HTTP ${errLog.status_code}`}
                      tone="amber"
                    />
                    <span className="font-mono text-[11px] text-[#51607A]">
                      {errLog.endpoint}
                    </span>
                  </div>
                  <p className="m-0 text-xs font-medium text-rose-700">
                    {errLog.error}
                  </p>
                </div>
                <span className="whitespace-nowrap font-mono text-[11px] text-[#51607A]">
                  {new Date(errLog.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Curated Indexed Openings */}
      <ConsoleSearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search indexed jobs by role, company, location, or ID..."
      />

      <div className="overflow-hidden rounded-2xl border border-[#E9E2FF] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A]">
                <th className="py-3.5 px-4 font-semibold">Job Role & ID</th>
                <th className="py-3.5 px-4 font-semibold">Employer</th>
                <th className="py-3.5 px-4 font-semibold">Source</th>
                <th className="py-3.5 px-4 font-semibold">Compensation</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF8FF]">
              {filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8">
                    <ConsoleEmptyState
                      icon={Briefcase}
                      title="No job listings found"
                      description="Adjust your search filter to inspect indexed job openings."
                    />
                  </td>
                </tr>
              ) : (
                filteredJobs.map((job) => (
                  <tr
                    key={job.id}
                    className="transition-colors hover:bg-[#FAF8FF]"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#17143F]">
                        {job.title}
                      </div>
                      <div className="font-mono text-[11px] text-[#51607A]">
                        {job.id} · {job.location}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#17143F]">
                      {job.company}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] uppercase text-[#51607A]">
                      {job.source}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-[#17143F]">
                      {job.salary || "—"}
                    </td>
                    <td className="py-3.5 px-4">
                      <ConsoleStatusBadge
                        label={
                          job.status === "ACTIVE" ? "Active" : "Delisted"
                        }
                        tone={resolveStatusTone(job.status)}
                        dot
                      />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {job.status === "ACTIVE" ? (
                        <button
                          type="button"
                          onClick={() => setDisableTarget(job)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                        >
                          <Ban className="h-3 w-3" />
                          Disable Listing
                        </button>
                      ) : (
                        <span className="text-[11px] italic text-[#51607A]">
                          Disabled ({job.disabled_reason || "Removed"})
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConsoleConfirmDialog
        open={Boolean(disableTarget)}
        onClose={() => setDisableTarget(null)}
        onConfirm={handleConfirmDisable}
        variant="danger"
        requireReason
        title="Disable Job Listing"
        description={
          disableTarget
            ? `Revoke ${disableTarget.title} at ${disableTarget.company} (${disableTarget.id}) across all candidate feeds.`
            : ""
        }
        confirmLabel="Confirm Delist"
        reasonLabel="Takedown Reason"
        reasonPlaceholder="e.g. Expired role / Broken redirect / Policy takedown..."
      />
    </div>
  );
}
