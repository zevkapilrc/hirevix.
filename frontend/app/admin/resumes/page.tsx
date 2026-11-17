"use client";

import React, { useState, useEffect, useMemo } from "react";
import { FileText, RefreshCw, Eye, X, ShieldAlert } from "lucide-react";
import { adminService, AdminUser } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleSearchBar,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  ConsolePagination,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function AdminResumesPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 15;

  const [inspectingId, setInspectingId] = useState<string | null>(null);
  const [resumeDetail, setResumeDetail] = useState<{
    candidateName: string;
    candidateEmail: string;
    content: string;
    metadata: any;
  } | null>(null);

  const loadCandidates = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await adminService.getUsers();
      setUsers(res);
      setPage(1);
    } catch (err: any) {
      const msg = err?.message || "Failed to load resume audit records";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCandidates();
  }, []);

  const handleInspect = async (u: AdminUser) => {
    try {
      setInspectingId(u.id);
      const res = await adminService.viewResumeContent(u.id);
      toast.success("Resume access authorized and recorded in audit log.");
      setResumeDetail({
        candidateName: u.name,
        candidateEmail: u.email,
        content: res.content || "No resume document text found for this candidate.",
        metadata: res.metadata || {},
      });
    } catch (err: any) {
      toast.error(err?.message || "Unable to inspect resume content");
    } finally {
      setInspectingId(null);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (!q) return true;
      return (
        (u.name || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        (u.domain || "").toLowerCase().includes(q)
      );
    });
  }, [users, search]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  const scored = users.filter((u) => (u.ats_score || 0) > 0);
  const avgScore =
    scored.length > 0
      ? Math.round(
          scored.reduce((acc, u) => acc + (u.ats_score || 0), 0) / scored.length
        )
      : 0;

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Platform Management"
        title="Resume Audits & Document Inspection"
        description="Inspect candidate resume parse coverage, ATS score baselines, and perform audit-logged content reviews for support."
        actions={
          <button
            type="button"
            onClick={loadCandidates}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Audits
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ConsoleStatCard
          label="Candidate Profiles Indexed"
          value={users.length.toLocaleString()}
          icon={FileText}
          tone="purple"
          subtext="Accounts eligible for resume audit"
        />
        <ConsoleStatCard
          label="Scored Resumes"
          value={scored.length.toLocaleString()}
          icon={ShieldAlert}
          tone="emerald"
          subtext="Resumes with recorded ATS evaluation"
        />
        <ConsoleStatCard
          label="Average ATS Score"
          value={scored.length > 0 ? `${avgScore} / 100` : "—"}
          icon={Eye}
          tone="purple"
          subtext={
            scored.length > 0
              ? `Mean across ${scored.length} scored profiles`
              : "No scored profiles recorded yet"
          }
        />
      </div>

      <ConsoleSearchBar
        value={search}
        onChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="Search candidates by name, email, or academic stream..."
      />

      {loading && users.length === 0 ? (
        <ConsoleLoadingState label="Loading resume audit records..." />
      ) : error && users.length === 0 ? (
        <ConsoleErrorState
          title="Unable to load resume audits"
          message={error}
          onRetry={loadCandidates}
        />
      ) : filtered.length === 0 ? (
        <ConsoleEmptyState
          icon={FileText}
          title="No candidate resume records matched"
          description="Clear the search filter to view all indexed candidate accounts."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#E9E2FF] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A]">
                  <th className="py-3.5 px-4 font-semibold">Candidate</th>
                  <th className="py-3.5 px-4 font-semibold">Academic Domain</th>
                  <th className="py-3.5 px-4 font-semibold">Plan Tier</th>
                  <th className="py-3.5 px-4 font-semibold">ATS Score</th>
                  <th className="py-3.5 px-4 font-semibold">Account Status</th>
                  <th className="py-3.5 px-4 font-semibold text-right">
                    Audit Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF8FF]">
                {paginated.map((u) => (
                  <tr
                    key={u.id}
                    className="transition-colors hover:bg-[#FAF8FF]"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#17143F]">
                        {u.name}
                      </div>
                      <div className="font-mono text-[11px] text-[#51607A]">
                        {u.email}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <ConsoleStatusBadge
                        label={u.domain || "Unassigned"}
                        tone="purple"
                      />
                    </td>
                    <td className="py-3.5 px-4">
                      <ConsoleStatusBadge
                        label={u.plan}
                        tone={resolveStatusTone(u.plan)}
                      />
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#17143F]">
                      {u.ats_score ? `${u.ats_score}/100` : "Not Scored"}
                    </td>
                    <td className="py-3.5 px-4">
                      <ConsoleStatusBadge
                        label={u.status}
                        tone={resolveStatusTone(u.status)}
                        dot
                      />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        disabled={inspectingId === u.id}
                        onClick={() => handleInspect(u)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-3 py-1.5 text-xs font-semibold text-[#6941F5] hover:border-[#6941F5]/40 hover:bg-[#F0ECFF] cursor-pointer disabled:opacity-50"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {inspectingId === u.id ? "Loading..." : "Inspect"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ConsolePagination
            page={page}
            pageSize={pageSize}
            totalItems={filtered.length}
            onPageChange={setPage}
          />
        </div>
      )}

      {resumeDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17143F]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-4">
              <div>
                <h3 className="text-base font-bold text-[#17143F] m-0">
                  Audit-Logged Resume Inspection
                </h3>
                <p className="mt-1 text-xs text-[#51607A] m-0">
                  {resumeDetail.candidateName} ({resumeDetail.candidateEmail}) ·
                  File: {resumeDetail.metadata?.name || "Primary Resume"} · ATS:{" "}
                  {resumeDetail.metadata?.ats_score ?? "N/A"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResumeDetail(null)}
                className="rounded-lg p-1.5 text-[#51607A] hover:bg-[#FAF8FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex-1 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 font-mono text-xs leading-relaxed text-[#17143F]">
              {resumeDetail.content}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setResumeDetail(null)}
                className="rounded-xl bg-[#6941F5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5427D9]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
