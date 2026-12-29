"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  RefreshCw,
  Search,
  Clock,
  Terminal,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleSearchBar,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function FinanceAuditLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const fetchLogs = async () => {
    try {
      setRefreshing(true);
      const res = await adminService.getFinanceAuditLogs(100);
      setLogs(res);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load financial audit logs");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const filtered = logs.filter((l) => {
    if (!search.trim()) return true;
    const term = search.toLowerCase();
    return (
      ((l.admin || l.admin_email || "").toLowerCase().includes(term)) ||
      (l.action && l.action.toLowerCase().includes(term)) ||
      (l.details && l.details.toLowerCase().includes(term)) ||
      (l.target_id && l.target_id.toLowerCase().includes(term))
    );
  });

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        title="Financial Audit Trail & Event Stream"
        description="Immutable audit ledger recording billing actions, payment verifications, refunds, and subscription modifications."
        actions={
          <button
            type="button"
            onClick={fetchLogs}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#28252D] shadow-xs hover:bg-[#F7F5F2] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-[#5F4A8B] ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        }
      />

      {/* Search */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 shadow-xs">
        <ConsoleSearchBar
          value={search}
          onChange={setSearch}
          placeholder="Filter audit logs by operator email, action, payment ID, or reason..."
        />
      </div>

      {/* Audit Log Table */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12">
            <ConsoleLoadingState label="Loading financial audit trail..." />
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12">
            <ConsoleEmptyState
              title="No financial audit events"
              description="Audit records for payment and refund events will appear here."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFFFFF] text-[11px] font-bold text-[#575163] uppercase tracking-wider border-b border-[#E6E1EC]">
                <tr>
                  <th className="px-5 py-3.5">Timestamp</th>
                  <th className="px-5 py-3.5">Operator</th>
                  <th className="px-5 py-3.5">Action</th>
                  <th className="px-5 py-3.5">Target</th>
                  <th className="px-5 py-3.5">Details & Diff</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1EC]">
                {filtered.map((log) => (
                  <tr key={log.id} className="hover:bg-[#F7F5F2]/60 transition-colors">
                    <td className="px-5 py-3.5 font-mono text-[11px] text-[#575163] whitespace-nowrap">
                      {(log.timestamp || log.created_at) ? new Date(log.timestamp || log.created_at).toLocaleString() : "N/A"}
                    </td>
                    <td className="px-5 py-3.5 font-mono font-semibold text-[#28252D]">
                      {log.admin || log.admin_email || "System"}
                    </td>
                    <td className="px-5 py-3.5">
                      <ConsoleStatusBadge
                        label={log.action}
                        tone={log.action.includes("REFUND") ? "rose" : log.action.includes("APPROVE") ? "emerald" : "purple"}
                      />
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[11px] text-[#28252D]">
                      {log.target_type}:{log.target_id}
                    </td>
                    <td className="px-5 py-3.5 text-[#575163] max-w-md">
                      <div>{log.details}</div>
                      {log.after_state && (
                        <div className="mt-1 font-mono text-[10px] text-[#575163] bg-[#FFFFFF] p-1.5 rounded border border-[#E6E1EC] truncate">
                          State: {JSON.stringify(log.after_state)}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
